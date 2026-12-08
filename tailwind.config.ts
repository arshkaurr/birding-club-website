import type { Config } from 'tailwindcss';

/**
 * Design tokens, taken from docs/birding-club-outline.pdf.
 * Use these names in components (e.g. `bg-brand`, `text-ink-muted`, `font-display`).
 * Don't hardcode hex values in components. If you need a new token, add it here in a PR.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cornell red: primary buttons, CTA band, accents, event-type labels
        brand: {
          DEFAULT: '#B31B1B',
          dark: '#8F1515',
          light: '#C94A4A',
        },
        // Dark slate used by the header
        night: {
          DEFAULT: '#18222A',
          soft: '#26323B',
        },
        // Near-black footer
        footer: '#1C1C1C',
        // Body text
        ink: {
          DEFAULT: '#1F2328',
          muted: '#5B6470',
          subtle: '#8A929C',
        },
        // Slate blue: stat numbers, image borders, secondary labels
        slate: {
          DEFAULT: '#4D7594',
          light: '#A9BFD0',
        },
        // Pale blue section backgrounds and secondary buttons
        mist: {
          DEFAULT: '#EEF4F7',
          dark: '#DCE7EE',
        },
        // Borders and dividers
        line: '#D9E2E8',
        // Sightings chart
        moss: {
          DEFAULT: '#4A7A55',
          bright: '#22A55B',
        },
        surface: '#FFFFFF',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        body: ['Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        kiwi: ['"Kiwi Maru"', 'Georgia', 'serif'],
      },
      fontSize: {
        eyebrow: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.06em' }],
      },
      borderRadius: {
        card: '0.5rem',
        button: '0.375rem',
      },
      spacing: {
        section: '5rem',
        'section-sm': '3rem',
        gutter: '1rem',
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(24, 34, 42, 0.06), 0 1px 3px rgba(24, 34, 42, 0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config;
