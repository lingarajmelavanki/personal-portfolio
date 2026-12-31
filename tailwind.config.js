/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    // Strict 8-point spacing scale
    spacing: {
      0: '0px',
      px: '1px',
      1: '8px',
      2: '16px',
      3: '24px',
      4: '32px',
      6: '48px',
      8: '64px',
      12: '96px',
      16: '128px',
    },
    extend: {
      // Strictly 2 fonts
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      // Strictly 3 brand colors (60% canvas / 30% surface / 10% vermilion CTA)
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--ink-muted)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
      },
      // Canonical 3-tier typography scale (124px / 30px / 26px max)
      fontSize: {
        display: ['clamp(3.25rem, 8.2vw, 7.75rem)', { lineHeight: '0.94', letterSpacing: '-0.03em' }],
        body: ['clamp(1.0625rem, 1.55vw, 1.875rem)', { lineHeight: '1.45', letterSpacing: '-0.01em' }],
        label: ['clamp(0.8125rem, 1.2vw, 1.625rem)', { lineHeight: '1.35', letterSpacing: '0.02em' }],
        ui: ['0.9375rem', { lineHeight: '1.4' }],
      },
    },
  },
  plugins: [],
}
