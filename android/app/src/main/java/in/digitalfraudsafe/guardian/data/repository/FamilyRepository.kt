package `in`.digitalfraudsafe.guardian.data.repository

import android.content.Context
import `in`.digitalfraudsafe.guardian.BuildConfig
import `in`.digitalfraudsafe.guardian.data.api.ApiClient
import `in`.digitalfraudsafe.guardian.data.api.FamilyContactDto
import `in`.digitalfraudsafe.guardian.data.api.FamilyInviteCreateRequest
import `in`.digitalfraudsafe.guardian.data.api.FamilyInvitePreviewDto
import `in`.digitalfraudsafe.guardian.data.api.FamilyInviteResponse
import `in`.digitalfraudsafe.guardian.data.api.parseErrorMessage
import retrofit2.HttpException
import java.io.IOException

class FamilyRepository(private val context: Context) {
    private val api get() = ApiClient.get(context)

    suspend fun listContacts(): Result<List<FamilyContactDto>> = try {
        Result.success(api.listFamilyContacts().items)
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    suspend fun createInvite(protectedPhone: String, relationship: String): Result<FamilyInviteResponse> = try {
        val phone = normalizePhone(protectedPhone)
        Result.success(
            api.createFamilyInvite(
                FamilyInviteCreateRequest(
                    protectedPhone = phone,
                    relationship = relationship.trim(),
                    shareBaseUrl = BuildConfig.SHARE_BASE_URL,
                ),
            ),
        )
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    suspend fun getInvite(token: String): Result<FamilyInvitePreviewDto> = try {
        Result.success(api.getFamilyInvite(token.trim()))
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    suspend fun acceptInvite(token: String): Result<Unit> = try {
        api.acceptFamilyInvite(token.trim())
        Result.success(Unit)
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    suspend fun deleteContact(id: String): Result<Unit> = try {
        val response = api.deleteFamilyContact(id)
        if (!response.isSuccessful) {
            Result.failure(Exception(parseErrorMessage(response.errorBody()?.string(), "Could not remove contact")))
        } else {
            Result.success(Unit)
        }
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    private fun normalizePhone(raw: String): String {
        val digits = raw.filter { it.isDigit() }
        return when {
            raw.startsWith("+") -> raw.trim()
            digits.length == 10 -> "+91$digits"
            digits.length == 12 && digits.startsWith("91") -> "+$digits"
            else -> raw.trim()
        }
    }

    private fun mapException(e: Throwable): Exception = when (e) {
        is HttpException -> Exception(parseErrorMessage(e.response()?.errorBody()?.string(), "Family request failed"))
        is IOException -> Exception("Network error. Is the API running?")
        is Exception -> e
        else -> Exception("Family request failed")
    }
}
