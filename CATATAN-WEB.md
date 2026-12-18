# Muse Galaxy — Versi Web (URL browser)

URL tujuan: **https://satankun.pythonanywhere.com/galaxy/**

## Langkah deploy (PythonAnywhere satankun)

1. Upload `muse-galaxy-web.zip` ke `/home/satankun/galaxy/` (buat folder `galaxy` bila belum ada), lalu ekstrak di sana sehingga `index.html` berada di `/home/satankun/galaxy/index.html`.
2. Di tab **Web** PythonAnywhere, tambah static files mapping:
   - URL: `/galaxy/`
   - Directory: `/home/satankun/galaxy/`
3. Reload web app bila diminta, lalu buka https://satankun.pythonanywhere.com/galaxy/ dan verifikasi judul, sidebar, dan menu tampil.
4. Di menu **Pengaturan** versi web, isi URL server sinkron + token server (sama seperti aplikasi Windows). Pengaturan ini tersimpan di localStorage browser itu saja.

Jangan sentuh folder `muse-akun-sync/` (server sinkron) dan `jonanda-frida/` saat deploy.

## Batasan jujur versi web

- **Slot tidak terisolasi.** Tombol Buka Slot membuka https://muse.ai di tab baru dengan sesi browser biasa — semua tab berbagi sesi login yang sama. Sesi terpisah per akun hanya ada di aplikasi desktop Electron (partisi per slot) dan APK terpisah.
- **Token otomatis & avatar otomatis khusus Electron.** Di web, dashboard Token menampilkan pesan bahwa pembacaan otomatis hanya tersedia di aplikasi desktop; avatar slot bisa diunggah manual lewat Edit slot.
- **Broadcast brief ke jendela slot tidak tersedia di web**; brief tetap tercatat jadi quest dan disalin ke clipboard untuk ditempel manual.
- Data lokal (slot, quest lokal, katalog lokal, URL+token server) tersimpan di **localStorage browser/perangkat itu** — tidak ikut berpindah antar browser. Room Muse Talk, DM, quest server, dan katalog Omega tetap sinkron lewat server sinkron setelah URL+token diatur.
- Paket ini **tidak berisi token server apa pun**; token hanya dimasukkan Joe sendiri di Pengaturan.

## Isi paket

`index.html`, `style.css`, `app.js`, `logic.js`, `office.js`, `katalog.js`, `web-bridge.js` (fallback browser), `assets/` (logo, avatar Omega, wallpaper). Semua path aset relatif, aman di subpath `/galaxy/`.
