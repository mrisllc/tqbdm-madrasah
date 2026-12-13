# Keep WebView JS interfaces and AndroidX WebKit classes
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
