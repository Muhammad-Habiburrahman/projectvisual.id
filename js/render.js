// Modul renderer section konten: Layanan, Galeri, Harga, dan FAQ
(function () {
  function sectionHeader(eyebrow, title, esc) {
    return `
      <div class="space-y-1.5">
        <span class="text-[11px] font-semibold text-sky-400 uppercase tracking-[0.2em]">${esc(eyebrow)}</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">${esc(title)}</h2>
      </div>
    `;
  }

  function renderServicesSection(container, services, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const cards = services
      .map(
        (service) => `
        <div class="bg-studio-card/70 border border-studio-border/80 hover:border-sky-500/30 rounded-2xl p-6 space-y-4 transition">
          <div class="flex items-center justify-between">
            <span class="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
              <i data-lucide="${esc(service.icon)}" class="w-4 h-4"></i>
            </span>
            <span class="text-[11px] font-medium text-studio-textMuted">${esc(service.category)}</span>
          </div>
          <div class="space-y-2">
            <h3 class="text-base font-bold text-white">${esc(service.title)}</h3>
            <p class="text-studio-textMuted text-xs leading-relaxed">
              ${esc(service.description)}
            </p>
          </div>
          <ul class="text-xs text-slate-300 space-y-1.5 pt-3 border-t border-studio-border/70">
            ${service.highlights
              .map(
                (item) => `
              <li class="flex items-center gap-2">
                <i data-lucide="check" class="w-3.5 h-3.5 text-sky-400 shrink-0"></i>
                <span>${esc(item)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      ${sectionHeader('Layanan', 'Apa yang Kami Kerjakan', esc)}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">${cards}</div>
    `;
  }

  function renderGallerySection(container, filters, items, buttonClasses, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const filterButtons = filters
      .map((filter, index) => {
        const btnClass = index === 0 ? buttonClasses.active : buttonClasses.inactive;
        return `<button type="button" data-filter="${esc(filter.id)}" class="${btnClass}">${esc(filter.label)}</button>`;
      })
      .join('');

    const galleryCards = items
      .map(
        (item, index) => `
        <div class="gallery-item relative aspect-[4/3] bg-studio-card border border-studio-border hover:border-sky-400/50 rounded-xl overflow-hidden group transition duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-400/50"
             data-category="${esc(item.category)}"
             data-gallery-index="${index}"
             role="button"
             tabindex="0"
             aria-label="Perbesar ${esc(item.title)}">
          <img src="${esc(item.image)}"
               alt="${esc(item.alt)}"
               loading="lazy"
               class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
          <span class="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition duration-200 w-8 h-8 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center backdrop-blur-sm">
            <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
          </span>
          <div class="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
            <span class="font-semibold text-white text-sm leading-snug">${esc(item.title)}</span>
            <span class="shrink-0 text-[10px] font-medium text-sky-300 bg-sky-500/15 border border-sky-400/25 px-2 py-0.5 rounded-full backdrop-blur-sm">${esc(item.badge)}</span>
          </div>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        ${sectionHeader('Portofolio', 'Koleksi Hasil Pengambilan Gambar', esc)}
        <div class="flex flex-wrap gap-1.5" id="filterContainer">${filterButtons}</div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" id="galleryGrid">${galleryCards}</div>
    `;
  }

  function renderPricingSection(container, packages, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const cards = packages
      .map((pkg) => {
        const cardClass = pkg.featured
          ? 'bg-gradient-to-b from-sky-500/[0.08] to-studio-card border border-sky-400/50 rounded-2xl p-6 flex flex-col justify-between space-y-6 relative shadow-xl'
          : 'bg-studio-card/70 border border-studio-border/80 rounded-2xl p-6 flex flex-col justify-between space-y-6';
        const labelClass = pkg.featured
          ? 'inline-block text-[11px] font-semibold text-sky-300 bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 rounded-full'
          : 'inline-block text-[11px] font-semibold text-studio-textMuted uppercase tracking-wider';
        const listClass = pkg.featured
          ? 'text-xs text-slate-200 space-y-2.5 pt-4 border-t border-studio-border/80'
          : 'text-xs text-slate-300 space-y-2.5 pt-4 border-t border-studio-border/80';
        const ctaClass = pkg.featured
          ? 'w-full py-2.5 rounded-lg bg-white text-black hover:bg-slate-200 text-xs font-semibold text-center transition'
          : 'w-full py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-100 border border-studio-border text-xs font-semibold text-center transition';

        return `
          <div class="${cardClass}">
            <div class="space-y-3">
              <div><span class="${labelClass}">${esc(pkg.label)}</span></div>
              <h3 class="text-base font-bold text-white">${esc(pkg.title)}</h3>
              <div class="text-2xl font-extrabold tracking-tight tabular-nums text-white">${esc(pkg.price)}</div>
              <ul class="${listClass}">
                ${pkg.features
                  .map(
                    (feature) => `
                  <li class="flex items-start gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5"></i>
                    <span>${esc(feature)}</span>
                  </li>`
                  )
                  .join('')}
              </ul>
            </div>
            <a href="${esc(config.buildWhatsAppUrl(pkg.waMessage))}"
               target="_blank"
               rel="noopener noreferrer"
               class="${ctaClass}">
              ${esc(pkg.ctaText)}
            </a>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      ${sectionHeader('Daftar Harga', 'Paket Liputan & Biaya', esc)}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">${cards}</div>
    `;
  }

  function renderFaqSection(container, faqs, faqSidebar, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const items = faqs
      .map(
        (faq) => `
        <details class="group bg-studio-card/70 border border-studio-border/80 open:border-sky-500/30 rounded-xl p-4 sm:p-5 transition">
          <summary class="flex items-center justify-between gap-4 cursor-pointer font-semibold text-sm text-white select-none">
            <span>${esc(faq.question)}</span>
            <span class="text-studio-textMuted transition-transform duration-200 group-open:rotate-45 text-lg leading-none shrink-0">+</span>
          </summary>
          <p class="text-xs sm:text-[13px] text-studio-textMuted leading-relaxed pt-3 border-t border-studio-border/60 mt-3">
            ${esc(faq.answer)}
          </p>
        </details>
      `
      )
      .join('');

    const sidebarPrompt = faqSidebar
      ? `
        <p class="text-xs text-studio-textMuted leading-relaxed pt-2">
          ${esc(faqSidebar.prompt)}
        </p>
        <a href="${esc(config.buildWhatsAppUrl(faqSidebar.waMessage))}"
           target="_blank"
           rel="noopener noreferrer"
           class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition pt-1">
          <span>${esc(faqSidebar.ctaText)}</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </a>
      `
      : '';

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-4 space-y-2">
          ${sectionHeader('Tanya Jawab', 'Pertanyaan yang Sering Diajukan', esc)}
          ${sidebarPrompt}
        </div>
        <div class="lg:col-span-8 space-y-3">${items}</div>
      </div>
    `;
  }

  window.SkyLensRenderer = {
    renderServicesSection,
    renderGallerySection,
    renderPricingSection,
    renderFaqSection,
  };
})();
