// Inisialisasi aplikasi dan interaksi halaman SkyLens Studio
(function () {
  const FILTER_BTN_CLASSES = {
    active:
      'filter-btn active-filter px-3.5 py-1.5 rounded-full text-xs bg-white text-black font-semibold transition',
    inactive:
      'filter-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-studio-card text-studio-textMuted border border-studio-border hover:text-white transition',
  };

  function applyGalleryFilter(category, activeBtn, filterContainer, galleryGrid) {
    const allButtons = filterContainer.querySelectorAll('.filter-btn');
    allButtons.forEach((btn) => {
      btn.className = FILTER_BTN_CLASSES.inactive;
    });
    activeBtn.className = FILTER_BTN_CLASSES.active;

    const items = galleryGrid.querySelectorAll('.gallery-item');
    items.forEach((item) => {
      const itemCategory = item.getAttribute('data-category');
      const shouldShow = category === 'all' || itemCategory === category;
      item.classList.toggle('hidden', !shouldShow);
    });
  }

  function initMobileMenu() {
    const nav = document.getElementById('mainNav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const panel = document.getElementById('mobileMenuPanel');
    const iconOpen = document.getElementById('mobileMenuIconOpen');
    const iconClose = document.getElementById('mobileMenuIconClose');

    if (!nav || !menuBtn || !panel || !iconOpen || !iconClose) return;

    function setMenuOpen(isOpen) {
      panel.classList.toggle('hidden', !isOpen);
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }

    menuBtn.addEventListener('click', () => {
      setMenuOpen(panel.classList.contains('hidden'));
    });

    panel.addEventListener('click', (event) => {
      if (event.target.closest('.mobile-nav-link')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('click', (event) => {
      if (!panel.classList.contains('hidden') && !nav.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.classList.contains('hidden')) {
        setMenuOpen(false);
      }
    });
  }

  function init() {
    const config = window.SkyLensConfig;
    const data = window.SkyLensData;
    const layout = window.SkyLensLayout;
    const renderer = window.SkyLensRenderer;

    if (!config || !data || !layout || !renderer) return;

    layout.renderNavbar(document.getElementById('navbar'), data.navbar, config);
    layout.renderHero(document.getElementById('hero'), data.hero, config);

    renderer.renderServicesSection(document.getElementById('layanan'), data.services, config);
    renderer.renderGallerySection(
      document.getElementById('karya'),
      data.galleryFilters,
      data.galleryItems,
      FILTER_BTN_CLASSES,
      config
    );
    renderer.renderPricingSection(document.getElementById('harga'), data.pricingPackages, config);
    renderer.renderFaqSection(document.getElementById('faq'), data.faqs, data.faqSidebar, config);

    layout.renderConsultCta(document.getElementById('konsultasi'), data.consultCta, config);
    layout.renderFooter(document.getElementById('footer'), data.footer, config);
    layout.renderFloatingWa(document.getElementById('floatingWa'), data.floatingWa, config);

    const filterContainer = document.getElementById('filterContainer');
    const galleryGrid = document.getElementById('galleryGrid');
    const lightboxModal = document.getElementById('lightboxModal');
    if (filterContainer && galleryGrid) {
      filterContainer.addEventListener('click', (event) => {
        const button = event.target.closest('.filter-btn');
        if (!button) return;

        const category = button.getAttribute('data-filter') || 'all';
        applyGalleryFilter(category, button, filterContainer, galleryGrid);
      });
    }

    if (window.SkyLensLightbox && typeof window.SkyLensLightbox.init === 'function') {
      window.SkyLensLightbox.init(lightboxModal, galleryGrid, data.galleryItems);
    }

    initMobileMenu();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
