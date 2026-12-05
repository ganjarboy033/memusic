package dev.meemusic

import android.media.MediaCodec
import android.media.MediaExtractor
import android.media.MediaFormat
import android.media.MediaMuxer
import java.io.File
import java.nio.ByteBuffer

/** Gabung video-only + audio-only tanpa ffmpeg, memakai MediaMuxer bawaan Android. */
object Muxer {
    private fun track(e: MediaExtractor, prefix: String): Int {
        for (i in 0 until e.trackCount) {
            if (e.getTrackFormat(i).getString(MediaFormat.KEY_MIME)?.startsWith(prefix) == true) return i
        }
        throw IllegalStateException("Track $prefix tidak ditemukan")
    }

    fun mux(video: File, audio: File, out: File, webm: Boolean) {
        val ev = MediaExtractor().apply { setDataSource(video.absolutePath) }
        val ea = MediaExtractor().apply { setDataSource(audio.absolutePath) }
        val vt = track(ev, "video/"); val at = track(ea, "audio/")
        ev.selectTrack(vt); ea.selectTrack(at)
        val m = MediaMuxer(out.absolutePath,
            if (webm) MediaMuxer.OutputFormat.MUXER_OUTPUT_WEBM else MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4)
        val mv = m.addTrack(ev.getTrackFormat(vt))
        val ma = m.addTrack(ea.getTrackFormat(at))
        m.start()
        val buf = ByteBuffer.allocate(2 * 1024 * 1024)
        val info = MediaCodec.BufferInfo()
        try {
            // interleave berdasarkan timestamp supaya file bisa diputar/seek dengan baik
            while (true) {
                val tv = ev.sampleTime; val ta = ea.sampleTime
                if (tv < 0 && ta < 0) break
                val useV = ta < 0 || (tv in 0..ta)
                val e = if (useV) ev else ea
                val n = e.readSampleData(buf, 0)
                if (n < 0) { e.advance(); continue }
                info.set(0, n, e.sampleTime,
                    if (e.sampleFlags and MediaExtractor.SAMPLE_FLAG_SYNC != 0) MediaCodec.BUFFER_FLAG_KEY_FRAME else 0)
                m.writeSampleData(if (useV) mv else ma, buf, info)
                e.advance()
            }
            m.stop()
        } finally {
            runCatching { m.release() }; ev.release(); ea.release()
        }
    }
}
