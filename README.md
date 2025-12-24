# Auto Reload Aw Snap Extension

Ekstensi Chromium yang secara otomatis me-reload halaman ketika mendeteksi halaman error "Aw, Snap!".

## Fitur

- Mendeteksi secara otomatis halaman error "Aw, Snap!" di Chromium
- Me-reload halaman secara otomatis setelah delay yang dapat dikonfigurasi
- Membatasi jumlah percobaan reload untuk mencegah loop tak terbatas
- Antarmuka pengaturan yang sederhana dan mudah digunakan

## Instalasi

1. Clone atau unduh repositori ini
2. Buka Chromium dan navigasi ke `chrome://extensions/`
3. Aktifkan "Developer mode" di pojok kanan atas
4. Klik "Load unpacked" dan pilih folder ekstensi ini
5. Ekstensi akan terinstal dan siap digunakan

## Penggunaan

1. Setelah terinstal, ekstensi akan secara otomatis memantau halaman error "Aw, Snap!"
2. Ketika error terdeteksi, halaman akan otomatis di-reload setelah delay yang ditentukan
3. Klik ikon ekstensi di toolbar untuk mengatur pengaturan:
   - Enable/Disable auto reload
   - Mengatur delay sebelum reload (100-10000ms)
   - Mengatur jumlah maksimal percobaan reload (1-10)

## Struktur File

```
├── manifest.json       # Konfigurasi ekstensi
├── background.js       # Service worker untuk menangani logika utama
├── content.js          # Content script untuk mendeteksi error
├── popup.html          # UI popup untuk pengaturan
├── popup.js            # JavaScript untuk popup
├── icons/              # Folder untuk icon ekstensi
└── README.md           # Dokumentasi
```

## Kompatibilitas

Ekstensi ini kompatibel dengan:
- Chromium 119 dan versi lebih baru
- Google Chrome 119 dan versi lebih baru
- Microsoft Edge 119 dan versi lebih baru
- Browser berbasis Chromium lainnya

## Pengembangan

Jika Anda ingin memodifikasi ekstensi ini:

1. `background.js` berisi logika utama untuk menangani error dan reload
2. `content.js` bertanggung jawab untuk mendeteksi halaman error "Aw, Snap!"
3. `popup.html` dan `popup.js` mengelola antarmuka pengaturan

## Lisensi

MIT License