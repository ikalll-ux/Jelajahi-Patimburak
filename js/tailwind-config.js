/**
 * Konfigurasi Tema Tailwind CSS — Pesona Fakfak
 * File ini dimuat tepat setelah CDN Tailwind di dalam <head>.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ocean: {
          deep: '#123B2D',
          mid: '#1E6248',
          turquoise: '#268F82',
          aqua: '#E8F4EE',
          mist: '#F5FAF5'
        },
        sand: {
          gold: '#D7A53B',
          hover: '#B98724',
          light: '#FBF5E8'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif']
      }
    }
  }
};
