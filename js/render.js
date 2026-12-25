// Modul renderer section konten: Layanan, Galeri, Alur Pemesanan, dan FAQ
(function () {
  function icon(name, className) {
    return window.SkyLensIcons ? window.SkyLensIcons.get(name, className) : '';
  }

  function sectionHeader(eyebrow, title, esc) {
    return `
      <div class="space-y-1.5">
        <span class="text-[11px] font-semibold text-brand-blue uppercase tracking-[0.2em]">${esc(eyebrow)}</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">${esc(title)}</h2>
      </div>
    `;
  }

  function renderServicesSection(container, services, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const cards = services
      .map(
        (service, index) => `
        <div class="reveal-item spotlight-card glass-rim bg-studio-card/70 border border-studio-border/80 hover:border-brand-blue/40 rounded-2xl p-6 space-y-4 transition" style="--stagger-delay: ${index * 80}ms;">
          <div class="flex items-center justify-between">
            ${icon(service.icon, 'w-7 h-7')}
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
                ${icon('check', 'w-3.5 h-3.5 text-brand-blue shrink-0')}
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
      .map((item, index) => {
        const isVideo = Boolean(item.video);
        const actionIcon = isVideo
          ? `
            <span class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-brand-blue/90 border border-white/25 text-white text-[10px] font-semibold flex items-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_20px_rgba(0,136,255,0.35)] backdrop-blur-md">
              ${icon('play', 'w-2.5 h-2.5')}
              <span>Play</span>
            </span>`
          : `
            <span class="liquid-glass-pill absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition duration-200 w-7 h-7 rounded-full text-white flex items-center justify-center">
              ${icon('expand', 'w-3.5 h-3.5')}
            </span>`;

        return `
        <div class="reveal-item gallery-item relative aspect-[4/3] bg-studio-card border border-studio-border hover:border-brand-blue/60 rounded-xl overflow-hidden group transition duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-blue/60"
             style="--stagger-delay: ${index * 60}ms;"
             data-category="${esc(item.category)}"
             data-gallery-index="${index}"
             role="button"
             tabindex="0"
             aria-label="${isVideo ? 'Putar' : 'Perbesar'} ${esc(item.title)}">
          <img src="${esc(item.image)}"
               alt="${esc(item.alt)}"
               loading="lazy"
               class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out">
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>
          ${actionIcon}
          <div class="absolute inset-x-0 bottom-0 p-3.5 space-y-1">
            <span class="inline-block text-[10px] font-medium text-white/95 bg-white/10 border border-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">${esc(item.badge)}</span>
            <h3 class="font-semibold text-white text-xs sm:text-[13px] leading-snug line-clamp-1">${esc(item.title)}</h3>
          </div>
        </div>
      `;
      })
      .join('');

    container.innerHTML = `
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        ${sectionHeader('Portofolio', 'Koleksi Hasil Pengambilan Gambar', esc)}
        <div class="liquid-glass-panel rounded-full p-1 inline-flex items-center flex-nowrap gap-1 max-w-full overflow-x-auto no-scrollbar self-start md:self-auto shrink-0" id="filterContainer">${filterButtons}</div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="galleryGrid">${galleryCards}</div>
    `;
  }

  function renderWorkflowSection(container, steps, config) {
    if (!container || !Array.isArray(steps) || steps.length === 0) return;
    const esc = config.escapeHtml;

    const stepCards = steps
      .map(
        (item, index) => `
        <div class="reveal-item spotlight-card glass-rim relative bg-studio-card/55 border border-studio-border/80 rounded-2xl p-5 space-y-2.5" style="--stagger-delay: ${index * 75}ms;">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-full bg-brand-blue/15 border border-brand-blue/40 text-brand-blueLight text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0">${esc(item.step)}</span>
            ${index < steps.length - 1 ? '<span class="hidden lg:block h-px flex-1 bg-gradient-to-r from-brand-blue/40 to-transparent"></span>' : ''}
          </div>
          <h3 class="text-sm font-bold text-white pt-1">${esc(item.title)}</h3>
          <p class="text-xs text-studio-textMuted leading-relaxed">${esc(item.description)}</p>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      ${sectionHeader('Alur Pemesanan', 'Proses Booking Mudah & Jelas', esc)}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${stepCards}</div>
    `;
  }

  function renderFaqSection(container, faqs, faqSidebar, config) {
    if (!container) return;
    const esc = config.escapeHtml;

    const items = faqs
      .map(
        (faq) => `
        <details class="group glass-rim bg-studio-card/70 border border-studio-border/80 open:border-brand-blue/40 rounded-xl p-4 sm:p-5 transition">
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
           class="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-brand-blueLight transition pt-1">
          <span>${esc(faqSidebar.ctaText)}</span>
          ${icon('arrowRight', 'w-3.5 h-3.5')}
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
    renderWorkflowSection,
    renderFaqSection,
  };
})();
