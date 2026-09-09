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

data class QrScanUiState(
    val loading: Boolean = false,
    val error: String? = null,
)

class QrScanViewModel(app: Application) : AndroidViewModel(app) {
    private val checks = CheckRepository(app)
    private val _state = MutableStateFlow(QrScanUiState())
    val state: StateFlow<QrScanUiState> = _state.asStateFlow()

    fun checkPayload(payload: String, onResult: (String) -> Unit) {
        if (_state.value.loading) return
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            checks.runCheck(CheckKind.Qr, content = payload)
                .onSuccess { response ->
                    _state.update { it.copy(loading = false) }
                    onResult(response.id)
                }
                .onFailure { err ->
                    _state.update { it.copy(loading = false, error = err.message) }
                }
        }
    }
}
