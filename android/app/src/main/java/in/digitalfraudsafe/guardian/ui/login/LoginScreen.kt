package `in`.digitalfraudsafe.guardian.ui.login

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.AiMeshBackground
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.theme.DgBlue
import `in`.digitalfraudsafe.guardian.ui.theme.DgIndigo
import `in`.digitalfraudsafe.guardian.ui.theme.DgMuted
import `in`.digitalfraudsafe.guardian.ui.theme.DgNavy
import `in`.digitalfraudsafe.guardian.ui.theme.DgViolet

@Composable
fun LoginScreen(
    onLoggedIn: () -> Unit,
    viewModel: LoginViewModel = viewModel(),
) {
    val state by viewModel.state.collectAsState()
    val fieldColors = OutlinedTextFieldDefaults.colors(
        focusedBorderColor = DgBlue,
        unfocusedBorderColor = Color(0xFFE2E8F0),
        focusedLabelColor = DgBlue,
    )

    AiMeshBackground {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 24.dp, vertical = 32.dp),
            contentAlignment = Alignment.Center,
        ) {
            Column(
                modifier = Modifier
                    .widthIn(max = 400.dp)
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState()),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center,
            ) {
                LoginBrandMark()
                Spacer(Modifier.height(8.dp))
                Text(
                    stringResource(R.string.login_title),
                    style = MaterialTheme.typography.headlineMedium,
                    fontWeight = FontWeight.Bold,
                    color = DgNavy,
                    textAlign = TextAlign.Center,
                )
                Text(
                    stringResource(R.string.login_sub),
                    style = MaterialTheme.typography.bodyMedium,
                    color = DgMuted,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.padding(top = 6.dp, bottom = 24.dp),
                )

                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(24.dp))
                        .background(Color.White.copy(alpha = 0.92f))
                        .border(1.dp, Color.White, RoundedCornerShape(24.dp))
                        .padding(20.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    OutlinedTextField(
                        value = state.phone,
                        onValueChange = viewModel::onPhoneChange,
                        label = { Text(stringResource(R.string.mobile_number)) },
                        prefix = { Text("+91 ", fontWeight = FontWeight.SemiBold) },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        enabled = !state.loading,
                        shape = RoundedCornerShape(14.dp),
                        colors = fieldColors,
                    )

                    if (state.otpSent) {
                        Spacer(Modifier.height(14.dp))
                        OutlinedTextField(
                            value = state.otp,
                            onValueChange = viewModel::onOtpChange,
                            label = { Text("OTP") },
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword),
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth(),
                            enabled = !state.loading,
                            shape = RoundedCornerShape(14.dp),
                            colors = fieldColors,
                        )
                        Text(
                            stringResource(R.string.dev_otp_hint),
                            style = MaterialTheme.typography.bodySmall,
                            color = DgMuted,
                            textAlign = TextAlign.Center,
                            modifier = Modifier.padding(top = 8.dp),
                        )
                    }

                    state.error?.let {
                        Text(
                            it,
                            color = MaterialTheme.colorScheme.error,
                            textAlign = TextAlign.Center,
                            modifier = Modifier.padding(top = 12.dp),
                        )
                    }

                    Spacer(Modifier.height(20.dp))

                    if (state.loading) {
                        CircularProgressIndicator(color = DgBlue, modifier = Modifier.size(32.dp))
                    } else if (!state.otpSent) {
                        DgPrimaryButton(
                            onClick = viewModel::sendOtp,
                            text = stringResource(R.string.send_otp),
                            enabled = state.phone.length == 10,
                        )
                    } else {
                        DgPrimaryButton(
                            onClick = { viewModel.verifyOtp(onLoggedIn) },
                            text = stringResource(R.string.verify_continue),
                            enabled = state.otp.length >= 4,
                        )
                    }

                    Spacer(Modifier.height(14.dp))
                    Text(
                        stringResource(R.string.privacy_promise),
                        style = MaterialTheme.typography.bodySmall,
                        color = DgMuted,
                        textAlign = TextAlign.Center,
                    )
                }
            }
        }
    }
}

@Composable
private fun LoginBrandMark() {
    Box(
        modifier = Modifier
            .size(72.dp)
            .clip(RoundedCornerShape(20.dp))
            .background(Brush.linearGradient(listOf(DgBlue, DgIndigo, DgViolet)))
            .border(3.dp, Color.White, RoundedCornerShape(20.dp)),
        contentAlignment = Alignment.Center,
    ) {
        Text("🛡️", fontSize = 32.sp)
    }
}
