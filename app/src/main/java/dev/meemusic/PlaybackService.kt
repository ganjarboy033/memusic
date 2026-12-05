package dev.meemusic

import androidx.media3.session.MediaSession
import androidx.media3.session.MediaSessionService

/** Menjaga audio tetap jalan saat layar mati / app di background + notifikasi media (MediaSession). */
class PlaybackService : MediaSessionService() {
    private var session: MediaSession? = null
    override fun onCreate() {
        super.onCreate()
        session = MediaSession.Builder(this, App.player).build()
    }
    override fun onGetSession(controllerInfo: MediaSession.ControllerInfo) = session
    override fun onTaskRemoved(rootIntent: android.content.Intent?) {
        if (!App.player.playWhenReady) stopSelf()
    }
    override fun onDestroy() { session?.release(); session = null; super.onDestroy() }
}
