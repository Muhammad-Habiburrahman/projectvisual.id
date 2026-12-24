// Modul layout utama: Navbar, Hero, Konsultasi CTA, Footer, dan Floating WA
(function () {
  function icon(name, className) {
    return window.SkyLensIcons ? window.SkyLensIcons.get(name, className) : '';
  }

  function formatTagline(tagline, esc) {
    return esc(tagline).replace(/•/g, '<span class="text-brand-blue">•</span>');
  }

  function renderNavbar(container, data, config) {
    if (!container) return;
    const esc = config.escapeHtml;
    const navLinks = data.links
      .map((link) => {
        const sectionId = link.href.replace(/^#/, '');
        return `
          <a href="${esc(link.href)}"
             data-section-link="${esc(sectionId)}"
             class="nav-link relative py-1 text-studio-textMuted hover:text-white transition-colors">
            <span>${esc(link.label)}</span>
            <span class="nav-indicator absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-blue scale-x-0 transition-transform duration-200 origin-center"></span>
          </a>
        `;
      })
      .join('');
    const mobileLinks = data.links
      .map((link) => {
        const sectionId = link.href.replace(/^#/, '');
        return `<a href="${esc(link.href)}" data-section-link="${esc(sectionId)}" class="mobile-nav-link block py-2.5 px-3 rounded-lg text-xs font-medium text-studio-textMuted hover:text-white hover:bg-studio-card transition">${esc(link.label)}</a>`;
      })
      .join('');

    container.innerHTML = `
      <nav id="mainNav" class="border-b border-studio-border/60 bg-studio-bg/85 backdrop-blur-md fixed w-full top-0 z-50">
        <div class="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" class="flex items-center gap-2.5 group">
            <img src="${esc(config.logoImage)}"
                 alt="Logo ${esc(config.brandName)}"
                 class="w-9 h-9 rounded-lg object-cover border border-studio-border bg-black shrink-0">
            <span class="font-bold tracking-tight text-white text-sm">${esc(config.brandPrefix)}<span class="text-brand-blue">${esc(config.brandAccent)}</span><span class="text-studio-textMuted font-normal">${esc(config.brandSuffix)}</span></span>
          </a>

          <div class="hidden md:flex items-center gap-8 text-xs text-studio-textMuted font-medium">
            ${navLinks}
          </div>

          <div class="flex items-center gap-2">
            <a href="${esc(config.buildWhatsAppUrl(data.waMessage))}"
               target="_blank"
               rel="noopener noreferrer"
               class="px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-white text-black hover:bg-slate-200 transition flex items-center gap-1.5">
              ${icon('whatsapp', 'w-3.5 h-3.5 text-brand-blue')}
              <span>${esc(data.ctaText)}</span>
            </a>

            <button type="button"
                    id="mobileMenuBtn"
                    aria-label="Buka menu navigasi"
                    aria-expanded="false"
                    aria-controls="mobileMenuPanel"
                    class="md:hidden w-8 h-8 rounded-lg bg-studio-card border border-studio-border text-slate-200 hover:text-white hover:border-white/30 flex items-center justify-center transition">
              <span id="mobileMenuIconOpen">${icon('menu', 'w-4 h-4')}</span>
              <span id="mobileMenuIconClose" class="hidden">${icon('close', 'w-4 h-4')}</span>
            </button>
          </div>
        </div>

        <div id="mobileMenuPanel"
             class="hidden md:hidden border-t border-studio-border/70 bg-studio-bg/95 backdrop-blur-md px-6 py-4 space-y-1">
          ${mobileLinks}
        </div>
      </nav>
    `;
  }

  function renderHero(container, hero, config) {
    if (!container) return;
    const esc = config.escapeHtml;
    const backgroundMedia = hero.backgroundVideo
      ? `<video autoplay
                muted
                loop
                playsinline
                preload="auto"
                aria-label="${esc(hero.backgroundAlt)}"
                class="w-full h-full object-cover opacity-65 brightness-110 contrast-105 bg-studio-bg">
           <source src="${esc(hero.backgroundVideo)}" type="video/mp4">
         </video>`
      : `<img src="${esc(hero.backgroundImage)}"
              alt="${esc(hero.backgroundAlt)}"
              class="w-full h-full object-cover opacity-60 brightness-125 contrast-110">`;

    container.innerHTML = `
      <header id="heroHeader" class="relative pt-28 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div class="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <div id="heroParallax" class="w-full h-full will-change-transform" style="transform: scale(1.06);">
            ${backgroundMedia}
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-studio-bg via-studio-bg/50 to-studio-bg/25"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-studio-bg/85 via-studio-bg/45 to-transparent"></div>
          <div class="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-studio-bg via-studio-bg/85 to-transparent"></div>
        </div>
        <div class="absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-studio-border/60 to-transparent pointer-events-none"></div>

        <div class="max-w-5xl mx-auto px-6 relative z-10 space-y-5">
          <div class="hero-stagger flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200" style="--stagger-delay: 0ms;">
            <span class="w-5 h-px bg-brand-blue"></span>
            <span>${formatTagline(hero.badgeText, esc)}</span>
          </div>

          <h1 class="hero-stagger text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.12]" style="--stagger-delay: 90ms;">
            ${esc(hero.title)}
          </h1>

          <p class="hero-stagger text-slate-300/90 text-sm sm:text-base max-w-xl leading-relaxed" style="--stagger-delay: 180ms;">
            ${esc(hero.subtitle)}
          </p>

          <div class="hero-stagger flex flex-wrap items-center gap-3 pt-3" style="--stagger-delay: 270ms;">
            <a href="${esc(config.buildWhatsAppUrl(hero.primaryWaMessage))}"
               target="_blank"
               rel="noopener noreferrer"
               class="btn-sheen px-5 py-3 rounded-lg bg-white text-black font-semibold text-xs hover:bg-slate-200 transition flex items-center gap-2 shadow-lg">
              <span>${esc(hero.primaryCta)}</span>
              ${icon('arrowRight', 'w-3.5 h-3.5 text-brand-blue')}
            </a>
            <a href="${esc(hero.secondaryHref)}"
               class="px-5 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-100 font-medium text-xs border border-white/15 backdrop-blur-sm transition">
              ${esc(hero.secondaryCta)}
            </a>
          </div>
        </div>
      </header>
    `;

    const videoEl = container.querySelector('video');
    if (videoEl) {
      videoEl.muted = true;
      videoEl.defaultMuted = true;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }

  function renderConsultCta(container, cta, config) {
    if (!container) return;
    const esc = config.escapeHtml;
    const options = Array.isArray(cta.packageOptions)
      ? cta.packageOptions
          .map((opt) => `<option value="${esc(opt)}" class="bg-studio-card text-white">${esc(opt)}</option>`)
          .join('')
      : '';

    container.innerHTML = `
      <div class="relative overflow-hidden border border-studio-border rounded-2xl p-6 sm:p-10 bg-gradient-to-b from-studio-card to-studio-bg">
        <div class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-48 rounded-full bg-brand-blue/10 blur-3xl"></div>
        <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-5 space-y-3 text-left">
            <span class="text-xs font-semibold text-brand-blue uppercase tracking-[0.2em]">${esc(cta.eyebrow)}</span>
            <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">${esc(cta.title)}</h2>
            <p class="text-studio-textMuted text-xs sm:text-sm leading-relaxed">
              ${esc(cta.description)}
            </p>
            <div class="pt-1 flex items-center gap-2 text-[11px] text-slate-400">
              <span class="w-2 h-2 rounded-full bg-brand-blue"></span>
              <span>Respon cepat langsung via WhatsApp</span>
            </div>
          </div>

          <form id="bookingForm" class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
            <div class="space-y-1.5">
              <label for="bookingName" class="block text-[11px] font-medium text-slate-300">Nama / Instansi</label>
              <input id="bookingName" name="name" type="text" required placeholder="Contoh: Andi / Event Jakarta"
                     class="w-full px-3.5 py-2.5 rounded-lg bg-studio-bg/90 border border-studio-border focus:border-brand-blue focus:outline-none text-xs text-white placeholder:text-slate-500 transition">
            </div>

            <div class="space-y-1.5">
              <label for="bookingDate" class="block text-[11px] font-medium text-slate-300">Tanggal Acara</label>
              <input id="bookingDate" name="date" type="date" required
                     class="w-full px-3.5 py-2.5 rounded-lg bg-studio-bg/90 border border-studio-border focus:border-brand-blue focus:outline-none text-xs text-white transition [color-scheme:dark]">
            </div>

            <div class="space-y-1.5">
              <label for="bookingLocation" class="block text-[11px] font-medium text-slate-300">Lokasi / Kota</label>
              <input id="bookingLocation" name="location" type="text" required placeholder="Contoh: Bandung / Bali"
                     class="w-full px-3.5 py-2.5 rounded-lg bg-studio-bg/90 border border-studio-border focus:border-brand-blue focus:outline-none text-xs text-white placeholder:text-slate-500 transition">
            </div>

            <div class="space-y-1.5">
              <label for="bookingPackage" class="block text-[11px] font-medium text-slate-300">Pilihan Layanan</label>
              <select id="bookingPackage" name="package"
                      class="w-full px-3.5 py-2.5 rounded-lg bg-studio-bg/90 border border-studio-border focus:border-brand-blue focus:outline-none text-xs text-white transition">
                ${options}
              </select>
            </div>

            <div class="sm:col-span-2 pt-1 flex flex-wrap items-center justify-between gap-3">
              <a href="${esc(config.buildWhatsAppUrl(cta.waMessage))}"
                 target="_blank"
                 rel="noopener noreferrer"
                 class="text-[11px] text-studio-textMuted hover:text-white underline underline-offset-4 transition">
                Atau chat langsung tanpa isi form
              </a>
              <button type="submit"
                      class="btn-sheen inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-slate-200 transition shadow-lg w-full sm:w-auto">
                ${icon('whatsapp', 'w-4 h-4 text-brand-blue')}
                <span>${esc(cta.buttonText)}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  function renderFooter(container, footer, config) {
    if (!container) return;
    const esc = config.escapeHtml;
    const socialLinks = Array.isArray(footer.socials) && footer.socials.length > 0
      ? `
        <div class="flex items-center justify-center md:justify-end gap-2.5">
          ${footer.socials
            .map(
              (social) => `
            <a href="${esc(social.url)}"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="${esc(social.name)} ${esc(config.brandName)}"
               title="${esc(social.name)}"
               class="w-9 h-9 rounded-full bg-studio-card/80 border border-studio-border hover:border-brand-blue/60 text-studio-textMuted hover:text-white flex items-center justify-center transition">
              ${icon(social.icon, 'w-4 h-4')}
            </a>`
            )
            .join('')}
        </div>
      `
      : '';

    container.innerHTML = `
      <footer class="border-t border-studio-border/80 py-10 text-xs text-studio-textMuted">
        <div class="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div class="flex flex-col sm:flex-row items-center gap-3.5">
            <img src="${esc(config.logoImage)}"
                 alt="Logo ${esc(config.brandName)}"
                 class="w-12 h-12 rounded-xl object-cover border border-studio-border bg-black shrink-0">
            <div class="space-y-1">
              <p class="text-[10px] font-semibold tracking-[0.22em] text-slate-300">${formatTagline(config.brandTagline, esc)}</p>
              <p>${esc(footer.copyright)}</p>
            </div>
          </div>

          <div class="flex flex-col items-center md:items-end gap-2.5">
            ${socialLinks}
            <p class="text-[11px] text-slate-500">Dibuat oleh <span class="text-slate-300">${esc(footer.author)}</span></p>
          </div>
        </div>
      </footer>
    `;
  }

  function renderFloatingWa(container, floatingWa, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    container.innerHTML = `
      <a href="${esc(config.buildWhatsAppUrl(floatingWa.waMessage))}"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="${esc(floatingWa.label)}"
         class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 bg-studio-card/95 hover:bg-slate-800 text-white px-3.5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 transition hover:-translate-y-0.5 border border-studio-border hover:border-brand-blue/60 backdrop-blur-md">
        <span class="w-6 h-6 rounded-full bg-brand-blue text-white flex items-center justify-center shrink-0">
          ${icon('whatsapp', 'w-3.5 h-3.5')}
        </span>
        <span class="text-xs font-semibold tracking-tight hidden sm:inline pr-1">${esc(floatingWa.label)}</span>
      </a>
    `;
  }

  window.SkyLensLayout = {
    renderNavbar,
    renderHero,
    renderConsultCta,
    renderFooter,
    renderFloatingWa,
  };
})();
