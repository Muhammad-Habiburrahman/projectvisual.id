// Data konten terstruktur untuk ProjectVisual.ID
window.SkyLensData = {
  navbar: {
    links: [
      { href: '#layanan', label: 'Layanan' },
      { href: '#karya', label: 'Portofolio' },
      { href: '#harga', label: 'Paket & Harga' },
      { href: '#faq', label: 'Tanya Jawab' },
    ],
    ctaText: 'Hubungi WA',
    waMessage: 'Halo ProjectVisual.ID, mau tanya jadwal dan harga jasa video drone & dokumentasi acara.',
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
      title: 'DP 30% Kunci Slot',
      description: 'Jadwal resmi dikunci setelah pembayaran DP 30%, pelunasan maksimal saat acara selesai.',
    },
    {
      step: '04',
      title: 'Liputan & Serah File',
      description: 'Eksekusi tepat waktu di lapangan dan pengiriman hasil editing rapi via Google Drive.',
    },
  ],

  pricingPackages: [
    {
      label: 'Paket Drone',
      title: 'Video Drone Only',
      price: 'Rp 1.500.000',
      features: [
        '1 Pilot Drone + unit kamera 4K',
        'Sesi terbang hingga 3 baterai / ±2–3 jam',
        'Rekaman udara 4K stabil & sinematik',
        'Semua file dikirim via Google Drive',
      ],
      ctaText: 'Pilih Paket Drone',
      waMessage: 'Halo ProjectVisual.ID, saya tertarik dengan Paket Video Drone Only.',
      featured: false,
    },
    {
      label: 'Paling Populer',
      title: 'Dokumentasi Acara',
      price: 'Rp 3.500.000',
      features: [
        'Tim dokumentasi acara profesional',
        'Liputan acara maksimal 8 jam',
        'Video Reels/TikTok (1 menit)',
        'Video Highlight acara (3 menit)',
        'Color grading natural & rapi',
        'Flashdisk 32GB + Google Drive',
      ],
      ctaText: 'Pilih Dokumentasi Acara',
      waMessage: 'Halo ProjectVisual.ID, saya tertarik dengan Paket Dokumentasi Acara.',
      featured: true,
    },
    {
      label: 'Paket Komplit',
      title: 'Dokumentasi Acara + Drone',
      price: 'Rp 5.000.000',
      features: [
        'Tim dokumentasi acara + Pilot Drone',
        'Liputan acara seharian penuh',
        'Rekaman udara 4K + liputan darat',
        'Video dokumentasi utuh + aerial cut',
        'Seluruh file mentahan video diberikan',
      ],
      ctaText: 'Pilih Paket Komplit',
      waMessage: 'Halo ProjectVisual.ID, saya tertarik dengan Paket Komplit Dokumentasi Acara + Drone.',
      featured: false,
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
      question: 'Bagaimana alur pembayaran dan sistem booking tanggal?',
      answer:
        'Untuk mengunci jadwal dan memastikan tim kami tidak diambil klien lain di tanggal tersebut, klien cukup membayar uang muka (DP) sebesar 30%. Sisa pelunasan dapat diselesaikan maksimal pada H-1 atau pada hari H saat acara selesai.',
    },
    {
      question: 'Apakah klien mendapatkan seluruh file mentahan (RAW)?',
      answer:
        'Untuk Paket Komplit (Dokumentasi Acara + Drone), semua file mentahan video dokumentasi dan rekaman udara 4K otomatis kami berikan gratis. Untuk paket lainnya, file mentah bisa diminta dengan menyediakan media penyimpanan (harddisk/flashdisk eksternal).',
    },
  ],

  faqSidebar: {
    prompt: 'Masih ada pertanyaan lain seputar jadwal, izin terbang drone, atau konsep acara?',
    ctaText: 'Tanya langsung via WA',
    waMessage: 'Halo ProjectVisual.ID, ada beberapa hal yang ingin saya tanyakan terkait jasa video drone & dokumentasi acara.',
  },

  consultCta: {
    eyebrow: 'Konsultasi & Booking',
    title: 'Cek jadwal atau diskusi konsep acara',
    description:
      'Isi detail singkat di samping untuk langsung mengirim format tanya jadwal ke WhatsApp kami.',
    buttonText: 'Kirim ke WhatsApp',
    waMessage: 'Halo ProjectVisual.ID, mau tanya ketersediaan jadwal.',
    packageOptions: [
      'Video Drone Only (Rp 1.500.000)',
      'Dokumentasi Acara (Rp 3.500.000)',
      'Dokumentasi Acara + Drone (Rp 5.000.000)',
      'Custom / Konsultasi Dulu',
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
