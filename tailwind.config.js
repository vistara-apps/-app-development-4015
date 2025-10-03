/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 3.9%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 84%, 60%)',
        accent: 'hsl(142, 76%, 36%)',
        border: 'hsl(240, 3.7%, 15.9%)',
        primary: 'hsl(262, 83%, 58%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 5.9%, 10%)',
        'text-muted': 'hsl(240, 5%, 64.9%)',
        'primary-hover': 'hsl(262, 83%, 48%)',
        'surface-hover': 'hsl(240, 5.9%, 15%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 3%, 0.12)',
        'glow': '0 0 32px hsla(262, 83%, 58%, 0.3)',
        'card-hover': '0 12px 32px hsla(240, 10%, 3%, 0.18)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'scale-in': 'scaleIn 150ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'confetti': 'confetti 1000ms ease-out',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' }
        },
        scaleIn: {
          'from': { transform: 'scale(0.95)', opacity: '0' },
          'to': { transform: 'scale(1)', opacity: '1' }
        },
        slideUp: {
          'from': { transform: 'translateY(20px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' }
        },
        confetti: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(180deg)', opacity: '0' }
        }
      }
    },
  },
  plugins: [],
}