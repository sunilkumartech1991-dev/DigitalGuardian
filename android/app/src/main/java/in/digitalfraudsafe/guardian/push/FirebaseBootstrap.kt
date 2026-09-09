package `in`.digitalfraudsafe.guardian.push

import android.content.Context
import android.util.Log
import com.google.firebase.crashlytics.FirebaseCrashlytics
import com.google.firebase.messaging.FirebaseMessaging
import `in`.digitalfraudsafe.guardian.BuildConfig
import `in`.digitalfraudsafe.guardian.data.api.ApiClient
import `in`.digitalfraudsafe.guardian.data.api.FcmTokenRequest
import `in`.digitalfraudsafe.guardian.data.auth.TokenStore
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch

object FirebaseBootstrap {
    private const val TAG = "FirebaseBootstrap"
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    fun init(context: Context) {
        if (!BuildConfig.FIREBASE_ENABLED) {
            Log.i(TAG, "Firebase disabled — add android/app/google-services.json then rebuild")
            return
        }

        val crashlytics = FirebaseCrashlytics.getInstance()
        crashlytics.setCustomKey("version_name", BuildConfig.VERSION_NAME)
        crashlytics.setCustomKey("version_code", BuildConfig.VERSION_CODE)
        crashlytics.setCustomKey("api_base", BuildConfig.API_BASE_URL)
        crashlytics.log("App started")

        FirebaseMessaging.getInstance().token.addOnCompleteListener { task ->
            if (!task.isSuccessful) {
                Log.w(TAG, "FCM token fetch failed", task.exception)
                crashlytics.recordException(task.exception ?: Exception("FCM token failed"))
                return@addOnCompleteListener
            }
            val token = task.result ?: return@addOnCompleteListener
            Log.i(TAG, "FCM token: ${token.take(12)}…")
            uploadTokenIfLoggedIn(context.applicationContext, token)
        }
    }

    /** Called from FCM service when token rotates. */
    fun registerToken(context: Context, token: String) {
        uploadTokenIfLoggedIn(context.applicationContext, token)
    }

    private fun uploadTokenIfLoggedIn(context: Context, token: String) {
        val tokenStore = TokenStore(context)
        if (tokenStore.getAccessToken().isNullOrBlank()) return

        scope.launch {
            try {
                ApiClient.get(context).registerFcmToken(FcmTokenRequest(token))
                Log.i(TAG, "FCM token registered with backend")
            } catch (e: Exception) {
                Log.w(TAG, "FCM token upload failed (will retry on next login)", e)
            }
        }
    }

    /** Call after OTP login so token is stored server-side. */
    fun syncFcmTokenAfterLogin(context: Context) {
        if (!BuildConfig.FIREBASE_ENABLED) return
        FirebaseMessaging.getInstance().token.addOnCompleteListener { task ->
            if (task.isSuccessful) {
                task.result?.let { uploadTokenIfLoggedIn(context.applicationContext, it) }
            }
        }
    }
}
