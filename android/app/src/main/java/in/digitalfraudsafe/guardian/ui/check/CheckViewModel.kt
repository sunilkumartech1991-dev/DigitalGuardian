package `in`.digitalfraudsafe.guardian.ui.check

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.digitalfraudsafe.guardian.data.repository.CheckRepository
import `in`.digitalfraudsafe.guardian.domain.CheckKind
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class CheckUiState(
    val kind: CheckKind = CheckKind.Message,
    val content: String = "",
    val upiId: String = "",
    val amount: String = "",
    val paymentContext: String = "",
    val loading: Boolean = false,
    val error: String? = null,
)

class CheckViewModel(app: Application) : AndroidViewModel(app) {
    private val checks = CheckRepository(app)
    private val _state = MutableStateFlow(CheckUiState())
    val state: StateFlow<CheckUiState> = _state.asStateFlow()

    fun init(kind: CheckKind, prefill: String?) {
        _state.update {
            it.copy(
                kind = kind,
                content = if (kind != CheckKind.Payment) prefill.orEmpty() else "",
                upiId = if (kind == CheckKind.Payment) prefill.orEmpty() else "",
                error = null,
            )
        }
    }

    fun onContentChange(value: String) = _state.update { it.copy(content = value, error = null) }
    fun onUpiChange(value: String) = _state.update { it.copy(upiId = value, error = null) }
    fun onAmountChange(value: String) = _state.update { it.copy(amount = value.filter { c -> c.isDigit() || c == '.' }, error = null) }
    fun onPaymentContextChange(value: String) = _state.update { it.copy(paymentContext = value, error = null) }

    fun runCheck(onResult: (String) -> Unit) {
        val current = _state.value
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            val amount = current.amount.toDoubleOrNull()
            checks.runCheck(
                kind = current.kind,
                content = current.content,
                upiId = current.upiId,
                amount = amount,
                paymentContext = current.paymentContext,
            )
                .onSuccess { response ->
                    _state.update { it.copy(loading = false) }
                    onResult(response.id)
                }
                .onFailure { err ->
                    _state.update { it.copy(loading = false, error = err.message) }
                }
        }
    }

    fun canSubmit(): Boolean = when (_state.value.kind) {
        CheckKind.Payment -> _state.value.upiId.trim().isNotBlank()
        CheckKind.Message, CheckKind.GovernmentNotice, CheckKind.Url, CheckKind.Phone, CheckKind.Qr ->
            _state.value.content.trim().length >= 3
        CheckKind.Screenshot -> false
    }
}
