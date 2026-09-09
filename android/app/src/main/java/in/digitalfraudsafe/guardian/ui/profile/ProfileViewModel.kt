package `in`.digitalfraudsafe.guardian.ui.profile

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.digitalfraudsafe.guardian.data.api.QuotaResponse
import `in`.digitalfraudsafe.guardian.data.repository.AuthRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class ProfileUiState(
    val quota: QuotaResponse? = null,
    val quotaLoading: Boolean = true,
    val quotaError: String? = null,
)

class ProfileViewModel(app: Application) : AndroidViewModel(app) {
    private val auth = AuthRepository(app)
    private val _state = MutableStateFlow(ProfileUiState())
    val state: StateFlow<ProfileUiState> = _state.asStateFlow()

    init {
        refreshQuota()
    }

    fun refreshQuota() {
        viewModelScope.launch {
            _state.update { it.copy(quotaLoading = true, quotaError = null) }
            auth.getQuota()
                .onSuccess { quota -> _state.update { it.copy(quotaLoading = false, quota = quota) } }
                .onFailure { err -> _state.update { it.copy(quotaLoading = false, quotaError = err.message) } }
        }
    }
}
