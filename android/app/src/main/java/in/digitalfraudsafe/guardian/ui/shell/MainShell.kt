package `in`.digitalfraudsafe.guardian.ui.shell

import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.History
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.domain.CheckKind
import `in`.digitalfraudsafe.guardian.ui.history.HistoryScreen
import `in`.digitalfraudsafe.guardian.ui.components.AiMeshBackground
import `in`.digitalfraudsafe.guardian.ui.home.HomeScreen
import `in`.digitalfraudsafe.guardian.ui.profile.ProfileScreen
import `in`.digitalfraudsafe.guardian.ui.theme.DgBlue
import `in`.digitalfraudsafe.guardian.ui.theme.DgIndigo
import `in`.digitalfraudsafe.guardian.ui.theme.DgMuted

sealed class MainTab(val route: String) {
    data object Home : MainTab("tab_home")
    data object History : MainTab("tab_history")
    data object Profile : MainTab("tab_profile")
}

@Composable
fun MainShell(
    phone: String?,
    onOpenCheck: (CheckKind, String?) -> Unit,
    onOpenResult: (String) -> Unit,
    onScamMode: () -> Unit,
    onOpenFamily: () -> Unit,
    onLogout: () -> Unit,
    onLocaleChange: (String) -> Unit,
) {
    val navController = rememberNavController()
    val backStack by navController.currentBackStackEntryAsState()
    val current = backStack?.destination?.route

    Scaffold(
        containerColor = Color.Transparent,
        bottomBar = {
            NavigationBar(
                modifier = Modifier.shadow(12.dp, RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp)),
                containerColor = Color.White.copy(alpha = 0.96f),
                tonalElevation = 0.dp,
            ) {
                NavigationBarItem(
                    selected = current == MainTab.Home.route,
                    onClick = {
                        navController.navigate(MainTab.Home.route) {
                            popUpTo(navController.graph.findStartDestination().id) { saveState = true }
                            launchSingleTop = true
                            restoreState = true
                        }
                    },
                    icon = { Icon(Icons.Outlined.Home, contentDescription = null) },
                    label = { Text(stringResource(R.string.home)) },
                    colors = navItemColors(current == MainTab.Home.route),
                )
                NavigationBarItem(
                    selected = current == MainTab.History.route,
                    onClick = {
                        navController.navigate(MainTab.History.route) {
                            popUpTo(navController.graph.findStartDestination().id) { saveState = true }
                            launchSingleTop = true
                            restoreState = true
                        }
                    },
                    icon = { Icon(Icons.Outlined.History, contentDescription = null) },
                    label = { Text(stringResource(R.string.history)) },
                    colors = navItemColors(current == MainTab.History.route),
                )
                NavigationBarItem(
                    selected = current == MainTab.Profile.route,
                    onClick = {
                        navController.navigate(MainTab.Profile.route) {
                            popUpTo(navController.graph.findStartDestination().id) { saveState = true }
                            launchSingleTop = true
                            restoreState = true
                        }
                    },
                    icon = { Icon(Icons.Outlined.Person, contentDescription = null) },
                    label = { Text(stringResource(R.string.profile)) },
                    colors = navItemColors(current == MainTab.Profile.route),
                )
            }
        },
    ) { padding ->
        AiMeshBackground(modifier = Modifier.padding(padding).fillMaxSize()) {
            NavHost(
                navController = navController,
                startDestination = MainTab.Home.route,
                modifier = Modifier.fillMaxSize(),
            ) {
                composable(MainTab.Home.route) {
                    HomeScreen(
                        onOpenCheck = onOpenCheck,
                        onOpenResult = onOpenResult,
                        onScamMode = onScamMode,
                    )
                }
                composable(MainTab.History.route) {
                    HistoryScreen(onOpenResult = onOpenResult)
                }
                composable(MainTab.Profile.route) {
                    ProfileScreen(
                        phone = phone,
                        onLogout = onLogout,
                        onLocaleChange = onLocaleChange,
                        onAccountDeleted = onLogout,
                        onOpenFamily = onOpenFamily,
                    )
                }
            }
        }
    }
}

@Composable
private fun navItemColors(selected: Boolean) = NavigationBarItemDefaults.colors(
    selectedIconColor = DgBlue,
    selectedTextColor = DgIndigo,
    unselectedIconColor = DgMuted,
    unselectedTextColor = DgMuted,
    indicatorColor = DgBlue.copy(alpha = 0.12f),
)
