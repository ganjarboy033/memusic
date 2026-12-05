package dev.meemusic

import android.app.*
import android.content.ContentValues
import android.content.Intent
import android.content.pm.ServiceInfo
import android.net.Uri
import android.os.IBinder
import android.provider.MediaStore
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.AtomicInteger

/** Hook opsional: pasang konverter MP3 (mis. FFmpeg) di sini. Default: tidak tersedia -> simpan M4A. */
object Mp3Hook { fun convert(src: File, dst: File): Boolean = false }

class DownloadService : Service() {
    companion object {
        const val UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/124 Mobile Safari/537.36"
        val active = AtomicInteger(0)
        val cancelled: MutableSet<String> = ConcurrentHashMap.newKeySet()
        @Volatile var emit: ((JSONObject) -> Unit)? = null
    }

    private lateinit var nm: NotificationManager
    override fun onBind(i: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        nm = getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(NotificationChannel("dl", "Unduhan", NotificationManager.IMPORTANCE_LOW))
    }

    private fun note(text: String, pct: Int) = Notification.Builder(this, "dl")
        .setSmallIcon(R.drawable.ic_stat).setContentTitle("MeeMusic").setContentText(text)
        .setOngoing(true).setOnlyAlertOnce(true).setProgress(100, pct, pct == 0).build()

    override fun onStartCommand(i: Intent?, flags: Int, startId: Int): Int {
        val raw = i?.getStringExtra("job") ?: return START_NOT_STICKY
        val job = JSONObject(raw)
        startForeground(1, note("Menyiapkan…", 0), ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)
        active.incrementAndGet()
        Thread {
            val id = job.getString("id")
            try { process(job) }
            catch (e: Exception) { send(id, "err", 0, e.message ?: "Gagal") }
            finally {
                File(cacheDir, "dl_$id").deleteRecursively(); cancelled.remove(id)
                if (active.decrementAndGet() == 0) stopSelf()
            }
        }.start()
        return START_NOT_STICKY
    }

    private fun send(id: String, state: String, pct: Int, msg: String = "", uri: String = "") {
        emit?.invoke(JSONObject().put("id", id).put("state", state).put("pct", pct).put("msg", msg).put("uri", uri))
    }

    private fun progress(id: String, title: String, pct: Int) {
        send(id, "run", pct)
        nm.notify(1, note("$title • $pct%", pct))
    }

    private fun process(job: JSONObject) {
        val id = job.getString("id"); val title = job.getString("title")
        val kind = job.getString("kind"); var ext = job.getString("ext")
        var folder = job.optString("folder", "Download/Media").trim('/')
        if (!folder.startsWith("Download")) folder = "Download/$folder"
        val dir = File(cacheDir, "dl_$id").apply { mkdirs() }
        val aUrl = job.optString("audioUrl"); val vUrl = job.optString("videoUrl")
        val mux = job.optBoolean("mux") && aUrl.isNotEmpty() && vUrl.isNotEmpty()
        val aFile = File(dir, "a"); val vFile = File(dir, "v")
        var msg = ""

        val result: File
        if (kind == "audio") {
            fetchTo(aUrl, aFile, id) { progress(id, title, (it * 95).toInt()) }
            result = aFile
            if (job.optBoolean("mp3")) {
                val mp3 = File(dir, "o.mp3")
                if (Mp3Hook.convert(aFile, mp3)) { ext = "mp3"; File(dir, "o.mp3").let { return finish(id, title, it, "mp3", kind, folder, job, "") } }
                else msg = "MP3 butuh modul FFmpeg — disimpan sebagai M4A"
            }
        } else {
            val wV = if (mux) 0.85f else 0.95f
            fetchTo(vUrl, vFile, id) { progress(id, title, (it * wV * 100).toInt()) }
            if (mux) {
                fetchTo(aUrl, aFile, id) { progress(id, title, ((wV + it * 0.12f) * 100).toInt()) }
                val out = File(dir, "o.$ext")
                Muxer.mux(vFile, aFile, out, ext == "webm")
                result = out
            } else result = vFile
        }
        finish(id, title, result, ext, kind, folder, job, msg)
    }

    private fun finish(id: String, title: String, f: File, ext: String, kind: String, folder: String, job: JSONObject, msg: String) {
        val mime = when {
            kind == "audio" && ext == "m4a" -> "audio/mp4"
            kind == "audio" && ext == "mp3" -> "audio/mpeg"
            kind == "audio" -> "audio/webm"
            ext == "webm" -> "video/webm"
            else -> "video/mp4"
        }
        val uri = saveToStore(f, "$title.$ext", mime, folder)
        val sub = job.optString("subUrl")
        if (sub.isNotEmpty()) runCatching {
            val t = File(f.parentFile, "s.vtt"); fetchTo(sub, t, id) {}
            saveToStore(t, "$title.vtt", "text/vtt", folder)
        }
        send(id, "done", 100, msg, uri.toString())
        nm.notify(2, Notification.Builder(this, "dl").setSmallIcon(R.drawable.ic_stat)
            .setContentTitle("Unduhan selesai").setContentText(title).setAutoCancel(true).build())
    }

    private fun saveToStore(src: File, name: String, mime: String, folder: String): Uri {
        val v = ContentValues().apply {
            put(MediaStore.MediaColumns.DISPLAY_NAME, name)
            put(MediaStore.MediaColumns.MIME_TYPE, mime)
            put(MediaStore.MediaColumns.RELATIVE_PATH, folder)
            put(MediaStore.MediaColumns.IS_PENDING, 1)
        }
        val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v) ?: throw IOException("Gagal menyimpan")
        contentResolver.openOutputStream(uri)!!.use { o -> src.inputStream().use { it.copyTo(o, 64 * 1024) } }
        v.clear(); v.put(MediaStore.MediaColumns.IS_PENDING, 0)
        contentResolver.update(uri, v, null, null)
        return uri
    }

    /** Unduh per-chunk (Range) supaya tidak kena throttle; fallback ke full-body bila server tidak mendukung Range. */
    private fun fetchTo(url: String, out: File, id: String, prog: (Float) -> Unit) {
        val chunk = 8L * 1024 * 1024
        var pos = 0L; var total = -1L
        FileOutputStream(out).use { os ->
            val buf = ByteArray(64 * 1024)
            while (true) {
                if (id in cancelled) throw IOException("Dibatalkan")
                val c = URL(url).openConnection() as HttpURLConnection
                c.connectTimeout = 15000; c.readTimeout = 30000
                c.setRequestProperty("User-Agent", UA)
                c.setRequestProperty("Range", "bytes=$pos-${pos + chunk - 1}")
                val code = c.responseCode
                if (code != 206 && code != 200) throw IOException("HTTP $code")
                if (code == 200) total = c.contentLengthLong
                else total = c.getHeaderField("Content-Range")?.substringAfter('/')?.toLongOrNull() ?: -1
                var n = 0L
                c.inputStream.use { ins ->
                    while (true) {
                        if (id in cancelled) throw IOException("Dibatalkan")
                        val r = ins.read(buf); if (r < 0) break
                        os.write(buf, 0, r); n += r
                        if (total > 0) prog(((if (code == 200) n else pos + n).toFloat() / total).coerceAtMost(1f))
                    }
                }
                pos += n
                if (code == 200 || n == 0L || (total > 0 && pos >= total)) break
            }
        }
    }
}
