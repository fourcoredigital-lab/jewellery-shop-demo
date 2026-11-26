/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FCF9F2',
          100: '#F7F0DF',
          200: '#EEDCB7',
          300: '#E4C78B',
          400: '#D4AF37', // True Metallic Gold
          500: '#C59B27', // Royal 22k Gold
          600: '#A67C1E',
          700: '#7F5E16',
          800: '#5A4211',
          900: '#38280B',
        },
        champagne: {
          50: '#FDFBF7',
          100: '#FAF5EC',
          200: '#F4EADA',
          300: '#E8D8BF',
          400: '#D6C09F',
          500: '#C2A782',
        },
        burgundy: {
          800: '#3D0A11',
          900: '#260408',
          950: '#190104',
        },
        obsidian: {
          800: '#1A1A1E',
          900: '#111114',
          950: '#0A0A0C',
        },
        pearl: {
          50: '#FFFFFF',
          100: '#FBF9F5',
          200: '#F5F1E8',
          300: '#ECE5D8',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Cinzel Decorative"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'gold-metallic': 'linear-gradient(135deg, #F9F1DC 0%, #D4AF37 50%, #AA7C11 100%)',
        'gold-shimmer': 'linear-gradient(90deg, #D4AF37 0%, #FFF2CC 50%, #D4AF37 100%)',
        'dark-vignette': 'radial-gradient(circle at center, rgba(20,20,25,0.7) 0%, rgba(10,10,12,0.95) 100%)',
        'burgundy-glow': 'radial-gradient(circle at center, rgba(61,10,17,0.8) 0%, rgba(25,1,4,0.98) 100%)',
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-reverse': 'floatRev 9s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1deg)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(12px) rotate(-1deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
