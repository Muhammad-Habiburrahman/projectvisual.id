// Pengaturan terpusat ProjectVisual.ID (ubah nomor WA di sini untuk update semua tombol)
(function () {
  const HTML_ESCAPE_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  window.SkyLensConfig = {
    brandPrefix: 'Project',
    brandAccent: 'Visual',
    brandSuffix: '.ID',
    brandName: 'ProjectVisual.ID',
    brandTagline: 'VISUALIZE • CREATE • INSPIRE',
    logoImage: 'assets/Logo.jpeg',
    whatsappNumber: '628971752512',
    buildWhatsAppUrl(message) {
      const cleanNumber = String(this.whatsappNumber).replace(/[^\d]/g, '');
      const encodedText = encodeURIComponent(message || '');
      return `https://wa.me/${cleanNumber}?text=${encodedText}`;
    },
    escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
    },
  };
})();
