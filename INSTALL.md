# Cara Instalasi Ekstensi Auto Reload Aw Snap

## Langkah-langkah Instalasi di Chromium/Chrome

1. **Buka Browser Chromium/Chrome**
   - Pastikan Anda menggunakan Chromium 119 atau versi lebih baru

2. **Buka Halaman Ekstensi**
   - Ketik `chrome://extensions/` di address bar dan tekan Enter
   - Atau klik menu tiga titik di pojok kanan atas → More tools → Extensions

3. **Aktifkan Mode Developer**
   - Di pojok kanan atas halaman ekstensi, aktifkan toggle "Developer mode"

4. **Instal Ekstensi**
   - Klik tombol "Load unpacked" yang muncul setelah mode developer diaktifkan
   - Arahkan ke folder tempat Anda menyimpan file-file ekstensi ini
   - Pilih folder dan klik "Select Folder"

5. **Verifikasi Instalasi**
   - Ekstensi "Auto Reload Aw Snap" akan muncul di daftar ekstensi
   - Ikon ekstensi akan muncul di toolbar browser

## Cara Menggunakan Ekstensi

1. **Pengaturan Awal**
   - Klik ikon ekstensi di toolbar browser
   - Atur preferensi Anda:
     - Enable/Disable auto reload
     - Delay sebelum reload (default: 2000ms)
     - Maksimal percobaan reload (default: 3 kali)

2. **Penggunaan Otomatis**
   - Ekstensi akan secara otomatis memantau halaman error "Aw, Snap!"
   - Ketika error terdeteksi, halaman akan otomatis di-reload setelah delay yang ditentukan
   - Jika masih error setelah mencapai maksimal percobaan, ekstensi akan berhenti mencoba

## Testing Ekstensi

Untuk menguji apakah ekstensi berfungsi dengan baik:

1. Buka halaman web yang mungkin menyebabkan error
2. Atau buka `chrome://crash` (ini akan menyebabkan tab crash)
3. Perhatikan apakah halaman otomatis di-reload setelah delay

## Troubleshooting

Jika ekstensi tidak berfungsi:

1. Pastikan ekstensi sudah diaktifkan di halaman `chrome://extensions/`
2. Coba reload halaman yang bermasalah secara manual
3. Periksa console error dengan membuka Developer Tools (F12)
4. Pastikan pengaturan ekstensi sudah sesuai dengan keinginan Anda

## Uninstall

Untuk menghapus ekstensi:

1. Buka `chrome://extensions/`
2. Temukan "Auto Reload Aw Snap" di daftar
3. Klik tombol "Remove" dan konfirmasi penghapusan