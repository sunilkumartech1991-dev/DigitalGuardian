package `in`.digitalfraudsafe.guardian.util

import android.net.Uri

object DeepLinkParser {
    fun inviteToken(uri: Uri?): String? {
        if (uri == null) return null

        if (uri.scheme.equals("digitalguardian", ignoreCase = true) &&
            uri.host.equals("invite", ignoreCase = true)
        ) {
            return uri.path?.trim('/')?.takeIf { it.length >= 8 }
        }

        val segments = uri.pathSegments
        val inviteIndex = segments.indexOf("invite")
        if (inviteIndex >= 0 && inviteIndex + 1 < segments.size) {
            return segments[inviteIndex + 1].takeIf { it.length >= 8 }
        }

        return null
    }
}
