package `in`.digitalfraudsafe.guardian.ui.theme

import androidx.compose.ui.graphics.Color

val DgNavy = Color(0xFF0F172A)
val DgBlue = Color(0xFF2563EB)
val DgBlueDark = Color(0xFF1D4ED8)
val DgIndigo = Color(0xFF4F46E5)
val DgViolet = Color(0xFF7C3AED)
val DgPink = Color(0xFFEC4899)
val DgTeal = Color(0xFF0D9488)
val DgSurface = Color(0xFFFFFFFF)
val DgBackground = Color(0xFFF0F4FF)
val DgMuted = Color(0xFF64748B)
val DgBorder = Color(0xFFE2E8F0)

val DgGradientStart = Color(0xFF1E3A8A)
val DgGradientMid = Color(0xFF4F46E5)
val DgGradientEnd = Color(0xFF7C3AED)

val RiskLow = Color(0xFF10B981)
val RiskSuspicious = Color(0xFFF59E0B)
val RiskHigh = Color(0xFFF97316)
val RiskCritical = Color(0xFFEF4444)
val ScamRed = Color(0xFFDC2626)
val ScamRedDark = Color(0xFF991B1B)

fun riskColor(level: String): Color = when (level.lowercase()) {
    "low" -> RiskLow
    "suspicious" -> RiskSuspicious
    "high" -> RiskHigh
    "critical" -> RiskCritical
    else -> DgNavy
}

fun riskLabel(level: String): String = when (level.lowercase()) {
    "low" -> "Low risk"
    "suspicious" -> "Suspicious"
    "high" -> "High risk"
    "critical" -> "Critical risk"
    else -> level.replaceFirstChar { it.uppercase() }
}
