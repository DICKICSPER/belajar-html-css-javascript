(function () {
  var STORAGE_KEY = "belajar_web_terpadu_progress";
  var THEME_KEY = "belajar_web_terpadu_theme";
  var SANDBOX_KEY = "belajar_web_terpadu_sandbox_code";
  var SANDBOX_TEMPLATE_KEY = "belajar_web_terpadu_sandbox_tpl";

  var htmlModules = [
    { id: "html-struktur", num: "MODUL 1", wajib: true, title: "Struktur Dasar Dokumen HTML", desc: "Setiap halaman HTML wajib diawali dengan <code>&lt;!DOCTYPE html&gt;</code> agar browser tahu ini adalah dokumen HTML5. Di dalamnya terdapat tag utama <code>&lt;html&gt;</code> yang membungkus <code>&lt;head&gt;</code> serta <code>&lt;body&gt;</code>.", code: "<h1>Halo, Dunia!</h1>\n<p>Ini adalah konten yang tampil di dalam tag &lt;body&gt;.</p>" },
    { id: "html-teks", num: "MODUL 2", wajib: true, title: "Teks, Heading & Paragraf", desc: "Gunakan <code>&lt;h1&gt;</code> sampai <code>&lt;h6&gt;</code> untuk hierarki judul, <code>&lt;p&gt;</code> untuk paragraf, <code>&lt;strong&gt;</code> untuk tebal penting, <code>&lt;em&gt;</code> untuk miring, <code>&lt;br&gt;</code> untuk pindah baris, dan <code>&lt;hr&gt;</code> untuk garis pemisah.", code: "<h1>Judul Utama (h1)</h1>\n<h2>Subjudul (h2)</h2>\n<p>Paragraf dengan kata <strong>tebal penting</strong> dan <em>miring</em>.</p>\n<hr>\n<p>Baris pertama<br>Baris kedua setelah tag br.</p>" },
    { id: "html-link", num: "MODUL 3", wajib: true, title: "Tautan (Hyperlink)", desc: "Tag <code>&lt;a&gt;</code> digunakan untuk membuat tautan antar halaman dengan atribut <code>href</code>. Gunakan <code>target=\"_blank\"</code> untuk membuka di tab baru.", code: "<p><a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\" style=\"color:#ea580c;font-weight:700\">Dokumentasi MDN (Tab Baru) →</a></p>" },
    { id: "html-gambar", num: "MODUL 4", wajib: true, title: "Gambar & Figure", desc: "Gunakan <code>&lt;img src=\"...\" alt=\"...\"&gt;</code> untuk menampilkan gambar. Gunakan <code>&lt;figure&gt;</code> dan <code>&lt;figcaption&gt;</code> untuk keterangan gambar.", code: "<figure style=\"margin:0;text-align:center\">\n  <div style=\"padding:20px;border-radius:12px;background:linear-gradient(135deg,#fed7aa,#fdba74);color:#7c2d12;font-weight:700\">Contoh Gambar (src=\"foto.jpg\")</div>\n  <figcaption style=\"font-size:13px;color:#475569;margin-top:6px\">Keterangan gambar menggunakan figcaption</figcaption>\n</figure>" },
    { id: "html-list", num: "MODUL 5", wajib: true, title: "Daftar (List: ul, ol, dl)", desc: "HTML memiliki 3 jenis daftar: <code>&lt;ul&gt;</code> (poin bulat), <code>&lt;ol&gt;</code> (bernomor), dan <code>&lt;dl&gt;</code> (pasangan istilah <code>&lt;dt&gt;</code> dan definisi <code>&lt;dd&gt;</code>).", code: "<ul><li>HTML (Struktur)</li><li>CSS (Tampilan)</li></ul>\n<ol><li>Tulis kode</li><li>Lihat hasil</li></ol>" },
    { id: "html-tabel", num: "MODUL 6", wajib: true, title: "Tabel Data", desc: "Tabel dibuat dengan <code>&lt;table&gt;</code>, baris <code>&lt;tr&gt;</code>, sel judul <code>&lt;th&gt;</code>, dan sel data <code>&lt;td&gt;</code> di dalam <code>&lt;thead&gt;</code> dan <code>&lt;tbody&gt;</code>.", code: "<table border=\"1\" cellpadding=\"8\" style=\"border-collapse:collapse;width:100%\">\n  <thead><tr style=\"background:#ffedd5;color:#7c2d12\"><th>Materi</th><th>Tingkat</th></tr></thead>\n  <tbody><tr><td>Struktur Dasar</td><td>Pemula</td></tr><tr><td>Formulir HTML</td><td>Menengah</td></tr></tbody>\n</table>" },
    { id: "html-form", num: "MODUL 7", wajib: true, title: "Formulir & Input Pengguna", desc: "Formulir dibuat menggunakan <code>&lt;form&gt;</code>, <code>&lt;label&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;select&gt;</code>, <code>&lt;textarea&gt;</code>, dan <code>&lt;button&gt;</code>.", code: "<form onsubmit=\"event.preventDefault(); document.getElementById('fs').textContent='Data berhasil dikirim!';\">\n  <label style=\"display:block;margin-bottom:6px\">Nama: <input type=\"text\" placeholder=\"Budi\" required style=\"padding:6px;width:100%\"></label>\n  <label style=\"display:block;margin-bottom:6px\">Email: <input type=\"email\" placeholder=\"budi@email.com\" required style=\"padding:6px;width:100%\"></label>\n  <button type=\"submit\" style=\"padding:7px 14px;background:#ea580c;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer\">Kirim Data</button>\n  <p id=\"fs\" style=\"color:#16a34a;font-weight:700;margin:8px 0 0\"></p>\n</form>" },
    { id: "html-semantic", num: "MODUL 8", wajib: true, title: "HTML5 Semantik", desc: "Gunakan <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, dan <code>&lt;footer&gt;</code> agar struktur halaman jelas.", code: "<div style=\"display:grid;gap:6px;color:#fff;font-weight:700;font-size:13px;text-align:center\">\n  <header style=\"background:#ea580c;padding:8px;border-radius:8px\">&lt;header&gt;</header>\n  <nav style=\"background:#fb923c;padding:6px;border-radius:8px\">&lt;nav&gt;</nav>\n  <main style=\"background:#0284c7;padding:12px;border-radius:8px\">&lt;main&gt; / &lt;section&gt;</main>\n  <footer style=\"background:#334155;padding:8px;border-radius:8px\">&lt;footer&gt;</footer>\n</div>" },
    { id: "html-media", num: "MODUL 9", wajib: false, title: "Media (Audio & Video)", desc: "HTML5 mendukung pemutaran suara dan video langsung di browser menggunakan <code>&lt;audio controls&gt;</code> dan <code>&lt;video controls&gt;</code>.", code: "<p>Audio: <code>&lt;audio controls src=\"musik.mp3\"&gt;&lt;/audio&gt;</code></p>\n<p>Video: <code>&lt;video controls width=\"320\" src=\"video.mp4\"&gt;&lt;/video&gt;</code></p>" },
    { id: "html-iframe", num: "MODUL 10", wajib: false, title: "Iframe (Menyematkan Halaman)", desc: "Tag <code>&lt;iframe&gt;</code> digunakan untuk menyematkan halaman web lain, peta, atau video di dalam halaman HTML saat ini.", code: "<code>&lt;iframe src=\"https://example.com\" title=\"Contoh\" width=\"100%\" height=\"200\"&gt;&lt;/iframe&gt;</code>" },
    { id: "html-container", num: "MODUL 11", wajib: false, title: "Wadah Umum (div & span)", desc: "Gunakan <code>&lt;div&gt;</code> sebagai wadah blok dan <code>&lt;span&gt;</code> sebagai wadah sebaris (inline) untuk menata gaya elemen.", code: "<div style=\"padding:10px;background:#e0e7ff;color:#1e3a8a;border-radius:8px\">Di dalam <strong>&lt;div&gt;</strong>, kata <span style=\"color:#dc2626;font-weight:700\">&lt;span&gt; merah ini</span> sebaris.</div>" },
    { id: "html-komentar", num: "MODUL 12", wajib: false, title: "Komentar & Entitas HTML", desc: "Komentar ditulis dengan <code>&lt;!-- catatan --&gt;</code>. Entitas HTML seperti <code>&amp;lt;</code>, <code>&amp;gt;</code>, dan <code>&amp;copy;</code> menampilkan karakter khusus.", code: "<!-- Tidak tampil di browser -->\n<p>Simbol: &lt; | &gt; | &copy; 2026 Belajar Web</p>" }
  ];

  var cssModules = [
    { id: "css-pengenalan", num: "MODUL 1", wajib: true, title: "Pengenalan & Cara Menulis CSS", desc: "Ada 3 cara menulis CSS: <strong>Inline</strong>, <strong>Internal</strong> (<code>&lt;style&gt;</code>), dan <strong>External</strong> (<code>style.css</code>).", code: "/* External (Direkomendasikan) */\n<link rel=\"stylesheet\" href=\"style.css\">", preview: '<div style="display:grid;gap:8px;font-size:14px;width:100%"><div style="padding:8px 12px;border-radius:8px;background:#dbeafe;color:#1e3a8a"><strong>Inline CSS:</strong> uji cepat satu elemen.</div><div style="padding:8px 12px;border-radius:8px;background:#dcfce7;color:#14532d"><strong>External CSS:</strong> terbaik untuk proyek besar.</div></div>', blockPreview: true },
    { id: "css-selector", num: "MODUL 2", wajib: true, title: "Selector CSS", desc: "Selector menentukan elemen yang diberi gaya: Element (<code>p</code>), Class (<code>.kartu</code>), ID (<code>#utama</code>), dan Universal (<code>*</code>).", code: "p { color: #334155; }\n.kartu { border: 2px solid #2563eb; }\n#utama { font-weight: 800; }", preview: '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"><span style="padding:6px 12px;border-radius:8px;background:#e2e8f0;color:#0f172a;font-size:13px"><code>p</code> Element</span><span style="padding:6px 12px;border-radius:8px;border:2px solid #2563eb;color:#2563eb;font-weight:700;font-size:13px"><code>.kartu</code> Class</span><span style="padding:6px 12px;border-radius:8px;background:#4f46e5;color:#fff;font-weight:700;font-size:13px"><code>#utama</code> ID</span></div>' },
    { id: "css-warna", num: "MODUL 3", wajib: true, interactive: "warna", title: "Warna & Background", desc: "Atur warna teks dengan <code>color</code>, warna latar dengan <code>background-color</code>, dan transparansi menggunakan <code>opacity</code>." },
    { id: "css-box-model", num: "MODUL 4", wajib: true, interactive: "boxmodel", title: "Box Model (Margin, Padding & Border)", desc: "Setiap elemen terdiri dari konten, <code>padding</code> (jarak dalam), <code>border</code> (garis tepi), dan <code>margin</code> (jarak luar)." },
    { id: "css-tipografi", num: "MODUL 5", wajib: true, interactive: "tipografi", title: "Tipografi & Font", desc: "Atur <code>font-size</code>, <code>line-height</code>, dan <code>font-weight</code> agar teks nyaman dibaca." },
    { id: "css-display-posisi", num: "MODUL 6", wajib: true, title: "Display & Posisi", desc: "Properti <code>display</code> mengatur alur elemen dan <code>position</code> (<code>relative</code>, <code>absolute</code>, <code>sticky</code>) mengatur penempatan presisi.", code: ".induk { position: relative; }\n.badge { position: absolute; top: -8px; right: -8px; }", preview: '<div style="position:relative;padding:14px 20px;background:var(--surface);border:2px solid #2563eb;border-radius:12px;font-weight:700;font-size:13px">Induk (relative)<span style="position:absolute;top:-10px;right:-10px;background:#ef4444;color:#fff;font-size:11px;padding:2px 8px;border-radius:999px">absolute</span></div>' },
    { id: "css-flexbox", num: "MODUL 7", wajib: true, interactive: "flexbox", title: "Flexbox (Layout 1 Dimensi)", desc: "Gunakan <code>display: flex</code> untuk menata item sejajar beserta perataan dan <code>gap</code>." },
    { id: "css-grid", num: "MODUL 8", wajib: true, interactive: "grid", title: "CSS Grid (Layout 2 Dimensi)", desc: "Gunakan <code>display: grid</code> untuk membuat tata letak baris &amp; kolom responsif." },
    { id: "css-border-radius", num: "MODUL 9", wajib: false, interactive: "border", title: "Border & Border-Radius", desc: "Bentuk sudut elemen menggunakan <code>border-radius</code> dan ubah gaya garis tepi menggunakan <code>border-style</code>." },
    { id: "css-shadow-transform", num: "MODUL 10", wajib: false, interactive: "shadow", title: "Box Shadow & Transform", desc: "Tambahkan kedalaman visual dengan <code>box-shadow</code> serta <code>transform</code> (<code>rotate</code> &amp; <code>scale</code>)." },
    { id: "css-pseudo-animasi", num: "MODUL 11", wajib: true, title: "Pseudo-class, Transisi & Animasi", desc: "Gunakan <code>:hover</code>, <code>:focus</code>, <code>transition</code>, dan <code>@keyframes</code> untuk efek interaktif yang mulus.", code: ".tombol { transition: transform 0.25s ease; }\n.tombol:hover { transform: translateY(-3px); }", preview: '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px"><button type="button" class="demo-hover-btn">Hover Saya</button><input type="text" class="demo-focus-input" placeholder="Klik (:focus)" /><div class="demo-anim-box">CSS</div><div class="demo-spin"></div></div>' },
    { id: "css-responsif", num: "MODUL 12", wajib: true, title: "Desain Responsif & Media Query", desc: "Gunakan <code>@media</code> query agar layout otomatis menyesuaikan layar HP, tablet, dan desktop.", code: "@media (max-width: 768px) {\n  .grid-kartu { grid-template-columns: 1fr; }\n}", preview: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;text-align:center;font-size:12px;font-weight:700;width:100%"><div style="padding:10px;border-radius:10px;background:#dbeafe;color:#1e3a8a">Desktop &gt;1024px</div><div style="padding:10px;border-radius:10px;background:#e0e7ff;color:#312e81">Tablet 768px</div><div style="padding:10px;border-radius:10px;background:#dcfce7;color:#14532d">Mobile &le;680px</div></div>', blockPreview: true }
  ];

  var jsModules = [
    { id: "js-pengenalan", num: "MODUL 1", wajib: true, title: "Pengenalan & Cara Menulis JS", desc: "JavaScript membuat website dinamis. Gunakan file eksternal <code>&lt;script src=\"script.js\"&gt;&lt;/script&gt;</code> agar rapi.", code: "<script src=\"script.js\"><\/script>", preview: '<div class="console-out"><span class="console-prefix">&gt; </span>console.log("Halo dari JavaScript!");</div>' },
    { id: "js-variabel", num: "MODUL 2", wajib: true, interactive: "variabel", title: "Variabel & Tipe Data", desc: "Gunakan <code>const</code> untuk nilai tetap dan <code>let</code> untuk nilai yang dapat berubah." },
    { id: "js-operator", num: "MODUL 3", wajib: true, interactive: "operator", title: "Operator Aritmatika & Perbandingan", desc: "Lakukan perhitungan matematika dan perbandingan nilai (<code>===</code>, <code>&gt;</code>, <code>&lt;</code>)." },
    { id: "js-percabangan", num: "MODUL 4", wajib: true, interactive: "percabangan", title: "Percabangan if / else & switch", desc: "Jalankan blok kode berbeda berdasarkan kondisi nilai ujian." },
    { id: "js-perulangan", num: "MODUL 5", wajib: true, interactive: "perulangan", title: "Perulangan for & while", desc: "Ulangi tugas secara otomatis tanpa menulis kode berulang-ulang." },
    { id: "js-function", num: "MODUL 6", wajib: true, interactive: "function", title: "Function & Arrow Function", desc: "Bungkus logika agar bisa dipanggil kembali menggunakan <code>function</code> atau Arrow Function (<code>=&gt;</code>)." },
    { id: "js-array", num: "MODUL 7", wajib: true, interactive: "array", title: "Array & Method Populer", desc: "Coba method <code>push()</code>, <code>pop()</code>, <code>reverse()</code>, dan <code>filter()</code> secara langsung." },
    { id: "js-object", num: "MODUL 8", wajib: false, title: "Object & Key-Value Pair", desc: "Object menyimpan data berpasangan (<code>key: value</code>) seperti profil atau produk.", code: "const siswa = { nama: \"Rina\", umur: 16, jurusan: \"RPL\" };\nconsole.log(siswa.nama);", preview: '<div class="console-out"><span class="console-prefix">&gt; </span>siswa.nama =&gt; "Rina" | jurusan =&gt; "RPL"</div>' },
    { id: "js-dom", num: "MODUL 9", wajib: true, interactive: "dom", title: "DOM Manipulation", desc: "Ubah teks, warna, dan visibilitas elemen HTML melalui <code>document.querySelector()</code>." },
    { id: "js-event", num: "MODUL 10", wajib: true, interactive: "event", title: "Event Listener (Klik, Hover & Input)", desc: "Gunakan <code>addEventListener()</code> untuk merespons interaksi pengguna." },
    { id: "js-template", num: "MODUL 11", wajib: false, title: "Template Literals & Destructuring", desc: "Gunakan backtick (<code>`...`</code>) dan <code>${variabel}</code> untuk string rapi.", code: "const { nama, skor } = { nama: \"Budi\", skor: 95 };\nconst msg = `Skor ${nama}: ${skor}`;", preview: '<div class="console-out"><span class="console-prefix">&gt; </span>"Skor Budi: 95"</div>' },
    { id: "js-async", num: "MODUL 12", wajib: true, interactive: "async", title: "Async / Await & Promise", desc: "Tangani operasi asynchronous seperti fetch API tanpa membekukan halaman." }
  ];

  var syntaxData = {
    html: [
      { tag: "<!DOCTYPE html>", cat: "Struktur", desc: "Deklarasi dokumen HTML5.", ex: "<!DOCTYPE html>", out: '<span class="out-badge">Mode Standar HTML5</span>' },
      { tag: "<html> / <head> / <body>", cat: "Struktur", desc: "Kerangka utama dokumen HTML.", ex: "<html lang=\"id\"><head></head><body></body></html>", out: '<span class="out-badge">Struktur root dokumen</span>' },
      { tag: "<h1> - <h6>", cat: "Teks", desc: "Judul dan subjudul.", ex: "<h1>Judul Utama</h1>", out: '<strong style="font-size:1.1rem">Judul Utama</strong>' },
      { tag: "<p> / <strong> / <em>", cat: "Teks", desc: "Paragraf, teks tebal, dan miring.", ex: "<p>Teks <strong>penting</strong></p>", out: '<span>Teks <strong>penting</strong></span>' },
      { tag: "<a>", cat: "Link & Media", desc: "Hyperlink antar halaman.", ex: '<a href="https://example.com">Link</a>', out: '<a href="#kamus" style="color:var(--accent);font-weight:700">Link</a>' },
      { tag: "<img>", cat: "Link & Media", desc: "Menampilkan gambar dengan src dan alt.", ex: '<img src="foto.jpg" alt="Foto">', out: '<span class="out-badge">Gambar: foto.jpg</span>' },
      { tag: "<ul> / <ol> / <li>", cat: "List & Tabel", desc: "Daftar poin dan bernomor.", ex: "<ul><li>Item 1</li></ul>", out: '<ul style="margin:0;padding-left:18px"><li>Item 1</li></ul>' },
      { tag: "<table> / <tr> / <td>", cat: "List & Tabel", desc: "Tabel data.", ex: "<table><tr><td>Isi</td></tr></table>", out: '<span class="out-badge">Sel Tabel: Isi</span>' },
      { tag: "<form> / <input> / <button>", cat: "Formulir", desc: "Elemen formulir pengguna.", ex: '<input type="email" placeholder="Email">', out: '<input type="email" placeholder="Email" style="padding:3px 6px;border:1px solid var(--border);border-radius:6px;max-width:140px">' },
      { tag: "<header> / <nav> / <main> / <footer>", cat: "Semantik", desc: "Tag HTML5 semantik untuk SEO & aksesibilitas.", ex: "<header><h1>Situs</h1></header>", out: '<span class="out-sem" style="background:#ea580c">Header Semantik</span>' }
    ],
    css: [
      { tag: "margin / padding", cat: "Box Model", desc: "Jarak luar (margin) dan jarak dalam (padding).", ex: "padding: 16px; margin: 12px;", out: '<span class="out-badge">Spasi Box Model</span>' },
      { tag: "border / border-radius", cat: "Box Model", desc: "Garis tepi dan sudut membulat.", ex: "border: 2px solid #2563eb; border-radius: 12px;", out: '<span style="border:2px solid #2563eb;padding:3px 10px;border-radius:999px;font-size:12px">Kotak</span>' },
      { tag: "display: flex", cat: "Layout", desc: "Tata letak 1 dimensi yang fleksibel.", ex: "display: flex; justify-content: space-between;", out: '<span class="out-badge">Flex Row</span>' },
      { tag: "display: grid", cat: "Layout", desc: "Tata letak baris dan kolom 2 dimensi.", ex: "display: grid; grid-template-columns: repeat(2, 1fr);", out: '<span class="out-badge">Grid 2 Kolom</span>' },
      { tag: "color / background-color", cat: "Warna", desc: "Warna teks dan latar belakang.", ex: "color: #2563eb; background: #dbeafe;", out: '<span style="color:#2563eb;background:#dbeafe;padding:3px 8px;border-radius:6px;font-weight:700">Biru</span>' },
      { tag: "font-size / font-weight", cat: "Teks", desc: "Ukuran dan ketebalan huruf.", ex: "font-size: 1.1rem; font-weight: 800;", out: '<strong style="font-size:1rem">Extra Bold</strong>' },
      { tag: "box-shadow / transform", cat: "Efek & Animasi", desc: "Bayangan dan transformasi elemen.", ex: "box-shadow: 0 8px 18px rgba(79,70,229,0.28);", out: '<span style="padding:3px 8px;border-radius:6px;box-shadow:0 4px 12px rgba(79,70,229,0.3)">Bayangan</span>' },
      { tag: "transition / animation", cat: "Efek & Animasi", desc: "Efek transisi dan animasi @keyframes.", ex: "transition: all 0.25s ease;", out: '<span class="out-badge">Transisi Halus</span>' }
    ],
    js: [
      { tag: "let / const", cat: "Dasar & Variabel", desc: "Deklarasi variabel (let) dan konstanta (const).", ex: "const PI = 3.14; let skor = 10;", out: '<span class="out-badge">PI=3.14, skor=10</span>' },
      { tag: "if / else / switch", cat: "Logika & Loop", desc: "Percabangan kondisi.", ex: "if (nilai >= 75) { return 'Lulus'; }", out: '<span class="out-badge">"Lulus"</span>' },
      { tag: "for / while", cat: "Logika & Loop", desc: "Perulangan otomatis.", ex: "for (let i = 1; i <= 3; i++) {}", out: '<span class="out-badge">1, 2, 3</span>' },
      { tag: "Array.map() / filter()", cat: "Array & Object", desc: "Mengubah atau menyaring array.", ex: "[1, 2, 3].map(n => n * 2);", out: '<span class="out-badge">[2, 4, 6]</span>' },
      { tag: "Arrow Function (=>)", cat: "Fungsi & Async", desc: "Sintaks fungsi modern yang ringkas.", ex: "const tambah = (a, b) => a + b;", out: '<span class="out-badge">tambah(2,3) => 5</span>' },
      { tag: "async / await / fetch()", cat: "Fungsi & Async", desc: "Mengambil data asynchronous dari API.", ex: "const res = await fetch(url);", out: '<span class="out-badge">Response JSON</span>' },
      { tag: "querySelector() / textContent", cat: "DOM & Event", desc: "Memilih dan mengubah teks elemen HTML.", ex: "document.querySelector('#judul').textContent = 'Halo';", out: '<span class="out-badge">Teks Berubah</span>' },
      { tag: "addEventListener()", cat: "DOM & Event", desc: "Merespons klik, hover, atau input pengguna.", ex: "btn.addEventListener('click', fn);", out: '<span class="out-badge">Event Terpasang</span>' }
    ]
  };

  var sandboxTemplates = {
    profil: '<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <title>Profil Saya</title>\n  <style>\n    body { font-family: system-ui, sans-serif; background: #f8fafc; margin: 0; padding: 24px; color: #0f172a; }\n    .kartu { max-width: 420px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 10px 24px rgba(15,23,42,0.08); text-align: center; }\n    .avatar { width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, #f97316, #4f46e5); color: #fff; display: grid; place-items: center; font-size: 28px; font-weight: 800; margin: 0 auto 12px; }\n    .tag { display: inline-block; background: #ffedd5; color: #c2410c; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; margin: 4px; }\n  </style>\n</head>\n<body>\n  <main class="kartu">\n    <div class="avatar">B</div>\n    <h1 style="margin:0 0 6px">Budi Santoso</h1>\n    <p style="color:#475569;margin:0 0 14px">Pelajar Web Development HTML5, CSS3 &amp; JavaScript.</p>\n    <div><span class="tag">HTML5</span><span class="tag">CSS3</span><span class="tag">JavaScript</span></div>\n  </main>\n</body>\n</html>',
    formulir: '<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <title>Formulir</title>\n  <style>\n    body { font-family: system-ui, sans-serif; background: #f1f5f9; margin: 0; padding: 20px; }\n    form { max-width: 400px; margin: 0 auto; background: #fff; padding: 20px; border-radius: 14px; box-shadow: 0 8px 20px rgba(0,0,0,0.06); }\n    label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 10px; }\n    input { width: 100%; box-sizing: border-box; padding: 8px; margin-top: 4px; border: 1px solid #cbd5e1; border-radius: 8px; }\n    button { width: 100%; padding: 10px; background: #ea580c; color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; }\n  </style>\n</head>\n<body>\n  <form onsubmit="event.preventDefault(); document.getElementById(\'m\').textContent=\'Berhasil dikirim!\';">\n    <h2 style="margin-top:0">Daftar</h2>\n    <label>Nama <input type="text" required></label>\n    <label>Email <input type="email" required></label>\n    <button type="submit">Kirim</button>\n    <p id="m" style="color:#16a34a;font-weight:700;text-align:center"></p>\n  </form>\n</body>\n</html>',
    tabel: '<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <title>Jadwal</title>\n  <style>\n    body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; }\n    table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 10px; overflow: hidden; }\n    th, td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n    th { background: #2563eb; color: #fff; }\n  </style>\n</head>\n<body>\n  <h2>Jadwal Belajar</h2>\n  <table><thead><tr><th>Hari</th><th>Materi</th></tr></thead><tbody><tr><td>Senin</td><td>HTML5</td></tr><tr><td>Rabu</td><td>CSS3</td></tr><tr><td>Jumat</td><td>JavaScript</td></tr></tbody></table>\n</body>\n</html>',
    kosong: '<!DOCTYPE html>\n<html lang="id">\n<head><meta charset="UTF-8"><title>Halaman Baru</title></head>\n<body><h1>Halo dari Code Editor!</h1></body>\n</html>'
  };

  var completed = {};
  try { completed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { completed = {}; }
  function saveProgress() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(completed)); } catch (e) {} }

  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1600);
  }

  function fallbackCopy(text, btn) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {}
    if (btn) {
      var old = btn.textContent;
      btn.textContent = "Tersalin!";
      setTimeout(function () { btn.textContent = old; }, 1200);
    }
    showToast("Kode disalin ke clipboard");
  }

  function copyText(text, btn) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        if (btn) {
          var old = btn.textContent;
          btn.textContent = "Tersalin!";
          setTimeout(function () { btn.textContent = old; }, 1200);
        }
        showToast("Kode disalin ke clipboard");
      }).catch(function () { fallbackCopy(text, btn); });
    } else {
      fallbackCopy(text, btn);
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function buildIsolatedHtmlDoc(snippet) {
    return '<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><style>body{font-family:system-ui,-apple-system,sans-serif;margin:12px;color:#0f172a;background:#fff;line-height:1.5;}</style></head><body>' + snippet + '</body></html>';
  }

  // Theme
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    document.getElementById("themeToggle").textContent = t === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
  }
  try {
    var st = localStorage.getItem(THEME_KEY);
    if (st === "dark" || st === "light") applyTheme(st);
  } catch (e) {}
  document.getElementById("themeToggle").addEventListener("click", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // Sidebar & Navigation + Escape key support + history.replaceState
  var currentView = "beranda";
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("sidebarOverlay");
  function closeSidebar() { sidebar.classList.remove("open"); overlay.classList.remove("open"); }
  document.getElementById("menuToggle").addEventListener("click", function () { sidebar.classList.add("open"); overlay.classList.add("open"); });
  document.getElementById("closeSidebar").addEventListener("click", closeSidebar);
  overlay.addEventListener("click", closeSidebar);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSidebar(); });

  function renderSidebar() {
    var c = document.getElementById("sidebarContent");
    var titleEl = document.getElementById("sidebarTitle");
    c.innerHTML = "";
    var activeList = currentView === "css" ? cssModules : (currentView === "js" ? jsModules : htmlModules);
    var groupLabel = currentView === "css" ? "12 Modul CSS" : (currentView === "js" ? "12 Modul JavaScript" : "12 Modul HTML");
    var targetView = currentView === "css" ? "css" : (currentView === "js" ? "js" : "html");
    titleEl.textContent = "Navigasi Materi";

    var h = document.createElement("div");
    h.className = "sidebar-group-title";
    h.textContent = groupLabel;
    c.appendChild(h);

    activeList.forEach(function (item) {
      var b = document.createElement("button");
      b.className = "sidebar-link";
      b.type = "button";
      b.innerHTML = "<span>" + escapeHtml(item.title) + '</span><span class="sidebar-check">' + (completed[item.id] ? "✓" : "") + "</span>";
      b.addEventListener("click", function () { switchView(targetView, item.id); });
      c.appendChild(b);
    });

    var h2 = document.createElement("div");
    h2.className = "sidebar-group-title";
    h2.textContent = "Alat & Referensi";
    c.appendChild(h2);

    [{ v: "kamus", l: "Kamus Syntax Terpadu" }, { v: "editor", l: "Code Editor (Sandbox)" }].forEach(function (nav) {
      var nb = document.createElement("button");
      nb.className = "sidebar-link";
      nb.type = "button";
      nb.innerHTML = "<span>" + nav.l + "</span><span>→</span>";
      nb.addEventListener("click", function () { switchView(nav.v); });
      c.appendChild(nb);
    });
  }

  function switchView(name, scrollId) {
    currentView = name;
    document.querySelectorAll(".view").forEach(function (v) { v.classList.remove("active"); });
    var target = document.getElementById("view-" + name);
    if (target) target.classList.add("active");
    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-view-target") === name);
    });
    try { history.replaceState(null, "", "#" + name); } catch (e) {}
    renderSidebar();
    closeSidebar();
    if (scrollId) {
      setTimeout(function () {
        var el = document.getElementById(scrollId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  document.querySelectorAll("[data-view-target]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      switchView(el.getAttribute("data-view-target"));
    });
  });

  function updateProgressUI() {
    var hDone = htmlModules.filter(function (m) { return Boolean(completed[m.id]); }).length;
    var cDone = cssModules.filter(function (m) { return Boolean(completed[m.id]); }).length;
    var jDone = jsModules.filter(function (m) { return Boolean(completed[m.id]); }).length;
    var totalDone = hDone + cDone + jDone;
    var pct = Math.round((totalDone / 36) * 100);
    document.getElementById("progressSummaryText").textContent = totalDone + " dari 36 modul selesai (" + pct + "%)";
    document.getElementById("overallProgressBar").style.width = pct + "%";
    document.getElementById("htmlProgText").textContent = hDone + "/12";
    document.getElementById("htmlProgBar").style.width = Math.round((hDone / 12) * 100) + "%";
    document.getElementById("cssProgText").textContent = cDone + "/12";
    document.getElementById("cssProgBar").style.width = Math.round((cDone / 12) * 100) + "%";
    document.getElementById("jsProgText").textContent = jDone + "/12";
    document.getElementById("jsProgBar").style.width = Math.round((jDone / 12) * 100) + "%";
    document.querySelectorAll(".btn-complete").forEach(function (b) {
      var d = Boolean(completed[b.getAttribute("data-mod-id")]);
      b.classList.toggle("completed", d);
      b.textContent = d ? "✓ Selesai" : "Tandai Selesai";
    });
    renderSidebar();
  }

  document.getElementById("resetProgressBtn").addEventListener("click", function () {
    completed = {};
    saveProgress();
    updateProgressUI();
    showToast("Semua progres direset");
  });

  // Render HTML Modules (using isolated iframe sandbox srcdoc)
  function renderHtmlModules() {
    var cont = document.getElementById("htmlModulesContainer");
    htmlModules.forEach(function (mod) {
      var card = document.createElement("article");
      card.className = "card module-card";
      card.id = mod.id;
      card.innerHTML =
        '<div class="module-meta"><span class="module-num">' + escapeHtml(mod.num) + "</span>" +
        (mod.wajib ? '<span class="badge-wajib">Wajib</span>' : "") + "</div>" +
        "<h2>" + escapeHtml(mod.title) + "</h2>" +
        '<p class="desc-text">' + mod.desc + "</p>" +
        '<div class="module-actions">' +
        '<button type="button" class="btn-complete" data-mod-id="' + mod.id + '">Tandai Selesai</button>' +
        '<button type="button" class="btn-outline" data-copy>Salin Kode</button>' +
        '<button type="button" class="btn-outline" data-reset>↺ Reset</button>' +
        "</div>" +
        '<textarea class="code-editor" spellcheck="false"></textarea>' +
        '<span class="field-label">Pratinjau Langsung (Terisolasi)</span>' +
        '<iframe class="module-iframe" sandbox="allow-scripts allow-forms" title="Pratinjau ' + escapeHtml(mod.title) + '"></iframe>';
      var ta = card.querySelector("textarea");
      var iframe = card.querySelector("iframe");
      ta.value = mod.code;
      iframe.srcdoc = buildIsolatedHtmlDoc(mod.code);
      ta.addEventListener("input", function () { iframe.srcdoc = buildIsolatedHtmlDoc(ta.value); });
      card.querySelector("[data-copy]").addEventListener("click", function (e) { copyText(ta.value, e.currentTarget); });
      card.querySelector("[data-reset]").addEventListener("click", function () { ta.value = mod.code; iframe.srcdoc = buildIsolatedHtmlDoc(mod.code); });
      card.querySelector(".btn-complete").addEventListener("click", function () { completed[mod.id] = !completed[mod.id]; saveProgress(); updateProgressUI(); });
      cont.appendChild(card);
    });
  }

  // Interactive Setup for CSS & JS
  function setupCssInteractive(card, mod) {
    var body = card.querySelector(".interactive-mount");
    var resetBtn = card.querySelector("[data-reset-mod]");
    var codeEl = card.querySelector("code.dynamic-code");
    var copyBtn = card.querySelector(".btn-copy-corner");
    var currentCode = "";
    function setCode(css) { currentCode = css; codeEl.textContent = css; }
    copyBtn.addEventListener("click", function () { copyText(currentCode, copyBtn); });

    if (mod.interactive === "boxmodel") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>margin</span><span class="control-value" data-val="m">12px</span></div><input type="range" class="ctrl-range" data-in="m" min="0" max="40" value="12"></div><div class="control-group"><div class="control-label-row"><span>padding</span><span class="control-value" data-val="p">18px</span></div><input type="range" class="ctrl-range" data-in="p" min="0" max="40" value="18"></div><div class="control-group"><div class="control-label-row"><span>border-width</span><span class="control-value" data-val="b">4px</span></div><input type="range" class="ctrl-range" data-in="b" min="0" max="16" value="4"></div></div><div class="preview-surface"><div class="bm-margin-layer"><div class="bm-box" style="width:180px">Konten</div></div></div>';
      var mIn = body.querySelector('[data-in="m"]'), pIn = body.querySelector('[data-in="p"]'), bIn = body.querySelector('[data-in="b"]');
      var ml = body.querySelector(".bm-margin-layer"), bx = body.querySelector(".bm-box");
      function updBM() {
        body.querySelector('[data-val="m"]').textContent = mIn.value + "px";
        body.querySelector('[data-val="p"]').textContent = pIn.value + "px";
        body.querySelector('[data-val="b"]').textContent = bIn.value + "px";
        ml.style.padding = mIn.value + "px"; bx.style.padding = pIn.value + "px"; bx.style.borderWidth = bIn.value + "px";
        setCode(".box {\n  margin: " + mIn.value + "px;\n  padding: " + pIn.value + "px;\n  border: " + bIn.value + "px solid #10b981;\n}");
      }
      [mIn, pIn, bIn].forEach(function (el) { el.addEventListener("input", updBM); });
      resetBtn.addEventListener("click", function () { mIn.value = 12; pIn.value = 18; bIn.value = 4; updBM(); });
      updBM();
    } else if (mod.interactive === "warna") {
      body.innerHTML = '<div class="controls-panel"><div class="ctrl-color-row"><label class="control-group" style="flex:1"><span class="control-label-row">Warna Teks</span><input type="color" class="ctrl-color" data-in="fg" value="#ffffff"></label><label class="control-group" style="flex:1"><span class="control-label-row">Background</span><input type="color" class="ctrl-color" data-in="bg" value="#2563eb"></label></div><div class="control-group"><div class="control-label-row"><span>opacity</span><span class="control-value" data-val="op">1</span></div><input type="range" class="ctrl-range" data-in="op" min="0.2" max="1" step="0.05" value="1"></div></div><div class="preview-surface"><div class="demo-target" style="padding:16px 24px;border-radius:12px;font-weight:800">Contoh Warna</div></div>';
      var fg = body.querySelector('[data-in="fg"]'), bg = body.querySelector('[data-in="bg"]'), op = body.querySelector('[data-in="op"]'), tg = body.querySelector(".demo-target");
      function updW() { body.querySelector('[data-val="op"]').textContent = op.value; tg.style.color = fg.value; tg.style.backgroundColor = bg.value; tg.style.opacity = op.value; setCode(".kartu { color: " + fg.value + "; background: " + bg.value + "; opacity: " + op.value + "; }"); }
      [fg, bg, op].forEach(function (el) { el.addEventListener("input", updW); });
      resetBtn.addEventListener("click", function () { fg.value = "#ffffff"; bg.value = "#2563eb"; op.value = "1"; updW(); });
      updW();
    } else if (mod.interactive === "tipografi") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>font-size</span><span class="control-value" data-val="fs">16px</span></div><input type="range" class="ctrl-range" data-in="fs" min="12" max="28" value="16"></div><div class="control-group"><div class="control-label-row"><span>font-weight</span></div><select class="ctrl-select" data-in="fw"><option value="400">400 (Normal)</option><option value="700">700 (Bold)</option><option value="800">800 (Extra Bold)</option></select></div></div><div class="preview-surface block-mode"><p class="demo-target" style="margin:0">Tipografi yang rapi membuat website nyaman dibaca di semua perangkat.</p></div>';
      var fs = body.querySelector('[data-in="fs"]'), fw = body.querySelector('[data-in="fw"]'), tp = body.querySelector(".demo-target");
      function updT() { body.querySelector('[data-val="fs"]').textContent = fs.value + "px"; tp.style.fontSize = fs.value + "px"; tp.style.fontWeight = fw.value; setCode("p { font-size: " + fs.value + "px; font-weight: " + fw.value + "; }"); }
      [fs, fw].forEach(function (el) { el.addEventListener("input", updT); el.addEventListener("change", updT); });
      resetBtn.addEventListener("click", function () { fs.value = 16; fw.value = "400"; updT(); });
      updT();
    } else if (mod.interactive === "flexbox") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>justify-content</span></div><select class="ctrl-select" data-in="jc"><option value="flex-start">flex-start</option><option value="center">center</option><option value="space-between" selected>space-between</option></select></div><div class="control-group"><div class="control-label-row"><span>gap</span><span class="control-value" data-val="g">10px</span></div><input type="range" class="ctrl-range" data-in="g" min="0" max="28" value="10"></div></div><div class="preview-surface block-mode"><div class="demo-flex" style="display:flex;width:100%"><div style="padding:12px 16px;border-radius:10px;background:#2563eb;color:#fff;font-weight:700">1</div><div style="padding:12px 16px;border-radius:10px;background:#4f46e5;color:#fff;font-weight:700">2</div><div style="padding:12px 16px;border-radius:10px;background:#10b981;color:#fff;font-weight:700">3</div></div></div>';
      var jc = body.querySelector('[data-in="jc"]'), g = body.querySelector('[data-in="g"]'), df = body.querySelector(".demo-flex");
      function updF() { body.querySelector('[data-val="g"]').textContent = g.value + "px"; df.style.justifyContent = jc.value; df.style.gap = g.value + "px"; setCode(".container { display: flex; justify-content: " + jc.value + "; gap: " + g.value + "px; }"); }
      [jc, g].forEach(function (el) { el.addEventListener("input", updF); el.addEventListener("change", updF); });
      resetBtn.addEventListener("click", function () { jc.value = "space-between"; g.value = 10; updF(); });
      updF();
    } else if (mod.interactive === "grid") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>Kolom</span><span class="control-value" data-val="cols">3</span></div><input type="range" class="ctrl-range" data-in="cols" min="1" max="4" value="3"></div></div><div class="preview-surface block-mode"><div class="demo-grid" style="display:grid;gap:8px;width:100%"><div style="padding:10px;background:#2563eb;color:#fff;border-radius:8px;text-align:center;font-weight:700">1</div><div style="padding:10px;background:#4f46e5;color:#fff;border-radius:8px;text-align:center;font-weight:700">2</div><div style="padding:10px;background:#10b981;color:#fff;border-radius:8px;text-align:center;font-weight:700">3</div><div style="padding:10px;background:#0ea5e9;color:#fff;border-radius:8px;text-align:center;font-weight:700">4</div></div></div>';
      var cols = body.querySelector('[data-in="cols"]'), dg = body.querySelector(".demo-grid");
      function updG() { body.querySelector('[data-val="cols"]').textContent = cols.value; dg.style.gridTemplateColumns = "repeat(" + cols.value + ", minmax(0, 1fr))"; setCode(".grid { display: grid; grid-template-columns: repeat(" + cols.value + ", 1fr); gap: 8px; }"); }
      cols.addEventListener("input", updG);
      resetBtn.addEventListener("click", function () { cols.value = 3; updG(); });
      updG();
    } else if (mod.interactive === "border") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>border-radius</span><span class="control-value" data-val="br">12px</span></div><input type="range" class="ctrl-range" data-in="br" min="0" max="40" value="12"></div></div><div class="preview-surface"><div class="demo-target" style="padding:14px 24px;border:4px solid #2563eb;font-weight:700">Border &amp; Radius</div></div>';
      var br = body.querySelector('[data-in="br"]'), bt = body.querySelector(".demo-target");
      function updB() { body.querySelector('[data-val="br"]').textContent = br.value + "px"; bt.style.borderRadius = br.value + "px"; setCode(".kotak { border: 4px solid #2563eb; border-radius: " + br.value + "px; }"); }
      br.addEventListener("input", updB);
      resetBtn.addEventListener("click", function () { br.value = 12; updB(); });
      updB();
    } else if (mod.interactive === "shadow") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>Shadow Blur</span><span class="control-value" data-val="bl">18px</span></div><input type="range" class="ctrl-range" data-in="bl" min="0" max="40" value="18"></div><div class="control-group"><div class="control-label-row"><span>rotate</span><span class="control-value" data-val="rt">0deg</span></div><input type="range" class="ctrl-range" data-in="rt" min="-15" max="15" value="0"></div></div><div class="preview-surface"><div class="demo-target" style="padding:14px 24px;background:linear-gradient(135deg,#2563eb,#4f46e5);color:#fff;border-radius:12px;font-weight:800">Efek Kartu</div></div>';
      var bl = body.querySelector('[data-in="bl"]'), rt = body.querySelector('[data-in="rt"]'), stg = body.querySelector(".demo-target");
      function updS() { body.querySelector('[data-val="bl"]').textContent = bl.value + "px"; body.querySelector('[data-val="rt"]').textContent = rt.value + "deg"; stg.style.boxShadow = "0 10px " + bl.value + "px rgba(79,70,229,0.35)"; stg.style.transform = "rotate(" + rt.value + "deg)"; setCode(".kartu { box-shadow: 0 10px " + bl.value + "px rgba(79,70,229,0.35); transform: rotate(" + rt.value + "deg); }"); }
      [bl, rt].forEach(function (el) { el.addEventListener("input", updS); });
      resetBtn.addEventListener("click", function () { bl.value = 18; rt.value = 0; updS(); });
      updS();
    }
  }

  function setupJsInteractive(card, mod) {
    var body = card.querySelector(".interactive-mount");
    var resetBtn = card.querySelector("[data-reset-mod]");
    var codeEl = card.querySelector("code.dynamic-code");
    var copyBtn = card.querySelector(".btn-copy-corner");
    var currentCode = "";
    function setCode(js) { currentCode = js; codeEl.textContent = js; }
    copyBtn.addEventListener("click", function () { copyText(currentCode, copyBtn); });

    if (mod.interactive === "variabel") {
      body.innerHTML = '<div class="controls-panel"><div class="controls-grid-2"><div class="control-group"><label class="control-label-row">Nama</label><input type="text" class="ctrl-input" data-in="nama" value="Andi" /></div><div class="control-group"><label class="control-label-row">Umur</label><input type="number" class="ctrl-input" data-in="umur" value="17" /></div></div></div><div class="preview-surface"><div class="console-out" data-out></div></div>';
      var nIn = body.querySelector('[data-in="nama"]'), uIn = body.querySelector('[data-in="umur"]'), out = body.querySelector("[data-out]");
      function updV() { var n = nIn.value || "Tamu", u = Number(uIn.value || 0); out.textContent = "> Halo, " + n + " (" + u + " thn). typeof umur => \"number\""; setCode("const nama = " + JSON.stringify(n) + ";\nlet umur = " + u + ";\nconsole.log(`Halo, ${nama} (${umur} thn)`);"); }
      [nIn, uIn].forEach(function (el) { el.addEventListener("input", updV); });
      resetBtn.addEventListener("click", function () { nIn.value = "Andi"; uIn.value = "17"; updV(); });
      updV();
    } else if (mod.interactive === "operator") {
      body.innerHTML = '<div class="controls-panel"><div class="controls-grid-2"><div class="control-group"><div class="control-label-row"><span>A</span><span class="control-value" data-val="a">10</span></div><input type="range" class="ctrl-range" data-in="a" min="1" max="50" value="10"></div><div class="control-group"><div class="control-label-row"><span>B</span><span class="control-value" data-val="b">5</span></div><input type="range" class="ctrl-range" data-in="b" min="1" max="50" value="5"></div></div><select class="ctrl-select" data-in="op"><option value="+">+</option><option value="-">-</option><option value="*">*</option><option value="/">/</option><option value="===">===</option></select></div><div class="preview-surface"><div class="console-out" data-out></div></div>';
      var aR = body.querySelector('[data-in="a"]'), bR = body.querySelector('[data-in="b"]'), opS = body.querySelector('[data-in="op"]'), outO = body.querySelector("[data-out]");
      function updO() { var a = Number(aR.value), b = Number(bR.value), op = opS.value; body.querySelector('[data-val="a"]').textContent = a; body.querySelector('[data-val="b"]').textContent = b; var r = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : op === "/" ? (a / b).toFixed(2) : (a === b); outO.textContent = "> " + a + " " + op + " " + b + " => " + r; setCode("console.log(" + a + " " + op + " " + b + "); // " + r); }
      [aR, bR, opS].forEach(function (el) { el.addEventListener("input", updO); el.addEventListener("change", updO); });
      resetBtn.addEventListener("click", function () { aR.value = 10; bR.value = 5; opS.value = "+"; updO(); });
      updO();
    } else if (mod.interactive === "percabangan") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>Nilai</span><span class="control-value" data-val="n">82</span></div><input type="range" class="ctrl-range" data-in="n" min="0" max="100" value="82"></div></div><div class="preview-surface"><div style="display:flex;align-items:center;gap:12px"><div class="grade-badge" data-badge>B</div><strong data-status></strong></div></div>';
      var nR = body.querySelector('[data-in="n"]'), bg = body.querySelector("[data-badge]"), stEl = body.querySelector("[data-status]");
      function updP() { var n = Number(nR.value), g = n >= 85 ? "A" : n >= 75 ? "B" : n >= 60 ? "C" : "D"; body.querySelector('[data-val="n"]').textContent = n; bg.textContent = g; bg.style.background = g === "A" ? "#16a34a" : g === "B" ? "#2563eb" : g === "C" ? "#d97706" : "#dc2626"; stEl.textContent = "Nilai " + n + " — Grade " + g; setCode("const nilai = " + n + "; // Grade " + g); }
      nR.addEventListener("input", updP);
      resetBtn.addEventListener("click", function () { nR.value = 82; updP(); });
      updP();
    } else if (mod.interactive === "perulangan") {
      body.innerHTML = '<div class="controls-panel"><div class="control-group"><div class="control-label-row"><span>Iterasi</span><span class="control-value" data-val="j">5</span></div><input type="range" class="ctrl-range" data-in="j" min="1" max="8" value="5"></div></div><div class="preview-surface"><div class="console-out" data-out></div></div>';
      var jR = body.querySelector('[data-in="j"]'), outL = body.querySelector("[data-out]");
      function updL() { var j = Number(jR.value), arr = []; body.querySelector('[data-val="j"]').textContent = j; for (var i = 1; i <= j; i++) arr.push("Iterasi ke-" + i); outL.textContent = arr.join("\n"); setCode("for (let i = 1; i <= " + j + "; i++) { console.log(i); }"); }
      jR.addEventListener("input", updL);
      resetBtn.addEventListener("click", function () { jR.value = 5; updL(); });
      updL();
    } else if (mod.interactive === "function") {
      body.innerHTML = '<div class="controls-panel"><input type="text" class="ctrl-input" data-in="nm" value="Siti" /></div><div class="preview-surface"><div class="console-out" data-out></div></div>';
      var nmI = body.querySelector('[data-in="nm"]'), outF = body.querySelector("[data-out]");
      function updFn() { var nm = nmI.value || "Teman"; outF.textContent = "> sapa(" + JSON.stringify(nm) + ") => \"Halo, " + nm + "!\""; setCode("const sapa = (nama) => `Halo, ${nama}!`;\nsapa(" + JSON.stringify(nm) + ");"); }
      nmI.addEventListener("input", updFn);
      resetBtn.addEventListener("click", function () { nmI.value = "Siti"; updFn(); });
      updFn();
    } else if (mod.interactive === "array") {
      body.innerHTML = '<div class="controls-panel"><div class="ctrl-btn-row"><button type="button" class="btn-action" data-act="push">+ push("Mangga")</button><button type="button" class="btn-outline" data-act="pop">- pop()</button><button type="button" class="btn-outline" data-act="rev">⇄ reverse()</button></div></div><div class="preview-surface"><div class="pill-list" data-pills></div></div>';
      var buah = ["Apel", "Jeruk", "Kiwi"], pills = body.querySelector("[data-pills]");
      function renderArr() { pills.innerHTML = buah.length ? buah.map(function (x) { return '<span class="item-pill">' + escapeHtml(x) + "</span>"; }).join("") : '<span class="item-pill muted-pill">[]</span>'; setCode("const buah = " + JSON.stringify(buah) + ";"); }
      body.querySelector('[data-act="push"]').addEventListener("click", function () { buah.push("Mangga"); renderArr(); });
      body.querySelector('[data-act="pop"]').addEventListener("click", function () { buah.pop(); renderArr(); });
      body.querySelector('[data-act="rev"]').addEventListener("click", function () { buah.reverse(); renderArr(); });
      resetBtn.addEventListener("click", function () { buah = ["Apel", "Jeruk", "Kiwi"]; renderArr(); });
      renderArr();
    } else if (mod.interactive === "dom") {
      body.innerHTML = '<div class="controls-panel"><input type="text" class="ctrl-input" data-in="txt" value="Halo dari DOM!" /></div><div class="preview-surface"><div class="dom-demo-card" style="background:#f59e0b;color:#0f172a" data-card>Halo dari DOM!</div></div>';
      var tIn = body.querySelector('[data-in="txt"]'), dc = body.querySelector("[data-card]");
      function updD() { dc.textContent = tIn.value || "Kartu Kosong"; setCode("document.querySelector('#kartu').textContent = " + JSON.stringify(dc.textContent) + ";"); }
      tIn.addEventListener("input", updD);
      resetBtn.addEventListener("click", function () { tIn.value = "Halo dari DOM!"; updD(); });
      updD();
    } else if (mod.interactive === "event") {
      body.innerHTML = '<div class="controls-panel"><div class="ctrl-btn-row"><button type="button" class="btn-action" data-ev="click">Klik Saya</button></div></div><div class="preview-surface"><div class="console-out" data-log>Menunggu klik...</div></div>';
      var logEl = body.querySelector("[data-log]"), cnt = 0;
      setCode("btn.addEventListener('click', () => console.log('Diklik!'));");
      body.querySelector('[data-ev="click"]').addEventListener("click", function () { cnt++; logEl.textContent = "[click] Tombol diklik " + cnt + "x"; });
      resetBtn.addEventListener("click", function () { cnt = 0; logEl.textContent = "Menunggu klik..."; });
    } else if (mod.interactive === "async") {
      body.innerHTML = '<div class="controls-panel"><div class="ctrl-btn-row"><button type="button" class="btn-action" data-sim>▶ Simulasi Fetch Data (1 detik)</button></div></div><div class="preview-surface"><div class="console-out" data-out>Status: idle</div></div>';
      var simBtn = body.querySelector("[data-sim]"), outAs = body.querySelector("[data-out]");
      var asyncTimer = null; // Proper timer tracking so Reset cancels pending timeout
      setCode("async function ambilData() {\n  await new Promise(r => setTimeout(r, 1000));\n  console.log('resolved ✓');\n}");
      simBtn.addEventListener("click", function () {
        clearTimeout(asyncTimer);
        simBtn.disabled = true;
        outAs.textContent = "> Status: pending...";
        asyncTimer = setTimeout(function () {
          outAs.textContent = "> Status: resolved ✓ — Data diterima!";
          simBtn.disabled = false;
          showToast("Promise resolved!");
        }, 1000);
      });
      resetBtn.addEventListener("click", function () {
        clearTimeout(asyncTimer);
        asyncTimer = null;
        simBtn.disabled = false;
        outAs.textContent = "Status: idle";
      });
    }
  }

  function renderTrackModules(containerId, list, setupFn) {
    var cont = document.getElementById(containerId);
    list.forEach(function (mod) {
      var card = document.createElement("article");
      card.className = "card module-card";
      card.id = mod.id;
      if (mod.interactive) {
        card.innerHTML = '<div class="module-meta"><span class="module-num">' + escapeHtml(mod.num) + "</span>" + (mod.wajib ? '<span class="badge-wajib">Wajib</span>' : "") + '<span class="badge-interaktif">Interaktif</span></div><h2>' + escapeHtml(mod.title) + '</h2><p class="desc-text">' + mod.desc + '</p><div class="module-actions"><button type="button" class="btn-complete" data-mod-id="' + mod.id + '">Tandai Selesai</button><button type="button" class="btn-outline" data-reset-mod>↺ Reset</button></div><div class="interactive-mount"></div><div class="code-block-wrap"><button type="button" class="btn-copy-corner">Salin Kode</button><pre class="code-pre"><code class="dynamic-code"></code></pre></div>';
        setupFn(card, mod);
      } else {
        card.innerHTML = '<div class="module-meta"><span class="module-num">' + escapeHtml(mod.num) + "</span>" + (mod.wajib ? '<span class="badge-wajib">Wajib</span>' : "") + "</div><h2>" + escapeHtml(mod.title) + '</h2><p class="desc-text">' + mod.desc + '</p><div class="module-actions"><button type="button" class="btn-complete" data-mod-id="' + mod.id + '">Tandai Selesai</button></div><span class="field-label">Pratinjau Langsung</span><div class="preview-surface' + (mod.blockPreview ? " block-mode" : "") + '">' + mod.preview + '</div><div class="code-block-wrap"><button type="button" class="btn-copy-corner" data-copy-static>Salin Kode</button><pre class="code-pre"><code>' + escapeHtml(mod.code) + "</code></pre></div>";
        card.querySelector("[data-copy-static]").addEventListener("click", function (e) { copyText(mod.code, e.currentTarget); });
      }
      card.querySelector(".btn-complete").addEventListener("click", function () { completed[mod.id] = !completed[mod.id]; saveProgress(); updateProgressUI(); });
      cont.appendChild(card);
    });
  }

  // Kamus Syntax Terpadu
  var activeLang = "html";
  var activeCat = "Semua";
  var searchInput = document.getElementById("syntaxSearch");
  var filterRow = document.getElementById("syntaxFilters");
  var tbody = document.getElementById("syntaxTableBody");
  var countEl = document.getElementById("syntaxCount");

  function renderKamusFilters() {
    var list = syntaxData[activeLang] || [];
    var cats = ["Semua"];
    list.forEach(function (s) { if (cats.indexOf(s.cat) === -1) cats.push(s.cat); });
    filterRow.innerHTML = "";
    cats.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (c === activeCat ? " active" : "");
      btn.textContent = c;
      btn.addEventListener("click", function () { activeCat = c; renderKamusFilters(); renderKamusTable(); });
      filterRow.appendChild(btn);
    });
  }

  function renderKamusTable() {
    var q = searchInput.value.trim().toLowerCase();
    var list = syntaxData[activeLang] || [];
    var filtered = list.filter(function (s) {
      return (activeCat === "Semua" || s.cat === activeCat) && (!q || s.tag.toLowerCase().indexOf(q) !== -1 || s.desc.toLowerCase().indexOf(q) !== -1 || s.cat.toLowerCase().indexOf(q) !== -1);
    });
    countEl.textContent = filtered.length + " item";
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:1.5rem">Tidak ada syntax yang cocok.</td></tr>';
      return;
    }
    tbody.innerHTML = filtered.map(function (s, i) {
      return '<tr><td><div class="syntax-tag-cell"><code class="syntax-code">' + escapeHtml(s.tag) + '</code><span class="cat-pill">' + escapeHtml(s.cat) + '</span></div></td><td><div>' + escapeHtml(s.desc) + '</div><div class="syntax-example-wrap"><pre class="syntax-example"><code>' + escapeHtml(s.ex) + '</code></pre><button type="button" class="btn-copy-syntax" data-idx="' + i + '">Salin</button></div></td><td><span class="syntax-output-label">Contoh Output</span><div class="syntax-output-box">' + s.out + "</div></td></tr>";
    }).join("");
    tbody.querySelectorAll(".btn-copy-syntax").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = filtered[Number(btn.getAttribute("data-idx"))];
        if (item) copyText(item.ex, btn);
      });
    });
  }

  document.querySelectorAll(".subtab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeLang = btn.getAttribute("data-lang");
      activeCat = "Semua";
      document.querySelectorAll(".subtab-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderKamusFilters();
      renderKamusTable();
    });
  });
  searchInput.addEventListener("input", renderKamusTable);

  // Code Editor Sandbox
  function initSandbox() {
    var codeEl = document.getElementById("sandboxCode");
    var previewEl = document.getElementById("sandboxPreview");
    var tplEl = document.getElementById("templateSelect");
    var autoRunEl = document.getElementById("autoRunToggle");
    var statusEl = document.getElementById("sandboxStatus");
    function run() { previewEl.srcdoc = codeEl.value; }
    function save() {
      try { localStorage.setItem(SANDBOX_KEY, codeEl.value); localStorage.setItem(SANDBOX_TEMPLATE_KEY, tplEl.value); } catch (e) {}
      if (statusEl) statusEl.textContent = "Tersimpan otomatis";
    }
    try {
      var st = localStorage.getItem(SANDBOX_TEMPLATE_KEY);
      if (st && sandboxTemplates[st]) tplEl.value = st;
      var sc = localStorage.getItem(SANDBOX_KEY);
      codeEl.value = sc !== null ? sc : sandboxTemplates[tplEl.value];
    } catch (e) { codeEl.value = sandboxTemplates.profil; }
    run();
    codeEl.addEventListener("input", function () { save(); if (autoRunEl.checked) run(); else if (statusEl) statusEl.textContent = "Belum dijalankan"; });
    tplEl.addEventListener("change", function () { if (sandboxTemplates[tplEl.value]) { codeEl.value = sandboxTemplates[tplEl.value]; save(); run(); showToast("Template dimuat"); } });
    document.getElementById("runSandboxBtn").addEventListener("click", function () { run(); showToast("Kode dijalankan"); });
    document.getElementById("copySandboxBtn").addEventListener("click", function (e) { copyText(codeEl.value, e.currentTarget); });
    document.getElementById("resetSandboxBtn").addEventListener("click", function () { codeEl.value = sandboxTemplates[tplEl.value] || sandboxTemplates.profil; save(); run(); showToast("Editor direset"); });
    document.getElementById("downloadSandboxBtn").addEventListener("click", function () {
      try {
        var blob = new Blob([codeEl.value], { type: "text/html;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url; a.download = "latihan-web.html";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        showToast("File latihan-web.html diunduh");
      } catch (e) { showToast("Gagal mengunduh file"); }
    });
  }

  // Back to Top
  var btt = document.getElementById("backToTop");
  window.addEventListener("scroll", function () { btt.classList.toggle("show", window.scrollY > 300); });
  btt.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Init
  try { renderHtmlModules(); } catch (e) {}
  try { renderTrackModules("cssModulesContainer", cssModules, setupCssInteractive); } catch (e) {}
  try { renderTrackModules("jsModulesContainer", jsModules, setupJsInteractive); } catch (e) {}
  try { renderKamusFilters(); renderKamusTable(); } catch (e) {}
  try { updateProgressUI(); } catch (e) {}
  try { initSandbox(); } catch (e) {}

  // Sync initial view from URL hash if present
  var initHash = (window.location.hash || "").replace("#", "");
  if (["beranda", "html", "css", "js", "kamus", "editor"].indexOf(initHash) !== -1) {
    switchView(initHash);
  }
})();
