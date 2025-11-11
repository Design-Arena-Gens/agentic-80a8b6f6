import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './styles/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5825ff',
        secondary: '#52ffe0',
        accent: '#ff7edb'
      },
      fontFamily: {
        display: ['var(--font-urbanist)'],
        mono: ['var(--font-ibm-plex)']
      },
      animation: {
        pulseOrbit: 'pulseOrbit 12s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite'
      },
      keyframes: {
        pulseOrbit: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.1)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' }
        }
      }
    }
  },
  future: {
    hoverOnlyWhenSupported: true
  }
};

export default config;
