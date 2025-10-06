/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        textMuted: 'hsl(217, 10%, 64%)',
        surface: 'hsl(223, 40%, 16%)',
        surfaceHover: 'hsl(223, 40%, 20%)',
        border: 'hsl(223, 20%, 24%)',
        primary: 'hsl(262, 83%, 58%)',
        primaryHover: 'hsl(262, 83%, 48%)',
        accent: 'hsl(173, 80%, 40%)',
        success: 'hsl(142, 71%, 45%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 72%, 51%)',
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Monaco', 'Consolas', 'Liberation Mono', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'card': '0 8px 24px hsla(222, 47%, 5%, 0.4)',
        'glow': '0 0 24px hsla(262, 83%, 58%, 0.3)',
        'hover': '0 12px 32px hsla(222, 47%, 5%, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 1.5s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(1.5)' },
        }
      }
    },
  },
  plugins: [],
}