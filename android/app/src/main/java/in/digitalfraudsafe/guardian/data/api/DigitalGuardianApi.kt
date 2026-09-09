package `in`.digitalfraudsafe.guardian.data.api

import retrofit2.Response
import retrofit2.http.Body
import retrofit2.http.DELETE
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.Path
import retrofit2.http.Query

interface DigitalGuardianApi {
    @POST("auth/otp/send")
    suspend fun sendOtp(@Body body: OtpSendRequest): Response<Unit>

    @POST("auth/otp/verify")
    suspend fun verifyOtp(@Body body: OtpVerifyRequest): AuthResponse

    @POST("auth/refresh")
    suspend fun refreshToken(@Body body: RefreshRequest): AuthResponse

    @POST("checks")
    suspend fun createCheck(@Body body: CheckCreateRequest): CheckResponse

    @GET("checks")
    suspend fun listChecks(
        @Query("limit") limit: Int = 10,
        @Query("offset") offset: Int = 0,
    ): CheckHistoryResponse

    @GET("checks/{id}")
    suspend fun getCheck(@Path("id") id: String): CheckResponse

    @GET("users/me")
    suspend fun getProfile(): UserDto

    @GET("users/me/quota")
    suspend fun getQuota(): QuotaResponse

    @DELETE("users/me")
    suspend fun deleteAccount(): Response<Unit>

    @POST("devices/fcm-token")
    suspend fun registerFcmToken(@Body body: FcmTokenRequest): Response<Unit>

    @GET("family/contacts")
    suspend fun listFamilyContacts(): FamilyContactsResponse

    @POST("family/invites")
    suspend fun createFamilyInvite(@Body body: FamilyInviteCreateRequest): FamilyInviteResponse

    @GET("family/invites/{token}")
    suspend fun getFamilyInvite(@Path("token") token: String): FamilyInvitePreviewDto

    @POST("family/invites/{token}/accept")
    suspend fun acceptFamilyInvite(@Path("token") token: String): FamilyAcceptResponse

    @DELETE("family/contacts/{id}")
    suspend fun deleteFamilyContact(@Path("id") id: String): Response<Unit>
}
