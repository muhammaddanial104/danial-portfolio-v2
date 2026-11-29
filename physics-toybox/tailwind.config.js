/**
 * ============================================================================
 * DANIAL® — Tailwind CSS Design System: Midnight Forest Theme
 * ============================================================================
 * 
 * CORE PALETTE:
 * - Main Background: #101A18
 * - Secondary Background: #141F1C
 * - Card Background: #1C2925
 * - Elevated Surface: #25342E
 * - Primary Text: #E8E5DC (Warm Ivory)
 * - Secondary Text: #A9B2AA (Soft Moss Grey)
 * - Muted Text: #78877E (Muted Forest Grey-Green)
 * - Primary Accent: #91A99A (Sage Green)
 * - Secondary Accent: #B2C5B5 (Light Sage)
 * - Premium Highlight: #C18B62 (Warm Copper)
 * - Borders: #34443B
 * - Subtle Divider: #29382F
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#101A18',
          secondary: '#141F1C',
          card: '#1C2925',
          elevated: '#25342E',
          border: '#34443B',
          subtle: '#29382F',
        },
        sage: {
          DEFAULT: '#91A99A',
          light: '#B2C5B5',
          dark: '#586E61',
        },
        copper: {
          DEFAULT: '#C18B62',
          light: '#D39F78',
          dark: '#A6734C',
        },
        ivory: {
          DEFAULT: '#E8E5DC',
          secondary: '#A9B2AA',
          muted: '#78877E',
        },
        // Backward-compatible semantic mappings for existing component classes
        obsidian: {
          DEFAULT: '#101A18',
          darker: '#0B1311',
          surface: '#141F1C',
          card: '#1C2925',
          border: '#34443B',
        },
        brand: {
          violet: '#25342E',
          purple: '#91A99A',
          lavender: '#B2C5B5',
          lilac: '#E8E5DC',
          darkViolet: '#1C2925',
          copper: '#C18B62',
        },
      },
      fontFamily: {
        editorial: ['Syne', 'Space Grotesk', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 20px -3px rgba(145, 169, 154, 0.15)',
        'glow-lg': '0 0 40px -5px rgba(145, 169, 154, 0.22)',
        'glass': '0 8px 32px 0 rgba(10, 16, 14, 0.55)',
        'forest-card': '0 4px 20px -2px rgba(16, 26, 24, 0.5)',
      },
      backgroundImage: {
        'radial-gradient-purple': 'radial-gradient(circle at 50% 0%, rgba(145, 169, 154, 0.08) 0%, transparent 70%)',
        'purple-glow-mesh': 'radial-gradient(at 80% 20%, rgba(28, 41, 37, 0.4) 0px, transparent 50%), radial-gradient(at 20% 80%, rgba(37, 52, 46, 0.3) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
