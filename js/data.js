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
    waMessage: 'Halo ProjectVisual.ID, mau tanya jadwal dan harga jasa foto/video.',
  },

  hero: {
    backgroundVideo: 'assets/1218(1).mp4',
    backgroundImage:
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1920&auto=format&fit=crop',
    backgroundAlt: 'Drone Aerial Video Background',
    badgeText: 'VISUALIZE • CREATE • INSPIRE',
    title:
      'Dokumentasi visual darat dan udara untuk wedding, event, & komersial.',
    subtitle:
      'Tim fotografer, videografer, dan pilot drone 4K berpengalaman. Warna natural, tangkapan udara stabil, dan penyerahan file tepat waktu.',
    primaryCta: 'Cek Ketersediaan Jadwal',
    primaryWaMessage: 'Halo ProjectVisual.ID, apakah ada jadwal tersedia untuk tanggal ini?',
    secondaryCta: 'Lihat Portofolio',
    secondaryHref: '#karya',
  },

  services: [
    {
      icon: 'camera',
      category: 'Fotografi',
      title: 'Fotografi Acara & Komersial',
      description:
        'Liputan pernikahan, prewedding, wisuda, dokumentasi konser atau seminar, hingga foto produk brand.',
      highlights: [
        'File master resolusi tinggi',
        'Color grading natural & rapi',
      ],
    },
    {
      icon: 'clapperboard',
      category: 'Videografi',
      title: 'Videografi & Reels Sinematik',
      description:
        'Highlight teaser 1 menit untuk Instagram/TikTok, video profil perusahaan, dan dokumentasi utuh acara.',
      highlights: [
        'Perekaman 4K / 60fps',
        'Termasuk lisensi musik latar',
      ],
    },
    {
      icon: 'navigation',
      category: 'Aerial Drone',
      title: 'Aerial Drone 4K',
      description:
        'Pengambilan sudut pandang udara untuk event outdoor, pemetaan lahan, villa, resort, hingga arsitektur.',
      highlights: [
        'Pilot berlisensi & aman',
        'Stabilisasi gimbal 3-axis',
      ],
    },
  ],

  galleryFilters: [
    { id: 'all', label: 'Semua' },
    { id: 'drone', label: 'Aerial Drone' },
    { id: 'foto', label: 'Fotografi' },
    { id: 'video', label: 'Videografi' },
  ],

  galleryItems: [
    {
      category: 'drone',
      image:
        'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800&auto=format&fit=crop',
      alt: 'Aerial Drone Landscape',
      title: 'Aerial Landscape Proyek',
      badge: 'Drone 4K',
    },
    {
      category: 'foto',
      image:
        'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
      alt: 'Liputan Pernikahan',
      title: 'Liputan Wedding & Akad',
      badge: 'Fotografi',
    },
    {
      category: 'video',
      image:
        'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop',
      alt: 'Dokumentasi Event',
      title: 'Commercial Video Teaser',
      badge: 'Videografi',
    },
    {
      category: 'drone',
      image:
        'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=800&auto=format&fit=crop',
      alt: 'FPV Drone Villa',
      title: 'Dokumentasi Villa & Resort',
      badge: 'Drone 4K',
    },
    {
      category: 'foto',
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
      alt: 'Wisuda & Portrait',
      title: 'Portrait Studio & Wisuda',
      badge: 'Fotografi',
    },
    {
      category: 'video',
      image:
        'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
      alt: 'Aftermovie Konser',
      title: 'Aftermovie Event & Konser',
      badge: 'Videografi',
    },
  ],

  pricingPackages: [
    {
      label: 'Paket Foto',
      title: 'Foto Acara (Standar)',
      price: 'Rp 1.500.000',
      features: [
        '1 Fotografer profesional',
        'Liputan maksimal 4 jam',
        'Minimal 50 foto edit warna rapi',
        'Pengiriman via Google Drive',
      ],
      ctaText: 'Pilih Paket Foto',
      waMessage: 'Halo ProjectVisual.ID, saya tertarik dengan Paket Foto Standar.',
      featured: false,
    },
    {
      label: 'Paling Populer',
      title: 'Foto + Video Teaser',
      price: 'Rp 3.500.000',
      features: [
        '1 Fotografer + 1 Videografer',
        'Liputan maksimal 8 jam',
        'Video Reels/TikTok (1 menit)',
        'Video Highlight dokumentasi (3 menit)',
        '100+ foto edit warna rapi',
        'Flashdisk 32GB + Google Drive',
      ],
      ctaText: 'Pilih Foto + Video',
      waMessage: 'Halo ProjectVisual.ID, saya tertarik dengan Paket Foto dan Video.',
      featured: true,
    },
    {
      label: 'Paket Komplit',
      title: 'Komplit (+ Drone Udara)',
      price: 'Rp 5.000.000',
      features: [
        'Tim lengkap: Foto, Video, & Pilot Drone',
        'Liputan acara seharian penuh',
        'Rekaman udara resolusi 4K',
        'Video dokumentasi utuh + aerial cut',
        'Seluruh file RAW / mentahan diberikan',
      ],
      ctaText: 'Pilih Paket Drone',
      waMessage: 'Halo ProjectVisual.ID, saya tertarik dengan Paket Komplit Drone.',
      featured: false,
    },
  ],

  faqs: [
    {
      question: 'Berapa lama estimasi proses pengerjaan dan editing?',
      answer:
        'Untuk preview foto teaser (10–15 foto) biasanya kami kirimkan 1–2 hari setelah acara. Seluruh paket foto yang diedit warna dan video highlight final diserahkan dalam rentang waktu 7 hingga 14 hari kerja via Google Drive atau flashdisk.',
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
        'Untuk Paket Komplit (+ Drone Udara), semua file mentahan foto dan video rekaman udara 4K otomatis kami berikan gratis. Untuk paket lainnya, file mentah bisa diminta dengan menyediakan media penyimpanan (harddisk/flashdisk eksternal).',
    },
  ],

  faqSidebar: {
    prompt: 'Masih ada pertanyaan lain seputar jadwal, konsep, atau penawaran khusus?',
    ctaText: 'Tanya langsung via WA',
    waMessage: 'Halo ProjectVisual.ID, ada beberapa hal yang ingin saya tanyakan terkait jasa liputan.',
  },

  consultCta: {
    eyebrow: 'Konsultasi Gratis',
    title: 'Siap abadikan momen spesial atau proyek Anda?',
    description:
      'Diskusikan jadwal, konsep acara, dan kebutuhan liputan langsung lewat WhatsApp tanpa komitmen.',
    buttonText: 'Chat WhatsApp Sekarang',
    waMessage: 'Halo ProjectVisual.ID, mau tanya ketersediaan jadwal.',
  },

  footer: {
    copyright: '© 2026 ProjectVisual.ID — Jasa Foto, Video, & Aerial Drone.',
    author: 'Muhammad Habiburrahman',
  },

  floatingWa: {
    label: 'Chat WA',
    waMessage: 'Halo ProjectVisual.ID, saya mau konsultasi jasa foto/video/drone.',
  },
};
