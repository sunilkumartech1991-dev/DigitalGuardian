package `in`.digitalfraudsafe.guardian.data.prefs

import android.content.Context
import androidx.core.os.LocaleListCompat
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.runBlocking

private val Context.dataStore by preferencesDataStore("dg_prefs")

class AppPreferences(context: Context) {
    private val store = context.applicationContext.dataStore

    suspend fun isOnboardingComplete(): Boolean =
        store.data.map { it[KEY_ONBOARDING] ?: false }.first()

    suspend fun setOnboardingComplete() {
        store.edit { it[KEY_ONBOARDING] = true }
    }

    fun isOnboardingCompleteSync(): Boolean = runBlocking { isOnboardingComplete() }

    suspend fun getLocaleTag(): String =
        store.data.map { it[KEY_LOCALE] ?: "en" }.first()

    fun getLocaleTagSync(): String = runBlocking { getLocaleTag() }

    suspend fun setLocaleTag(tag: String) {
        store.edit { it[KEY_LOCALE] = tag }
    }

    companion object {
        private val KEY_ONBOARDING = booleanPreferencesKey("onboarding_done")
        private val KEY_LOCALE = stringPreferencesKey("locale")

        fun localeList(tag: String): LocaleListCompat = when (tag) {
            "hi" -> LocaleListCompat.forLanguageTags("hi")
            else -> LocaleListCompat.forLanguageTags("en")
        }
    }
}
