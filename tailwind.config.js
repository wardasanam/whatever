/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'grunge-black': '#0a0a0a',
        'grunge-dark': '#1e1e1e',
        'grunge-grey': '#333333',
        'neon-green': '#00ff41',
        'neon-magenta': '#ff00ff',
        'neon-cyan': '#00ffff',
        'neon-yellow': '#ffff00',
      },
      fontFamily: {
        'mono': ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      animation: {
        'flicker': 'flicker 0.5s infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '0.052' },
          '5%': { opacity: '0.041' },
          '10%': { opacity: '0.058' },
          '15%': { opacity: '0.044' },
          '20%': { opacity: '0.055' },
          '25%': { opacity: '0.047' },
        },
      },
      boxShadow: {
        'grunge': '8px 8px 0px 0px #000, 12px 12px 0px 0px #222',
        'neon': '4px 4px 0px 0px #ff00ff',
      }
    },
  },
  plugins: [],
}