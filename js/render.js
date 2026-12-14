// Modul renderer section konten: Layanan, Galeri, Harga, dan FAQ
(function () {
  function sectionHeader(eyebrow, title, esc) {
    return `
      <div class="border-b border-studio-border/60 pb-4">
        <span class="text-xs font-mono text-studio-textMuted uppercase tracking-widest">${esc(eyebrow)}</span>
        <h2 class="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">${esc(title)}</h2>
      </div>
    `;
  }

  function renderServicesSection(container, services, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const cards = services
      .map(
        (service) => `
        <div class="bg-studio-card border border-studio-border rounded-xl p-5 space-y-3">
          <div class="text-xs font-mono text-studio-textMuted">${esc(service.code)}</div>
          <h3 class="text-base font-bold text-white">${esc(service.title)}</h3>
          <p class="text-studio-textMuted text-xs leading-relaxed">
            ${esc(service.description)}
          </p>
          <ul class="text-[11px] font-mono text-slate-400 space-y-1 pt-3 border-t border-studio-border">
            ${service.highlights.map((item) => `<li>• ${esc(item)}</li>`).join('')}
          </ul>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      ${sectionHeader('// 01. LAYANAN', 'Apa yang Kami Kerjakan', esc)}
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
        <div class="gallery-item bg-studio-card border border-studio-border hover:border-white/30 rounded-lg overflow-hidden group transition duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40"
             data-category="${esc(item.category)}"
             data-gallery-index="${index}"
             role="button"
             tabindex="0"
             aria-label="Perbesar ${esc(item.title)}">
          <div class="relative aspect-[4/3] overflow-hidden bg-slate-900">
            <img src="${esc(item.image)}"
                 alt="${esc(item.alt)}"
                 loading="lazy"
                 class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition flex items-center justify-center">
              <span class="opacity-0 group-hover:opacity-100 transition duration-200 px-2.5 py-1.5 rounded-md bg-black/75 border border-white/20 text-white text-[11px] font-mono flex items-center gap-1.5 backdrop-blur-sm">
                <i data-lucide="maximize-2" class="w-3 h-3"></i>
                <span>Lihat</span>
              </span>
            </div>
          </div>
          <div class="p-3.5 flex justify-between items-center text-xs">
            <span class="font-medium text-white">${esc(item.title)}</span>
            <span class="text-[11px] font-mono text-studio-textMuted">${esc(item.badge)}</span>
          </div>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="border-b border-studio-border/60 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span class="text-xs font-mono text-studio-textMuted uppercase tracking-widest">// 02. DOKUMENTASI</span>
          <h2 class="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">Koleksi Hasil Pengambilan Gambar</h2>
        </div>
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
          ? 'bg-studio-card border border-white/40 rounded-xl p-5 flex flex-col justify-between space-y-5 relative shadow-lg'
          : 'bg-studio-card border border-studio-border rounded-xl p-5 flex flex-col justify-between space-y-5';
        const labelClass = pkg.featured
          ? 'text-[11px] font-mono text-emerald-400'
          : 'text-[11px] font-mono text-studio-textMuted';
        const listClass = pkg.featured
          ? 'text-xs text-slate-300 space-y-2 pt-3 border-t border-studio-border'
          : 'text-xs text-studio-textMuted space-y-2 pt-3 border-t border-studio-border';
        const ctaClass = pkg.featured
          ? 'w-full py-2 rounded-lg bg-white text-black hover:bg-slate-200 text-xs font-semibold text-center transition'
          : 'w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-studio-border text-xs font-medium text-center transition';

        return `
          <div class="${cardClass}">
            <div class="space-y-3">
              <span class="${labelClass}">${esc(pkg.label)}</span>
              <h3 class="text-base font-bold text-white">${esc(pkg.title)}</h3>
              <div class="text-2xl font-black font-mono text-white">${esc(pkg.price)}</div>
              <ul class="${listClass}">
                ${pkg.features.map((feature) => `<li>• ${esc(feature)}</li>`).join('')}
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
      ${sectionHeader('// 03. DAFTAR HARGA', 'Paket Liputan & Biaya', esc)}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">${cards}</div>
    `;
  }

  function renderFaqSection(container, faqs, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const items = faqs
      .map(
        (faq) => `
        <details class="group bg-studio-card border border-studio-border rounded-xl p-4 transition">
          <summary class="flex items-center justify-between cursor-pointer font-medium text-sm text-white select-none">
            <span>${esc(faq.question)}</span>
            <span class="text-studio-textMuted text-xs font-mono transition group-open:rotate-45 text-base leading-none">+</span>
          </summary>
          <p class="text-xs text-studio-textMuted leading-relaxed pt-3 border-t border-studio-border/60 mt-3">
            ${esc(faq.answer)}
          </p>
        </details>
      `
      )
      .join('');

    container.innerHTML = `
      ${sectionHeader('// 04. TANYA JAWAB', 'Pertanyaan yang Sering Diajukan', esc)}
      <div class="space-y-3 max-w-3xl">${items}</div>
    `;
  }

  window.SkyLensRenderer = {
    renderServicesSection,
    renderGallerySection,
    renderPricingSection,
    renderFaqSection,
  };
})();
