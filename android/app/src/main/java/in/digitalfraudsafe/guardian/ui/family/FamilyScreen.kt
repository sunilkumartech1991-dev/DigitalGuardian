package `in`.digitalfraudsafe.guardian.ui.family

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Card
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.components.DgSecondaryButton

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun FamilyScreen(
    onBack: () -> Unit,
    onOpenConsent: () -> Unit,
    viewModel: FamilyViewModel = viewModel(),
) {
    val state by viewModel.state.collectAsState()
    val clipboard = LocalClipboardManager.current
    var phone by remember { mutableStateOf("") }
    var relationship by remember { mutableStateOf("parent") }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(stringResource(R.string.family_title)) },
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
            Text(
                stringResource(R.string.family_subtitle),
                style = MaterialTheme.typography.bodyMedium,
            )
            Spacer(Modifier.height(16.dp))

            Text(stringResource(R.string.family_invite_heading), fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(8.dp))
            OutlinedTextField(
                value = phone,
                onValueChange = { phone = it.filter { ch -> ch.isDigit() || ch == '+' }.take(13) },
                label = { Text(stringResource(R.string.family_phone_label)) },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
            )
            Spacer(Modifier.height(8.dp))
            OutlinedTextField(
                value = relationship,
                onValueChange = { relationship = it.take(30) },
                label = { Text(stringResource(R.string.family_relationship_label)) },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
            )
            Spacer(Modifier.height(12.dp))
            DgPrimaryButton(
                text = stringResource(R.string.family_create_invite),
                enabled = phone.length >= 10 && !state.inviteLoading,
                onClick = { viewModel.createInvite(phone, relationship) },
            )

            state.inviteUrl?.let { url ->
                Spacer(Modifier.height(12.dp))
                Card(modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text(stringResource(R.string.family_invite_link), fontWeight = FontWeight.Medium)
                        Text(url, style = MaterialTheme.typography.bodySmall, modifier = Modifier.padding(top = 6.dp))
                        Spacer(Modifier.height(8.dp))
                        DgSecondaryButton(
                            text = stringResource(R.string.family_copy_link),
                            onClick = { clipboard.setText(AnnotatedString(url)) },
                        )
                    }
                }
            }

            state.error?.let {
                Text(it, color = MaterialTheme.colorScheme.error, modifier = Modifier.padding(top = 8.dp))
            }

            Spacer(Modifier.height(20.dp))
            DgSecondaryButton(text = stringResource(R.string.family_accept_invite), onClick = onOpenConsent)

            Spacer(Modifier.height(24.dp))
            Text(stringResource(R.string.family_contacts_heading), fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(8.dp))

            when {
                state.loading -> CircularProgressIndicator()
                state.contacts.isEmpty() -> Text(stringResource(R.string.family_no_contacts))
                else -> LazyColumn {
                    items(state.contacts, key = { it.id }) { contact ->
                        Card(modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text(
                                    contact.otherPhoneMasked,
                                    fontWeight = FontWeight.Medium,
                                )
                                Text(
                                    "${contact.role} · ${contact.relationship}",
                                    style = MaterialTheme.typography.bodySmall,
                                )
                                if (contact.consentGiven) {
                                    DgSecondaryButton(
                                        text = stringResource(R.string.family_remove),
                                        onClick = { viewModel.removeContact(contact.id) },
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
