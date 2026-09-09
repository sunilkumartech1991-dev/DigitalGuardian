package `in`.digitalfraudsafe.guardian.data.api

import android.content.Context
import com.google.gson.Gson
import com.google.gson.GsonBuilder
import `in`.digitalfraudsafe.guardian.BuildConfig
import `in`.digitalfraudsafe.guardian.data.auth.TokenStore
import okhttp3.Interceptor
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.MultipartBody
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import java.util.concurrent.TimeUnit
import java.util.concurrent.locks.ReentrantLock

object ApiClient {
    private var api: DigitalGuardianApi? = null
    private var httpClient: OkHttpClient? = null
    private val gson: Gson = GsonBuilder().create()
    private val refreshLock = ReentrantLock()

    fun get(context: Context): DigitalGuardianApi {
        if (api == null) create(context.applicationContext)
        return api!!
    }

    fun uploadScreenshot(context: Context, imageBytes: ByteArray, fileName: String, mimeType: String): CheckResponse {
        if (httpClient == null) create(context.applicationContext)
        val body = MultipartBody.Builder()
            .setType(MultipartBody.FORM)
            .addFormDataPart("shareBaseUrl", BuildConfig.SHARE_BASE_URL)
            .addFormDataPart(
                "image",
                fileName,
                imageBytes.toRequestBody(mimeType.toMediaType()),
            )
            .build()
        val request = Request.Builder()
            .url("${BuildConfig.API_BASE_URL}checks")
            .post(body)
            .build()
        httpClient!!.newCall(request).execute().use { response ->
            val raw = response.body?.string().orEmpty()
            if (!response.isSuccessful) {
                throw java.io.IOException(parseErrorMessage(raw, "Screenshot upload failed"))
            }
            return gson.fromJson(raw, CheckResponse::class.java)
        }
    }

    private fun create(context: Context) {
        val tokenStore = TokenStore(context)

        val authInterceptor = Interceptor { chain ->
            val token = tokenStore.getAccessToken()
            val request = if (!token.isNullOrBlank()) {
                chain.request().newBuilder()
                    .addHeader("Authorization", "Bearer $token")
                    .build()
            } else {
                chain.request()
            }
            chain.proceed(request)
        }

        val refreshInterceptor = Interceptor { chain ->
            val request = chain.request()
            var response = chain.proceed(request)
            if (response.code != 401 || request.url.encodedPath.contains("auth/")) {
                return@Interceptor response
            }
            response.close()

            val refreshed = refreshLock.tryLock()
            if (!refreshed) {
                refreshLock.lock()
                refreshLock.unlock()
                val retryToken = tokenStore.getAccessToken()
                return@Interceptor chain.proceed(
                    request.newBuilder()
                        .header("Authorization", "Bearer ${retryToken.orEmpty()}")
                        .build(),
                )
            }

            try {
                val refreshToken = tokenStore.getRefreshToken()
                if (refreshToken.isNullOrBlank()) return@Interceptor response

                val refreshRequest = Request.Builder()
                    .url("${BuildConfig.API_BASE_URL}auth/refresh")
                    .post(gson.toJson(RefreshRequest(refreshToken)).toRequestBody("application/json".toMediaType()))
                    .build()

                httpClient!!.newCall(refreshRequest).execute().use { refreshResponse ->
                    if (!refreshResponse.isSuccessful) return@Interceptor response
                    val auth = gson.fromJson(refreshResponse.body?.string().orEmpty(), AuthResponse::class.java)
                    tokenStore.save(
                        accessToken = auth.resolvedAccessToken(),
                        refreshToken = auth.resolvedRefreshToken(),
                        phone = auth.user?.phone ?: tokenStore.getPhone().orEmpty(),
                    )
                }

                chain.proceed(
                    request.newBuilder()
                        .header("Authorization", "Bearer ${tokenStore.getAccessToken()}")
                        .build(),
                )
            } finally {
                refreshLock.unlock()
            }
        }

        val logging = HttpLoggingInterceptor().apply {
            level = if (BuildConfig.DEBUG) {
                HttpLoggingInterceptor.Level.BODY
            } else {
                HttpLoggingInterceptor.Level.NONE
            }
        }

        val client = OkHttpClient.Builder()
            .connectTimeout(60, TimeUnit.SECONDS)
            .readTimeout(60, TimeUnit.SECONDS)
            .addInterceptor(authInterceptor)
            .addInterceptor(refreshInterceptor)
            .addInterceptor(logging)
            .build()

        httpClient = client
        api = Retrofit.Builder()
            .baseUrl(BuildConfig.API_BASE_URL)
            .client(client)
            .addConverterFactory(GsonConverterFactory.create(gson))
            .build()
            .create(DigitalGuardianApi::class.java)
    }
}

fun parseErrorMessage(body: String?, fallback: String): String {
    if (body.isNullOrBlank()) return fallback
    return try {
        Gson().fromJson(body, ApiErrorBody::class.java)?.message ?: fallback
    } catch (_: Exception) {
        fallback
    }
}
