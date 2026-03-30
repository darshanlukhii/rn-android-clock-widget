package com.widgetdemo

import android.appwidget.AppWidgetManager
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent

class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            // Only restart alarm if widget is actually on the home screen
            val widgetManager = AppWidgetManager.getInstance(context)
            val ids = widgetManager.getAppWidgetIds(
                ComponentName(context, LiveClockProvider::class.java)
            )
            if (ids.isNotEmpty()) {
                LiveClockProvider.scheduleNextMinuteAlarm(context)
            }
        }
    }
}