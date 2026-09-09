package `in`.digitalfraudsafe.guardian.data.api

import com.google.gson.annotations.SerializedName

data class OtpSendRequest(val phone: String)

data class OtpVerifyRequest(val phone: String, val otp: String)

data class FcmTokenRequest(val token: String)

data class AuthResponse(
    @SerializedName("access_token") val accessToken: String?,
    @SerializedName("accessToken") val accessTokenCamel: String?,
    @SerializedName("refresh_token") val refreshToken: String?,
    @SerializedName("refreshToken") val refreshTokenCamel: String?,
    val user: UserDto?,
) {
    fun resolvedAccessToken(): String = accessToken ?: accessTokenCamel ?: error("Missing access token")
    fun resolvedRefreshToken(): String? = refreshToken ?: refreshTokenCamel
}

data class UserDto(
    val id: String,
    val phone: String,
    val tier: String?,
    val locale: String?,
)

data class QuotaResponse(
    val used: Int,
    val limit: Int,
    val remaining: Int,
    val period: String?,
)

data class RefreshRequest(
    @SerializedName("refreshToken") val refreshToken: String,
)

data class PaymentDto(
    @SerializedName("upiId") val upiId: String?,
    val amount: Double? = null,
    val currency: String? = "INR",
    val context: String? = null,
)

data class CheckCreateRequest(
    @SerializedName("checkType") val checkType: String,
    val content: String? = null,
    @SerializedName("categoryHint") val categoryHint: String = "general",
    @SerializedName("shareBaseUrl") val shareBaseUrl: String,
    val payment: PaymentDto? = null,
)

data class ReportingLinkDto(
    val label: String,
    val url: String,
)

data class CheckResponse(
    val id: String,
    val status: String?,
    @SerializedName("risk_score") val riskScore: Int,
    @SerializedName("risk_level") val riskLevel: String,
    @SerializedName("scam_category") val scamCategory: String?,
    @SerializedName("detected_signals") val detectedSignals: List<String>?,
    @SerializedName("do_not") val doNot: List<String>?,
    @SerializedName("recommended_actions") val recommendedActions: List<String>?,
    @SerializedName("confidence_note") val confidenceNote: String?,
    @SerializedName("share_url") val shareUrl: String?,
    @SerializedName("status_message") val statusMessage: String?,
    @SerializedName("extracted_text") val extractedText: String?,
    @SerializedName("reporting_links") val reportingLinks: List<ReportingLinkDto>? = null,
    @SerializedName("created_at") val createdAt: String? = null,
)

data class CheckHistoryResponse(
    val items: List<CheckResponse>,
    val limit: Int,
    val offset: Int,
)

data class ApiErrorBody(
    val code: String?,
    val message: String?,
)

data class FamilyInviteCreateRequest(
    @SerializedName("protectedPhone") val protectedPhone: String,
    val relationship: String,
    @SerializedName("shareBaseUrl") val shareBaseUrl: String,
)

data class FamilyInviteResponse(
    val token: String,
    @SerializedName("invite_url") val inviteUrl: String,
    @SerializedName("expires_at") val expiresAt: String?,
)

data class FamilyInvitePreviewDto(
    val token: String,
    @SerializedName("protectorPhoneMasked") val protectorPhoneMasked: String?,
    val relationship: String,
    val status: String,
    @SerializedName("expiresAt") val expiresAtCamel: String?,
    @SerializedName("expires_at") val expiresAt: String?,
)

data class FamilyContactDto(
    val id: String,
    val role: String,
    @SerializedName("otherPhoneMasked") val otherPhoneMasked: String,
    val relationship: String,
    @SerializedName("alertsEnabled") val alertsEnabled: Boolean,
    @SerializedName("consentGiven") val consentGiven: Boolean,
    @SerializedName("createdAt") val createdAtCamel: String?,
    @SerializedName("created_at") val createdAt: String?,
)

data class FamilyContactsResponse(val items: List<FamilyContactDto>)

data class FamilyAcceptResponse(
    val id: String,
    val relationship: String,
    @SerializedName("consent_at") val consentAt: String?,
)
