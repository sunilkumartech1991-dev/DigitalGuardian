package `in`.digitalfraudsafe.guardian.ui.family

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.digitalfraudsafe.guardian.data.api.FamilyContactDto
import `in`.digitalfraudsafe.guardian.data.api.FamilyInvitePreviewDto
import `in`.digitalfraudsafe.guardian.data.repository.FamilyRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class FamilyUiState(
    val loading: Boolean = true,
    val inviteLoading: Boolean = false,
    val previewLoading: Boolean = false,
    val acceptLoading: Boolean = false,
    val contacts: List<FamilyContactDto> = emptyList(),
    val inviteUrl: String? = null,
    val preview: FamilyInvitePreviewDto? = null,
    val error: String? = null,
)

class FamilyViewModel(app: Application) : AndroidViewModel(app) {
    private val repo = FamilyRepository(app)

    private val _state = MutableStateFlow(FamilyUiState())
    val state: StateFlow<FamilyUiState> = _state

    init {
        refreshContacts()
    }

    fun refreshContacts() {
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            repo.listContacts()
                .onSuccess { list -> _state.update { it.copy(loading = false, contacts = list) } }
                .onFailure { err -> _state.update { it.copy(loading = false, error = err.message) } }
        }
    }

    fun createInvite(phone: String, relationship: String) {
        viewModelScope.launch {
            _state.update { it.copy(inviteLoading = true, error = null, inviteUrl = null) }
            repo.createInvite(phone, relationship)
                .onSuccess { res ->
                    _state.update { it.copy(inviteLoading = false, inviteUrl = res.inviteUrl) }
                }
                .onFailure { err ->
                    _state.update { it.copy(inviteLoading = false, error = err.message) }
                }
        }
    }

    fun loadInvitePreview(token: String) {
        viewModelScope.launch {
            _state.update { it.copy(previewLoading = true, error = null, preview = null) }
            repo.getInvite(token)
                .onSuccess { preview -> _state.update { it.copy(previewLoading = false, preview = preview) } }
                .onFailure { err -> _state.update { it.copy(previewLoading = false, error = err.message) } }
        }
    }

    fun acceptInvite(token: String, onDone: () -> Unit) {
        viewModelScope.launch {
            _state.update { it.copy(acceptLoading = true, error = null) }
            repo.acceptInvite(token)
                .onSuccess {
                    _state.update { it.copy(acceptLoading = false, preview = null) }
                    refreshContacts()
                    onDone()
                }
                .onFailure { err ->
                    _state.update { it.copy(acceptLoading = false, error = err.message) }
                }
        }
    }

    fun removeContact(id: String) {
        viewModelScope.launch {
            repo.deleteContact(id)
                .onSuccess { refreshContacts() }
                .onFailure { err -> _state.update { it.copy(error = err.message) } }
        }
    }
}
