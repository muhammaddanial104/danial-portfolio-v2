/**
 * ============================================================================
 * DANIAL® — Tailwind CSS Design System: Sunset Prism & Dark Velvet Theme
 * ============================================================================
 * 
 * CORE PALETTE:
 * - Main Background: #090A10 (Deep Space Velvet)
 * - Secondary Background: #10121C (Smoked Obsidian)
 * - Card Background: #151826 (Deep Glass Surface)
 * - Elevated Surface: #1C2033 (Elevated Panel)
 * - Primary Text: #F9FAFB (Bright Silver White)
 * - Secondary Text: #9CA3AF (Muted Steel)
 * - Muted Text: #6B7280 (Deep Slate)
 * - Primary Accent: #FF5757 (Neon Coral)
 * - Secondary Accent: #FF884B (Sunset Orange)
 * - Prism Accent: #A855F7 (Electric Violet)
 * - Amber Highlight: #F59E0B (Golden Amber)
 * - Borders: #232738
 * - Subtle Divider: #1C2030
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        velvet: {
          DEFAULT: '#090A10',
          secondary: '#10121C',
          card: '#151826',
          elevated: '#1C2033',
          border: '#232738',
          subtle: '#1C2030',
        },
        prism: {
          coral: '#FF5757',
          orange: '#FF884B',
          violet: '#A855F7',
          amber: '#F59E0B',
          rose: '#F43F5E',
        },
        steel: {
          DEFAULT: '#F9FAFB',
          secondary: '#9CA3AF',
          muted: '#6B7280',
        },
        // Semantic mappings for compatibility
        obsidian: {
          DEFAULT: '#090A10',
          darker: '#06070B',
          surface: '#10121C',
          card: '#151826',
          border: '#232738',
        },
        brand: {
          violet: '#1C2033',
          purple: '#FF5757',
          lavender: '#FF884B',
          lilac: '#F9FAFB',
          darkViolet: '#151826',
          copper: '#F59E0B',
        },
      },
      fontFamily: {
        editorial: ['Syne', 'Space Grotesk', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 20px -3px rgba(255, 87, 87, 0.25)',
        'glow-lg': '0 0 40px -5px rgba(255, 136, 75, 0.35)',
        'glass': '0 8px 32px 0 rgba(9, 10, 16, 0.7)',
        'velvet-card': '0 4px 20px -2px rgba(9, 10, 16, 0.6)',
      },
      backgroundImage: {
        'sunset-gradient': 'linear-gradient(135deg, #FF5757 0%, #FF884B 50%, #A855F7 100%)',
        'radial-gradient-purple': 'radial-gradient(circle at 50% 0%, rgba(255, 87, 87, 0.12) 0%, transparent 70%)',
        'purple-glow-mesh': 'radial-gradient(at 80% 20%, rgba(255, 87, 87, 0.15) 0px, transparent 50%), radial-gradient(at 20% 80%, rgba(168, 85, 247, 0.15) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
