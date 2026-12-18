/* Fallback web Muse Galaxy: hanya aktif di browser biasa.
   Di aplikasi Electron, window.museGalaxy sudah disediakan preload,
   jadi file ini tidak menimpanya. Kemampuan khusus desktop (sesi slot
   terisolasi, avatar otomatis, baca token otomatis) tidak tersedia
   di web dan dilaporkan gagal secara jujur, bukan pura-pura berhasil. */
(function () {
  "use strict";
  if (window.museGalaxy) return;
  function gagal(alasan) {
    return Promise.resolve({ ok: false, alasan: alasan || "versi-web" });
  }
  window.museGalaxy = {
    versiWeb: true,
    bukaSlot: function () {
      /* Sesi browser biasa: semua tab berbagi sesi muse.ai yang sama,
         TIDAK terisolasi per slot seperti aplikasi desktop. */
      window.open("https://muse.ai", "_blank", "noopener");
      return Promise.resolve({ ok: true, terisolasi: false });
    },
    resetSlot: function () { return gagal("versi-web"); },
    broadcast: function () {
      return Promise.resolve({ ok: false, terisi: 0, alasan: "versi-web" });
    },
    mintaAvatar: function () { return gagal("versi-web"); },
    bacaUsage: function (slotId) {
      return Promise.resolve({
        ok: false, slotId: slotId, alasan: "versi-web", dibacaPada: Date.now()
      });
    },
    onUsageSlot: function () { return function () {}; },
    onAvatarSlot: function () { return function () {}; },
    onAvatarStatus: function () { return function () {}; }
  };
})();
