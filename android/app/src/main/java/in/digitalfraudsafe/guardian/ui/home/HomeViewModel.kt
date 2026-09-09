package `in`.digitalfraudsafe.guardian.ui.home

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

data class HomeUiState(
    val recent: List<CheckResponse> = emptyList(),
    val loading: Boolean = false,
)

class HomeViewModel(app: Application) : AndroidViewModel(app) {
    private val checks = CheckRepository(app)
    private val _state = MutableStateFlow(HomeUiState())
    val state: StateFlow<HomeUiState> = _state.asStateFlow()

    init {
        refresh()
    }

    fun refresh() {
        viewModelScope.launch {
            _state.update { it.copy(loading = true) }
            checks.listHistory(limit = 3)
                .onSuccess { items -> _state.update { it.copy(loading = false, recent = items) } }
                .onFailure { _state.update { it.copy(loading = false) } }
        }
    }
}
