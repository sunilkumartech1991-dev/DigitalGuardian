package `in`.digitalfraudsafe.guardian.ui.family

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Card
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun FamilyConsentScreen(
    initialToken: String? = null,
    onBack: () -> Unit,
    onAccepted: () -> Unit,
    viewModel: FamilyViewModel = viewModel(),
) {
    val state by viewModel.state.collectAsState()
    var token by remember(initialToken) { mutableStateOf(initialToken.orEmpty()) }

    LaunchedEffect(initialToken) {
        if (!initialToken.isNullOrBlank()) {
            token = initialToken
            viewModel.loadInvitePreview(initialToken)
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(stringResource(R.string.family_consent_title)) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = null)
                    }
                },
            )
        },
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(20.dp),
        ) {
            Text(stringResource(R.string.family_consent_body))
            Spacer(Modifier.height(16.dp))
            OutlinedTextField(
                value = token,
                onValueChange = { token = it.trim() },
                label = { Text(stringResource(R.string.family_invite_token)) },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
            )
            Spacer(Modifier.height(12.dp))
            DgPrimaryButton(
                text = stringResource(R.string.family_preview_invite),
                enabled = token.length >= 8 && !state.previewLoading,
                onClick = { viewModel.loadInvitePreview(token) },
            )

            state.preview?.let { preview ->
                Spacer(Modifier.height(16.dp))
                Card(modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(stringResource(R.string.family_invite_from), fontWeight = FontWeight.SemiBold)
                        Text(preview.protectorPhoneMasked.orEmpty(), modifier = Modifier.padding(top = 4.dp))
                        Text(
                            stringResource(R.string.family_relationship_value, preview.relationship),
                            modifier = Modifier.padding(top = 8.dp),
                        )
                        Spacer(Modifier.height(16.dp))
                        Text(stringResource(R.string.family_consent_agreement), style = MaterialTheme.typography.bodySmall)
                        Spacer(Modifier.height(12.dp))
                        DgPrimaryButton(
                            text = stringResource(R.string.family_accept_consent),
                            enabled = !state.acceptLoading,
                            onClick = {
                                viewModel.acceptInvite(token) {
                                    onAccepted()
                                }
                            },
                        )
                    }
                }
            }

            state.error?.let {
                Text(it, color = MaterialTheme.colorScheme.error, modifier = Modifier.padding(top = 8.dp))
            }
        }
    }
}
