package dev.meemusic

import android.Manifest
import android.app.Activity
import android.app.PictureInPictureParams
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Color
import android.graphics.PixelFormat
import android.os.Build
import android.os.Bundle
import android.util.Rational
import android.view.Gravity
import android.view.View
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.media3.common.C
import androidx.media3.ui.PlayerView

class MainActivity : Activity() {
    private lateinit var web: WebView
    private lateinit var pv: PlayerView
    private lateinit var root: FrameLayout
    var rect = intArrayOf(0, 0, 0, 0)
    var showPlayer = false
    private var pending: String? = null
    private var pageReady = false

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        window.setFormat(PixelFormat.RGBA_8888)        // 32-bit window -> kurangi color banding
        window.setBackgroundDrawable(android.graphics.drawable.ColorDrawable(Color.parseColor("#0F0F0F")))
        root = FrameLayout(this)
        web = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#0F0F0F"))
            settings.apply {
                javaScriptEnabled = true; domStorageEnabled = true
                mediaPlaybackRequiresUserGesture = false
                cacheMode = WebSettings.LOAD_DEFAULT
                allowFileAccess = true
            }
            webChromeClient = WebChromeClient()
            webViewClient = object : WebViewClient() {
                override fun onPageFinished(v: WebView, url: String) { pageReady = true; flushPending() }
            }
            addJavascriptInterface(WebBridge(this@MainActivity, this), "Android")
        }
        pv = PlayerView(this).apply {
            player = App.player; visibility = View.GONE; setShutterBackgroundColor(Color.BLACK)
        }
        root.addView(web, FrameLayout.LayoutParams(-1, -1))
        root.addView(pv, FrameLayout.LayoutParams(0, 0))
        setContentView(root)
        web.loadUrl("file:///android_asset/www/index.html")
        handle(intent)
    }

    override fun onNewIntent(i: Intent) { super.onNewIntent(i); handle(i) }

    private fun handle(i: Intent?) {
        val t = i?.getStringExtra(Intent.EXTRA_TEXT) ?: i?.data?.toString() ?: return
        val id = Regex("""(?:v=|youtu\.be/|shorts/)([A-Za-z0-9_-]{11})""").find(t)?.groupValues?.get(1) ?: return
        pending = id; flushPending()
    }
    private fun flushPending() {
        val id = pending ?: return
        if (pageReady) { web.evaluateJavascript("window.__open&&__open('$id')", null); pending = null }
    }

    fun layoutPlayer() {
        val lp = FrameLayout.LayoutParams(rect[2], rect[3]).apply { gravity = Gravity.TOP or Gravity.START; leftMargin = rect[0]; topMargin = rect[1] }
        pv.layoutParams = lp
        pv.visibility = if (showPlayer && rect[2] > 0) View.VISIBLE else View.GONE
    }

    fun setVideoDisabled(disabled: Boolean) {
        val p = App.player
        p.trackSelectionParameters = p.trackSelectionParameters.buildUpon().setTrackTypeDisabled(C.TRACK_TYPE_VIDEO, disabled).build()
    }

    fun enterPip() {
        if (Build.VERSION.SDK_INT >= 26 && packageManager.hasSystemFeature("android.software.picture_in_picture"))
            enterPictureInPictureMode(PictureInPictureParams.Builder().setAspectRatio(Rational(16, 9)).build())
    }

    fun requestNotifPermission() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != 0)
            requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 1)
    }

    override fun onUserLeaveHint() {
        if (showPlayer && App.player.isPlaying) enterPip()
    }

    override fun onPictureInPictureModeChanged(inPip: Boolean, c: Configuration) {
        super.onPictureInPictureModeChanged(inPip, c)
        if (inPip) {
            web.visibility = View.GONE; pv.useController = false
            pv.layoutParams = FrameLayout.LayoutParams(-1, -1); pv.visibility = View.VISIBLE
        } else {
            web.visibility = View.VISIBLE; pv.useController = true
            web.evaluateJavascript("window.placeSlot&&placeSlot()", null)
        }
    }

    // Layar mati / app di background: matikan decoder video, audio lanjut lewat PlaybackService
    override fun onStop() { super.onStop(); if (!isInPictureInPictureMode) setVideoDisabled(true) }
    override fun onStart() { super.onStart(); setVideoDisabled(false) }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        web.evaluateJavascript("window.__back?__back():false") { r -> if (r != "true") moveTaskToBack(true) }
    }
}
