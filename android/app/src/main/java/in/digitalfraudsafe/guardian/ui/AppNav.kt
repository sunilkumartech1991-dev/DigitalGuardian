package `in`.digitalfraudsafe.guardian.ui

import android.net.Uri
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.platform.LocalContext
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import `in`.digitalfraudsafe.guardian.data.prefs.AppPreferences
import `in`.digitalfraudsafe.guardian.data.repository.AuthRepository
import `in`.digitalfraudsafe.guardian.domain.CheckKind
import `in`.digitalfraudsafe.guardian.ui.family.FamilyConsentScreen
import `in`.digitalfraudsafe.guardian.ui.family.FamilyScreen
import `in`.digitalfraudsafe.guardian.ui.check.CheckScreen
import `in`.digitalfraudsafe.guardian.ui.check.QrScanScreen
import `in`.digitalfraudsafe.guardian.ui.check.ScreenshotCheckScreen
import `in`.digitalfraudsafe.guardian.ui.login.LoginScreen
import `in`.digitalfraudsafe.guardian.ui.onboarding.OnboardingScreen
import `in`.digitalfraudsafe.guardian.ui.result.ResultScreen
import `in`.digitalfraudsafe.guardian.ui.scam.ScamModeScreen
import `in`.digitalfraudsafe.guardian.ui.shell.MainShell
import kotlinx.coroutines.launch

@Composable
fun DigitalGuardianApp(
    sharedText: String? = null,
    pendingInviteToken: String? = null,
    pendingCheckId: String? = null,
    onDeepLinkConsumed: () -> Unit = {},
    onLocaleChange: (String) -> Unit = {},
) {
    val context = LocalContext.current
    val auth = AuthRepository(context)
    val prefs = AppPreferences(context)
    val navController = rememberNavController()
    val scope = rememberCoroutineScope()

    val start = when {
        !prefs.isOnboardingCompleteSync() -> "onboarding"
        !auth.isLoggedIn() -> "login"
        else -> "main"
    }

    val pendingShare = sharedText?.trim()?.takeIf { it.isNotEmpty() }

    NavHost(navController = navController, startDestination = start) {
        composable("onboarding") {
            OnboardingScreen(
                onComplete = {
                    scope.launch {
                        prefs.setOnboardingComplete()
                        navController.navigate(if (auth.isLoggedIn()) "main" else "login") {
                            popUpTo("onboarding") { inclusive = true }
                        }
                    }
                },
            )
        }
        composable("login") {
            LoginScreen(
                onLoggedIn = {
                    val dest = if (pendingShare != null) inferCheckRoute(pendingShare) else "main"
                    navController.navigate(dest) {
                        popUpTo("login") { inclusive = true }
                    }
                },
            )
        }
        composable("main") {
            MainShell(
                phone = auth.loggedInPhone()?.removePrefix("+91"),
                onOpenCheck = { kind, prefill -> navController.navigate(routeForKind(kind, prefill)) },
                onOpenResult = { id -> navController.navigate("result/$id") },
                onScamMode = { navController.navigate("scam") },
                onOpenFamily = { navController.navigate("family") },
                onLogout = {
                    auth.logout()
                    navController.navigate("login") {
                        popUpTo(0) { inclusive = true }
                    }
                },
                onLocaleChange = onLocaleChange,
            )
        }
        composable("check/screenshot") {
            ScreenshotCheckScreen(
                onResult = { id -> navController.navigate("result/$id") },
                onBack = { navController.popBackStack() },
            )
        }
        composable("check/qr") {
            QrScanScreen(
                onResult = { id -> navController.navigate("result/$id") },
                onBack = { navController.popBackStack() },
            )
        }
        composable(
            route = "check/{kind}?prefill={prefill}",
            arguments = listOf(
                navArgument("kind") { type = NavType.StringType },
                navArgument("prefill") { type = NavType.StringType; defaultValue = "" },
            ),
        ) { entry ->
            val kind = parseKind(entry.arguments?.getString("kind"))
            val prefill = entry.arguments?.getString("prefill").orEmpty().let(Uri::decode)
            CheckScreen(
                kind = kind,
                prefill = prefill.ifBlank { null },
                onResult = { id -> navController.navigate("result/$id") },
                onBack = { navController.popBackStack() },
            )
        }
        composable(
            route = "result/{checkId}",
            arguments = listOf(navArgument("checkId") { type = NavType.StringType }),
        ) { entry ->
            val checkId = entry.arguments?.getString("checkId") ?: return@composable
            ResultScreen(
                checkId = checkId,
                onBack = {
                    navController.navigate("main") {
                        popUpTo("main") { inclusive = false }
                        launchSingleTop = true
                    }
                },
                onScamMode = { navController.navigate("scam") },
            )
        }
        composable("scam") {
            ScamModeScreen(
                onCheckMessage = { navController.navigate(routeForKind(CheckKind.Message, null)) },
                onExit = { navController.popBackStack() },
            )
        }
        composable("family") {
            FamilyScreen(
                onBack = { navController.popBackStack() },
                onOpenConsent = { navController.navigate("family/consent") },
            )
        }
        composable("family/consent") {
            FamilyConsentScreen(
                initialToken = null,
                onBack = { navController.popBackStack() },
                onAccepted = { navController.popBackStack("family", inclusive = false) },
            )
        }
        composable(
            route = "family/consent/{token}",
            arguments = listOf(
                navArgument("token") {
                    type = NavType.StringType
                },
            ),
        ) { entry ->
            val token = entry.arguments?.getString("token").orEmpty().ifBlank { null }
            FamilyConsentScreen(
                initialToken = token,
                onBack = { navController.popBackStack() },
                onAccepted = { navController.popBackStack("family", inclusive = false) },
            )
        }
    }

    LaunchedEffect(pendingInviteToken, auth.isLoggedIn()) {
        if (!pendingInviteToken.isNullOrBlank() && auth.isLoggedIn()) {
            val encoded = Uri.encode(pendingInviteToken)
            navController.navigate("family/consent/$encoded") {
                launchSingleTop = true
            }
            onDeepLinkConsumed()
        }
    }

    LaunchedEffect(pendingCheckId, auth.isLoggedIn()) {
        if (!pendingCheckId.isNullOrBlank() && auth.isLoggedIn()) {
            navController.navigate("result/$pendingCheckId") {
                launchSingleTop = true
            }
            onDeepLinkConsumed()
        }
    }

    if (auth.isLoggedIn() && pendingShare != null && start == "main") {
        LaunchedEffect(pendingShare) {
            navController.navigate(inferCheckRoute(pendingShare))
        }
    }
}

private fun parseKind(raw: String?): CheckKind = when (raw?.lowercase()) {
    "url" -> CheckKind.Url
    "payment" -> CheckKind.Payment
    "phone" -> CheckKind.Phone
    "qr" -> CheckKind.Qr
    "screenshot" -> CheckKind.Screenshot
    "government", "governmentnotice", "government-notice" -> CheckKind.GovernmentNotice
    else -> CheckKind.Message
}

private fun routeForKind(kind: CheckKind, prefill: String?): String = when (kind) {
    CheckKind.Screenshot -> "check/screenshot"
    CheckKind.Qr -> "check/qr"
    else -> {
        val encoded = Uri.encode(prefill.orEmpty())
        "check/${kind.name.lowercase()}?prefill=$encoded"
    }
}

private fun checkRoute(kind: CheckKind, prefill: String?): String = routeForKind(kind, prefill)

private fun inferCheckRoute(text: String): String {
    val trimmed = text.trim()
    val kind = when {
        trimmed.startsWith("http://", ignoreCase = true) ||
            trimmed.startsWith("https://", ignoreCase = true) -> CheckKind.Url
        trimmed.contains("@") && !trimmed.contains(" ") -> CheckKind.Payment
        trimmed.all { it.isDigit() || it == '+' || it == ' ' || it == '-' } && trimmed.any { it.isDigit() } ->
            CheckKind.Phone
        else -> CheckKind.Message
    }
    return routeForKind(kind, trimmed)
}
