package `in`.digitalfraudsafe.guardian.push

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import `in`.digitalfraudsafe.guardian.MainActivity
import `in`.digitalfraudsafe.guardian.R

object FamilyNotificationHelper {
    const val CHANNEL_ID = "family_alerts"
    private const val CHANNEL_NAME = "Family alerts"
    private var channelReady = false

    fun show(context: Context, title: String, body: String, data: Map<String, String>) {
        ensureChannel(context)
        val checkId = data["check_id"]
        val intent = Intent(context, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
            putExtra(MainActivity.EXTRA_NOTIFICATION_TYPE, data["type"] ?: "family_alert")
            if (!checkId.isNullOrBlank()) {
                putExtra(MainActivity.EXTRA_CHECK_ID, checkId)
            }
        }
        val pending = PendingIntent.getActivity(
            context,
            checkId?.hashCode() ?: title.hashCode(),
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_notify)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setAutoCancel(true)
            .setContentIntent(pending)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .build()
        NotificationManagerCompat.from(context).notify(checkId?.hashCode() ?: title.hashCode(), notification)
    }

    private fun ensureChannel(context: Context) {
        if (channelReady || Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            channelReady = true
            return
        }
        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val channel = NotificationChannel(
            CHANNEL_ID,
            CHANNEL_NAME,
            NotificationManager.IMPORTANCE_HIGH,
        ).apply {
            description = "Alerts when a family member runs a high-risk scam check"
        }
        manager.createNotificationChannel(channel)
        channelReady = true
    }
}
