package dev.meemusic

import android.content.Intent
import android.net.Uri
import android.provider.Settings
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.Toast
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.MediaMetadata
import androidx.media3.common.Player
import androidx.media3.datasource.DefaultHttpDataSource
import androidx.media3.exoplayer.hls.HlsMediaSource
import androidx.media3.exoplayer.source.MediaSource
import androidx.media3.exoplayer.source.MergingMediaSource
import androidx.media3.exoplayer.source.ProgressiveMediaSource
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

class WebBridge(private val act: MainActivity, private val web: WebView) {
    private val df = DefaultHttpDataSource.Factory().setUserAgent(DownloadService.UA).setAllowCrossProtocolRedirects(true)

    init {
        DownloadService.emit = { o -> web.post { web.evaluateJavascript("window.__dl&&__dl($o)", null) } }
        App.player.addListener(object : Player.Listener {
            override fun onIsPlayingChanged(p: Boolean) { web.post { web.evaluateJavascript("window.__ps&&__ps($p)", null) } }
        })
    }

    /** HTTP GET lewat native (bebas CORS). Hasil dikirim ke window.__cb(id, ok, text). */
    @JavascriptInterface fun fetch(id: Int, url: String) {
        Thread {
            var ok = true
            val text = try {
                val c = URL(url).openConnection() as HttpURLConnection
                c.connectTimeout = 12000; c.readTimeout = 20000
                c.setRequestProperty("User-Agent", DownloadService.UA)
                if (c.responseCode !in 200..299) { ok = false; "HTTP ${c.responseCode}" }
                else c.inputStream.bufferedReader().use { it.readText() }
            } catch (e: Exception) { ok = false; e.message ?: "error" }
            web.post { web.evaluateJavascript("window.__cb($id,$ok,${JSONObject.quote(text)})", null) }
        }.start()
    }

    @JavascriptInterface fun play(json: String) {
        val o = JSONObject(json)
        act.runOnUiThread {
            val md = MediaMetadata.Builder().setTitle(o.optString("title")).setArtist(o.optString("artist"))
                .apply { o.optString("thumb").takeIf { it.isNotEmpty() }?.let { setArtworkUri(Uri.parse(it)) } }.build()
            fun item(u: String, meta: Boolean) = MediaItem.Builder().setUri(u).apply { if (meta) setMediaMetadata(md) }.build()
            val prog = ProgressiveMediaSource.Factory(df)
            val v = o.optString("videoUrl"); val a = o.optString("audioUrl"); val h = o.optString("hls")
            val src: MediaSource = when {
                h.isNotEmpty() -> HlsMediaSource.Factory(df).createMediaSource(item(h, true))
                v.isNotEmpty() && a.isNotEmpty() -> MergingMediaSource(prog.createMediaSource(item(v, true)), prog.createMediaSource(item(a, false)))
                v.isNotEmpty() -> prog.createMediaSource(item(v, true))
                else -> prog.createMediaSource(item(a, true))
            }
            App.player.setMediaSource(src); App.player.prepare(); App.player.playWhenReady = true
            act.startService(Intent(act, PlaybackService::class.java))
            act.setVideoDisabled(false)
        }
    }

    @JavascriptInterface fun setPlayerRect(x: Float, y: Float, w: Float, h: Float, show: Boolean) = act.runOnUiThread {
        val d = act.resources.displayMetrics.density
        act.rect = intArrayOf((x * d).toInt(), (y * d).toInt(), (w * d).toInt(), (h * d).toInt()); act.showPlayer = show
        act.layoutPlayer()
    }
    @JavascriptInterface fun toggle() = act.runOnUiThread { App.player.run { playWhenReady = !playWhenReady } }
    @JavascriptInterface fun stop() = act.runOnUiThread { App.player.stop(); App.player.clearMediaItems(); act.stopService(Intent(act, PlaybackService::class.java)) }
    @JavascriptInterface fun audioOnly(b: Boolean) = act.runOnUiThread { act.setVideoDisabled(b) }
    @JavascriptInterface fun enterPip() = act.runOnUiThread { act.enterPip() }

    @JavascriptInterface fun startDownload(json: String) {
        act.requestNotifPermission()
        act.startForegroundService(Intent(act, DownloadService::class.java).putExtra("job", json))
    }
    @JavascriptInterface fun cancel(id: String) { DownloadService.cancelled.add(id) }
    @JavascriptInterface fun openFile(uri: String) = act.runOnUiThread {
        val u = Uri.parse(uri); val t = act.contentResolver.getType(u) ?: "*/*"
        runCatching { act.startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(u, t).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)) }
            .onFailure { Toast.makeText(act, "Tidak ada aplikasi pemutar", Toast.LENGTH_SHORT).show() }
    }
    @JavascriptInterface fun share(text: String) = act.runOnUiThread {
        act.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), null))
    }
    @JavascriptInterface fun cast() = act.runOnUiThread {
        runCatching { act.startActivity(Intent(Settings.ACTION_CAST_SETTINGS)) }
            .onFailure { Toast.makeText(act, "Cast tidak tersedia di perangkat ini", Toast.LENGTH_SHORT).show() }
    }
}
