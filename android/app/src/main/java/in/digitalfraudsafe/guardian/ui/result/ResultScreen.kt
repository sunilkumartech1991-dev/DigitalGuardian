package `in`.digitalfraudsafe.guardian.ui.result

import android.app.Application
import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.components.DgSecondaryButton
import `in`.digitalfraudsafe.guardian.ui.components.ReportingLinksRow
import `in`.digitalfraudsafe.guardian.ui.components.RiskResultCard
import `in`.digitalfraudsafe.guardian.ui.components.UpgradeTeaser
import `in`.digitalfraudsafe.guardian.ui.theme.riskLabel

@Composable
fun ResultScreen(
    checkId: String,
    onBack: () -> Unit,
    onScamMode: () -> Unit,
) {
    val app = LocalContext.current.applicationContext as Application
    val context = LocalContext.current
    val haptic = LocalHapticFeedback.current
    val viewModel: ResultViewModel = viewModel(
        key = "result-$checkId",
        factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T =
                ResultViewModel(app, checkId) as T
        },
    )
    val state by viewModel.state.collectAsState()

    val check = state.check
    LaunchedEffect(check?.id, check?.riskLevel) {
        if (check != null && (
                check.riskLevel.equals("critical", ignoreCase = true) ||
                    check.riskLevel.equals("high", ignoreCase = true)
                )
        ) {
            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
        }
    }

    Column(
        modifier = Modifier.fillMaxSize().padding(20.dp).verticalScroll(rememberScrollState()),
    ) {
        Text(stringResource(R.string.result_title), style = MaterialTheme.typography.headlineMedium)
        Spacer(Modifier.height(12.dp))
        when {
            state.loading || state.polling -> {
                CircularProgressIndicator()
                Text(
                    stringResource(R.string.processing_result),
                    modifier = Modifier.padding(top = 8.dp),
                )
            }
            state.error != null -> Text(state.error!!, color = MaterialTheme.colorScheme.error)
            check != null -> {
                RiskResultCard(check = check)
                check.extractedText?.takeIf { it.isNotBlank() }?.let { text ->
                    Spacer(Modifier.height(8.dp))
                    Text("Extracted text", style = MaterialTheme.typography.titleMedium)
                    Text(text, modifier = Modifier.padding(top = 4.dp))
                }
                check.reportingLinks?.takeIf { it.isNotEmpty() }?.let { links ->
                    Spacer(Modifier.height(12.dp))
                    ReportingLinksRow(
                        links = links,
                        onOpenLink = { url ->
                            context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                        },
                    )
                }
                if (check.riskLevel.equals("critical", ignoreCase = true) ||
                    check.riskLevel.equals("high", ignoreCase = true)
                ) {
                    Spacer(Modifier.height(12.dp))
                    DgPrimaryButton(text = stringResource(R.string.open_scam_mode), onClick = onScamMode)
                }
                check.shareUrl?.takeIf { it.isNotBlank() }?.let { shareUrl ->
                    Spacer(Modifier.height(12.dp))
                    DgSecondaryButton(
                        text = stringResource(R.string.share_result),
                        onClick = {
                            val level = riskLabel(check.riskLevel)
                            val message = "I checked this with Digital Guardian — $level (${check.riskScore}/100). Check yours: $shareUrl"
                            val intent = Intent(Intent.ACTION_SEND).apply {
                                type = "text/plain"
                                putExtra(Intent.EXTRA_TEXT, message)
                            }
                            context.startActivity(Intent.createChooser(intent, context.getString(R.string.share_result)))
                        },
                    )
                }
            }
        }
        Spacer(Modifier.height(16.dp))
        UpgradeTeaser()
        Spacer(Modifier.height(16.dp))
        DgPrimaryButton(text = stringResource(R.string.check_another), onClick = onBack, modifier = Modifier.fillMaxWidth())
        Spacer(Modifier.height(8.dp))
        DgSecondaryButton(text = stringResource(R.string.back_home), onClick = onBack)
    }
}
