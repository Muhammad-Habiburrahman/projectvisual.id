// Data konten terstruktur untuk ProjectVisual.ID
window.SkyLensData = {
  navbar: {
    links: [
      { href: '#layanan', label: 'Layanan' },
      { href: '#karya', label: 'Portofolio' },
      { href: '#alur', label: 'Alur Order' },
      { href: '#faq', label: 'Tanya Jawab' },
    ],
    ctaText: 'Konsultasi WA',
    waMessage: 'Halo ProjectVisual.ID, mau konsultasi jadwal dan kebutuhan jasa video drone / dokumentasi acara.',
  },

  hero: {
    backgroundVideo: 'assets/1218(1).mp4',
    backgroundAlt: 'ProjectVisual.ID Aerial Video Banner',
    badgeText: 'VISUALIZE • CREATE • INSPIRE',
    title:
      'Jasa video drone 4K & dokumentasi acara untuk event dan kebutuhan komersial.',
    subtitle:
      'Tim dokumentasi acara dan pilot drone profesional. Tangkapan udara stabil, visual sinematik, dan penyerahan file tepat waktu.',
    primaryCta: 'Cek Ketersediaan Jadwal',
    primaryWaMessage: 'Halo ProjectVisual.ID, apakah ada jadwal tersedia untuk tanggal ini?',
    secondaryCta: 'Lihat Portofolio',
    secondaryHref: '#karya',
  },

  services: [
    {
      icon: 'drone',
      category: 'Aerial Drone',
      title: 'Video Drone 4K',
      description:
        'Pengambilan gambar dari udara untuk event outdoor, pemetaan area proyek, villa, resort, dan properti komersial.',
      highlights: [
        'Rekaman udara 4K stabil',
        'Pilot berpengalaman & aman',
      ],
    },
    {
      icon: 'eventCamera',
      category: 'Dokumentasi Acara',
      title: 'Dokumentasi Event & Konser',
      description:
        'Liputan acara perusahaan, seminar, festival, gathering, hingga konser musik dari awal hingga selesai.',
      highlights: [
        'Highlight teaser & full coverage',
        'Audio & visual tertata rapi',
      ],
    },
    {
      icon: 'reel',
      category: 'Reels & Komersial',
      title: 'Video Highlight & Reels',
      description:
        'Editing video pendek siap upload untuk Instagram Reels, TikTok, dan video profil perusahaan atau proyek.',
      highlights: [
        'Color grading natural & sinematik',
        'Termasuk musik latar berlisensi',
      ],
    },
  ],

  galleryFilters: [
    { id: 'all', label: 'Semua' },
    { id: 'drone', label: 'Video Drone' },
    { id: 'acara', label: 'Dokumentasi Acara' },
  ],

  galleryItems: [
    {
      category: 'drone',
      video: 'assets/1218(1).mp4',
      image: 'assets/showreel-thumb.jpg',
      alt: 'Aerial Sunset Event Drone',
      title: 'Aerial Showreel & Event',
      badge: 'Video Drone',
    },
    {
      category: 'drone',
      video: 'assets/drone-aerial-outdoor.mp4',
      image: 'assets/drone-aerial-outdoor.jpg',
      alt: 'Aerial Drone Kawasan & Rangkaian Acara',
      title: 'Aerial Kawasan & Rangkaian',
      badge: 'Video Drone',
    },
    {
      category: 'acara',
      video: 'assets/fpv-event-crowd.mp4',
      image: 'assets/fpv-event-crowd.jpg',
      alt: 'FPV Indoor Dokumentasi Acara Auditorium',
      title: 'FPV Indoor Crowd & Aula',
      badge: 'Dokumentasi Acara',
    },
    {
      category: 'acara',
      video: 'assets/event-stage-sweep.mp4',
      image: 'assets/event-stage-sweep.jpg',
      alt: 'FPV Sweeping Panggung Utama Acara',
      title: 'Stage & Panggung Utama',
      badge: 'Dokumentasi Acara',
    },
    {
      category: 'acara',
      image: 'assets/event-hall.jpg',
      alt: 'Dokumentasi Acara Resmi Instansi',
      title: 'Acara Resmi & Silaturahmi',
      badge: 'Dokumentasi Acara',
    },
    {
      category: 'acara',
      image: 'assets/event-production.jpg',
      alt: 'Setup Produksi Acara dan Unit Drone FPV',
      title: 'Setup Produksi & Drone',
      badge: 'Dokumentasi Acara',
    },
    {
      category: 'drone',
      image: 'assets/haul-drone-pilot.jpg',
      alt: 'Pilot Drone Mengoperasikan DJI RC di Acara Haul Habib Basirih',
      title: 'Pilot Drone & Live Aerial Feed',
      badge: 'Video Drone',
    },
    {
      category: 'acara',
      image: 'assets/haul-camera-operator.jpg',
      alt: 'Operator Kamera Liputan Acara Haul Habib Basirih',
      title: 'Liputan Kamera Lapangan',
      badge: 'Dokumentasi Acara',
    },
  ],

  workflowSteps: [
    {
      step: '01',
      title: 'Konsultasi & Jadwal',
      description: 'Tentukan tanggal, lokasi acara, dan kebutuhan liputan atau durasi terbang drone.',
    },
    {
      step: '02',
      title: 'Cek Lokasi & Izin',
      description: 'Kami cek kondisi area, pencahayaan, serta zona aman terbang drone sebelum hari H.',
    },
    {
      step: '03',
      title: 'Penawaran & Kunci Jadwal',
      description: 'Estimasi biaya disesuaikan kebutuhan acara setelah konsultasi, lalu jadwal dikunci dengan DP.',
    },
    {
      step: '04',
      title: 'Liputan & Serah File',
      description: 'Eksekusi tepat waktu di lapangan dan pengiriman hasil editing rapi via Google Drive.',
    },
  ],

  faqs: [
    {
      question: 'Berapa lama estimasi proses pengerjaan dan editing?',
      answer:
        'Untuk preview teaser singkat (Reels 30–60 detik) biasanya kami kirimkan 1–2 hari setelah acara. Video highlight final beserta kompilasi rekaman drone diserahkan dalam rentang waktu 7 hingga 14 hari kerja via Google Drive atau flashdisk.',
    },
    {
      question: 'Apakah melayani liputan acara di luar kota?',
      answer:
        'Sangat bisa. Kami melayani liputan di seluruh wilayah Indonesia. Biaya tiket/transportasi tim, akomodasi penginapan, dan koordinasi perizinan terbang drone di lokasi luar kota akan dibicarakan secara transparan di awal tanpa biaya tersembunyi.',
    },
    {
      question: 'Bagaimana sistem biaya dan alur booking tanggal?',
      answer:
        'Kami tidak mematok paketan kaku—setiap acara memiliki kebutuhan lokasi, durasi, dan jenis kamera/drone yang berbeda. Estimasi biaya kami tentukan setelah konsultasi singkat, dan jadwal dikunci setelah pembayaran DP sesuai kesepakatan.',
    },
    {
      question: 'Apakah klien mendapatkan seluruh file mentahan (RAW)?',
      answer:
        'Kebutuhan file mentahan dokumentasi maupun rekaman udara 4K bisa langsung didiskusikan saat konsultasi awal, dengan pengiriman via Google Drive atau menyiapkan media penyimpanan (harddisk/flashdisk eksternal).',
    },
  ],

  faqSidebar: {
    prompt: 'Masih ada pertanyaan lain seputar jadwal, izin terbang drone, atau estimasi biaya?',
    ctaText: 'Konsultasi langsung via WA',
    waMessage: 'Halo ProjectVisual.ID, saya mau konsultasi terkait jasa video drone & dokumentasi acara.',
  },

  consultCta: {
    eyebrow: 'Konsultasi & Booking',
    title: 'Diskusikan konsep & estimasi biaya acara Anda',
    description:
      'Karena setiap proyek punya kebutuhan berbeda, isi detail singkat di samping untuk konsultasi jadwal dan penawaran langsung via WhatsApp.',
    buttonText: 'Konsultasi ke WhatsApp',
    waMessage: 'Halo ProjectVisual.ID, saya mau konsultasi jadwal dan kebutuhan acara.',
    packageOptions: [
      'Video Drone (Aerial / FPV)',
      'Dokumentasi Acara / Event',
      'Dokumentasi Acara + Video Drone',
      'Video Highlight / Reels Komersial',
      'Masih Konsultasi Konsep',
    ],
  },

  footer: {
    copyright: '© 2026 ProjectVisual.ID — Jasa Video Drone & Dokumentasi Acara.',
    author: 'Muhammad Habiburrahman',
    socials: [
      { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/projectvisual.id' },
      { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@projectvisual.id' },
      { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@projectvisualid' },
    ],
  },

  floatingWa: {
    label: 'Chat WA',
    waMessage: 'Halo ProjectVisual.ID, saya mau konsultasi jasa video drone & dokumentasi acara.',
  },
};
