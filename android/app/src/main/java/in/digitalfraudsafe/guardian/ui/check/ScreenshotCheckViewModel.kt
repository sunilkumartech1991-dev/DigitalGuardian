package `in`.digitalfraudsafe.guardian.ui.check

import android.app.Application
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.digitalfraudsafe.guardian.data.repository.CheckRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class ScreenshotUiState(
    val loading: Boolean = false,
    val error: String? = null,
)

class ScreenshotCheckViewModel(app: Application) : AndroidViewModel(app) {
    private val checks = CheckRepository(app)
    private val _state = MutableStateFlow(ScreenshotUiState())
    val state: StateFlow<ScreenshotUiState> = _state.asStateFlow()

    fun upload(uri: Uri, onResult: (String) -> Unit) {
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            checks.uploadScreenshot(uri)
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
