package `in`.digitalfraudsafe.guardian.ui.profile

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.data.prefs.AppPreferences
import `in`.digitalfraudsafe.guardian.data.repository.AuthRepository
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.components.DgSecondaryButton
import `in`.digitalfraudsafe.guardian.ui.components.UpgradeTeaser
import kotlinx.coroutines.launch

@Composable
fun ProfileScreen(
    phone: String?,
    onLogout: () -> Unit,
    onLocaleChange: (String) -> Unit,
    onAccountDeleted: () -> Unit,
    onOpenFamily: () -> Unit = {},
    viewModel: ProfileViewModel = viewModel(),
) {
    val context = LocalContext.current
    val prefs = remember { AppPreferences(context) }
    val auth = remember { AuthRepository(context) }
    val scope = rememberCoroutineScope()
    val profileState by viewModel.state.collectAsState()
    var locale by remember { mutableStateOf(prefs.getLocaleTagSync()) }
    var showDeleteDialog by remember { mutableStateOf(false) }
    var deleteError by remember { mutableStateOf<String?>(null) }
    var deleting by remember { mutableStateOf(false) }

    if (showDeleteDialog) {
        AlertDialog(
            onDismissRequest = { if (!deleting) showDeleteDialog = false },
            title = { Text(stringResource(R.string.delete_account)) },
            text = {
                Column {
                    Text(stringResource(R.string.delete_account_confirm))
                    deleteError?.let {
                        Text(it, color = MaterialTheme.colorScheme.error, modifier = Modifier.padding(top = 8.dp))
                    }
                }
            },
            confirmButton = {
                TextButton(
                    enabled = !deleting,
                    onClick = {
                        scope.launch {
                            deleting = true
                            deleteError = null
                            auth.deleteAccount()
                                .onSuccess {
                                    showDeleteDialog = false
                                    onAccountDeleted()
                                }
                                .onFailure { err ->
                                    deleteError = err.message
                                    deleting = false
                                }
                        }
                    },
                ) {
                    Text(stringResource(R.string.delete_account_confirm_btn))
                }
            },
            dismissButton = {
                TextButton(enabled = !deleting, onClick = { showDeleteDialog = false }) {
                    Text(stringResource(R.string.cancel))
                }
            },
        )
    }

    Column(modifier = Modifier.fillMaxSize().padding(20.dp)) {
        Text(stringResource(R.string.account), style = MaterialTheme.typography.headlineMedium)
        phone?.let {
            Text("+91 $it", style = MaterialTheme.typography.bodyMedium, modifier = Modifier.padding(top = 8.dp))
        }
        Spacer(Modifier.height(20.dp))

        QuotaCard(
            loading = profileState.quotaLoading,
            used = profileState.quota?.used,
            limit = profileState.quota?.limit,
            remaining = profileState.quota?.remaining,
            error = profileState.quotaError,
        )

        Spacer(Modifier.height(20.dp))
        DgPrimaryButton(
            text = stringResource(R.string.family_protection),
            onClick = onOpenFamily,
        )
        Spacer(Modifier.height(20.dp))
        Text(stringResource(R.string.language), style = MaterialTheme.typography.titleMedium)
        Spacer(Modifier.height(8.dp))
        Row(modifier = Modifier.fillMaxWidth()) {
            FilterChip(
                selected = locale == "en",
                onClick = {
                    locale = "en"
                    onLocaleChange("en")
                },
                label = { Text(stringResource(R.string.language_english)) },
                modifier = Modifier.padding(end = 8.dp),
            )
            FilterChip(
                selected = locale == "hi",
                onClick = {
                    locale = "hi"
                    onLocaleChange("hi")
                },
                label = { Text(stringResource(R.string.language_hindi)) },
            )
        }

        Spacer(Modifier.height(20.dp))
        UpgradeTeaser()
        Spacer(Modifier.height(12.dp))
        Text(stringResource(R.string.privacy_promise), style = MaterialTheme.typography.bodySmall)
        Spacer(Modifier.height(24.dp))
        DgSecondaryButton(text = stringResource(R.string.logout), onClick = onLogout)
        Spacer(Modifier.height(10.dp))
        DgSecondaryButton(
            text = stringResource(R.string.delete_account),
            onClick = { showDeleteDialog = true },
        )
    }
}

@Composable
private fun QuotaCard(
    loading: Boolean,
    used: Int?,
    limit: Int?,
    remaining: Int?,
    error: String?,
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(stringResource(R.string.free_plan), fontWeight = FontWeight.SemiBold)
            when {
                loading -> CircularProgressIndicator(modifier = Modifier.padding(top = 12.dp))
                error != null -> Text(error, color = MaterialTheme.colorScheme.error, modifier = Modifier.padding(top = 8.dp))
                used != null && limit != null -> {
                    Text(
                        stringResource(R.string.quota_used, used, limit),
                        modifier = Modifier.padding(top = 8.dp),
                        style = MaterialTheme.typography.bodyMedium,
                    )
                    LinearProgressIndicator(
                        progress = { (used.toFloat() / limit.coerceAtLeast(1)).coerceIn(0f, 1f) },
                        modifier = Modifier.fillMaxWidth().padding(top = 10.dp),
                    )
                    remaining?.let {
                        Text(
                            stringResource(R.string.quota_remaining, it),
                            style = MaterialTheme.typography.bodySmall,
                            modifier = Modifier.padding(top = 8.dp),
                        )
                    }
                }
            }
        }
    }
}
