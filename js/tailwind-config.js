/**
 * Konfigurasi Tema Tailwind CSS — Pesona Fakfak
 * File ini dimuat tepat setelah CDN Tailwind di dalam <head>.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ocean: {
          deep: '#123B63',
          mid: '#1D5A8A',
          turquoise: '#2B83A6',
          aqua: '#EAF5FA',
          mist: '#F4FAFC'
        },
        sand: {
          gold: '#E98B3A',
          hover: '#CD6E24',
          light: '#FFF3E8'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif']
      }
    }
  }
};
