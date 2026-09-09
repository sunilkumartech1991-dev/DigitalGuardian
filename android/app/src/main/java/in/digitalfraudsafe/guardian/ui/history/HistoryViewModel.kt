package `in`.digitalfraudsafe.guardian.ui.history

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.digitalfraudsafe.guardian.data.api.CheckResponse
import `in`.digitalfraudsafe.guardian.data.repository.CheckRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class HistoryUiState(
    val items: List<CheckResponse> = emptyList(),
    val loading: Boolean = true,
    val error: String? = null,
)

class HistoryViewModel(app: Application) : AndroidViewModel(app) {
    private val checks = CheckRepository(app)
    private val _state = MutableStateFlow(HistoryUiState())
    val state: StateFlow<HistoryUiState> = _state.asStateFlow()

    init {
        load()
    }

    fun load() {
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            checks.listHistory(limit = 10)
                .onSuccess { items -> _state.update { it.copy(loading = false, items = items) } }
                .onFailure { err -> _state.update { it.copy(loading = false, error = err.message) } }
        }
    }
}
