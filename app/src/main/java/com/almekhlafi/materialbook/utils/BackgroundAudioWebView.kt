package com.almekhlafi.materialbook.utils

import android.content.Context
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebView

/**
 * A WebView that can pretend its window never hides. Chromium pauses media when the window is
 * hidden (screen off), so while [keepAlive] is set the hidden notification is swallowed and the
 * reel keeps playing. The reel viewer's audio button sets it through [Bridge].
 */
class BackgroundAudioWebView(context: Context) : WebView(context) {
    @Volatile var keepAlive = false

    private val holdReleaseHandler = android.os.Handler(android.os.Looper.getMainLooper())

    // Android receives UP/CANCEL even when a website capture handler swallows DOM release.
    override fun dispatchTouchEvent(event: android.view.MotionEvent): Boolean {
        val terminal = event.actionMasked == android.view.MotionEvent.ACTION_UP ||
            event.actionMasked == android.view.MotionEvent.ACTION_CANCEL
        return try { super.dispatchTouchEvent(event) } finally {
            if (terminal) holdReleaseHandler.post { runCatching { evaluateJavascript("window.__mbReleaseHeldOnly?.();", null) } }
        }
    }


    override fun onWindowVisibilityChanged(visibility: Int) {
        super.onWindowVisibilityChanged(if (keepAlive) View.VISIBLE else visibility)
    }

    inner class Bridge {
        @JavascriptInterface
        fun set(on: Boolean) {
            keepAlive = on
        }
    }
}
