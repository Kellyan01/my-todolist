/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'memphis-pink': '#FF2D78',
        'memphis-yellow': '#FFE135',
        'memphis-blue': '#2B5EFF',
        'memphis-green': '#00D68F',
        'memphis-orange': '#FF6B35',
        'memphis-purple': '#C084FC',
        'memphis-cream': '#FFF8F0',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        memphis: '4px 4px 0px 0px #000000',
        'memphis-lg': '6px 6px 0px 0px #000000',
        'memphis-pink': '4px 4px 0px 0px #FF2D78',
        'memphis-blue': '4px 4px 0px 0px #2B5EFF',
      },
    },
  },
  plugins: [],
};
