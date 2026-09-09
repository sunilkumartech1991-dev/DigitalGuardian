package `in`.digitalfraudsafe.guardian.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

private val DgColorScheme = lightColorScheme(
    primary = DgBlue,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFDBEAFE),
    onPrimaryContainer = Color(0xFF1E3A8A),
    secondary = DgIndigo,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFE0E7FF),
    tertiary = DgViolet,
    background = DgBackground,
    surface = DgSurface,
    surfaceVariant = Color(0xFFF1F5F9),
    onBackground = DgNavy,
    onSurface = DgNavy,
    outline = DgBorder,
    outlineVariant = Color(0xFFCBD5E1),
    error = RiskCritical,
)

@Composable
fun DigitalGuardianTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = DgColorScheme,
        typography = DgTypography,
        content = content,
    )
}

private val DgTypography = androidx.compose.material3.Typography(
    headlineLarge = TextStyle(fontSize = 28.sp, fontWeight = FontWeight.Bold, color = DgNavy, letterSpacing = (-0.5).sp),
    headlineMedium = TextStyle(fontSize = 22.sp, fontWeight = FontWeight.Bold, color = DgNavy, letterSpacing = (-0.3).sp),
    titleLarge = TextStyle(fontSize = 20.sp, fontWeight = FontWeight.SemiBold, color = DgNavy),
    titleMedium = TextStyle(fontSize = 16.sp, fontWeight = FontWeight.SemiBold, color = DgNavy),
    bodyLarge = TextStyle(fontSize = 16.sp, color = DgNavy, lineHeight = 22.sp),
    bodyMedium = TextStyle(fontSize = 14.sp, color = DgNavy, lineHeight = 20.sp),
    bodySmall = TextStyle(fontSize = 12.sp, color = DgMuted, lineHeight = 16.sp),
    labelLarge = TextStyle(fontSize = 14.sp, fontWeight = FontWeight.SemiBold),
    labelMedium = TextStyle(fontSize = 11.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.8.sp),
)
