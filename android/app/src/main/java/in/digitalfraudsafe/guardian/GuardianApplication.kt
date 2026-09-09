package `in`.digitalfraudsafe.guardian

import android.app.Application
import android.util.Log
import `in`.digitalfraudsafe.guardian.push.FirebaseBootstrap

class GuardianApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        FirebaseBootstrap.init(this)
        Log.i(TAG, "Digital Guardian started (firebase=${BuildConfig.FIREBASE_ENABLED})")
    }

    companion object {
        private const val TAG = "DigitalGuardian"
    }
}
