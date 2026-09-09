package `in`.digitalfraudsafe.guardian

import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.net.Uri
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.mutableStateOf
import androidx.compose.ui.Modifier
import androidx.core.content.ContextCompat
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import `in`.digitalfraudsafe.guardian.data.prefs.AppPreferences
import `in`.digitalfraudsafe.guardian.ui.DigitalGuardianApp
import `in`.digitalfraudsafe.guardian.ui.theme.DgBackground
import `in`.digitalfraudsafe.guardian.ui.theme.DigitalGuardianTheme
import `in`.digitalfraudsafe.guardian.util.DeepLinkParser
import java.util.Locale

class MainActivity : ComponentActivity() {
    private val sharedTextState = mutableStateOf<String?>(null)
    private val inviteTokenState = mutableStateOf<String?>(null)
    private val checkIdState = mutableStateOf<String?>(null)

    private val notificationPermissionLauncher =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { /* optional */ }

    override fun attachBaseContext(newBase: Context) {
        val prefs = AppPreferences(newBase)
        val tag = prefs.getLocaleTagSync()
        val locale = if (tag == "hi") Locale.forLanguageTag("hi") else Locale.ENGLISH
        val config = Configuration(newBase.resources.configuration)
        config.setLocale(locale)
        super.attachBaseContext(newBase.createConfigurationContext(config))
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        requestNotificationPermissionIfNeeded()
        applyIncomingIntent(intent)
        render()
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        applyIncomingIntent(intent)
    }

    fun restartForLocale(tag: String) {
        val prefs = AppPreferences(this)
        kotlinx.coroutines.runBlocking { prefs.setLocaleTag(tag) }
        recreate()
    }

    private fun render() {
        setContent {
            DigitalGuardianTheme {
                Surface(modifier = Modifier.fillMaxSize(), color = DgBackground) {
                    DigitalGuardianApp(
                        sharedText = sharedTextState.value,
                        pendingInviteToken = inviteTokenState.value,
                        pendingCheckId = checkIdState.value,
                        onDeepLinkConsumed = {
                            inviteTokenState.value = null
                            checkIdState.value = null
                        },
                        onLocaleChange = { tag -> restartForLocale(tag) },
                    )
                }
            }
        }
    }

    private fun applyIncomingIntent(intent: Intent?) {
        sharedTextState.value = extractSharedText(intent)
        inviteTokenState.value = DeepLinkParser.inviteToken(intent?.data)
        checkIdState.value = intent?.getStringExtra(EXTRA_CHECK_ID)?.takeIf { it.isNotBlank() }
    }

    private fun extractSharedText(intent: Intent?): String? {
        if (intent?.action != Intent.ACTION_SEND || intent.type != "text/plain") return null
        return intent.getStringExtra(Intent.EXTRA_TEXT)
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return
        if (ContextCompat.checkSelfPermission(this, android.Manifest.permission.POST_NOTIFICATIONS)
            == android.content.pm.PackageManager.PERMISSION_GRANTED
        ) {
            return
        }
        notificationPermissionLauncher.launch(android.Manifest.permission.POST_NOTIFICATIONS)
    }

    companion object {
        const val EXTRA_CHECK_ID = "check_id"
        const val EXTRA_NOTIFICATION_TYPE = "notification_type"
    }
}
