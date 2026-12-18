// Modul layout utama: Navbar, Hero, Konsultasi CTA, Footer, dan Floating WA
(function () {
  function renderNavbar(container, data, config) {
    if (!container) return;
    const esc = config.escapeHtml;
    const navLinks = data.links
      .map(
        (link) =>
          `<a href="${esc(link.href)}" class="hover:text-white transition">${esc(link.label)}</a>`
      )
      .join('');
    const mobileLinks = data.links
      .map(
        (link) =>
          `<a href="${esc(link.href)}" class="mobile-nav-link block py-2.5 px-3 rounded-lg text-xs font-medium text-studio-textMuted hover:text-white hover:bg-studio-card transition">${esc(link.label)}</a>`
      )
      .join('');

    container.innerHTML = `
      <nav id="mainNav" class="border-b border-studio-border/70 bg-studio-bg/90 backdrop-blur fixed w-full top-0 z-50">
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
               class="px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-lg bg-white text-black hover:bg-slate-200 transition flex items-center gap-1.5">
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
             class="hidden md:hidden border-t border-studio-border/70 bg-studio-bg/95 backdrop-blur px-6 py-4 space-y-1">
          ${mobileLinks}
        </div>
      </nav>
    `;
  }

  function renderHero(container, hero, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    container.innerHTML = `
      <header class="relative pt-32 pb-20 md:pt-44 md:pb-28 border-b border-studio-border/60 overflow-hidden">
        <div class="absolute inset-0 z-0 pointer-events-none select-none">
          <img src="${esc(hero.backgroundImage)}"
               alt="${esc(hero.backgroundAlt)}"
               class="w-full h-full object-cover opacity-60 brightness-125 contrast-110">
          <div class="absolute inset-0 bg-gradient-to-t from-studio-bg via-studio-bg/45 to-studio-bg/15"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-studio-bg/80 via-studio-bg/40 to-transparent"></div>
        </div>

        <div class="max-w-5xl mx-auto px-6 relative z-10 space-y-6">
          <div class="inline-flex items-center gap-2 text-xs font-mono text-studio-textMuted border border-studio-border px-3 py-1 rounded-md bg-studio-card/80 backdrop-blur-sm">
            <i data-lucide="navigation" class="w-3.5 h-3.5 text-white"></i>
            <span>${esc(hero.badgeText)}</span>
          </div>

          <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.15]">
            ${esc(hero.title)}
          </h1>

          <p class="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
            ${esc(hero.subtitle)}
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a href="${esc(config.buildWhatsAppUrl(hero.primaryWaMessage))}"
               target="_blank"
               rel="noopener noreferrer"
               class="px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-slate-200 transition flex items-center gap-2 shadow-lg">
              <span>${esc(hero.primaryCta)}</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
            <a href="${esc(hero.secondaryHref)}"
               class="px-5 py-2.5 rounded-lg bg-studio-card/90 hover:bg-slate-800 text-slate-300 font-medium text-xs border border-studio-border backdrop-blur-sm transition">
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
      <div class="border border-studio-border rounded-2xl p-6 sm:p-10 text-center space-y-4 bg-studio-card">
        <span class="text-xs font-mono text-studio-textMuted uppercase tracking-widest">${esc(cta.eyebrow)}</span>
        <h2 class="text-xl sm:text-2xl font-bold text-white tracking-tight">${esc(cta.title)}</h2>
        <p class="text-studio-textMuted text-xs sm:text-sm max-w-md mx-auto">
          ${esc(cta.description)}
        </p>
        <div class="pt-2">
          <a href="${esc(config.buildWhatsAppUrl(cta.waMessage))}"
             target="_blank"
             rel="noopener noreferrer"
             class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-slate-200 transition">
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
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
      <footer class="border-t border-studio-border py-10 text-center text-xs text-studio-textMuted space-y-2">
        <img src="${esc(config.logoImage)}"
             alt="Logo ${esc(config.brandName)}"
             class="w-16 h-16 rounded-xl object-cover border border-studio-border bg-black mx-auto">
        <p class="text-[10px] font-mono tracking-[0.2em] text-slate-400 pt-1">${esc(config.brandTagline)}</p>
        <p>${esc(footer.copyright)}</p>
        <p class="text-[11px]">Dibuat oleh <span class="text-slate-300">${esc(footer.author)}</span></p>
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
         class="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2.5 transition transform hover:scale-105 group border border-white/20">
        <div class="relative">
          <i data-lucide="message-circle" class="w-5 h-5"></i>
          <span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping"></span>
        </div>
        <span class="text-xs font-bold tracking-tight hidden sm:inline">${esc(floatingWa.label)}</span>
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
