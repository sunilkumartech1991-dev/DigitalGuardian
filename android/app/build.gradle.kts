plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

import java.util.Properties

val hasGoogleServices = file("google-services.json").exists()
if (hasGoogleServices) {
    apply(plugin = "com.google.gms.google-services")
    apply(plugin = "com.google.firebase.crashlytics")
}

val keystorePropertiesFile = rootProject.file("keystore.properties")
val keystoreProperties = Properties().apply {
    if (keystorePropertiesFile.exists()) {
        val text = keystorePropertiesFile.readText(Charsets.UTF_8).removePrefix("\uFEFF")
        load(text.byteInputStream())
    }
}

android {
    namespace = "in.digitalfraudsafe.guardian"
    compileSdk = 35

    defaultConfig {
        applicationId = "in.digitalfraudsafe.guardian"
        minSdk = 26
        targetSdk = 35
        versionCode = 6
        versionName = "0.4.0-phase3"
        buildConfigField("String", "SHARE_BASE_URL", "\"https://www.digitalfraudsafe.in\"")
        buildConfigField("boolean", "FIREBASE_ENABLED", hasGoogleServices.toString())
    }

    flavorDimensions += "env"
    productFlavors {
        create("emulator") {
            dimension = "env"
            buildConfigField("String", "API_BASE_URL", "\"http://10.0.2.2:5080/api/v1/\"")
            buildConfigField("String", "SHARE_BASE_URL", "\"digitalguardian:/\"")
        }
        create("lan") {
            dimension = "env"
            val host = providers.gradleProperty("DG_API_HOST").orElse("192.168.1.1")
            buildConfigField("String", "API_BASE_URL", "\"http://${host.get()}:5080/api/v1/\"")
            buildConfigField("String", "SHARE_BASE_URL", "\"digitalguardian:/\"")
        }
        create("usb") {
            dimension = "env"
            // Requires: adb reverse tcp:5080 tcp:5080 (see scripts/install-phone-usb.ps1)
            buildConfigField("String", "API_BASE_URL", "\"http://127.0.0.1:5080/api/v1/\"")
            buildConfigField("String", "SHARE_BASE_URL", "\"digitalguardian:/\"")
        }
        create("hotspot") {
            dimension = "env"
            // PC mobile hotspot — phone connects to PC Wi-Fi; API at Windows default gateway IP
            buildConfigField("String", "API_BASE_URL", "\"http://192.168.137.1:5080/api/v1/\"")
            buildConfigField("String", "SHARE_BASE_URL", "\"digitalguardian:/\"")
        }
        create("production") {
            dimension = "env"
            val apiUrl = providers.gradleProperty("DG_API_URL").orElse("https://api.digitalfraudsafe.in/api/v1/")
            buildConfigField("String", "API_BASE_URL", "\"${apiUrl.get()}\"")
            buildConfigField("String", "SHARE_BASE_URL", "\"https://www.digitalfraudsafe.in\"")
        }
    }

    signingConfigs {
        if (keystorePropertiesFile.exists()) {
            create("release") {
                storeFile = rootProject.file(keystoreProperties.getProperty("storeFile") ?: error("storeFile missing in keystore.properties"))
                storePassword = keystoreProperties.getProperty("storePassword") ?: error("storePassword missing")
                keyAlias = keystoreProperties.getProperty("keyAlias") ?: error("keyAlias missing")
                keyPassword = keystoreProperties.getProperty("keyPassword") ?: error("keyPassword missing")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            if (keystorePropertiesFile.exists()) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    val composeBom = platform("androidx.compose:compose-bom:2024.10.01")
    implementation(composeBom)
    androidTestImplementation(composeBom)

    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.activity:activity-compose:1.9.3")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-extended")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.7")
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.8.7")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.8.7")
    implementation("androidx.navigation:navigation-compose:2.8.4")
    implementation("com.squareup.retrofit2:retrofit:2.11.0")
    implementation("com.squareup.retrofit2:converter-gson:2.11.0")
    implementation("com.squareup.okhttp3:logging-interceptor:4.12.0")
    implementation("com.google.mlkit:barcode-scanning:17.3.0")
    implementation("androidx.camera:camera-camera2:1.4.1")
    implementation("androidx.camera:camera-lifecycle:1.4.1")
    implementation("androidx.camera:camera-view:1.4.1")
    implementation("androidx.datastore:datastore-preferences:1.1.1")
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation("androidx.compose.foundation:foundation")

    implementation(platform("com.google.firebase:firebase-bom:33.7.0"))
    implementation("com.google.firebase:firebase-crashlytics-ktx")
    implementation("com.google.firebase:firebase-messaging-ktx")
    implementation("com.google.firebase:firebase-analytics-ktx")

    debugImplementation("androidx.compose.ui:ui-tooling")
}
