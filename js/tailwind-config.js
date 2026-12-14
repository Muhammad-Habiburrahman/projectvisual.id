// Konfigurasi tema Tailwind CSS untuk SkyLens Studio
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#0C0D0E',       // Hitam netral elegan
          card: '#141618',     // Kartu gelap minimalis
          border: '#24272B',   // Garis batas tipis rapi
          textMuted: '#8A919A',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
};
