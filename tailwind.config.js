/** @type {import('tailwindcss').Config} */
const token = (name) => `var(--${name})`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Every color is a CSS variable set per theme in src/index.css.
      colors: {
        page: token('page'),
        card: token('card'),
        raise: token('raise'),
        line: token('line'),
        'line-strong': token('line-strong'),
        ink: token('ink'),
        muted: token('muted'),
        faint: token('faint'),
        accent: token('accent'),
        'accent-fill': token('accent-fill'),
        'accent-hover': token('accent-hover'),
        'accent-ink': token('accent-ink'),
        'accent-soft': token('accent-soft'),
        live: token('live'),
        'live-soft': token('live-soft'),
        shot: token('shot'),
        danger: token('danger'),
        success: token('success'),
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { tag: '8px', control: '10px', card: '16px' },
      boxShadow: { media: 'var(--shadow)' },
      spacing: { gutter: 'clamp(20px, 5.55vw, 80px)' },
    },
  },
  plugins: [],
};
