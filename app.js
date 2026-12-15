(() => {
  'use strict';

  const OWNER_EMAIL = 'yulisaranda12@gmail.com';

  const TRANSLATIONS = {
    id: {
      'skip.main': 'Lewati ke konten utama',
      'brand.route': 'ASTRAL EXPRESS · 2023230003',
      'nav.parlor': 'Parlor Car',
      'nav.archive': 'Data Bank',
      'nav.engine': 'Traces',
      'nav.contact': 'Telegraph',
      'controls.themeLight': 'Siang',
      'controls.themeDark': 'Malam',
      'controls.themeAria': 'Ubah pencahayaan kabin',
      'controls.menu': 'Menu',
      'controls.close': 'Tutup',
      'drawer.title': 'Peta Gerbong',
      'hero.cabin': 'Parlor Car · Universitas Darma Persada',
      'hero.lead': 'Mahasiswa Teknologi Informasi yang membangun sistem web dan rangkaian perangkat IoT, dilengkapi pemahaman jaringan, cloud computing, serta eksplorasi mandiri bahasa Go.',
      'hero.ctaArchive': 'Masuk ke Data Bank',
      'hero.ctaGithub': 'Buka GitHub',
      'hero.ctaLive': 'Web Aktif (KP)',
      'hero.viewportTag': 'OBSERVATION DECK · PARLOR CAR',
      'hero.pauseStars': 'Jeda Bintang',
      'hero.resumeStars': 'Lanjutkan Bintang',
      'about.heading': 'Manifes Penumpang',
      'about.p1': 'Di perkuliahan jurusan Teknologi Informasi Universitas Darma Persada, fokus utama saya adalah merancang website fungsional dan merakit rangkaian IoT berbasis mikrokontroler serta sensor fisik. Di luar kelas, saya juga mengasah dasar jaringan, cloud computing, dan sedang mempelajari Go (Golang) secara mandiri.',
      'pass.nimTag': 'NOMOR INDUK',
      'pass.campusLabel': 'Institusi & Jurusan',
      'pass.campusValue': 'Teknologi Informasi, Universitas Darma Persada',
      'pass.focusLabel': 'Bidang Favorit',
      'pass.focusValue': 'Pengembangan Web & Perangkat IoT',
      'pass.learningLabel': 'Eksplorasi Saat Ini',
      'pass.learningValue': 'Go (Golang) mandiri di luar kelas',
      'pass.copyEmail': 'Salin Email',
      'archive.carName': 'Data Bank · Star Rail Route',
      'archive.title': 'Arsip Stasiun Proyek',
      'archive.subtitle': 'Pilih stasiun di jalur rel untuk menginspeksi tangkapan layar asli, teknologi, serta simulasi sensor perangkat IoT secara langsung.',
      'filter.all': 'Semua (5)',
      'filter.web': 'Web (3)',
      'filter.mobile': 'Mobile (1)',
      'filter.iot': 'IoT (1)',
      'archive.searchLabel': 'Cari stasiun atau teknologi',
      'archive.searchPlaceholder': 'Contoh: Laravel, ESP32, Dart...',
      'archive.clear': 'Hapus',
      'archive.loadingTitle': 'Menyelaraskan koordinat Data Bank...',
      'archive.loadingDesc': 'Memuat arsip stasiun yang sesuai dengan filter Anda.',
      'archive.emptyTitle': 'Tidak ada stasiun yang cocok',
      'archive.resetBtn': 'Tampilkan Semua Stasiun',
      'archive.errorTitle': 'Gagal memuat pratinjau media',
      'archive.errorDesc': 'Satu atau lebih file tangkapan layar tidak ditemukan di folder assets/projects. Pastikan folder assets ikut tersalin utuh.',
      'archive.indexLabel': 'Indeks Cepat Seluruh Stasiun',
      'engine.carName': 'Engine Room · Character Traces',
      'engine.title': 'Pohon Keahlian & Bahasa',
      'engine.subtitle': 'Pilih setiap simpul Trace untuk melihat peran bahasa pemrograman, bidang pendukung, dan lompat langsung ke proyek terkait di Data Bank.',
      'traces.branchWeb': 'Jalur Web',
      'traces.branchHardware': 'Jalur Perangkat IoT',
      'traces.branchCore': 'Jalur Mobile & Fondasi',
      'traces.branchFrontier': 'Eksplorasi & Pendukung',
      'contact.carName': "Conductor's Telegraph",
      'contact.title': 'Kirim Transmisi',
      'contact.subtitle': 'Terbuka untuk diskusi pengembangan web, eksperimen rangkaian IoT, kerja praktik, atau kolaborasi kampus.',
      'contact.emailLabel': 'Email',
      'contact.copyShort': 'Salin',
      'contact.liveLabel': 'Web Sedang Aktif',
      'contact.staticNote': 'Portofolio ini berjalan 100% statis (HTML, CSS, dan JavaScript tanpa backend). Formulir di samping menyiapkan tautan aplikasi email Anda atau menyalin teks pesan siap kirim.',
      'form.title': 'Formulir Pesan',
      'form.nameLabel': 'Nama',
      'form.namePlaceholder': 'Nama Anda',
      'form.emailLabel': 'Email',
      'form.subjectLabel': 'Subjek',
      'form.subjectPlaceholder': 'Diskusi proyek atau kolaborasi',
      'form.messageLabel': 'Pesan',
      'form.messagePlaceholder': 'Tulis pesan Anda di sini...',
      'form.submit': 'Siapkan Pengiriman Email',
      'form.readyTitle': 'Draf transmisi siap dikirim',
      'form.readyDesc': 'Buka aplikasi email Anda melalui tombol di bawah atau salin teks pesan secara langsung.',
      'form.openMail': 'Buka Aplikasi Email',
      'form.copyMessage': 'Salin Teks Pesan',
      'footer.campus': 'Teknologi Informasi, Universitas Darma Persada',
      'footer.backTop': 'Kembali ke atas',
    },
    en: {
      'skip.main': 'Skip to main content',
      'brand.route': 'ASTRAL EXPRESS · 2023230003',
      'nav.parlor': 'Parlor Car',
      'nav.archive': 'Data Bank',
      'nav.engine': 'Traces',
      'nav.contact': 'Telegraph',
      'controls.themeLight': 'Day',
      'controls.themeDark': 'Night',
      'controls.themeAria': 'Switch cabin lighting theme',
      'controls.menu': 'Menu',
      'controls.close': 'Close',
      'drawer.title': 'Car Directory',
      'hero.cabin': 'Parlor Car · Universitas Darma Persada',
      'hero.lead': 'Information Technology undergraduate building web systems and IoT hardware circuits, supported by networking, cloud computing fundamentals, and self-taught Go.',
      'hero.ctaArchive': 'Enter Data Bank',
      'hero.ctaGithub': 'Open GitHub',
      'hero.ctaLive': 'Live Web (KP)',
      'hero.viewportTag': 'OBSERVATION DECK · PARLOR CAR',
      'hero.pauseStars': 'Pause Stars',
      'hero.resumeStars': 'Resume Stars',
      'about.heading': 'Passenger Manifest',
      'about.p1': 'In the Information Technology program at Universitas Darma Persada, I focus on building practical web applications and wiring IoT hardware circuits with microcontrollers and sensors. Outside class, I study networking, cloud basics, and Go (Golang) independently.',
      'pass.nimTag': 'STUDENT ID',
      'pass.campusLabel': 'University & Major',
      'pass.campusValue': 'Information Technology, Universitas Darma Persada',
      'pass.focusLabel': 'Core Focus',
      'pass.focusValue': 'Web Development & IoT Hardware',
      'pass.learningLabel': 'Currently Learning',
      'pass.learningValue': 'Go (Golang) independently outside class',
      'pass.copyEmail': 'Copy Email',
      'archive.carName': 'Data Bank · Star Rail Route',
      'archive.title': 'Project Station Archive',
      'archive.subtitle': 'Select any station along the rail track to inspect original screenshots, verified tech stacks, and an interactive IoT sensor simulator.',
      'filter.all': 'All (5)',
      'filter.web': 'Web (3)',
      'filter.mobile': 'Mobile (1)',
      'filter.iot': 'IoT (1)',
      'archive.searchLabel': 'Search stations or technologies',
      'archive.searchPlaceholder': 'Example: Laravel, ESP32, Dart...',
      'archive.clear': 'Clear',
      'archive.loadingTitle': 'Syncing Data Bank coordinates...',
      'archive.loadingDesc': 'Filtering station records to match your selection.',
      'archive.emptyTitle': 'No matching stations found',
      'archive.resetBtn': 'Show All Stations',
      'archive.errorTitle': 'Could not load media preview',
      'archive.errorDesc': 'One or more screenshot files are missing in assets/projects. Verify that the assets folder is intact.',
      'archive.indexLabel': 'Quick Index of All Stations',
      'engine.carName': 'Engine Room · Character Traces',
      'engine.title': 'Skills & Language Traces',
      'engine.subtitle': 'Select any Trace node to review each language or domain and jump straight to the matching station in the Data Bank.',
      'traces.branchWeb': 'Path of Web',
      'traces.branchHardware': 'Path of IoT Hardware',
      'traces.branchCore': 'Path of Mobile & Core',
      'traces.branchFrontier': 'Frontier & Supporting',
      'contact.carName': "Conductor's Telegraph",
      'contact.title': 'Send Transmission',
      'contact.subtitle': 'Open for web project discussions, IoT prototyping, internship collaboration, or campus builds.',
      'contact.emailLabel': 'Email',
      'contact.copyShort': 'Copy',
      'contact.liveLabel': 'Live Deployment',
      'contact.staticNote': 'This portfolio runs strictly on static HTML, CSS, and JavaScript with no backend server. Submitting prepares your email app link or lets you copy the message text directly.',
      'form.title': 'Message Dispatch',
      'form.nameLabel': 'Name',
      'form.namePlaceholder': 'Your Name',
      'form.emailLabel': 'Email',
      'form.subjectLabel': 'Subject',
      'form.subjectPlaceholder': 'Project discussion or collaboration',
      'form.messageLabel': 'Message',
      'form.messagePlaceholder': 'Write your message here...',
      'form.submit': 'Prepare Email Dispatch',
      'form.readyTitle': 'Transmission draft is ready',
      'form.readyDesc': 'Launch your email client using the button below or copy the formatted message directly.',
      'form.openMail': 'Open Email App',
      'form.copyMessage': 'Copy Message Text',
      'footer.campus': 'Information Technology, Universitas Darma Persada',
      'footer.backTop': 'Back to top',
    },
  };

  const STATIONS = [
    {
      id: 'perpustakaan-sederhana',
      code: '01',
      category: 'web',
      searchTags: 'html css bootstrap javascript web perpustakaan katalog booking',
      shortTitle: { id: 'Perpustakaan', en: 'Library Web' },
      title: { id: 'Website Perpustakaan Sederhana', en: 'Simple Library Website' },
      status: { id: 'SELESAI · WEB APP', en: 'COMPLETED · WEB APP', kind: 'live' },
      stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      summary: {
        id: 'Website untuk menelusuri katalog buku perpustakaan dan melakukan pemesanan (booking) langsung dari rumah. Memiliki dua alur antarmuka: Member (pencarian katalog, buku favorit, riwayat pinjam) dan Admin (kelola buku, validasi peminjaman, kategori, anggota, serta log).',
        en: 'A web application for browsing a library catalog and reserving books from home. Includes dedicated Member flows (catalog search, favorites, borrowing history) and Admin tools (book management, loan validation, categories, members, and logs).',
      },
      shots: [
        {
          src: 'assets/projects/perpustakaan-katalog.png',
          width: 1917,
          height: 871,
          short: { id: 'Katalog', en: 'Catalog' },
          caption: { id: 'Katalog Buku & Tombol Booking', en: 'Book Catalog & Booking Action' },
        },
        {
          src: 'assets/projects/perpustakaan-member.png',
          width: 1917,
          height: 862,
          short: { id: 'Member', en: 'Member' },
          caption: { id: 'Dashboard Member (Daftar Buku, Users, Riwayat)', en: 'Member Dashboard (Books, Users, Loan History)' },
        },
        {
          src: 'assets/projects/perpustakaan-riwayat.png',
          width: 1917,
          height: 863,
          short: { id: 'Riwayat', en: 'History' },
          caption: { id: 'Tabel Riwayat Peminjaman & Status Pengembalian', en: 'Borrowing History & Return Status Table' },
        },
        {
          src: 'assets/projects/perpustakaan-admin.png',
          width: 1917,
          height: 867,
          short: { id: 'Admin', en: 'Admin' },
          caption: { id: 'Dashboard Admin Perpustakaan', en: 'Library Admin Dashboard' },
        },
        {
          src: 'assets/projects/perpustakaan-kelola.png',
          width: 1917,
          height: 871,
          short: { id: 'Kelola Buku', en: 'Manage Books' },
          caption: { id: 'Halaman Kelola & Tambah Buku Baru', en: 'Manage & Add New Book Form' },
        },
      ],
    },
    {
      id: 'edu-note',
      code: '02',
      category: 'mobile',
      searchTags: 'dart android studio mobile catatan edu note',
      shortTitle: { id: 'Edu Note', en: 'Edu Note' },
      title: { id: 'Edu Note', en: 'Edu Note' },
      status: { id: 'ARSIP · TANPA MEDIA', en: 'ARCHIVE · NO MEDIA', kind: 'archive' },
      stack: ['Dart', 'Android Studio'],
      summary: {
        id: 'Aplikasi catatan online berbasis mobile yang bebas dipakai menulis materi kuliah, resep masakan, hingga diary, dilengkapi fitur berbagi catatan secara publik agar pengguna lain bisa membacanya.',
        en: 'A flexible mobile online note-taking app for lecture notes, recipes, and daily journals, supporting public sharing so other users can browse shared notes.',
      },
      noMediaNote: {
        id: 'Tangkapan layar tidak tersedia karena proyek Android Studio tersimpan di laptop lama. Tidak ada pratinjau rekayasa yang ditampilkan.',
        en: 'Screenshots are unavailable because the Android Studio project remains on an older laptop. No fabricated mockup is displayed.',
      },
    },
    {
      id: 'mpti-sistrt',
      code: '03',
      category: 'web',
      searchTags: 'laravel php web rt siswarga sistrt mpti',
      shortTitle: { id: 'SISWARGA RT', en: 'SISWARGA RT' },
      title: { id: 'MPTI SISTRT (SISWARGA)', en: 'MPTI SISTRT (SISWARGA)' },
      status: { id: 'SELESAI · WEB APP', en: 'COMPLETED · WEB APP', kind: 'live' },
      stack: ['Laravel', 'PHP'],
      summary: {
        id: 'Website sistem informasi RT (SISWARGA) untuk mendigitalisasi kegiatan warga secara menyeluruh: pencatatan kependudukan, penyebaran informasi lingkungan, surat-menyurat online, serta layanan pengaduan.',
        en: 'A neighborhood administration portal (SISWARGA) built to digitize RT activities including resident data management, announcements, online administrative letters, and citizen reports.',
      },
      shots: [
        {
          src: 'assets/projects/siswarga-landing.png',
          width: 1917,
          height: 870,
          short: { id: 'Halaman Utama', en: 'Landing' },
          caption: { id: 'Halaman Utama SISWARGA dengan Login & Pendaftaran', en: 'SISWARGA Landing Page with Login & Registration' },
        },
      ],
    },
    {
      id: 'iot-kebakaran',
      code: '04',
      category: 'iot',
      searchTags: 'c esp32 mq-2 dht22 iot sensor kebakaran hardware',
      shortTitle: { id: 'IoT Kebakaran', en: 'IoT Fire Alert' },
      title: { id: 'Projek IoT Pencegahan Kebakaran', en: 'IoT Fire Prevention System' },
      status: { id: 'PROTOTIPE · SIMULASI AKTIF', en: 'PROTOTYPE · LIVE SIMULATOR', kind: 'live' },
      stack: ['C', 'ESP32', 'Sensor MQ-2', 'Sensor DHT22'],
      summary: {
        id: 'Rangkaian sensor IoT deteksi dini kebakaran berbasis mikrokontroler ESP32 yang menggabungkan sensor gas MQ-2 dan sensor suhu DHT22. Kondisi aman menyalakan LED hijau; gas atau suhu melewati ambang menyalakan LED merah dan membunyikan buzzer.',
        en: 'An ESP32 early fire detection hardware circuit combining an MQ-2 gas sensor with a DHT22 temperature sensor. Normal readings light the green LED; threshold breaches trigger the red LED and alarm buzzer.',
      },
      shots: [
        {
          src: 'assets/projects/iot-kebakaran.png',
          width: 952,
          height: 778,
          short: { id: 'Skema Rangkaian', en: 'Circuit Diagram' },
          caption: { id: 'Skema ESP32 + MQ-2 + DHT22 + LED & Buzzer', en: 'ESP32 + MQ-2 + DHT22 + LED & Buzzer Circuit' },
        },
      ],
      hasSimulator: true,
    },
    {
      id: 'perpustakaan-kp',
      code: '05',
      category: 'web',
      searchTags: 'laravel php web perpustakaan digital kp unsada live',
      shortTitle: { id: 'e-Perpus (KP)', en: 'e-Perpus (KP)' },
      title: { id: 'Perpustakaan Digital (KP)', en: 'Digital Library (Internship / KP)' },
      status: { id: 'LIVE SERVER · DALAM PENGEMBANGAN', en: 'LIVE SERVER · IN DEVELOPMENT', kind: 'live' },
      stack: ['Laravel', 'PHP'],
      liveUrl: 'https://dev.e-perpus.unsada.ac.id/',
      summary: {
        id: 'Website perpustakaan berbasis digital untuk Kerja Praktik (KP) yang dirancang untuk meningkatkan minat baca dengan akses koleksi tanpa harus pergi langsung ke gedung perpustakaan.',
        en: 'A digital library web platform developed for my academic internship (Kerja Praktik), designed to expand reading access without requiring physical library visits.',
      },
      noMediaNote: {
        id: 'Proyek ini sedang aktif dikembangkan pada server pengujian Universitas Darma Persada dan dapat Anda kunjungi langsung melalui tautan di samping.',
        en: 'This project is under active development on the Universitas Darma Persada staging server and can be inspected directly via the live link.',
      },
    },
  ];

  const TRACES = {
    laravel: {
      index: 'TRACE 01',
      tag: { id: 'JALUR WEB · BACKEND & FULLSTACK', en: 'PATH OF WEB · BACKEND & FULLSTACK' },
      title: 'Laravel + PHP',
      desc: {
        id: 'Digunakan membangun sistem informasi web terstruktur dengan manajemen data dan autentikasi pada stasiun MPTI SISTRT (SISWARGA) dan Perpustakaan Digital (KP).',
        en: 'Used to build structured web information systems with authentication and data workflows in MPTI SISTRT (SISWARGA) and Digital Library (KP).',
      },
      stations: ['mpti-sistrt', 'perpustakaan-kp'],
    },
    javascript: {
      index: 'TRACE 02',
      tag: { id: 'JALUR WEB · FRONTEND', en: 'PATH OF WEB · FRONTEND' },
      title: 'JavaScript, HTML, CSS & Bootstrap',
      desc: {
        id: 'Digunakan membangun antarmuka interaktif dan responsif pada Website Perpustakaan Sederhana serta situs portofolio Astral Express ini.',
        en: 'Used to build responsive, interactive web interfaces in Simple Library Website and this Astral Express portfolio.',
      },
      stations: ['perpustakaan-sederhana'],
    },
    c: {
      index: 'TRACE 03',
      tag: { id: 'JALUR PERANGKAT IOT', en: 'PATH OF IOT HARDWARE' },
      title: 'C & C++ (ESP32 Firmware)',
      desc: {
        id: 'Bahasa C dipakai langsung pada firmware ESP32 untuk pembacaan sensor MQ-2 dan DHT22 pada Projek IoT Pencegahan Kebakaran, didukung pembelajaran C++ selama kuliah.',
        en: 'C powers the ESP32 firmware reading MQ-2 gas and DHT22 temperature sensors in the IoT Fire Prevention project, paired with C++ coursework.',
      },
      stations: ['iot-kebakaran'],
    },
    dart: {
      index: 'TRACE 04',
      tag: { id: 'JALUR MOBILE', en: 'PATH OF MOBILE' },
      title: 'Dart',
      desc: {
        id: 'Digunakan pada aplikasi catatan online mobile Edu Note di Android Studio yang mendukung penyimpanan catatan pribadi maupun berbagi publik.',
        en: 'Used to build the Edu Note mobile online notes app in Android Studio with personal and public note sharing.',
      },
      stations: ['edu-note'],
    },
    python: {
      index: 'TRACE 05',
      tag: { id: 'FONDASI PERKULIAHAN', en: 'COURSEWORK FOUNDATION' },
      title: 'Python',
      desc: {
        id: 'Dipelajari selama perkuliahan Teknologi Informasi untuk pemrograman umum dan algoritma. Belum dipublikasikan pada 5 stasiun proyek di arsip ini.',
        en: 'Studied during Information Technology coursework for scripting and algorithmic tasks. Not linked to the five archived stations above.',
      },
      stations: [],
    },
    java: {
      index: 'TRACE 06',
      tag: { id: 'FONDASI PERKULIAHAN', en: 'COURSEWORK FOUNDATION' },
      title: 'Java',
      desc: {
        id: 'Dipelajari di mata kuliah pemrograman berorientasi objek (OOP) dan struktur data. Belum dipublikasikan pada 5 stasiun proyek di arsip ini.',
        en: 'Studied in object-oriented programming and data structures coursework. Not linked to the five archived stations above.',
      },
      stations: [],
    },
    golang: {
      index: 'TRACE 07',
      tag: { id: 'EKSPLORASI MANDIRI', en: 'INDEPENDENT STUDY' },
      title: 'Go (Golang)',
      desc: {
        id: 'Saat ini sedang dipelajari secara mandiri di luar pengajaran mata kuliah untuk memperluas kemampuan membangun layanan backend yang ringkas.',
        en: 'Currently learning independently outside university courses to strengthen backend engineering skills.',
      },
      stations: [],
    },
    netcloud: {
      index: 'TRACE 08',
      tag: { id: 'BIDANG PENDUKUNG', en: 'SUPPORTING DOMAINS' },
      title: { id: 'Jaringan Komputer & Cloud Computing', en: 'Computer Networking & Cloud Computing' },
      desc: {
        id: 'Pemahaman dasar jaringan komputer serta konsep cloud computing sebagai pendukung deployment web dan integrasi perangkat IoT.',
        en: 'Foundational computer networking and cloud computing knowledge supporting web deployment and IoT connectivity.',
      },
      stations: ['perpustakaan-kp', 'iot-kebakaran'],
    },
  };

  let currentLang = 'id';
  let currentTheme = 'dark';
  let currentFilter = 'all';
  let currentSearch = '';
  let activeStationId = STATIONS[0].id;
  let activeShotIndex = 0;
  let currentTraceKey = 'laravel';
  let activeModalStationId = null;
  let activeModalShotIndex = 0;
  let lastTriggerEl = null;
  let lastDispatchText = '';
  let filterTimer = null;
  let simGasValue = 180;
  let simTempValue = 29;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let starsPaused = prefersReducedMotion.matches;

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
  }

  function showToast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    region.textContent = '';
    const pill = document.createElement('div');
    pill.className = 'toast-pill';
    pill.textContent = message;
    region.appendChild(pill);
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      region.textContent = '';
    }, 3200);
  }

  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
        return;
      }
    } catch {
      // Fall back to execCommand on file:// origins.
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMessage);
    } catch {
      showToast(currentLang === 'id' ? 'Gagal menyalin otomatis. Salin secara manual.' : 'Automatic copy failed. Copy manually.');
    }
    document.body.removeChild(ta);
  }

  function getFilteredStations() {
    const q = currentSearch.trim().toLowerCase();
    return STATIONS.filter((st) => {
      const catMatch = currentFilter === 'all' || st.category === currentFilter;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${st.searchTags} ${st.title.id} ${st.title.en} ${st.summary.id} ${st.summary.en} ${st.stack.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  function buildIotSimulator(prefix) {
    const box = document.createElement('section');
    box.className = 'iot-simulator';
    box.setAttribute('aria-label', currentLang === 'id' ? 'Simulasi Sensor Kebakaran ESP32' : 'ESP32 Fire Sensor Simulator');

    const head = document.createElement('div');
    head.className = 'iot-sim-head';
    const title = document.createElement('h4');
    title.className = 'iot-sim-title';
    title.textContent = currentLang === 'id'
      ? 'Simulasi Sensor Langsung (MQ-2 & DHT22)'
      : 'Live Sensor Simulator (MQ-2 & DHT22)';
    const hint = document.createElement('span');
    hint.className = 'mono-code';
    hint.textContent = currentLang === 'id' ? 'Ambang: >= 400 ppm / >= 50 °C' : 'Threshold: >= 400 ppm / >= 50 °C';
    head.appendChild(title);
    head.appendChild(hint);
    box.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'iot-sim-grid';

    const gasId = `${prefix}-gas`;
    const tempId = `${prefix}-temp`;

    const gasWrap = document.createElement('div');
    gasWrap.className = 'slider-control';
    const gasHead = document.createElement('div');
    gasHead.className = 'slider-head';
    const gasLabel = document.createElement('label');
    gasLabel.setAttribute('for', gasId);
    gasLabel.className = 'field-label';
    gasLabel.textContent = currentLang === 'id' ? 'Gas MQ-2 (ppm)' : 'MQ-2 Gas (ppm)';
    const gasVal = document.createElement('span');
    gasVal.className = 'mono-code';
    const gasSlider = document.createElement('input');
    gasSlider.type = 'range';
    gasSlider.id = gasId;
    gasSlider.min = '0';
    gasSlider.max = '900';
    gasSlider.step = '10';
    gasSlider.value = String(simGasValue);
    gasHead.appendChild(gasLabel);
    gasHead.appendChild(gasVal);
    gasWrap.appendChild(gasHead);
    gasWrap.appendChild(gasSlider);

    const tempWrap = document.createElement('div');
    tempWrap.className = 'slider-control';
    const tempHead = document.createElement('div');
    tempHead.className = 'slider-head';
    const tempLabel = document.createElement('label');
    tempLabel.setAttribute('for', tempId);
    tempLabel.className = 'field-label';
    tempLabel.textContent = currentLang === 'id' ? 'Suhu DHT22 (°C)' : 'DHT22 Temp (°C)';
    const tempVal = document.createElement('span');
    tempVal.className = 'mono-code';
    const tempSlider = document.createElement('input');
    tempSlider.type = 'range';
    tempSlider.id = tempId;
    tempSlider.min = '20';
    tempSlider.max = '85';
    tempSlider.step = '1';
    tempSlider.value = String(simTempValue);
    tempHead.appendChild(tempLabel);
    tempHead.appendChild(tempVal);
    tempWrap.appendChild(tempHead);
    tempWrap.appendChild(tempSlider);

    grid.appendChild(gasWrap);
    grid.appendChild(tempWrap);
    box.appendChild(grid);

    const outputs = document.createElement('div');
    outputs.className = 'iot-outputs';
    outputs.setAttribute('aria-live', 'polite');

    const greenCard = document.createElement('div');
    const redCard = document.createElement('div');
    const buzzerCard = document.createElement('div');
    outputs.appendChild(greenCard);
    outputs.appendChild(redCard);
    outputs.appendChild(buzzerCard);
    box.appendChild(outputs);

    const renderState = () => {
      simGasValue = Number(gasSlider.value);
      simTempValue = Number(tempSlider.value);
      gasVal.textContent = `${simGasValue} ppm`;
      tempVal.textContent = `${simTempValue} °C`;
      const alertActive = simGasValue >= 400 || simTempValue >= 50;

      greenCard.className = `iot-indicator ${alertActive ? '' : 'is-safe'}`;
      greenCard.innerHTML = `<span class="iot-indicator-label">LED HIJAU / GREEN</span><span class="iot-indicator-state">${
        alertActive
          ? (currentLang === 'id' ? 'PADAM' : 'OFF')
          : (currentLang === 'id' ? 'MENYALA (Aman)' : 'ON (Safe)')
      }</span>`;

      redCard.className = `iot-indicator ${alertActive ? 'is-alert' : ''}`;
      redCard.innerHTML = `<span class="iot-indicator-label">LED MERAH / RED</span><span class="iot-indicator-state">${
        alertActive
          ? (currentLang === 'id' ? 'MENYALA (Bahaya)' : 'ON (Alert)')
          : (currentLang === 'id' ? 'PADAM' : 'OFF')
      }</span>`;

      buzzerCard.className = `iot-indicator ${alertActive ? 'is-alert' : 'is-safe'}`;
      buzzerCard.innerHTML = `<span class="iot-indicator-label">BUZZER ALARM</span><span class="iot-indicator-state">${
        alertActive
          ? (currentLang === 'id' ? 'AKTIF (Peringatan)' : 'ACTIVE (Warning)')
          : (currentLang === 'id' ? 'SIAGA (Diam)' : 'STANDBY (Silent)')
      }</span>`;
    };

    gasSlider.addEventListener('input', renderState);
    tempSlider.addEventListener('input', renderState);
    renderState();

    return box;
  }

  function renderDataBank(showSyncDelay) {
    const loadingPanel = document.getElementById('archive-loading');
    const emptyPanel = document.getElementById('archive-empty');
    const emptyReason = document.getElementById('archive-empty-reason');
    const stageEl = document.getElementById('databank-stage');
    const routeWrap = document.getElementById('route-stations');
    const trackFill = document.getElementById('route-track-fill');
    const indexGrid = document.getElementById('station-index-grid');
    const statusEl = document.getElementById('archive-live-status');
    const monitorEl = document.getElementById('stage-monitor');
    const dossierEl = document.getElementById('stage-dossier');

    const draw = () => {
      const visible = getFilteredStations();

      if (loadingPanel) loadingPanel.hidden = true;
      if (statusEl) {
        statusEl.textContent = currentLang === 'id'
          ? `Menampilkan ${visible.length} dari ${STATIONS.length} stasiun proyek.`
          : `Showing ${visible.length} of ${STATIONS.length} project stations.`;
      }

      if (routeWrap) routeWrap.textContent = '';
      if (indexGrid) indexGrid.textContent = '';

      if (visible.length === 0) {
        if (stageEl) stageEl.hidden = true;
        if (emptyPanel) emptyPanel.hidden = false;
        if (trackFill) trackFill.style.width = '0%';
        if (emptyReason) {
          const q = currentSearch.trim();
          emptyReason.textContent = currentLang === 'id'
            ? (q
              ? `Pencarian "${q}" pada kategori "${currentFilter}" tidak menemukan stasiun. Coba kata kunci lain atau reset filter.`
              : 'Kategori yang dipilih tidak memiliki stasiun yang cocok.')
            : (q
              ? `No stations match "${q}" under "${currentFilter}". Try another keyword or reset filters.`
              : 'No stations match the selected category.');
        }
        return;
      }

      if (stageEl) stageEl.hidden = false;
      if (emptyPanel) emptyPanel.hidden = true;

      let activeIdx = visible.findIndex((s) => s.id === activeStationId);
      if (activeIdx === -1) {
        activeIdx = 0;
        activeStationId = visible[0].id;
        activeShotIndex = 0;
      }
      const activeStation = visible[activeIdx];

      if (trackFill) {
        const pct = visible.length > 1 ? (activeIdx / (visible.length - 1)) * 100 : 100;
        trackFill.style.width = `${pct.toFixed(1)}%`;
      }

      if (routeWrap) {
        visible.forEach((st, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'station-node';
          btn.setAttribute('role', 'tab');
          btn.setAttribute('aria-selected', String(st.id === activeStation.id));
          btn.dataset.stationId = st.id;
          btn.innerHTML = `<span class="station-diamond"><span>${st.code}</span></span><span class="station-name">${st.shortTitle[currentLang]}</span>`;
          btn.addEventListener('click', () => {
            activeStationId = st.id;
            activeShotIndex = 0;
            renderDataBank(false);
          });
          btn.addEventListener('keydown', (ev) => {
            if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
              ev.preventDefault();
              const dir = ev.key === 'ArrowRight' ? 1 : -1;
              const nextSt = visible[(idx + dir + visible.length) % visible.length];
              activeStationId = nextSt.id;
              activeShotIndex = 0;
              renderDataBank(false);
              const nextBtn = routeWrap.querySelector(`[data-station-id="${nextSt.id}"]`);
              if (nextBtn) nextBtn.focus();
            }
          });
          routeWrap.appendChild(btn);
        });
      }

      if (indexGrid) {
        visible.forEach((st) => {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'index-card';
          card.setAttribute('aria-pressed', String(st.id === activeStation.id));
          card.innerHTML = `<span class="index-card-code">ST-${st.code} · ${st.category.toUpperCase()}</span><span class="index-card-title">${st.title[currentLang]}</span><span class="index-card-tech">${st.stack.join(' · ')}</span>`;
          card.addEventListener('click', () => {
            activeStationId = st.id;
            activeShotIndex = 0;
            renderDataBank(false);
            if (stageEl) stageEl.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
          });
          indexGrid.appendChild(card);
        });
      }

      if (monitorEl) {
        monitorEl.textContent = '';
        if (activeStation.shots && activeStation.shots.length > 0) {
          const safeShot = Math.max(0, Math.min(activeShotIndex, activeStation.shots.length - 1));
          const shot = activeStation.shots[safeShot];

          const frame = document.createElement('div');
          frame.className = activeStation.hasSimulator ? 'media-frame media-frame-iot' : 'media-frame';
          const img = document.createElement('img');
          img.src = shot.src;
          img.alt = shot.caption[currentLang];
          img.width = shot.width;
          img.height = shot.height;
          img.className = 'project-img';
          img.addEventListener('error', () => {
            const errPanel = document.getElementById('archive-error');
            if (errPanel) errPanel.hidden = false;
          });
          frame.appendChild(img);
          monitorEl.appendChild(frame);

          const toolbar = document.createElement('div');
          toolbar.className = 'monitor-toolbar';
          const cap = document.createElement('p');
          cap.className = 'media-caption';
          cap.textContent = `${safeShot + 1} / ${activeStation.shots.length} · ${shot.caption[currentLang]}`;
          const zoomBtn = document.createElement('button');
          zoomBtn.type = 'button';
          zoomBtn.className = 'btn-inline';
          zoomBtn.textContent = currentLang === 'id' ? 'Perbesar Layar Penuh' : 'Inspect Fullscreen';
          zoomBtn.addEventListener('click', () => openProjectModal(activeStation.id, safeShot, zoomBtn));
          toolbar.appendChild(cap);
          toolbar.appendChild(zoomBtn);
          monitorEl.appendChild(toolbar);

          if (activeStation.shots.length > 1) {
            const strip = document.createElement('div');
            strip.className = 'thumb-strip';
            strip.setAttribute('role', 'group');
            strip.setAttribute('aria-label', currentLang === 'id' ? 'Pilih tangkapan layar' : 'Select screenshot');
            activeStation.shots.forEach((s, i) => {
              const tb = document.createElement('button');
              tb.type = 'button';
              tb.className = `thumb-btn ${i === safeShot ? 'is-active' : ''}`;
              tb.setAttribute('aria-pressed', String(i === safeShot));
              tb.textContent = s.short[currentLang];
              tb.addEventListener('click', () => {
                activeShotIndex = i;
                renderDataBank(false);
              });
              strip.appendChild(tb);
            });
            monitorEl.appendChild(strip);
          }

          if (activeStation.hasSimulator) {
            monitorEl.appendChild(buildIotSimulator('stage-sim'));
          }
        } else {
          const bp = document.createElement('div');
          bp.className = 'blueprint-panel';
          const tag = document.createElement('span');
          tag.className = 'mono-code';
          tag.textContent = activeStation.liveUrl
            ? (currentLang === 'id' ? 'TRANSMISI SERVER AKTIF · KERJA PRAKTIK' : 'LIVE SERVER TRANSMISSION · INTERNSHIP')
            : (currentLang === 'id' ? 'ARSIP TANPA TANGKAPAN LAYAR' : 'ARCHIVE RECORD WITHOUT SCREENSHOT');
          const title = document.createElement('h3');
          title.className = 'blueprint-title';
          title.textContent = activeStation.title[currentLang];
          const desc = document.createElement('p');
          desc.className = 'blueprint-desc';
          desc.textContent = activeStation.noMediaNote[currentLang];
          bp.appendChild(tag);
          bp.appendChild(title);
          bp.appendChild(desc);

          if (activeStation.liveUrl) {
            const liveWrap = document.createElement('div');
            liveWrap.style.marginTop = '8px';
            const link = document.createElement('a');
            link.className = 'btn-chamfer-gold';
            link.href = activeStation.liveUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = currentLang === 'id' ? 'Buka dev.e-perpus.unsada.ac.id' : 'Open dev.e-perpus.unsada.ac.id';
            liveWrap.appendChild(link);
            bp.appendChild(liveWrap);
          }
          monitorEl.appendChild(bp);
        }
      }

      if (dossierEl) {
        dossierEl.textContent = '';
        const top = document.createElement('div');

        const rule = document.createElement('div');
        rule.className = 'dossier-top-rule';
        const coord = document.createElement('span');
        coord.className = 'mono-code-ink';
        coord.textContent = `STATION ${activeStation.code} / 0${STATIONS.length}`;
        const statusBadge = document.createElement('span');
        statusBadge.className = `dossier-status ${activeStation.status.kind === 'live' ? 'is-live' : 'is-archive'}`;
        statusBadge.textContent = activeStation.status[currentLang];
        rule.appendChild(coord);
        rule.appendChild(statusBadge);
        top.appendChild(rule);

        const h3 = document.createElement('h3');
        h3.className = 'dossier-title';
        h3.textContent = activeStation.title[currentLang];
        top.appendChild(h3);

        const p = document.createElement('p');
        p.className = 'dossier-desc';
        p.textContent = activeStation.summary[currentLang];
        top.appendChild(p);

        const stackUl = document.createElement('ul');
        stackUl.className = 'stack-list-ink';
        activeStation.stack.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          stackUl.appendChild(li);
        });
        top.appendChild(stackUl);

        const actions = document.createElement('div');
        actions.className = 'dossier-actions';
        if (activeStation.liveUrl) {
          const a = document.createElement('a');
          a.className = 'btn-ticket-primary';
          a.href = activeStation.liveUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = currentLang === 'id' ? 'Kunjungi Web Aktif' : 'Visit Live Web';
          actions.appendChild(a);
        }
        const inspectBtn = document.createElement('button');
        inspectBtn.type = 'button';
        inspectBtn.className = activeStation.liveUrl ? 'btn-ticket-secondary' : 'btn-ticket-primary';
        inspectBtn.textContent = currentLang === 'id' ? 'Buka Dossier Lengkap' : 'Open Full Dossier';
        inspectBtn.addEventListener('click', () => openProjectModal(activeStation.id, activeShotIndex, inspectBtn));
        actions.appendChild(inspectBtn);
        top.appendChild(actions);

        dossierEl.appendChild(top);

        const pager = document.createElement('div');
        pager.className = 'station-pager';
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'btn-ticket-secondary';
        prevBtn.disabled = visible.length <= 1;
        prevBtn.textContent = currentLang === 'id' ? 'Stasiun Sebelumnya' : 'Previous Station';
        prevBtn.addEventListener('click', () => {
          const prev = visible[(activeIdx - 1 + visible.length) % visible.length];
          activeStationId = prev.id;
          activeShotIndex = 0;
          renderDataBank(false);
        });

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn-ticket-secondary';
        nextBtn.disabled = visible.length <= 1;
        nextBtn.textContent = currentLang === 'id' ? 'Stasiun Berikutnya' : 'Next Station';
        nextBtn.addEventListener('click', () => {
          const next = visible[(activeIdx + 1) % visible.length];
          activeStationId = next.id;
          activeShotIndex = 0;
          renderDataBank(false);
        });

        pager.appendChild(prevBtn);
        pager.appendChild(nextBtn);
        dossierEl.appendChild(pager);
      }
    };

    window.clearTimeout(filterTimer);
    if (showSyncDelay && !prefersReducedMotion.matches && loadingPanel && stageEl) {
      loadingPanel.hidden = false;
      stageEl.hidden = true;
      if (emptyPanel) emptyPanel.hidden = true;
      filterTimer = window.setTimeout(draw, 150);
    } else {
      draw();
    }
  }

  function renderTraceDetail(techKey) {
    currentTraceKey = TRACES[techKey] ? techKey : 'laravel';
    const info = TRACES[currentTraceKey];

    document.querySelectorAll('.trace-node').forEach((node) => {
      const active = node.dataset.techKey === currentTraceKey;
      node.classList.toggle('is-selected', active);
      node.setAttribute('aria-pressed', String(active));
    });

    const tagEl = document.getElementById('stack-detail-tag');
    const idxEl = document.getElementById('stack-detail-index');
    const titleEl = document.getElementById('stack-detail-title');
    const descEl = document.getElementById('stack-detail-desc');
    const linksEl = document.getElementById('stack-detail-links');
    if (!tagEl || !titleEl || !descEl || !linksEl) return;

    tagEl.textContent = info.tag[currentLang];
    if (idxEl) idxEl.textContent = info.index;
    titleEl.textContent = typeof info.title === 'string' ? info.title : info.title[currentLang];
    descEl.textContent = info.desc[currentLang];
    linksEl.textContent = '';

    info.stations.forEach((stationId) => {
      const st = STATIONS.find((s) => s.id === stationId);
      if (!st) return;
      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'btn-ticket-primary';
      jumpBtn.textContent = currentLang === 'id'
        ? `Lompat ke ST-${st.code}: ${st.shortTitle.id}`
        : `Jump to ST-${st.code}: ${st.shortTitle.en}`;
      jumpBtn.addEventListener('click', () => {
        const searchInput = document.getElementById('project-search');
        const clearBtn = document.getElementById('clear-search');
        if (searchInput) searchInput.value = '';
        currentSearch = '';
        if (clearBtn) clearBtn.hidden = true;
        currentFilter = 'all';
        document.querySelectorAll('.filter-tab').forEach((tab) => {
          tab.setAttribute('aria-selected', String(tab.dataset.filter === 'all'));
        });
        activeStationId = st.id;
        activeShotIndex = 0;
        renderDataBank(false);
        const archive = document.getElementById('archive');
        if (archive) archive.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
      });
      linksEl.appendChild(jumpBtn);
    });
  }

  function renderModalContent(stationId, shotIdx) {
    const st = STATIONS.find((s) => s.id === stationId);
    if (!st) return;
    activeModalStationId = stationId;
    activeModalShotIndex = shotIdx || 0;

    const entryEl = document.getElementById('modal-entry');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    if (!entryEl || !titleEl || !bodyEl) return;

    entryEl.textContent = `STATION ${st.code} · ${st.status[currentLang]}`;
    titleEl.textContent = st.title[currentLang];
    bodyEl.textContent = '';

    if (st.shots && st.shots.length > 0) {
      const safeIdx = Math.max(0, Math.min(activeModalShotIndex, st.shots.length - 1));
      const shot = st.shots[safeIdx];
      const frame = document.createElement('div');
      frame.className = st.hasSimulator ? 'media-frame media-frame-iot' : 'media-frame';
      const img = document.createElement('img');
      img.src = shot.src;
      img.alt = shot.caption[currentLang];
      img.width = shot.width;
      img.height = shot.height;
      img.className = 'project-img';
      frame.appendChild(img);
      bodyEl.appendChild(frame);

      const controls = document.createElement('div');
      controls.className = 'modal-gallery-controls';
      const cap = document.createElement('p');
      cap.className = 'media-caption';
      cap.textContent = `${safeIdx + 1} / ${st.shots.length} · ${shot.caption[currentLang]}`;
      controls.appendChild(cap);

      if (st.shots.length > 1) {
        const nav = document.createElement('div');
        nav.className = 'dossier-actions';
        const prev = document.createElement('button');
        prev.type = 'button';
        prev.className = 'btn-chamfer-ink';
        prev.textContent = currentLang === 'id' ? 'Sebelumnya' : 'Previous';
        prev.addEventListener('click', () => {
          renderModalContent(stationId, (safeIdx - 1 + st.shots.length) % st.shots.length);
        });
        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'btn-chamfer-ink';
        next.textContent = currentLang === 'id' ? 'Berikutnya' : 'Next';
        next.addEventListener('click', () => {
          renderModalContent(stationId, (safeIdx + 1) % st.shots.length);
        });
        nav.appendChild(prev);
        nav.appendChild(next);
        controls.appendChild(nav);
      }
      bodyEl.appendChild(controls);
    }

    const desc = document.createElement('p');
    desc.className = 'section-subtitle';
    desc.style.maxWidth = 'none';
    desc.textContent = st.summary[currentLang];
    bodyEl.appendChild(desc);

    if (st.noMediaNote) {
      const note = document.createElement('p');
      note.className = 'static-note';
      note.textContent = st.noMediaNote[currentLang];
      bodyEl.appendChild(note);
    }

    if (st.liveUrl) {
      const wrap = document.createElement('div');
      const link = document.createElement('a');
      link.className = 'btn-chamfer-gold';
      link.href = st.liveUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = currentLang === 'id' ? 'Buka dev.e-perpus.unsada.ac.id' : 'Open dev.e-perpus.unsada.ac.id';
      wrap.appendChild(link);
      bodyEl.appendChild(wrap);
    }

    if (st.hasSimulator) {
      bodyEl.appendChild(buildIotSimulator('modal-sim'));
    }
  }

  function openProjectModal(stationId, shotIdx, triggerEl) {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    lastTriggerEl = triggerEl || document.activeElement;
    renderModalContent(stationId, shotIdx);
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
    activeModalStationId = null;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    safeStorageSet('astral-theme', currentTheme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(currentTheme === 'light'));
      const label = btn.querySelector('.control-label');
      if (label) {
        label.textContent = currentTheme === 'light' ? t('controls.themeDark') : t('controls.themeLight');
      }
    }
  }

  function updateMotionButton() {
    const btn = document.getElementById('motion-toggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(starsPaused));
    const span = btn.querySelector('[data-i18n]');
    if (span) {
      span.textContent = starsPaused ? t('hero.resumeStars') : t('hero.pauseStars');
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.lang = currentLang;
    document.title = currentLang === 'id'
      ? 'Muhammad Yulizar Wirananda | Astral Express Portfolio'
      : 'Muhammad Yulizar Wirananda | Astral Express Portfolio (EN)';
    safeStorageSet('astral-lang', currentLang);

    document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langChoice === currentLang));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (TRANSLATIONS[currentLang][key]) {
        el.textContent = TRANSLATIONS[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (TRANSLATIONS[currentLang][key]) {
        el.setAttribute('placeholder', TRANSLATIONS[currentLang][key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (TRANSLATIONS[currentLang][key]) {
        el.setAttribute('aria-label', TRANSLATIONS[currentLang][key]);
      }
    });

    const goLabel = document.getElementById('trace-go-label');
    if (goLabel) goLabel.textContent = currentLang === 'id' ? 'Go (Mandiri)' : 'Go (Self-Study)';
    const netLabel = document.getElementById('trace-net-label');
    if (netLabel) netLabel.textContent = currentLang === 'id' ? 'Jaringan & Cloud' : 'Network & Cloud';

    applyTheme(currentTheme);
    updateMotionButton();
    renderDataBank(false);
    renderTraceDetail(currentTraceKey);

    if (activeModalStationId) {
      renderModalContent(activeModalStationId, activeModalShotIndex);
    }
  }

  function initStarfield() {
    const canvas = document.getElementById('starfield-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 34 }, (_, idx) => ({
        x: ((idx * 89) % Math.max(1, rect.width)),
        y: ((idx * 47) % Math.max(1, rect.height)),
        r: idx % 4 === 0 ? 1.8 : 1.0,
        vx: 0.16 + (idx % 5) * 0.05,
        vy: -0.05 - (idx % 3) * 0.02,
        gold: idx % 2 === 0,
      }));
    }

    function drawFrame() {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      for (const s of stars) {
        if (!starsPaused) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x > rect.width + 4) s.x = -4;
          if (s.y < -4) s.y = rect.height + 4;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold ? 'rgba(229, 193, 112, 0.72)' : 'rgba(245, 239, 228, 0.55)';
        ctx.fill();
      }
      window.requestAnimationFrame(drawFrame);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.requestAnimationFrame(drawFrame);
  }

  function initScrollTracking() {
    const progressBar = document.getElementById('route-progress-bar');
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-car], .mobile-nav-link'));
    const sections = ['parlor', 'archive', 'engine', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;

      let activeId = sections[0] ? sections[0].id : 'parlor';
      const threshold = window.scrollY + 180;
      for (const sec of sections) {
        if (sec.offsetTop <= threshold) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${activeId}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initDrawer() {
    const trigger = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('drawer-close');
    if (!trigger || !drawer || !closeBtn) return;

    function openDrawer() {
      drawer.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    }

    function closeDrawer(restoreFocus) {
      drawer.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus();
    }

    trigger.addEventListener('click', () => {
      if (drawer.hidden) openDrawer();
      else closeDrawer(true);
    });
    closeBtn.addEventListener('click', () => closeDrawer(true));
    drawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => closeDrawer(true));
    });
    drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) closeDrawer(true);
    });
  }

  function initContactForm() {
    const form = document.getElementById('dispatch-form');
    const resultBox = document.getElementById('dispatch-result');
    const mailtoLink = document.getElementById('dispatch-mailto-link');
    const copyBtn = document.getElementById('copy-dispatch-btn');
    if (!form) return;

    const fields = {
      name: { input: document.getElementById('sender-name'), error: document.getElementById('error-name') },
      email: { input: document.getElementById('sender-email'), error: document.getElementById('error-email') },
      subject: { input: document.getElementById('sender-subject'), error: document.getElementById('error-subject') },
      message: { input: document.getElementById('sender-message'), error: document.getElementById('error-message') },
    };

    function setFieldError(fieldObj, message) {
      if (!fieldObj.input || !fieldObj.error) return;
      if (message) {
        fieldObj.input.setAttribute('aria-invalid', 'true');
        fieldObj.error.textContent = message;
        fieldObj.error.hidden = false;
      } else {
        fieldObj.input.removeAttribute('aria-invalid');
        fieldObj.error.textContent = '';
        fieldObj.error.hidden = true;
      }
    }

    Object.values(fields).forEach((f) => {
      if (f.input) f.input.addEventListener('input', () => setFieldError(f, ''));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const msgVal = fields.message.input.value.trim();

      let firstInvalid = null;

      if (!nameVal) {
        setFieldError(fields.name, currentLang === 'id' ? 'Nama wajib diisi.' : 'Please enter your name.');
        firstInvalid = firstInvalid || fields.name.input;
      } else {
        setFieldError(fields.name, '');
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(fields.email, currentLang === 'id' ? 'Masukkan alamat email yang valid.' : 'Please enter a valid email address.');
        firstInvalid = firstInvalid || fields.email.input;
      } else {
        setFieldError(fields.email, '');
      }

      if (!subjectVal) {
        setFieldError(fields.subject, currentLang === 'id' ? 'Subjek pesan wajib diisi.' : 'Please enter a message subject.');
        firstInvalid = firstInvalid || fields.subject.input;
      } else {
        setFieldError(fields.subject, '');
      }

      if (msgVal.length < 10) {
        setFieldError(fields.message, currentLang === 'id' ? 'Tulis pesan minimal 10 karakter.' : 'Please write at least 10 characters.');
        firstInvalid = firstInvalid || fields.message.input;
      } else {
        setFieldError(fields.message, '');
      }

      if (firstInvalid) {
        if (resultBox) resultBox.hidden = true;
        firstInvalid.focus();
        return;
      }

      lastDispatchText = `Nama / Name: ${nameVal}\nEmail: ${emailVal}\nSubjek / Subject: ${subjectVal}\n\n${msgVal}`;
      const mailtoHref = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(lastDispatchText)}`;
      if (mailtoLink) mailtoLink.setAttribute('href', mailtoHref);
      if (resultBox) resultBox.hidden = false;
      showToast(currentLang === 'id' ? 'Draf transmisi siap dikirim.' : 'Transmission draft is ready.');
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (!lastDispatchText) return;
        copyText(
          lastDispatchText,
          currentLang === 'id' ? 'Teks pesan berhasil disalin.' : 'Message text copied to clipboard.'
        );
      });
    }
  }

  function initEvents() {
    document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.langChoice));
    });

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    }

    const motionBtn = document.getElementById('motion-toggle');
    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        starsPaused = !starsPaused;
        updateMotionButton();
      });
    }

    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyText(
          OWNER_EMAIL,
          currentLang === 'id' ? `Email ${OWNER_EMAIL} disalin.` : `Copied ${OWNER_EMAIL} to clipboard.`
        );
      });
    });

    const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
    filterTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        currentFilter = tab.dataset.filter;
        filterTabs.forEach((tb) => tb.setAttribute('aria-selected', String(tb === tab)));
        renderDataBank(true);
      });
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const dir = event.key === 'ArrowRight' ? 1 : -1;
          const next = filterTabs[(index + dir + filterTabs.length) % filterTabs.length];
          next.focus();
          currentFilter = next.dataset.filter;
          filterTabs.forEach((tb) => tb.setAttribute('aria-selected', String(tb === next)));
          renderDataBank(true);
        }
      });
    });

    const searchInput = document.getElementById('project-search');
    const clearBtn = document.getElementById('clear-search');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        currentSearch = searchInput.value;
        if (clearBtn) clearBtn.hidden = currentSearch.length === 0;
        renderDataBank(false);
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        currentSearch = '';
        clearBtn.hidden = true;
        renderDataBank(false);
        searchInput.focus();
      });
    }

    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        currentSearch = '';
        if (clearBtn) clearBtn.hidden = true;
        currentFilter = 'all';
        filterTabs.forEach((tb) => tb.setAttribute('aria-selected', String(tb.dataset.filter === 'all')));
        renderDataBank(false);
      });
    }

    document.querySelectorAll('.trace-node').forEach((node) => {
      node.addEventListener('click', () => renderTraceDetail(node.dataset.techKey));
    });

    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (modal) {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeProjectModal();
      });
      modal.addEventListener('cancel', () => {
        activeModalStationId = null;
        if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
          window.setTimeout(() => lastTriggerEl.focus(), 0);
        }
      });
    }
  }

  function boot() {
    const savedTheme = safeStorageGet('astral-theme');
    const savedLang = safeStorageGet('astral-lang');
    applyTheme(savedTheme || 'dark');
    initEvents();
    initDrawer();
    initContactForm();
    initScrollTracking();
    initStarfield();
    applyLanguage(savedLang || 'id');
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
