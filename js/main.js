// Inisialisasi aplikasi dan interaksi halaman SkyLens Studio
(function () {
  const FILTER_BTN_CLASSES = {
    active:
      'filter-btn active-filter px-3 py-1.5 rounded-lg text-xs font-mono bg-white text-black font-semibold transition',
    inactive:
      'filter-btn px-3 py-1.5 rounded-lg text-xs font-mono bg-studio-card text-studio-textMuted border border-studio-border hover:text-white transition',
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
    renderer.renderFaqSection(document.getElementById('faq'), data.faqs, config);

    layout.renderConsultCta(document.getElementById('konsultasi'), data.consultCta, config);
    layout.renderFooter(document.getElementById('footer'), data.footer, config);
    layout.renderFloatingWa(document.getElementById('floatingWa'), data.floatingWa, config);

    const filterContainer = document.getElementById('filterContainer');
    const galleryGrid = document.getElementById('galleryGrid');
    if (filterContainer && galleryGrid) {
      filterContainer.addEventListener('click', (event) => {
        const button = event.target.closest('.filter-btn');
        if (!button) return;

        const category = button.getAttribute('data-filter') || 'all';
        applyGalleryFilter(category, button, filterContainer, galleryGrid);
      });
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
