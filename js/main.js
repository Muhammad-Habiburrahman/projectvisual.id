// Inisialisasi aplikasi dan interaksi halaman ProjectVisual.ID
(function () {
  const FILTER_BTN_CLASSES = {
    active:
      'filter-btn active-filter shrink-0 whitespace-nowrap px-3 py-1.5 sm:px-3.5 rounded-full text-[11px] sm:text-xs bg-white text-black font-semibold shadow-sm transition',
    inactive:
      'filter-btn shrink-0 whitespace-nowrap px-3 py-1.5 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition',
  };

  let filterTimer = null;

  function applyGalleryFilter(category, activeBtn, filterContainer, galleryGrid) {
    const allButtons = filterContainer.querySelectorAll('.filter-btn');
    allButtons.forEach((btn) => {
      btn.className = FILTER_BTN_CLASSES.inactive;
    });
    activeBtn.className = FILTER_BTN_CLASSES.active;

    if (filterTimer) {
      window.clearTimeout(filterTimer);
      filterTimer = null;
    }

    const items = Array.from(galleryGrid.querySelectorAll('.gallery-item'));
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      items.forEach((item) => {
        const shouldShow = category === 'all' || item.getAttribute('data-category') === category;
        item.classList.remove('is-filtering');
        item.classList.toggle('hidden', !shouldShow);
      });
      return;
    }

    items.forEach((item) => {
      item.style.setProperty('--stagger-delay', '0ms');
      item.classList.add('is-filtering');
    });

    filterTimer = window.setTimeout(() => {
      items.forEach((item) => {
        const shouldShow = category === 'all' || item.getAttribute('data-category') === category;
        item.classList.toggle('hidden', !shouldShow);
      });

      window.requestAnimationFrame(() => {
        items.forEach((item) => {
          if (!item.classList.contains('hidden')) {
            item.classList.remove('is-filtering');
          }
        });
      });
      filterTimer = null;
    }, 220);
  }

  function initMobileMenu() {
    const nav = document.getElementById('mainNav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const panel = document.getElementById('mobileMenuPanel');
    const iconOpen = document.getElementById('mobileMenuIconOpen');
    const iconClose = document.getElementById('mobileMenuIconClose');

    if (!nav || !menuBtn || !panel || !iconOpen || !iconClose) return;

    function setMenuOpen(isOpen) {
      panel.classList.toggle('is-open', isOpen);
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }

    menuBtn.addEventListener('click', () => {
      setMenuOpen(!panel.classList.contains('is-open'));
    });

    panel.addEventListener('click', (event) => {
      if (event.target.closest('.mobile-nav-link')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('click', (event) => {
      if (panel.classList.contains('is-open') && !nav.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  function initScrollReveal() {
    const sections = Array.from(
      document.querySelectorAll('#layanan, #karya, #alur, #faq, #konsultasi')
    );
    if (sections.length === 0) return;

    sections.forEach((section) => section.classList.add('reveal-section'));

    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initActiveNav() {
    const desktopLinks = Array.from(document.querySelectorAll('.nav-link[data-section-link]'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link[data-section-link]'));
    if (desktopLinks.length === 0) return;

    const sections = desktopLinks
      .map((link) => {
        const id = link.getAttribute('data-section-link');
        const el = id ? document.getElementById(id) : null;
        return el ? { id, el } : null;
      })
      .filter(Boolean);

    if (sections.length === 0) return;

    function setActiveSection(activeId) {
      desktopLinks.forEach((link) => {
        const isActive = link.getAttribute('data-section-link') === activeId;
        link.classList.toggle('text-white', isActive);
        link.classList.toggle('text-studio-textMuted', !isActive);
        const indicator = link.querySelector('.nav-indicator');
        if (indicator) {
          indicator.classList.toggle('scale-x-100', isActive);
          indicator.classList.toggle('scale-x-0', !isActive);
        }
      });

      mobileLinks.forEach((link) => {
        const isActive = link.getAttribute('data-section-link') === activeId;
        link.classList.toggle('text-white', isActive);
        link.classList.toggle('bg-studio-card/80', isActive);
        link.classList.toggle('text-studio-textMuted', !isActive);
      });
    }

    function updateOnScroll() {
      const scrollMarker = window.scrollY + 150;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      let activeId = '';
      if (atBottom) {
        activeId = sections[sections.length - 1].id;
      } else {
        sections.forEach(({ id, el }) => {
          if (el.offsetTop <= scrollMarker) {
            activeId = id;
          }
        });
      }

      setActiveSection(activeId);
    }

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          updateOnScroll();
          ticking = false;
        });
      },
      { passive: true }
    );

    updateOnScroll();
  }

  function initBookingForm(config) {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = (form.elements.name.value || '').trim();
      const date = (form.elements.date.value || '').trim();
      const location = (form.elements.location.value || '').trim();
      const pkg = (form.elements.package.value || '').trim();

      const message = [
        `Halo ${config.brandName}, saya mau konsultasi jadwal & estimasi biaya:`,
        `• Nama/Instansi: ${name}`,
        `• Tanggal Acara: ${date}`,
        `• Lokasi: ${location}`,
        `• Kebutuhan Layanan: ${pkg}`,
      ].join('\n');

      window.open(config.buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    });
  }

  function initNavbarScroll() {
    const navBar = document.getElementById('mainNavBar');
    if (!navBar) return;

    function updateNav() {
      const scrolled = window.scrollY > 20;
      navBar.classList.toggle('is-scrolled', scrolled);
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  function initHeroParallax() {
    const heroHeader = document.getElementById('heroHeader');
    const heroParallax = document.getElementById('heroParallax');
    if (!heroHeader || !heroParallax) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      heroParallax.style.transform = '';
      return;
    }

    let targetY = 0;
    let currentY = 0;
    let rafId = null;

    function animateParallax() {
      currentY += (targetY - currentY) * 0.14;
      heroParallax.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0) scale(1.06)`;

      if (Math.abs(targetY - currentY) > 0.15) {
        rafId = window.requestAnimationFrame(animateParallax);
      } else {
        currentY = targetY;
        heroParallax.style.transform = `translate3d(0, ${currentY.toFixed(1)}px, 0) scale(1.06)`;
        rafId = null;
      }
    }

    function updateParallaxTarget() {
      const scrollY = window.scrollY;
      const limit = heroHeader.offsetHeight + 120;
      if (scrollY <= limit) {
        targetY = scrollY * 0.2;
        if (!rafId) {
          rafId = window.requestAnimationFrame(animateParallax);
        }
      }
    }

    window.addEventListener('scroll', updateParallaxTarget, { passive: true });
  }

  function initCardSpotlight() {
    const supportsHover =
      window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!supportsHover) return;

    const mainEl = document.querySelector('main');
    if (!mainEl) return;

    mainEl.addEventListener('mousemove', (event) => {
      const card = event.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    });
  }

  function initOpeningSplash() {
    const splash = document.getElementById('openingSplash');
    if (!splash) {
      document.body.classList.remove('is-splashing');
      return;
    }

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      document.body.classList.remove('is-splashing');
      splash.remove();
      return;
    }

    let closed = false;
    function dismissSplash() {
      if (closed) return;
      closed = true;
      splash.classList.add('is-leaving');
      window.setTimeout(() => {
        document.body.classList.remove('is-splashing');
      }, 140);
      window.setTimeout(() => {
        splash.remove();
      }, 640);
    }

    const autoTimer = window.setTimeout(dismissSplash, 1550);

    splash.addEventListener('click', () => {
      window.clearTimeout(autoTimer);
      dismissSplash();
    });

    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Escape' && !closed) {
          window.clearTimeout(autoTimer);
          dismissSplash();
        }
      },
      { once: true }
    );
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
    renderer.renderWorkflowSection(document.getElementById('alur'), data.workflowSteps, config);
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
    initNavbarScroll();
    initHeroParallax();
    initCardSpotlight();
    initBookingForm(config);
    initScrollReveal();
    initActiveNav();
    initOpeningSplash();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
