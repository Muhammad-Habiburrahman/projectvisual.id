// Modul layout utama: Navbar, Hero, Konsultasi CTA, Footer, dan Floating WA
(function () {
  function renderNavbar(container, data, config) {
    if (!container) return;
    const esc = config.escapeHtml;
    const navLinks = data.links
      .map(
        (link) =>
          `<a href="${esc(link.href)}" class="hover:text-white transition-colors">${esc(link.label)}</a>`
      )
      .join('');
    const mobileLinks = data.links
      .map(
        (link) =>
          `<a href="${esc(link.href)}" class="mobile-nav-link block py-2.5 px-3 rounded-lg text-xs font-medium text-studio-textMuted hover:text-white hover:bg-studio-card transition">${esc(link.label)}</a>`
      )
      .join('');

    container.innerHTML = `
      <nav id="mainNav" class="border-b border-studio-border/60 bg-studio-bg/85 backdrop-blur-md fixed w-full top-0 z-50">
        <div class="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" class="flex items-center gap-2.5 group">
            <img src="${esc(config.logoImage)}"
                 alt="Logo ${esc(config.brandName)}"
                 class="w-9 h-9 rounded-lg object-cover border border-studio-border bg-black shrink-0">
            <span class="font-bold tracking-tight text-white text-sm">${esc(config.brandPrefix)}<span class="text-sky-400">${esc(config.brandAccent)}</span><span class="text-studio-textMuted font-normal">${esc(config.brandSuffix)}</span></span>
          </a>

          <div class="hidden md:flex items-center gap-8 text-xs text-studio-textMuted font-medium">
            ${navLinks}
          </div>

          <div class="flex items-center gap-2">
            <a href="${esc(config.buildWhatsAppUrl(data.waMessage))}"
               target="_blank"
               rel="noopener noreferrer"
               class="px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-white text-black hover:bg-slate-200 transition flex items-center gap-1.5">
              <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
              <span>${esc(data.ctaText)}</span>
            </a>

            <button type="button"
                    id="mobileMenuBtn"
                    aria-label="Buka menu navigasi"
                    aria-expanded="false"
                    aria-controls="mobileMenuPanel"
                    class="md:hidden w-8 h-8 rounded-lg bg-studio-card border border-studio-border text-slate-200 hover:text-white hover:border-white/30 flex items-center justify-center transition">
              <span id="mobileMenuIconOpen"><i data-lucide="menu" class="w-4 h-4"></i></span>
              <span id="mobileMenuIconClose" class="hidden"><i data-lucide="x" class="w-4 h-4"></i></span>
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
                preload="metadata"
                poster="${esc(hero.backgroundImage)}"
                aria-label="${esc(hero.backgroundAlt)}"
                class="w-full h-full object-cover opacity-65 brightness-110 contrast-105">
           <source src="${esc(hero.backgroundVideo)}" type="video/mp4">
         </video>`
      : `<img src="${esc(hero.backgroundImage)}"
              alt="${esc(hero.backgroundAlt)}"
              class="w-full h-full object-cover opacity-60 brightness-125 contrast-110">`;

    container.innerHTML = `
      <header class="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
        <div class="absolute inset-0 z-0 pointer-events-none select-none">
          ${backgroundMedia}
          <div class="absolute inset-0 bg-gradient-to-t from-studio-bg via-studio-bg/50 to-studio-bg/25"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-studio-bg/85 via-studio-bg/45 to-transparent"></div>
          <div class="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-studio-bg via-studio-bg/85 to-transparent"></div>
        </div>
        <div class="absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-studio-border/60 to-transparent pointer-events-none"></div>

        <div class="max-w-5xl mx-auto px-6 relative z-10 space-y-5">
          <div class="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-400">
            <span class="w-5 h-px bg-sky-400"></span>
            <span>${esc(hero.badgeText)}</span>
          </div>

          <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.12]">
            ${esc(hero.title)}
          </h1>

          <p class="text-slate-300/90 text-sm sm:text-base max-w-xl leading-relaxed">
            ${esc(hero.subtitle)}
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-3">
            <a href="${esc(config.buildWhatsAppUrl(hero.primaryWaMessage))}"
               target="_blank"
               rel="noopener noreferrer"
               class="px-5 py-3 rounded-lg bg-white text-black font-semibold text-xs hover:bg-slate-200 transition flex items-center gap-2 shadow-lg">
              <span>${esc(hero.primaryCta)}</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
            <a href="${esc(hero.secondaryHref)}"
               class="px-5 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-100 font-medium text-xs border border-white/15 backdrop-blur-sm transition">
              ${esc(hero.secondaryCta)}
            </a>
          </div>
        </div>
      </header>
    `;
  }

  function renderConsultCta(container, cta, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    container.innerHTML = `
      <div class="relative overflow-hidden border border-studio-border rounded-2xl p-8 sm:p-12 text-center space-y-4 bg-gradient-to-b from-studio-card to-studio-bg">
        <div class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-48 rounded-full bg-sky-500/10 blur-3xl"></div>
        <span class="relative text-xs font-semibold text-sky-400 uppercase tracking-[0.2em]">${esc(cta.eyebrow)}</span>
        <h2 class="relative text-2xl sm:text-3xl font-bold text-white tracking-tight max-w-xl mx-auto">${esc(cta.title)}</h2>
        <p class="relative text-studio-textMuted text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
          ${esc(cta.description)}
        </p>
        <div class="relative pt-2">
          <a href="${esc(config.buildWhatsAppUrl(cta.waMessage))}"
             target="_blank"
             rel="noopener noreferrer"
             class="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-semibold text-xs hover:bg-slate-200 transition shadow-lg">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            <span>${esc(cta.buttonText)}</span>
          </a>
        </div>
      </div>
    `;
  }

  function renderFooter(container, footer, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    container.innerHTML = `
      <footer class="border-t border-studio-border/80 py-10 text-center text-xs text-studio-textMuted space-y-2">
        <img src="${esc(config.logoImage)}"
             alt="Logo ${esc(config.brandName)}"
             class="w-14 h-14 rounded-xl object-cover border border-studio-border bg-black mx-auto">
        <p class="text-[10px] font-semibold tracking-[0.22em] text-slate-400 pt-1">${esc(config.brandTagline)}</p>
        <p>${esc(footer.copyright)}</p>
        <p class="text-[11px] text-slate-500">Dibuat oleh <span class="text-slate-300">${esc(footer.author)}</span></p>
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
         class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 bg-studio-card/95 hover:bg-slate-800 text-white px-3.5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 transition hover:-translate-y-0.5 border border-studio-border hover:border-emerald-500/50 backdrop-blur-md">
        <span class="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
          <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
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
