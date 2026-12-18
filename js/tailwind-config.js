// Konfigurasi tema Tailwind CSS untuk ProjectVisual.ID
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#0C0D0E',       // Hitam netral elegan
          card: '#131518',     // Kartu gelap halus
          border: '#23262B',   // Garis batas tipis rapi
          textMuted: '#8E96A0',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
};
