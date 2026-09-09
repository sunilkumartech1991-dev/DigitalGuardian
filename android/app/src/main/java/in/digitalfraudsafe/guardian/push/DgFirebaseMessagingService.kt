package `in`.digitalfraudsafe.guardian.push

import android.util.Log
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage
import `in`.digitalfraudsafe.guardian.BuildConfig

class DgFirebaseMessagingService : FirebaseMessagingService() {
    override fun onNewToken(token: String) {
        Log.i(TAG, "FCM new token: ${token.take(12)}…")
        FirebaseBootstrap.registerToken(applicationContext, token)
    }

    override fun onMessageReceived(message: RemoteMessage) {
        val data = message.data
        val title = message.notification?.title ?: data["title"] ?: getString(
            `in`.digitalfraudsafe.guardian.R.string.family_alert_notification_title,
        )
        val body = message.notification?.body ?: data["body"]
            ?: getString(`in`.digitalfraudsafe.guardian.R.string.family_alert_notification_body)

        if (!BuildConfig.FIREBASE_ENABLED) {
            Log.i(TAG, "FCM message (firebase disabled): $title")
            return
        }

        FamilyNotificationHelper.show(applicationContext, title, body, data)
        Log.i(TAG, "FCM family alert shown: type=${data["type"]} check=${data["check_id"]}")
    }

    companion object {
        private const val TAG = "DgFcm"
    }
}
