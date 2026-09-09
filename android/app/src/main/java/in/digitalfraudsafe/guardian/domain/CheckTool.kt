package `in`.digitalfraudsafe.guardian.domain

import androidx.compose.ui.graphics.Color

enum class CheckKind(val apiType: String, val categoryHint: String) {
    Message("message", "whatsapp_sms"),
    GovernmentNotice("message", "government_impersonation"),
    Url("url", "general"),
    Payment("payment", "upi_payment"),
    Phone("phone", "general"),
    Screenshot("screenshot", "general"),
    Qr("qr", "general"),
}

data class CheckTool(
    val kind: CheckKind,
    val titleKey: String,
    val subtitleKey: String,
    val emoji: String,
    val gradientStart: Color,
    val gradientEnd: Color,
    val badgeKey: String? = null,
)

val coreCheckTools = listOf(
    CheckTool(
        kind = CheckKind.Message,
        titleKey = "tool_message",
        subtitleKey = "tool_message_sub",
        emoji = "💬",
        gradientStart = Color(0xFF3B82F6),
        gradientEnd = Color(0xFF4F46E5),
    ),
    CheckTool(
        kind = CheckKind.Message,
        titleKey = "tool_whatsapp",
        subtitleKey = "tool_whatsapp_sub",
        emoji = "📱",
        gradientStart = Color(0xFF22C55E),
        gradientEnd = Color(0xFF16A34A),
    ),
    CheckTool(
        kind = CheckKind.GovernmentNotice,
        titleKey = "tool_government",
        subtitleKey = "tool_government_sub",
        emoji = "🏛️",
        gradientStart = Color(0xFFEF4444),
        gradientEnd = Color(0xFFE11D48),
        badgeKey = "badge_high_risk",
    ),
    CheckTool(
        kind = CheckKind.Url,
        titleKey = "tool_url",
        subtitleKey = "tool_url_sub",
        emoji = "🔗",
        gradientStart = Color(0xFF06B6D4),
        gradientEnd = Color(0xFF2563EB),
    ),
    CheckTool(
        kind = CheckKind.Payment,
        titleKey = "tool_payment",
        subtitleKey = "tool_payment_sub",
        emoji = "💰",
        gradientStart = Color(0xFFF59E0B),
        gradientEnd = Color(0xFFEA580C),
        badgeKey = "badge_important",
    ),
    CheckTool(
        kind = CheckKind.Phone,
        titleKey = "tool_phone",
        subtitleKey = "tool_phone_sub",
        emoji = "📞",
        gradientStart = Color(0xFF8B5CF6),
        gradientEnd = Color(0xFF9333EA),
    ),
    CheckTool(
        kind = CheckKind.Screenshot,
        titleKey = "tool_screenshot",
        subtitleKey = "tool_screenshot_sub",
        emoji = "📸",
        gradientStart = Color(0xFFEC4899),
        gradientEnd = Color(0xFFF43F5E),
    ),
    CheckTool(
        kind = CheckKind.Qr,
        titleKey = "tool_qr",
        subtitleKey = "tool_qr_sub",
        emoji = "📷",
        gradientStart = Color(0xFF14B8A6),
        gradientEnd = Color(0xFF0891B2),
    ),
)

/** Home grid — 8 tools in a balanced 4×2 layout */
val homeSafetyTools: List<CheckTool> = coreCheckTools

fun toolForKind(kind: CheckKind): CheckTool =
    coreCheckTools.first { it.kind == kind }
