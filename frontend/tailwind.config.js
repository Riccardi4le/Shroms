/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Shrooms palette — matches original mockup
        bg: {
          DEFAULT: '#08080f',
          card: '#13132a',
          elev: '#1a1a35',
          input: '#1f1f3a',
          map: '#1a1a2e'
        },
        ink: {
          DEFAULT: '#e5e7eb',
          muted: '#9ca3af',
          dim: '#6b7280',
          faint: '#4b5563'
        },
        line: {
          DEFAULT: '#2a2a4a',
          soft: '#1f1f3a',
          hard: '#374151'
        },
        brand: {
          violet: '#a78bfa',
          violetDeep: '#7c3aed',
          pink: '#e0508a',
          pinkLight: '#f472b6',
          green: '#4ade80',
          cyan: '#67e8f9'
        },
        mushroom: {
          arc: '#e03020',
          luna: '#e0508a',
          rex: '#5080d0',
          byte: '#d0a010'
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Inter', 'sans-serif'],
        mono: ['SF Mono', 'Menlo', 'Consolas', 'monospace'],
        pixel: ['"Press Start 2P"', 'monospace']
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
}
