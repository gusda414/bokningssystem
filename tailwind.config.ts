import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1D1D1D',
          dark: '#004D40',
          teal: '#00695C',
        },
      },
      borderRadius: {
        'slot': 'var(--slot-radius)',
        'btn': '16px',
      },
      spacing: {
        'grid-gutter': 'var(--grid-gutter)',
        'grid-gutter-phone': 'var(--grid-gutter-phone)',
        'content-w': 'var(--content-w)',
        'btn-h': 'var(--btn-h)',
        'btn-bottom': 'var(--btn-bottom)',
      },
      minHeight: {
        'btn': 'var(--btn-h)',
      },
      maxWidth: {
        'content': 'var(--content-w)',
      },
    },
  },
  plugins: [],
}
export default config
