package `in`.digitalfraudsafe.guardian.ui.util

import androidx.annotation.StringRes
import androidx.compose.runtime.Composable
import androidx.compose.ui.res.stringResource
import `in`.digitalfraudsafe.guardian.R

@Composable
fun str(@StringRes id: Int): String = stringResource(id)

@Composable
fun toolString(key: String): String {
    @StringRes val res = when (key) {
        "tool_message" -> R.string.tool_message
        "tool_message_sub" -> R.string.tool_message_sub
        "tool_government" -> R.string.tool_government
        "tool_government_sub" -> R.string.tool_government_sub
        "badge_high_risk" -> R.string.badge_high_risk
        "tool_url" -> R.string.tool_url
        "tool_url_sub" -> R.string.tool_url_sub
        "tool_payment" -> R.string.tool_payment
        "tool_payment_sub" -> R.string.tool_payment_sub
        "tool_phone" -> R.string.tool_phone
        "tool_phone_sub" -> R.string.tool_phone_sub
        "tool_screenshot" -> R.string.tool_screenshot
        "tool_screenshot_sub" -> R.string.tool_screenshot_sub
        "tool_qr" -> R.string.tool_qr
        "tool_qr_sub" -> R.string.tool_qr_sub
        "badge_important" -> R.string.badge_important
        else -> R.string.app_name
    }
    return stringResource(res)
}
