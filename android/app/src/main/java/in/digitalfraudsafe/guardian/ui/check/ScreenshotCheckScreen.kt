package `in`.digitalfraudsafe.guardian.ui.check

import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.components.DgSecondaryButton

@Composable
fun ScreenshotCheckScreen(
    onResult: (String) -> Unit,
    onBack: () -> Unit,
    viewModel: ScreenshotCheckViewModel = viewModel(),
) {
    val state by viewModel.state.collectAsState()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri: Uri? ->
        if (uri != null) viewModel.upload(uri, onResult)
    }

    Column(modifier = Modifier.fillMaxSize().padding(20.dp)) {
        Text(stringResource(R.string.check_screenshot_title), style = MaterialTheme.typography.headlineMedium)
        Text(
            stringResource(R.string.pick_screenshot),
            style = MaterialTheme.typography.bodyMedium,
            modifier = Modifier.padding(top = 8.dp),
        )
        Spacer(Modifier.height(24.dp))
        when {
            state.loading -> {
                CircularProgressIndicator()
                Text(stringResource(R.string.uploading_screenshot), modifier = Modifier.padding(top = 12.dp))
            }
            else -> {
                DgPrimaryButton(text = stringResource(R.string.pick_screenshot), onClick = { picker.launch("image/*") })
                state.error?.let {
                    Text(it, color = MaterialTheme.colorScheme.error, modifier = Modifier.padding(top = 12.dp))
                }
            }
        }
        Spacer(Modifier.height(12.dp))
        DgSecondaryButton(text = stringResource(R.string.back), onClick = onBack)
    }
}
