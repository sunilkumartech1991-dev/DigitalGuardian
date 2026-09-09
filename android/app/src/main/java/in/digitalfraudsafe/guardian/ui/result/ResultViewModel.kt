package `in`.digitalfraudsafe.guardian.ui.result

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.digitalfraudsafe.guardian.data.api.ApiClient
import `in`.digitalfraudsafe.guardian.data.api.CheckResponse
import `in`.digitalfraudsafe.guardian.data.api.parseErrorMessage
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import retrofit2.HttpException

data class ResultUiState(
    val loading: Boolean = true,
    val polling: Boolean = false,
    val error: String? = null,
    val check: CheckResponse? = null,
)

class ResultViewModel(app: Application, private val checkId: String) : AndroidViewModel(app) {
    private val api = ApiClient.get(app)
    private val _state = MutableStateFlow(ResultUiState())
    val state: StateFlow<ResultUiState> = _state.asStateFlow()

    init {
        load()
    }

    fun load() {
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            try {
                var check = api.getCheck(checkId)
                if (check.status == "processing") {
                    _state.update { it.copy(loading = false, polling = true, check = check) }
                    repeat(30) {
                        delay(2000)
                        check = api.getCheck(checkId)
                        if (check.status != "processing") return@repeat
                    }
                }
                _state.update { it.copy(loading = false, polling = false, check = check) }
            } catch (e: HttpException) {
                _state.update {
                    it.copy(
                        loading = false,
                        polling = false,
                        error = parseErrorMessage(e.response()?.errorBody()?.string(), "Could not load result"),
                    )
                }
            } catch (e: Exception) {
                _state.update { it.copy(loading = false, polling = false, error = e.message ?: "Could not load result") }
            }
        }
    }
}
