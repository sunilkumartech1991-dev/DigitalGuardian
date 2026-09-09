package `in`.digitalfraudsafe.guardian.ui.check

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.domain.CheckKind
import `in`.digitalfraudsafe.guardian.domain.toolForKind
import androidx.compose.ui.res.stringResource
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.components.DgSecondaryButton
import `in`.digitalfraudsafe.guardian.ui.components.ToolIconBadge

@Composable
fun CheckScreen(
    kind: CheckKind,
    prefill: String?,
    onResult: (String) -> Unit,
    onBack: () -> Unit,
    viewModel: CheckViewModel = viewModel(),
) {
    val state by viewModel.state.collectAsState()
    val clipboard = LocalClipboardManager.current

    LaunchedEffect(kind, prefill) {
        viewModel.init(kind, prefill)
    }

    val title = when (kind) {
        CheckKind.Message -> stringResource(R.string.check_message_title)
        CheckKind.GovernmentNotice -> stringResource(R.string.check_government_title)
        CheckKind.Url -> stringResource(R.string.check_url_title)
        CheckKind.Payment -> stringResource(R.string.check_payment_title)
        CheckKind.Phone -> stringResource(R.string.check_phone_title)
        CheckKind.Screenshot -> stringResource(R.string.check_screenshot_title)
        CheckKind.Qr -> stringResource(R.string.check_qr_title)
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
    ) {
        val tool = toolForKind(kind)
        Row(verticalAlignment = androidx.compose.ui.Alignment.CenterVertically) {
            ToolIconBadge(
                emoji = tool.emoji,
                gradientStart = tool.gradientStart,
                gradientEnd = tool.gradientEnd,
                size = 44,
            )
            Spacer(Modifier.width(12.dp))
            Column {
                Text(title, style = MaterialTheme.typography.headlineMedium)
                Text(
            when (kind) {
                CheckKind.Payment -> "Enter the UPI ID you were asked to pay — we never ask for your PIN."
                CheckKind.Url -> "Paste a suspicious link from WhatsApp, SMS, or email."
                CheckKind.Phone -> "Enter the number that called or messaged you."
                CheckKind.GovernmentNotice -> stringResource(R.string.check_government_hint)
                else -> "Paste the full suspicious message."
            },
            style = MaterialTheme.typography.bodyMedium,
            modifier = Modifier.padding(top = 2.dp),
        )
            }
        }
        Spacer(Modifier.height(16.dp))

        when (kind) {
            CheckKind.Payment -> {
                OutlinedTextField(
                    value = state.upiId,
                    onValueChange = viewModel::onUpiChange,
                    label = { Text("UPI ID") },
                    placeholder = { Text("name@bank") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    enabled = !state.loading,
                )
                Spacer(Modifier.height(12.dp))
                OutlinedTextField(
                    value = state.amount,
                    onValueChange = viewModel::onAmountChange,
                    label = { Text("Amount (optional)") },
                    prefix = { Text("₹ ") },
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    enabled = !state.loading,
                )
                Spacer(Modifier.height(12.dp))
                OutlinedTextField(
                    value = state.paymentContext,
                    onValueChange = viewModel::onPaymentContextChange,
                    label = { Text("Context (optional)") },
                    placeholder = { Text("Why they asked you to pay") },
                    modifier = Modifier.fillMaxWidth().height(100.dp),
                    enabled = !state.loading,
                )
            }
            else -> {
                if (kind == CheckKind.Url || kind == CheckKind.Message || kind == CheckKind.GovernmentNotice) {
                    DgSecondaryButton(
                        text = stringResource(R.string.paste_clipboard),
                        onClick = {
                            clipboard.getText()?.text?.let { viewModel.onContentChange(it) }
                        },
                        modifier = Modifier.fillMaxWidth(),
                    )
                    Spacer(Modifier.height(8.dp))
                }
                OutlinedTextField(
                    value = state.content,
                    onValueChange = viewModel::onContentChange,
                    label = { Text("Paste here") },
                    modifier = Modifier.fillMaxWidth().height(if (kind == CheckKind.Message) 160.dp else 80.dp),
                    enabled = !state.loading,
                )
            }
        }

        state.error?.let {
            Text(it, color = MaterialTheme.colorScheme.error, modifier = Modifier.padding(top = 8.dp))
        }

        Spacer(Modifier.height(20.dp))
        if (state.loading) {
            CircularProgressIndicator()
        } else {
            DgPrimaryButton(
                text = stringResource(R.string.check_now),
                onClick = { viewModel.runCheck(onResult) },
                enabled = viewModel.canSubmit(),
            )
            Spacer(Modifier.height(8.dp))
            DgSecondaryButton(text = stringResource(R.string.back), onClick = onBack)
        }
    }
}
