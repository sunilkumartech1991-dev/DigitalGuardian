package `in`.digitalfraudsafe.guardian.ui.login

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.digitalfraudsafe.guardian.data.repository.AuthRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class LoginUiState(
    val phone: String = "",
    val otp: String = "",
    val otpSent: Boolean = false,
    val loading: Boolean = false,
    val error: String? = null,
)

class LoginViewModel(app: Application) : AndroidViewModel(app) {
    private val auth = AuthRepository(app)
    private val _state = MutableStateFlow(LoginUiState())
    val state: StateFlow<LoginUiState> = _state.asStateFlow()

    fun onPhoneChange(value: String) {
        _state.update { it.copy(phone = value.filter { c -> c.isDigit() }.take(10), error = null) }
    }

    fun onOtpChange(value: String) {
        _state.update { it.copy(otp = value.filter { c -> c.isDigit() }.take(6), error = null) }
    }

    fun sendOtp() {
        val phone = _state.value.phone
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            auth.sendOtp(phone)
                .onSuccess { _state.update { it.copy(loading = false, otpSent = true) } }
                .onFailure { err -> _state.update { it.copy(loading = false, error = err.message) } }
        }
    }

    fun verifyOtp(onSuccess: () -> Unit) {
        val current = _state.value
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            auth.verifyOtp(current.phone, current.otp)
                .onSuccess {
                    _state.update { it.copy(loading = false) }
                    onSuccess()
                }
                .onFailure { err -> _state.update { it.copy(loading = false, error = err.message) } }
        }
    }
}
