package `in`.digitalfraudsafe.guardian.ui.scam

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.components.DgSecondaryButton
import `in`.digitalfraudsafe.guardian.ui.theme.ScamRed
import `in`.digitalfraudsafe.guardian.ui.theme.ScamRedDark

private val stopItems = listOf(
    "Transfer money",
    "Share OTP or PIN",
    "Share your screen",
    "Install AnyDesk / TeamViewer / QuickSupport",
    "Follow their instructions",
)

@Composable
fun ScamModeScreen(
    onCheckMessage: () -> Unit,
    onExit: () -> Unit,
) {
    val context = LocalContext.current

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(ScamRedDark)
            .verticalScroll(rememberScrollState())
            .padding(24.dp),
    ) {
        Text("🚨 STOP", color = Color.White, fontSize = 40.sp, fontWeight = FontWeight.Black)
        Text(
            "You may be in a scam. Take a breath.",
            color = Color.White.copy(alpha = 0.95f),
            style = MaterialTheme.typography.titleLarge,
            modifier = Modifier.padding(top = 8.dp),
        )

        Spacer(Modifier.height(16.dp))
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(ScamRed.copy(alpha = 0.35f), RoundedCornerShape(14.dp))
                .padding(14.dp),
        ) {
            Text(
                stringResource(R.string.scam_mode_digital_arrest_title),
                color = Color.White,
                fontWeight = FontWeight.Bold,
                style = MaterialTheme.typography.titleMedium,
            )
            Text(
                stringResource(R.string.scam_mode_digital_arrest_body),
                color = Color.White.copy(alpha = 0.9f),
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(top = 6.dp),
            )
            Text(
                stringResource(R.string.scam_mode_remote_access),
                color = Color.White.copy(alpha = 0.85f),
                style = MaterialTheme.typography.bodySmall,
                modifier = Modifier.padding(top = 8.dp),
            )
        }

        Text("Do NOT:", color = Color.White, fontWeight = FontWeight.Bold, modifier = Modifier.padding(top = 24.dp))
        stopItems.forEach { item ->
            Text("✕  $item", color = Color.White, modifier = Modifier.padding(top = 10.dp), fontSize = 18.sp)
        }

        Spacer(Modifier.height(24.dp))
        Text(
            stringResource(R.string.scam_mode_get_help),
            color = Color.White,
            fontWeight = FontWeight.Bold,
            style = MaterialTheme.typography.titleMedium,
        )
        Spacer(Modifier.height(10.dp))
        DgPrimaryButton(
            text = stringResource(R.string.scam_mode_call_1930),
            onClick = {
                context.startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:1930")))
            },
        )
        Spacer(Modifier.height(10.dp))
        DgSecondaryButton(
            text = stringResource(R.string.scam_mode_report_online),
            onClick = {
                context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://cybercrime.gov.in/")))
            },
        )
        Spacer(Modifier.height(10.dp))
        DgSecondaryButton(
            text = stringResource(R.string.scam_mode_save_evidence),
            onClick = {
                val intent = Intent(Intent.ACTION_MAIN).apply {
                    addCategory(Intent.CATEGORY_HOME)
                    flags = Intent.FLAG_ACTIVITY_NEW_TASK
                }
                context.startActivity(intent)
            },
        )

        Spacer(Modifier.height(20.dp))
        DgPrimaryButton(text = "Check this message now", onClick = onCheckMessage)
        Spacer(Modifier.height(10.dp))
        DgSecondaryButton(text = "I'm safe — exit", onClick = onExit)
        Spacer(Modifier.height(16.dp))
        Text(
            "If money was sent, call your bank's fraud helpline immediately and report on cybercrime.gov.in.",
            color = Color.White.copy(alpha = 0.8f),
            style = MaterialTheme.typography.bodySmall,
            modifier = Modifier.fillMaxWidth(),
        )
    }
}
