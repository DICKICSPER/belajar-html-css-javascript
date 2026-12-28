(function () {
  const STORAGE_KEY = "belajar_html_css_v3_progress";
  const THEME_KEY = "belajar_html_css_v3_theme";

  const htmlModules = [
    {
      id: "html-struktur",
      num: "MODUL 1",
      wajib: true,
      title: "Struktur Dasar HTML",
      desc: "Kerangka wajib setiap halaman web terdiri dari <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, dan <code>&lt;body&gt;</code>.",
      code: "<h1>Halo, Dunia!</h1>\n<p>Ini adalah halaman web HTML pertamaku di dalam tag <body>.</p>"
    },
    {
      id: "html-teks",
      num: "MODUL 2",
      wajib: true,
      title: "Teks & Tipografi",
      desc: "Gunakan heading <code>&lt;h1&gt;</code> - <code>&lt;h6&gt;</code> untuk judul, <code>&lt;p&gt;</code> untuk paragraf, serta <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;br&gt;</code>, dan <code>&lt;hr&gt;</code>.",
      code: "<h1>Judul Utama (h1)</h1>\n<h2>Subjudul (h2)</h2>\n<p>Paragraf dengan teks <strong>tebal</strong> dan <em>miring</em>.</p>\n<hr>\n<p>Baris satu<br>Baris dua</p>"
    },
    {
      id: "html-link",
      num: "MODUL 3",
      wajib: true,
      title: "Tautan (Link) & Gambar",
      desc: "Gunakan <code>&lt;a href=\"...\"&gt;</code> untuk berpindah halaman dan <code>&lt;img src=\"...\" alt=\"...\"&gt;</code> untuk menampilkan gambar.",
      code: "<p><a href=\"#beranda\" style=\"color:#4f46e5;font-weight:700\">Contoh Tautan ke Beranda →</a></p>\n<div style=\"padding:12px;border-radius:10px;background:#e0e7ff;color:#312e81;font-weight:600\">Placeholder Gambar (alt=\"Ilustrasi Web\")</div>"
    },
    {
      id: "html-form",
      num: "MODUL 4",
      wajib: true,
      title: "Formulir (Form & Input)",
      desc: "Kumpulkan data pengguna menggunakan <code>&lt;form&gt;</code>, <code>&lt;label&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;textarea&gt;</code>, <code>&lt;select&gt;</code>, dan <code>&lt;button&gt;</code>.",
      code: "<form onsubmit=\"event.preventDefault();\">\n  <label>Nama Lengkap:<br><input type=\"text\" placeholder=\"Masukkan nama\" style=\"padding:6px;width:100%;margin-top:4px\"></label><br><br>\n  <label>Email:<br><input type=\"email\" placeholder=\"nama@email.com\" style=\"padding:6px;width:100%;margin-top:4px\"></label><br><br>\n  <button type=\"submit\" style=\"padding:7px 14px;background:#4f46e5;color:#fff;border:none;border-radius:8px\">Kirim</button>\n</form>"
    },
    {
      id: "html-semantic",
      num: "MODUL 5",
      wajib: true,
      title: "HTML Semantik",
      desc: "Gunakan tag bermakna seperti <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, dan <code>&lt;footer&gt;</code>.",
      code: "<div style=\"display:grid;gap:6px;color:#fff;font-weight:700;font-size:13px;text-align:center\">\n  <header style=\"background:#f97316;padding:8px;border-radius:8px\">&lt;header&gt; Kepala Halaman</header>\n  <nav style=\"background:#fb923c;padding:6px;border-radius:8px\">&lt;nav&gt; Menu Navigasi</nav>\n  <main style=\"display:grid;grid-template-columns:2fr 1fr;gap:6px\">\n    <section style=\"background:#0284c7;padding:12px;border-radius:8px\">&lt;section&gt; / &lt;article&gt;</section>\n    <aside style=\"background:#7c3aed;padding:12px;border-radius:8px\">&lt;aside&gt;</aside>\n  </main>\n  <footer style=\"background:#334155;padding:8px;border-radius:8px\">&lt;footer&gt; Kaki Halaman</footer>\n</div>"
    },
    {
      id: "html-list",
      num: "MODUL 6",
      wajib: false,
      title: "Daftar (List)",
      desc: "Gunakan <code>&lt;ul&gt;</code> untuk daftar poin (bullet) dan <code>&lt;ol&gt;</code> untuk daftar bernomor, dengan setiap item dibungkus <code>&lt;li&gt;</code>.",
      code: "<h3>Daftar Belanja (&lt;ul&gt;)</h3>\n<ul>\n  <li>Buah-buahan</li>\n  <li>Sayur segar</li>\n  <li>Air mineral</li>\n</ul>"
    },
    {
      id: "html-tabel",
      num: "MODUL 7",
      wajib: false,
      title: "Tabel Data",
      desc: "Sajikan data terstruktur dengan <code>&lt;table&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code>, dan <code>&lt;td&gt;</code>.",
      code: "<table border=\"1\" cellpadding=\"8\" style=\"border-collapse:collapse;width:100%\">\n  <thead><tr><th>Materi</th><th>Status</th></tr></thead>\n  <tbody>\n    <tr><td>HTML Dasar</td><td>Siap</td></tr>\n    <tr><td>CSS Layout</td><td>Siap</td></tr>\n  </tbody>\n</table>"
    },
    {
      id: "html-media",
      num: "MODUL 8",
      wajib: false,
      title: "Media (Audio & Video)",
      desc: "Sematkan konten multimedia langsung di halaman menggunakan tag <code>&lt;audio&gt;</code> dan <code>&lt;video&gt;</code> dengan atribut <code>controls</code>.",
      code: "<div style=\"padding:12px;border-radius:10px;background:#f1f5f9;color:#0f172a\">\n  <strong>Contoh Tag:</strong><br>\n  <code>&lt;audio controls src=\"musik.mp3\"&gt;&lt;/audio&gt;</code><br>\n  <code>&lt;video controls width=\"320\" src=\"video.mp4\"&gt;&lt;/video&gt;</code>\n</div>"
    },
    {
      id: "html-komentar",
      num: "MODUL 9",
      wajib: false,
      title: "Komentar & Entitas HTML",
      desc: "Tambahkan catatan di kode dengan <code>&lt;!-- komentar --&gt;</code> dan tampilkan simbol khusus dengan entitas seperti <code>&amp;lt;</code>, <code>&amp;gt;</code>, dan <code>&amp;copy;</code>.",
      code: "<!-- Ini komentar yang tidak tampil di layar -->\n<p>Simbol tag ditulis dengan: &lt;div&gt; &amp; &lt;/div&gt;</p>\n<p>Hak cipta &copy; 2026 Belajar Web</p>"
    }
  ];

  const cssModules = [
    { id: "css-display", num: "MODUL 1", wajib: true, title: "Display & Overflow", desc: "Pahami perbedaan <code>block</code>, <code>inline</code>, <code>inline-block</code>, dan cara mengatasi teks meluber dengan <code>overflow</code>.", snippet: ".box {\n  display: inline-block;\n  width: 140px;\n  overflow: hidden;\n}" },
    { id: "css-units", num: "MODUL 2", wajib: true, title: "Satuan Ukuran (px, %, rem, em, vw, vh)", desc: "Bandingkan satuan absolut dan relatif secara langsung dengan menggeser slider di bawah.", custom: "units" },
    { id: "css-media", num: "MODUL 3", wajib: true, title: "Media Queries (Responsive Design)", desc: "Ubah jumlah kolom dan ukuran font otomatis sesuai lebar layar menggunakan <code>@media</code>.", snippet: "@media (max-width: 768px) {\n  .grid { grid-template-columns: 1fr; }\n}" },
    { id: "css-selectors", num: "MODUL 4", wajib: true, title: "CSS Selectors & Specificity", desc: "Pahami prioritas seleksi antara elemen, <code>.class</code>, <code>#id</code>, dan pseudo-class <code>:hover</code>.", snippet: "div p { color: gray; }\n.card p { color: blue; }\n#utama p { color: purple; }" },
    { id: "css-flexbox", num: "MODUL 5", wajib: true, title: "Flexbox (display: flex)", desc: "Atur tata letak satu dimensi secara rapi, rata tengah, dan responsif dengan <code>justify-content</code>, <code>align-items</code>, dan <code>gap</code>.", snippet: ".container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}" },
    { id: "css-grid", num: "MODUL 6", wajib: true, title: "CSS Grid (display: grid)", desc: "Susun layout dua dimensi (baris & kolom) menggunakan <code>grid-template-columns</code> dan <code>gap</code>.", snippet: ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}" },
    { id: "css-boxmodel", num: "MODUL 7", wajib: true, title: "Box Model", desc: "Setiap elemen CSS tersusun dari <code>content</code>, <code>padding</code>, <code>border</code>, dan <code>margin</code>.", snippet: ".box {\n  padding: 20px;\n  border: 2px solid #4f46e5;\n  margin: 16px;\n  box-sizing: border-box;\n}" },
    { id: "css-position", num: "MODUL 8", wajib: false, title: "Positioning", desc: "Kendalikan posisi elemen dengan <code>static</code>, <code>relative</code>, <code>absolute</code>, <code>fixed</code>, dan <code>sticky</code>.", snippet: ".header {\n  position: sticky;\n  top: 0;\n  z-index: 50;\n}" },
    { id: "css-typo", num: "MODUL 9", wajib: false, title: "Tipografi & Teks", desc: "Atur <code>font-family</code>, <code>font-size</code>, <code>font-weight</code>, <code>line-height</code>, dan <code>text-align</code>.", snippet: "h1 {\n  font-size: 2rem;\n  line-height: 1.2;\n  letter-spacing: -0.02em;\n}" },
    { id: "css-color", num: "MODUL 10", wajib: false, title: "Warna & Latar Belakang", desc: "Gunakan warna HEX, RGB/HSL, dan gradasi dengan <code>linear-gradient()</code>.", snippet: ".hero {\n  background: linear-gradient(135deg, #f97316, #6366f1);\n  color: #ffffff;\n}" },
    { id: "css-border", num: "MODUL 11", wajib: false, title: "Border & Bayangan", desc: "Perhalus sudut dengan <code>border-radius</code> dan beri kedalaman dengan <code>box-shadow</code>.", snippet: ".card {\n  border-radius: 16px;\n  box-shadow: 0 10px 28px rgba(15,23,42,.08);\n}" },
    { id: "css-vars", num: "MODUL 12", wajib: false, title: "CSS Variables", desc: "Simpan warna dan ukuran utama di <code>:root</code> agar mudah diganti (misalnya untuk Mode Gelap).", snippet: ":root {\n  --primary: #4f46e5;\n}\n.btn { background: var(--primary); }" },
    { id: "css-pseudo", num: "MODUL 13", wajib: false, title: "Pseudo-elements (::before & ::after)", desc: "Tambahkan elemen dekoratif seperti garis bawah atau efek spotlight tanpa menambah tag HTML.", snippet: ".card::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n}" },
    { id: "css-transition", num: "MODUL 14", wajib: false, title: "Transisi & Transform", desc: "Buat animasi hover halus menggunakan <code>transition</code> dan <code>transform</code>.", snippet: ".btn:hover {\n  transform: translateY(-2px);\n  transition: transform 0.2s ease;\n}" },
    { id: "css-keyframes", num: "MODUL 15", wajib: false, title: "Animasi (@keyframes)", desc: "Buat elemen bergerak otomatis secara berulang tanpa perlu pemicu hover.", snippet: "@keyframes pulse {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.05); }\n}" },
    { id: "css-filter", num: "MODUL 16", wajib: false, title: "Filter & Backdrop-filter", desc: "Terapkan efek blur, grayscale, atau kaca transparan (glassmorphism) pada elemen.", snippet: ".glass {\n  background: rgba(255,255,255,0.6);\n  backdrop-filter: blur(10px);\n}" }
  ];

  // Safe storage wrapper
  let memoryCompleted = {};
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return memoryCompleted;
    }
  }
  function saveProgress(data) {
    memoryCompleted = data;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  let completed = loadProgress();

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);
  } catch (e) {}

  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // View switching
  function switchView(viewName, scrollToId) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");

    document.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.viewTarget === viewName);
    });

    renderSidebar(viewName);
    closeMobileSidebar();
    closeDropdown();

    if (scrollToId) {
      setTimeout(() => {
        const el = document.getElementById(scrollToId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    observeReveals();
  }

  document.querySelectorAll("[data-view-target]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(el.dataset.viewTarget);
    });
  });

  // Dropdown
  const dropdown = document.getElementById("quickDropdown");
  const dropdownToggle = document.getElementById("dropdownToggle");
  function closeDropdown() {
    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }
  dropdownToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle("open");
    dropdownToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) closeDropdown();
  });
  document.querySelectorAll("[data-jump-view]").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(link.dataset.jumpView, link.dataset.jumpId);
    });
  });

  // Mobile sidebar
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
  }
  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebar.classList.add("open");
    overlay.classList.add("open");
  });
  document.getElementById("closeSidebar").addEventListener("click", closeMobileSidebar);
  overlay.addEventListener("click", closeMobileSidebar);

  function renderSidebar(activeView) {
    const container = document.getElementById("sidebarContent");
    container.innerHTML = "";

    const addGroup = (title, items, viewName) => {
      const h = document.createElement("div");
      h.className = "sidebar-group-title";
      h.textContent = title;
      container.appendChild(h);
      items.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "sidebar-link";
        btn.innerHTML = `<span>${item.title}</span><span class="sidebar-check">${completed[item.id] ? "✓" : ""}</span>`;
        btn.addEventListener("click", () => switchView(viewName, item.id));
        container.appendChild(btn);
      });
    };

    if (activeView === "css") {
      addGroup("Paling Penting & Wajib", cssModules.filter(m => m.wajib), "css");
      addGroup("Materi Pelengkap CSS", cssModules.filter(m => !m.wajib), "css");
    } else if (activeView === "html") {
      addGroup("Paling Penting & Wajib", htmlModules.filter(m => m.wajib), "html");
      addGroup("Materi Pelengkap HTML", htmlModules.filter(m => !m.wajib), "html");
    } else {
      addGroup("Jalur HTML (9 Modul)", htmlModules, "html");
      addGroup("Jalur CSS (16 Modul)", cssModules, "css");
    }
  }

  function updateProgressUI() {
    const htmlDone = htmlModules.filter(m => completed[m.id]).length;
    const cssDone = cssModules.filter(m => completed[m.id]).length;
    const totalDone = htmlDone + cssDone;
    const totalAll = htmlModules.length + cssModules.length;
    const pct = Math.round((totalDone / totalAll) * 100);

    document.getElementById("progressSummaryText").textContent = `${totalDone} dari ${totalAll} modul selesai (${pct}%)`;
    document.getElementById("overallProgressBar").style.width = `${pct}%`;
    document.getElementById("htmlProgressCount").textContent = `${htmlDone} / ${htmlModules.length}`;
    document.getElementById("cssProgressCount").textContent = `${cssDone} / ${cssModules.length}`;

    document.querySelectorAll(".btn-complete").forEach(btn => {
      const done = Boolean(completed[btn.dataset.modId]);
      btn.classList.toggle("completed", done);
      btn.textContent = done ? "✓ Selesai" : "Tandai Selesai";
    });

    const activeTab = document.querySelector(".tab-btn.active");
    renderSidebar(activeTab ? activeTab.dataset.viewTarget : "beranda");
  }

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    completed = {};
    saveProgress(completed);
    updateProgressUI();
  });

  function copyText(text, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    const old = btn.textContent;
    btn.textContent = "Tersalin!";
    setTimeout(() => { btn.textContent = old; }, 1200);
  }

  function renderHtmlModules() {
    const container = document.getElementById("htmlModulesContainer");
    htmlModules.forEach(mod => {
      const card = document.createElement("article");
      card.className = "card module-card reveal";
      card.id = mod.id;
      card.innerHTML = `
        <div class="module-meta">
          <span class="module-num">${mod.num}</span>
          ${mod.wajib ? '<span class="badge-wajib">Wajib</span>' : ""}
        </div>
        <h2>${mod.title}</h2>
        <p class="desc-text">${mod.desc}</p>
        <div class="module-actions">
          <button class="btn-complete magnetic" data-mod-id="${mod.id}">Tandai Selesai</button>
          <button class="btn-outline" data-copy>Salin Kode</button>
          <button class="btn-outline" data-reset>↺ Reset</button>
        </div>
        <label class="field-label">Editor Kode HTML</label>
        <textarea class="code-editor" spellcheck="false"></textarea>
        <span class="field-label">Pratinjau Langsung</span>
        <div class="preview-surface"></div>
      `;

      const textarea = card.querySelector("textarea");
      const preview = card.querySelector(".preview-surface");
      textarea.value = mod.code;
      preview.innerHTML = mod.code;

      textarea.addEventListener("input", () => {
        preview.innerHTML = textarea.value;
      });
      card.querySelector("[data-copy]").addEventListener("click", (e) => copyText(textarea.value, e.currentTarget));
      card.querySelector("[data-reset]").addEventListener("click", () => {
        textarea.value = mod.code;
        preview.innerHTML = mod.code;
      });
      card.querySelector(".btn-complete").addEventListener("click", () => {
        completed[mod.id] = !completed[mod.id];
        saveProgress(completed);
        updateProgressUI();
      });

      container.appendChild(card);
    });
  }

  function renderCssModules() {
    const container = document.getElementById("cssModulesContainer");
    cssModules.forEach(mod => {
      const card = document.createElement("article");
      card.className = "card module-card reveal";
      card.id = mod.id;

      if (mod.custom === "units") {
        card.innerHTML = `
          <div class="module-meta">
            <span class="module-num css">${mod.num}</span>
            <span class="badge-wajib">Wajib</span>
          </div>
          <h2>${mod.title}</h2>
          <p class="desc-text">${mod.desc}</p>
          <div class="module-actions">
            <button class="btn-complete magnetic" data-mod-id="${mod.id}">Tandai Selesai</button>
          </div>
          <div class="unit-controls">
            <label class="control-item">Root Font (html): <span id="uRootVal">16px</span>
              <input type="range" id="uRoot" min="10" max="24" value="16" />
            </label>
            <label class="control-item">Parent Font: <span id="uParentVal">20px</span>
              <input type="range" id="uParent" min="10" max="32" value="20" />
            </label>
            <label class="control-item">Lebar Wadah Induk: <span id="uWidthVal">360px</span>
              <input type="range" id="uWidth" min="200" max="600" value="360" />
            </label>
            <label class="control-item">Nilai Target: <span id="uTargetVal">10</span>
              <input type="range" id="uTarget" min="1" max="50" value="10" />
            </label>
          </div>
          <div class="units-stage" id="unitsStage"></div>
          <div class="table-responsive">
            <table class="ref-table">
              <thead>
                <tr><th>Satuan</th><th>Acuan Perhitungan</th><th>Sifat</th><th>Kapan Digunakan</th></tr>
              </thead>
              <tbody>
                <tr><td data-label="Satuan"><code>px</code></td><td data-label="Acuan">Piksel layar (tetap)</td><td data-label="Sifat">Absolut</td><td data-label="Penggunaan">Border tipis, ikon</td></tr>
                <tr><td data-label="Satuan"><code>%</code></td><td data-label="Acuan">Elemen induk (parent)</td><td data-label="Sifat">Relatif</td><td data-label="Penggunaan">Lebar kolom / kartu</td></tr>
                <tr><td data-label="Satuan"><code>rem</code></td><td data-label="Acuan">Font root (html)</td><td data-label="Sifat">Relatif</td><td data-label="Penggunaan">Font &amp; spacing utama</td></tr>
                <tr><td data-label="Satuan"><code>em</code></td><td data-label="Acuan">Font induk terdekat</td><td data-label="Sifat">Relatif</td><td data-label="Penggunaan">Padding tombol proporsional</td></tr>
                <tr><td data-label="Satuan"><code>vw</code></td><td data-label="Acuan">1% lebar viewport</td><td data-label="Sifat">Relatif</td><td data-label="Penggunaan">Hero &amp; teks responsif</td></tr>
                <tr><td data-label="Satuan"><code>vh</code></td><td data-label="Acuan">1% tinggi viewport</td><td data-label="Sifat">Relatif</td><td data-label="Penggunaan">Bagian full-screen</td></tr>
              </tbody>
            </table>
          </div>
        `;
      } else {
        card.innerHTML = `
          <div class="module-meta">
            <span class="module-num css">${mod.num}</span>
            ${mod.wajib ? '<span class="badge-wajib">Wajib</span>' : ""}
          </div>
          <h2>${mod.title}</h2>
          <p class="desc-text">${mod.desc}</p>
          <div class="module-actions">
            <button class="btn-complete magnetic" data-mod-id="${mod.id}">Tandai Selesai</button>
            <button class="btn-outline" data-copy>Salin Kode</button>
          </div>
          <div class="code-wrap">
            <pre class="code-block"><code>${mod.snippet}</code></pre>
          </div>
        `;
        card.querySelector("[data-copy]").addEventListener("click", (e) => copyText(mod.snippet, e.currentTarget));
      }

      card.querySelector(".btn-complete").addEventListener("click", () => {
        completed[mod.id] = !completed[mod.id];
        saveProgress(completed);
        updateProgressUI();
      });

      container.appendChild(card);
    });

    // Wire CSS Units sliders
    const updateUnits = () => {
      const root = Number(document.getElementById("uRoot").value);
      const parent = Number(document.getElementById("uParent").value);
      const width = Number(document.getElementById("uWidth").value);
      const target = Number(document.getElementById("uTarget").value);

      document.getElementById("uRootVal").textContent = `${root}px`;
      document.getElementById("uParentVal").textContent = `${parent}px`;
      document.getElementById("uWidthVal").textContent = `${width}px`;
      document.getElementById("uTargetVal").textContent = `${target}`;

      const vw = Math.round((window.innerWidth * target) / 100);
      const vh = Math.round((window.innerHeight * target) / 100);
      const rows = [
        { label: `${target}px`, px: target },
        { label: `${target}%`, px: Math.round((width * target) / 100) },
        { label: `${target}rem`, px: root * target },
        { label: `${target}em`, px: parent * target },
        { label: `${target}vw`, px: vw },
        { label: `${target}vh`, px: vh }
      ];
      const maxPx = Math.max(100, ...rows.map(r => r.px));
      const stage = document.getElementById("unitsStage");
      stage.innerHTML = rows.map(r => `
        <div class="unit-row">
          <span class="unit-tag">${r.label}</span>
          <div class="unit-track"><div class="unit-bar" style="width:${Math.min(100, (r.px / maxPx) * 100)}%"></div></div>
          <span class="unit-px-val">${r.px}px</span>
        </div>
      `).join("");
    };

    ["uRoot", "uParent", "uWidth", "uTarget"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateUnits);
    });
    updateUnits();
  }

  // Spotlight & Tilt cards
  document.querySelectorAll(".spotlight-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      if (card.classList.contains("tilt-card")) {
        const rx = ((y - rect.height / 2) / rect.height) * -6;
        const ry = ((x - rect.width / 2) / rect.width) * 6;
        card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // Magnetic buttons
  function bindMagnetic() {
    document.querySelectorAll(".magnetic").forEach(btn => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // Scroll Reveal
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  function observeReveals() {
    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
  }

  // Back to Top
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 300);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Init
  renderHtmlModules();
  renderCssModules();
  updateProgressUI();
  bindMagnetic();
  observeReveals();
})();
