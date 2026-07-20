/* ============================================================
   Halaman ulang tahun Shafira Nanda Widjaya
   Berbasis template Harmann60/Happy-Birthday (MIT License)
   ============================================================ */

/* ┌──────────────────────────────────────────────────────────┐
   │  ISI BAGIAN INI                                          │
   │  Format: 'TAHUN-BULAN-TANGGAL'                           │
   │  Contoh: lahir 14 Agustus 2004 → '2004-08-14'            │
   └──────────────────────────────────────────────────────────┘ */
const TANGGAL_LAHIR = '2001-07-21T00:00:00';   // Shafira Nanda Widjaya


document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Penghitung usia langsung ---------- */
  const tglLahir = new Date(TANGGAL_LAHIR);
  const elPenghitung = document.getElementById('penghitung');

  function perbaruiUsia() {
    if (!elPenghitung) return;

    // Kalau tanggalnya salah tulis atau belum diisi, jangan tampilkan "NaN"
    if (isNaN(tglLahir.getTime()) || tglLahir > new Date()) {
      elPenghitung.textContent = '';
      return;
    }

    const kini = new Date();

    let tahun  = kini.getFullYear() - tglLahir.getFullYear();
    let bulan  = kini.getMonth()    - tglLahir.getMonth();
    let hari   = kini.getDate()     - tglLahir.getDate();
    let jam    = kini.getHours()    - tglLahir.getHours();
    let menit  = kini.getMinutes()  - tglLahir.getMinutes();
    let detik  = kini.getSeconds()  - tglLahir.getSeconds();

    if (detik < 0) { detik += 60; menit--; }
    if (menit < 0) { menit += 60; jam--; }
    if (jam   < 0) { jam   += 24; hari--; }
    if (hari  < 0) {
      const bulanLalu = new Date(kini.getFullYear(), kini.getMonth(), 0);
      hari += bulanLalu.getDate();
      bulan--;
    }
    if (bulan < 0) { bulan += 12; tahun--; }

    elPenghitung.innerHTML =
      `${tahun} tahun ${bulan} bulan ${hari} hari<br>` +
      `<span class="text-base opacity-80">${jam} jam ${menit} menit ${detik} detik</span>`;
  }
  perbaruiUsia();
  setInterval(perbaruiUsia, 1000);


  /* ---------- Foto & video pembuka ---------- */
  const heroFoto  = document.getElementById('hero-foto');
  const heroVideo = document.getElementById('hero-video');

  // Kalau img/hero.jpg tidak ada, buang saja — gradasi latar yang dipakai
  if (heroFoto) {
    if (heroFoto.complete && heroFoto.naturalWidth === 0) heroFoto.remove();
    else heroFoto.addEventListener('error', () => heroFoto.remove(), { once: true });
  }

  // Video hanya ditampilkan kalau img/hero.mp4 benar-benar bisa diputar
  if (heroVideo) {
    heroVideo.addEventListener('loadeddata', () => {
      heroVideo.classList.remove('hidden');
    }, { once: true });
  }


  /* ---------- Foto yang belum diunggah ditangani otomatis ---------- */
  function saatGagal(img, aksi) {
    if (img.complete) {
      if (img.naturalWidth === 0) aksi();
    } else {
      img.addEventListener('error', aksi, { once: true });
    }
  }

  // Linimasa: ganti dengan kotak "belum ada foto" supaya tata letak tidak rusak
  document.querySelectorAll('img[data-foto-cerita]').forEach(function (img) {
    saatGagal(img, function () {
      const kotak = document.createElement('div');
      kotak.className = img.className + ' foto-kosong';
      kotak.textContent = 'Foto belum ditambahkan';
      img.replaceWith(kotak);
    });
  });

  // Galeri & kartu favorit: slot yang fotonya belum ada langsung dihapus
  document.querySelectorAll('img[data-foto-hapus]').forEach(function (img) {
    saatGagal(img, function () {
      const slot = img.closest('[data-slot]');
      if (slot) slot.remove(); else img.remove();
    });
  });


  /* ---------- Animasi muncul saat digulir ---------- */
  if (window.AOS) {
    AOS.init({ duration: 800, once: true });
  }


  /* ---------- Geser baris "Hal-Hal Favoritmu" ---------- */
  const geser      = document.getElementById('geser-favorit');
  const tblKiri    = document.getElementById('geser-kiri');
  const tblKanan   = document.getElementById('geser-kanan');

  if (geser && tblKiri && tblKanan) {
    const kartu = geser.querySelector('[data-slot]');
    if (kartu) {
      const jarak = parseInt(getComputedStyle(kartu.parentElement).gap, 10) || 0;
      const lebar = kartu.offsetWidth + jarak;
      tblKanan.addEventListener('click', () => geser.scrollBy({ left:  lebar, behavior: 'smooth' }));
      tblKiri .addEventListener('click', () => geser.scrollBy({ left: -lebar, behavior: 'smooth' }));
    } else {
      tblKiri.remove();
      tblKanan.remove();
    }
  }


  /* ---------- Gerbang pembuka & musik latar ---------- */
  /* Semua browser modern melarang audio berbunyi sendiri sebelum pengunjung
     menyentuh halaman. Aturan ini tidak bisa dilewati lewat kode. Gerbang
     pembuka dipakai supaya satu ketukan pertama itu terasa wajar — dan lagunya
     langsung menyala begitu tombol Buka ditekan. */
  const gerbang    = document.getElementById('gerbang');
  const tombolBuka = document.getElementById('tombol-buka');
  const musik      = document.getElementById('musik');
  const tombol     = document.getElementById('tombol-musik');
  const ikon       = document.getElementById('ikon-musik');

  if (gerbang) document.body.style.overflow = 'hidden';

  let dimatikanSengaja = false;

  function putar() {
    if (!musik || dimatikanSengaja) return;
    const janji = musik.play();
    if (janji) janji.then(() => { if (ikon) ikon.textContent = '\uD83C\uDFB5'; }).catch(() => {});
  }

  function jeda() {
    if (!musik) return;
    musik.pause();
    if (ikon) ikon.textContent = '\uD83D\uDD07';
  }

  function bukaHalaman() {
    putar();
    if (!gerbang) return;
    gerbang.style.opacity = '0';
    gerbang.style.pointerEvents = 'none';
    document.body.style.overflow = '';
    setTimeout(function () { gerbang.remove(); }, 700);
  }

  if (tombolBuka) tombolBuka.addEventListener('click', bukaHalaman);

  if (musik && tombol && ikon) {
    // Tombol musik muncul kalau berkas lagunya benar-benar terbaca
    musik.addEventListener('loadedmetadata', function () {
      tombol.classList.add('tampil');
    }, { once: true });

    // Cadangan: sentuhan di mana pun tetap bisa memulai lagu
    document.addEventListener('click', putar);

    tombol.addEventListener('click', function (e) {
      e.stopPropagation();
      if (musik.paused) { dimatikanSengaja = false; putar(); }
      else              { dimatikanSengaja = true;  jeda();  }
    });
  }


  /* ---------- Kelopak sakura berjatuhan ---------- */
  const kanvas = document.getElementById('sakura-canvas');
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (kanvas && !kurangiGerak) {
    const ctx = kanvas.getContext('2d');
    let kelopak = [];
    const jumlah = 50;

    function ukurUlang() {
      kanvas.width  = window.innerWidth;
      kanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', ukurUlang);
    ukurUlang();

    function Kelopak() {
      this.x = Math.random() * kanvas.width;
      this.y = Math.random() * kanvas.height * 2 - kanvas.height;
      this.w = 25 + Math.random() * 15;
      this.h = 20 + Math.random() * 10;
      this.opacity = this.w / 40;
      this.xSpeed = 1.5 + Math.random() * 2;
      this.ySpeed = 1 + Math.random() * 1;
    }

    Kelopak.prototype.gambar = function () {
      if (this.y > kanvas.height || this.x > kanvas.width) {
        this.x = -this.w;
        this.y = Math.random() * kanvas.height * 2 - kanvas.height;
        this.xSpeed = 1.5 + Math.random() * 2;
        this.ySpeed = 1 + Math.random() * 1;
      }
      ctx.globalAlpha = this.opacity;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2, this.x + this.w, this.y, this.x + this.w / 2, this.y + this.h / 2);
      ctx.bezierCurveTo(this.x, this.y + this.h, this.x - this.w / 2, this.y, this.x, this.y);
      ctx.closePath();
      ctx.fillStyle = '#FFB7C5';
      ctx.fill();
    };

    Kelopak.prototype.perbarui = function () {
      this.x += this.xSpeed;
      this.y += this.ySpeed;
      this.gambar();
    };

    for (let i = 0; i < jumlah; i++) kelopak.push(new Kelopak());

    (function animasi() {
      ctx.clearRect(0, 0, kanvas.width, kanvas.height);
      kelopak.forEach(k => k.perbarui());
      requestAnimationFrame(animasi);
    })();
  }
});


/* ---------- Setelah semua foto selesai dimuat ---------- */
window.addEventListener('load', function () {

  // Sembunyikan bagian yang ternyata tidak punya foto sama sekali
  const isiFavorit = document.getElementById('isi-favorit');
  if (isiFavorit && isiFavorit.children.length === 0) {
    const bagian = isiFavorit.closest('[data-bagian]');
    if (bagian) bagian.remove();
  }

  const galeri = document.getElementById('galeri');
  if (galeri && galeri.children.length === 0) {
    const bagian = galeri.closest('[data-bagian]');
    if (bagian) bagian.remove();
    return;
  }

  // Galeri klik-untuk-perbesar
  if (galeri && window.lightGallery) {
    lightGallery(galeri, { speed: 500, download: false });
  }
});
