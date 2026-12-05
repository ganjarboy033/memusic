# MeeMusic (UI ala MeeTube + unduhan ala YMusic)

Arsitektur: shell native Kotlin (ExoPlayer/Media3, MediaSession, PiP, DownloadService, MediaMuxer) + UI WebView (assets/www).
Stream diambil dari Piped API (failover multi-instance, daftar instance di-refresh otomatis) atau extractor JS remote
(Setelan > "URL extractor JS remote": skrip harus mendefinisikan `window.Extractor = { streams: async (id, api) => ({...format Piped}) }`).

Build lokal:  gradle assembleRelease   (butuh JDK 17 + Android SDK 34)
Build CI:     push ke GitHub -> Actions -> artifact "MeeMusic-apk"

Catatan:
- Video >=720p digabung video+audio di perangkat dengan MediaMuxer (tanpa ffmpeg). MP4 = H.264+AAC, WEBM = VP9+Opus.
- MP3: Android tidak punya encoder MP3. `Mp3Hook.convert()` di DownloadService.kt adalah titik sambung; default menyimpan M4A.
- Release ditandatangani dengan debug key agar bisa langsung diinstal; ganti dengan keystore sendiri untuk distribusi.
