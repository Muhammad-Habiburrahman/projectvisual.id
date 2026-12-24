// Modul ikon SVG natural sesuai palet putih & biru ProjectVisual.ID
(function () {
  const ICONS = {
    drone: (cls) => `
      <svg class="${cls}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M9.5 9.5L5.5 5.5M18.5 9.5L22.5 5.5M9.5 18.5L5.5 22.5M18.5 18.5L22.5 22.5" stroke="#E2E8F0" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="5.5" cy="5.5" r="2.7" stroke="#94A3B8" stroke-width="1.4"/>
        <circle cx="22.5" cy="5.5" r="2.7" stroke="#94A3B8" stroke-width="1.4"/>
        <circle cx="5.5" cy="22.5" r="2.7" stroke="#94A3B8" stroke-width="1.4"/>
        <circle cx="22.5" cy="22.5" r="2.7" stroke="#94A3B8" stroke-width="1.4"/>
        <rect x="9.5" y="10" width="9" height="8" rx="2.5" fill="#131518" stroke="#FFFFFF" stroke-width="1.7"/>
        <circle cx="14" cy="14" r="2.1" fill="#0088FF"/>
      </svg>
    `,

    eventCamera: (cls) => `
      <svg class="${cls}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3.5" y="8" width="15" height="12" rx="2.5" stroke="#FFFFFF" stroke-width="1.7"/>
        <path d="M18.5 12L24.5 9V19L18.5 16V12Z" stroke="#E2E8F0" stroke-width="1.7" stroke-linejoin="round"/>
        <circle cx="10.5" cy="14" r="2.8" stroke="#0088FF" stroke-width="1.7"/>
        <circle cx="15" cy="10.8" r="1" fill="#0088FF"/>
      </svg>
    `,

    reel: (cls) => `
      <svg class="${cls}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="20" height="16" rx="3" stroke="#FFFFFF" stroke-width="1.7"/>
        <path d="M4 10.5H24" stroke="#475569" stroke-width="1.4"/>
        <path d="M9.5 6L11.5 10.5M16 6L18 10.5" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M12.2 13.4L17.2 16.2L12.2 19V13.4Z" fill="#0088FF"/>
      </svg>
    `,

    whatsapp: (cls) => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3.2A8.8 8.8 0 0 0 4.4 16.4L3.3 20.7L7.7 19.6A8.8 8.8 0 1 0 12 3.2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M9.4 8.9C9.2 8.5 9 8.5 8.8 8.5H8.3C8.1 8.5 7.8 8.6 7.6 8.8C7.3 9.1 6.7 9.7 6.7 10.9C6.7 12.1 7.6 13.3 7.7 13.5C7.9 13.7 9.5 16.3 12.1 17.3C14.2 18.1 14.6 17.9 15.1 17.9C15.6 17.8 16.6 17.3 16.8 16.7C17 16.1 17 15.6 16.9 15.5C16.8 15.4 16.6 15.3 16.3 15.1C16 14.9 14.8 14.4 14.6 14.3C14.4 14.2 14.2 14.2 14 14.4C13.8 14.7 13.3 15.3 13.2 15.4C13 15.6 12.9 15.6 12.6 15.5C12.3 15.3 11.4 15 10.4 14.1C9.6 13.4 9.1 12.5 8.9 12.2C8.8 11.9 8.9 11.8 9 11.6C9.2 11.5 9.3 11.3 9.5 11.1C9.6 10.9 9.7 10.8 9.8 10.6C9.9 10.4 9.8 10.2 9.8 10.1C9.7 9.9 9.5 9.2 9.4 8.9Z" fill="currentColor"/>
      </svg>
    `,

    arrowRight: (cls) => `
      <svg class="${cls}" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4.5 10H15.5M11.5 6L15.5 10L11.5 14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    check: (cls) => `
      <svg class="${cls}" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3.5 8.3L6.5 11.3L12.5 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    expand: (cls) => `
      <svg class="${cls}" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M12.5 4.5H15.5V7.5M7.5 15.5H4.5V12.5M15.5 4.5L11.5 8.5M4.5 15.5L8.5 11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    menu: (cls) => `
      <svg class="${cls}" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    `,

    close: (cls) => `
      <svg class="${cls}" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
    `,

    chevronLeft: (cls) => `
      <svg class="${cls}" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M12.5 4.5L7 10L12.5 15.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    chevronRight: (cls) => `
      <svg class="${cls}" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M7.5 4.5L13 10L7.5 15.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    instagram: (cls) => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.7"/>
        <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/>
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>
      </svg>
    `,

    tiktok: (cls) => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14.5 4V14.2A3.8 3.8 0 1 1 11.2 10.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14.5 4C15.2 6.6 17.1 8.4 19.5 8.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,

    youtube: (cls) => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.8" y="5.5" width="18.4" height="13" rx="3.8" stroke="currentColor" stroke-width="1.7"/>
        <path d="M10.3 9.4L15.4 12L10.3 14.6V9.4Z" fill="currentColor"/>
      </svg>
    `,

    play: (cls) => `
      <svg class="${cls}" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M6.5 4.8L15.5 10L6.5 15.2V4.8Z" fill="currentColor"/>
      </svg>
    `,
  };

  function get(name, className) {
    const renderer = ICONS[name];
    return renderer ? renderer(className || 'w-4 h-4') : '';
  }

  window.SkyLensIcons = { get };
})();
