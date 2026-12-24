// Modul Lightbox Galeri dengan navigasi keyboard, touch swipe, & dukungan filter aktif
(function () {
  const SWIPE_THRESHOLD_PX = 50;

  function resolveFullImageUrl(item) {
    if (item.fullImage) return item.fullImage;
    return String(item.image).replace(/([?&])w=800\b/, '$1w=1600');
  }

  function getVisibleIndices(galleryGrid) {
    const cards = galleryGrid.querySelectorAll('.gallery-item:not(.hidden)');
    return Array.from(cards, (card) => Number(card.getAttribute('data-gallery-index')));
  }

  function icon(name, className) {
    return window.SkyLensIcons ? window.SkyLensIcons.get(name, className) : '';
  }

  function buildMarkup() {
    return `
      <div id="lightboxOverlay"
           class="fixed inset-0 z-[100] hidden items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-6"
           role="dialog"
           aria-modal="true"
           aria-labelledby="lightboxTitle">
        <button type="button"
                id="lightboxClose"
                aria-label="Tutup preview"
                class="z-10 absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-studio-card/90 hover:bg-white hover:text-black text-white border border-studio-border flex items-center justify-center transition">
          ${icon('close', 'w-5 h-5')}
        </button>

        <button type="button"
                id="lightboxPrev"
                aria-label="Karya sebelumnya"
                class="z-10 absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-studio-card/90 hover:bg-white hover:text-black text-white border border-studio-border flex items-center justify-center transition">
          ${icon('chevronLeft', 'w-5 h-5')}
        </button>

        <div class="max-w-4xl w-full flex flex-col items-center gap-3" id="lightboxContent">
          <div id="lightboxStage" class="w-full bg-studio-card border border-studio-border rounded-xl overflow-hidden shadow-2xl flex items-center justify-center bg-black/60 touch-pan-y">
            <img id="lightboxImage"
                 src=""
                 alt=""
                 class="max-h-[75vh] w-auto max-w-full object-contain select-none">
            <video id="lightboxVideo"
                   controls
                   playsinline
                   preload="metadata"
                   class="hidden max-h-[75vh] w-full max-w-full bg-black"></video>
          </div>
          <div class="w-full flex items-center justify-between px-1 text-xs gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <span id="lightboxTitle" class="font-semibold text-white text-sm truncate"></span>
              <span id="lightboxBadge" class="shrink-0 text-[11px] font-medium text-brand-blueLight bg-brand-blue/15 border border-brand-blue/30 px-2.5 py-0.5 rounded-full"></span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span id="lightboxSwipeHint" class="text-[10px] font-medium text-studio-textMuted sm:hidden">Geser ↔</span>
              <span id="lightboxCounter" class="text-[11px] font-medium tabular-nums text-studio-textMuted"></span>
            </div>
          </div>
        </div>

        <button type="button"
                id="lightboxNext"
                aria-label="Karya berikutnya"
                class="z-10 absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-studio-card/90 hover:bg-white hover:text-black text-white border border-studio-border flex items-center justify-center transition">
          ${icon('chevronRight', 'w-5 h-5')}
        </button>
      </div>
    `;
  }

  function init(mountEl, galleryGrid, items) {
    if (!mountEl || !galleryGrid || !Array.isArray(items) || items.length === 0) return;

    mountEl.innerHTML = buildMarkup();

    const overlay = document.getElementById('lightboxOverlay');
    const stageEl = document.getElementById('lightboxStage');
    const imageEl = document.getElementById('lightboxImage');
    const videoEl = document.getElementById('lightboxVideo');
    const titleEl = document.getElementById('lightboxTitle');
    const badgeEl = document.getElementById('lightboxBadge');
    const counterEl = document.getElementById('lightboxCounter');
    const swipeHintEl = document.getElementById('lightboxSwipeHint');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    let visibleIndices = [];
    let currentPosition = 0;
    let lastTriggerEl = null;

    function resetVideo() {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.removeAttribute('poster');
      videoEl.load();
    }

    function updateSlide() {
      const itemIndex = visibleIndices[currentPosition];
      const item = items[itemIndex];
      if (!item) return;

      if (item.video) {
        imageEl.classList.add('hidden');
        imageEl.src = '';
        videoEl.classList.remove('hidden');
        videoEl.classList.remove('lightbox-media-swap');
        void videoEl.offsetWidth;
        videoEl.classList.add('lightbox-media-swap');
        videoEl.src = item.video;
        if (item.image) videoEl.poster = resolveFullImageUrl(item);
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else {
        resetVideo();
        videoEl.classList.add('hidden');
        imageEl.classList.remove('hidden');
        imageEl.classList.remove('lightbox-media-swap');
        void imageEl.offsetWidth;
        imageEl.classList.add('lightbox-media-swap');
        imageEl.src = resolveFullImageUrl(item);
        imageEl.alt = item.alt || item.title;
      }

      titleEl.textContent = item.title;
      badgeEl.textContent = item.badge;
      counterEl.textContent = `${currentPosition + 1} / ${visibleIndices.length}`;

      const hasMultiple = visibleIndices.length > 1;
      prevBtn.classList.toggle('hidden', !hasMultiple);
      nextBtn.classList.toggle('hidden', !hasMultiple);
      swipeHintEl.classList.toggle('hidden', !hasMultiple || Boolean(item.video));
    }

    function openAt(globalIndex, triggerEl) {
      visibleIndices = getVisibleIndices(galleryGrid);
      if (visibleIndices.length === 0) return;

      const pos = visibleIndices.indexOf(globalIndex);
      currentPosition = pos >= 0 ? pos : 0;
      lastTriggerEl = triggerEl || null;

      updateSlide();
      overlay.classList.remove('hidden');
      overlay.classList.add('flex', 'is-open');
      document.body.classList.add('overflow-hidden');
      closeBtn.focus();
    }

    function close() {
      if (overlay.classList.contains('hidden')) return;
      overlay.classList.add('hidden');
      overlay.classList.remove('flex', 'is-open');
      document.body.classList.remove('overflow-hidden');
      resetVideo();
      imageEl.src = '';
      imageEl.style.transform = '';
      imageEl.style.opacity = '';

      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    function step(delta) {
      if (visibleIndices.length <= 1) return;
      currentPosition = (currentPosition + delta + visibleIndices.length) % visibleIndices.length;
      updateSlide();
    }

    function bindTouchSwipe() {
      let startX = 0;
      let startY = 0;
      let deltaX = 0;
      let deltaY = 0;
      let tracking = false;

      function resetImageTransform() {
        imageEl.style.transition = 'transform 180ms ease, opacity 180ms ease';
        imageEl.style.transform = '';
        imageEl.style.opacity = '';
      }

      stageEl.addEventListener(
        'touchstart',
        (event) => {
          if (event.touches.length !== 1 || visibleIndices.length <= 1 || !videoEl.classList.contains('hidden')) return;
          startX = event.touches[0].clientX;
          startY = event.touches[0].clientY;
          deltaX = 0;
          deltaY = 0;
          tracking = true;
          imageEl.style.transition = 'none';
        },
        { passive: true }
      );

      stageEl.addEventListener(
        'touchmove',
        (event) => {
          if (!tracking || event.touches.length !== 1) return;
          deltaX = event.touches[0].clientX - startX;
          deltaY = event.touches[0].clientY - startY;

          if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
            imageEl.style.transform = `translateX(${deltaX * 0.35}px)`;
            imageEl.style.opacity = String(Math.max(0.6, 1 - Math.abs(deltaX) / 400));
          }
        },
        { passive: true }
      );

      function finishSwipe() {
        if (!tracking) return;
        tracking = false;
        resetImageTransform();

        if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY)) {
          step(deltaX < 0 ? 1 : -1);
        }
      }

      stageEl.addEventListener('touchend', finishSwipe, { passive: true });
      stageEl.addEventListener('touchcancel', () => {
        tracking = false;
        resetImageTransform();
      }, { passive: true });
    }

    bindTouchSwipe();

    galleryGrid.addEventListener('click', (event) => {
      const card = event.target.closest('.gallery-item');
      if (!card) return;
      openAt(Number(card.getAttribute('data-gallery-index')), card);
    });

    galleryGrid.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.gallery-item');
      if (!card) return;
      event.preventDefault();
      openAt(Number(card.getAttribute('data-gallery-index')), card);
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) close();
    });

    document.addEventListener('keydown', (event) => {
      if (overlay.classList.contains('hidden')) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    });
  }

  window.SkyLensLightbox = { init };
})();
