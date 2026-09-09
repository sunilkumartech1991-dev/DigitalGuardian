package `in`.digitalfraudsafe.guardian.data.repository

import android.content.Context
import `in`.digitalfraudsafe.guardian.data.api.ApiClient
import `in`.digitalfraudsafe.guardian.data.api.OtpSendRequest
import `in`.digitalfraudsafe.guardian.data.api.OtpVerifyRequest
import `in`.digitalfraudsafe.guardian.data.api.RefreshRequest
import `in`.digitalfraudsafe.guardian.data.api.parseErrorMessage
import `in`.digitalfraudsafe.guardian.data.auth.TokenStore
import `in`.digitalfraudsafe.guardian.push.FirebaseBootstrap
import retrofit2.HttpException
import java.io.IOException

class AuthRepository(private val context: Context) {
    private val api get() = ApiClient.get(context)
    private val tokenStore = TokenStore(context)

    fun isLoggedIn(): Boolean = tokenStore.isLoggedIn()

    fun loggedInPhone(): String? = tokenStore.getPhone()

    fun logout() = tokenStore.clear()

    suspend fun sendOtp(phoneDigits: String): Result<Unit> = try {
        val phone = normalizePhone(phoneDigits)
        val response = api.sendOtp(OtpSendRequest(phone))
        if (!response.isSuccessful) {
            Result.failure(Exception(parseErrorMessage(response.errorBody()?.string(), "Could not send OTP")))
        } else {
            Result.success(Unit)
        }
    } catch (e: Exception) {
        Result.failure(mapException(e, "Could not send OTP"))
    }

    suspend fun verifyOtp(phoneDigits: String, otp: String): Result<Unit> = try {
        val phone = normalizePhone(phoneDigits)
        val response = api.verifyOtp(OtpVerifyRequest(phone, otp.trim()))
        tokenStore.save(
            accessToken = response.resolvedAccessToken(),
            refreshToken = response.resolvedRefreshToken(),
            phone = response.user?.phone ?: phone,
        )
        FirebaseBootstrap.syncFcmTokenAfterLogin(context)
        Result.success(Unit)
    } catch (e: Exception) {
        Result.failure(mapException(e, "Invalid OTP"))
    }

    suspend fun deleteAccount(): Result<Unit> = try {
        val response = api.deleteAccount()
        if (!response.isSuccessful) {
            Result.failure(Exception(parseErrorMessage(response.errorBody()?.string(), "Could not delete account")))
        } else {
            tokenStore.clear()
            Result.success(Unit)
        }
    } catch (e: Exception) {
        Result.failure(mapException(e, "Could not delete account"))
    }

    suspend fun getQuota(): Result<`in`.digitalfraudsafe.guardian.data.api.QuotaResponse> = try {
        Result.success(api.getQuota())
    } catch (e: Exception) {
        Result.failure(mapException(e, "Could not load quota"))
    }

    suspend fun refreshAccessToken(): Result<Unit> = try {
        val refresh = tokenStore.getRefreshToken()
            ?: return Result.failure(Exception("Session expired. Please log in again."))
        val response = api.refreshToken(RefreshRequest(refresh))
        tokenStore.save(
            accessToken = response.resolvedAccessToken(),
            refreshToken = response.resolvedRefreshToken(),
            phone = response.user?.phone ?: tokenStore.getPhone().orEmpty(),
        )
        Result.success(Unit)
    } catch (e: Exception) {
        Result.failure(mapException(e, "Session expired. Please log in again."))
    }

    private fun normalizePhone(digits: String): String {
        val cleaned = digits.filter { it.isDigit() }
        require(cleaned.length == 10 && cleaned.first() in '6'..'9') {
            "Enter a valid 10-digit Indian mobile number"
        }
        return "+91$cleaned"
    }

    private fun mapException(e: Throwable, fallback: String): Exception = when (e) {
        is HttpException -> {
            Exception(parseErrorMessage(e.response()?.errorBody()?.string(), fallback))
        }
        is IOException -> Exception(e.message ?: fallback)
        else -> if (e is Exception) e else Exception(fallback)
    }
}
