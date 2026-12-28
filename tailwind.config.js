/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'mercen-bg': 'var(--mercen-bg)',
        'mercen-surface': 'var(--mercen-surface)',
        'mercen-muted': 'var(--mercen-muted)',
        'mercen-border': 'var(--mercen-border)',
        'mercen-ink': 'var(--mercen-ink)',
        'mercen-sub': 'var(--mercen-sub)',
        'mercen-accent': 'var(--mercen-accent)',
        'mercen-accent-dark': 'var(--mercen-accent-dark)',
        'mercen-accent-soft': 'var(--mercen-accent-soft)',
        'mercen-navy': 'var(--mercen-navy)',
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Segoe UI Variable"',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        card:
          '0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.06)',
      },
    },
  },
  plugins: [],
}