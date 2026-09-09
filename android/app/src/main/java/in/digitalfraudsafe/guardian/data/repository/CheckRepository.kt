package `in`.digitalfraudsafe.guardian.data.repository

import android.content.Context
import android.net.Uri
import `in`.digitalfraudsafe.guardian.BuildConfig
import `in`.digitalfraudsafe.guardian.data.api.ApiClient
import `in`.digitalfraudsafe.guardian.data.api.CheckCreateRequest
import `in`.digitalfraudsafe.guardian.data.api.CheckResponse
import `in`.digitalfraudsafe.guardian.data.api.PaymentDto
import `in`.digitalfraudsafe.guardian.data.api.parseErrorMessage
import `in`.digitalfraudsafe.guardian.domain.CheckKind
import retrofit2.HttpException
import java.io.IOException

class CheckRepository(private val context: Context) {
    private val api get() = ApiClient.get(context)

    suspend fun runCheck(
        kind: CheckKind,
        content: String? = null,
        upiId: String? = null,
        amount: Double? = null,
        paymentContext: String? = null,
    ): Result<CheckResponse> = try {
        val request = when (kind) {
            CheckKind.Message, CheckKind.Url, CheckKind.Phone, CheckKind.Qr, CheckKind.GovernmentNotice -> {
                val trimmed = content?.trim().orEmpty()
                require(trimmed.length >= 3) { "Enter at least 3 characters" }
                CheckCreateRequest(
                    checkType = kind.apiType,
                    content = trimmed,
                    categoryHint = kind.categoryHint,
                    shareBaseUrl = BuildConfig.SHARE_BASE_URL,
                )
            }
            CheckKind.Payment -> {
                val upi = upiId?.trim().orEmpty()
                require(upi.isNotBlank()) { "Enter a UPI ID (e.g. name@bank)" }
                CheckCreateRequest(
                    checkType = kind.apiType,
                    categoryHint = kind.categoryHint,
                    shareBaseUrl = BuildConfig.SHARE_BASE_URL,
                    payment = PaymentDto(upiId = upi, amount = amount, context = paymentContext?.trim()?.ifBlank { null }),
                )
            }
            CheckKind.Screenshot -> error("Use uploadScreenshot for screenshot checks")
        }
        Result.success(api.createCheck(request))
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    suspend fun uploadScreenshot(uri: Uri): Result<CheckResponse> = try {
        val resolver = context.contentResolver
        val mime = resolver.getType(uri) ?: "image/jpeg"
        val bytes = resolver.openInputStream(uri)?.use { it.readBytes() }
            ?: return Result.failure(Exception("Could not read image"))
        require(bytes.size <= 5 * 1024 * 1024) { "Image must be 5 MB or smaller" }
        val name = "screenshot.jpg"
        Result.success(ApiClient.uploadScreenshot(context, bytes, name, mime))
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    suspend fun listHistory(limit: Int = 10): Result<List<CheckResponse>> = try {
        Result.success(api.listChecks(limit = limit).items)
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    suspend fun getCheck(id: String): Result<CheckResponse> = try {
        Result.success(api.getCheck(id))
    } catch (e: Exception) {
        Result.failure(mapException(e))
    }

    private fun mapException(e: Throwable): Exception = when (e) {
        is HttpException -> when (e.code()) {
            401 -> Exception("Session expired. Please log in again.")
            429 -> Exception("Monthly check limit reached (10/month). Upgrade coming soon.")
            else -> Exception(parseErrorMessage(e.response()?.errorBody()?.string(), "Check failed"))
        }
        is IOException -> Exception("Network error. Is the API running?")
        is Exception -> e
        else -> Exception("Check failed")
    }
}
