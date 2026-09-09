package `in`.digitalfraudsafe.guardian.data.auth

import android.content.Context

class TokenStore(context: Context) {
    private val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    fun save(accessToken: String, refreshToken: String?, phone: String) {
        prefs.edit()
            .putString(KEY_ACCESS, accessToken)
            .putString(KEY_REFRESH, refreshToken)
            .putString(KEY_PHONE, phone)
            .apply()
    }

    fun getAccessToken(): String? = prefs.getString(KEY_ACCESS, null)

    fun getRefreshToken(): String? = prefs.getString(KEY_REFRESH, null)

    fun getPhone(): String? = prefs.getString(KEY_PHONE, null)

    fun isLoggedIn(): Boolean = getAccessToken().isNullOrBlank().not()

    fun clear() {
        prefs.edit().clear().apply()
    }

    companion object {
        private const val PREFS = "dg_auth"
        private const val KEY_ACCESS = "access_token"
        private const val KEY_REFRESH = "refresh_token"
        private const val KEY_PHONE = "phone"
    }
}
