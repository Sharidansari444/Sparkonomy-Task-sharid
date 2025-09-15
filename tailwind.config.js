/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-purple': '#8134AF',
        'sparko-dark-grey': '#999999',
        'light-grey': '#F2F2F2',
        'white-neutral': '#FFFFFF',
        'grey-text': '#6B7280',
        'pink': '#FF2D55',
        'green': '#34C759',
        'yellow': '#FFCC00',
        'light-pink': '#FFB1B1',
        'light-green': '#9CEFB8',
        'light-yellow': '#FFFAE5',
        'black': '#212529',
        'dark-black': '#000000',
        'dark-grey': '#010101',
      },
      fontFamily: {
        'roboto': ['Roboto', 'sans-serif'],
        'sf-pro': ['SF Pro', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(159deg, rgba(221, 42, 123, 1) 0%, rgba(151, 71, 255, 1) 41%, rgba(51, 76, 202, 1) 100%)',
        'gradient-header': 'linear-gradient(173deg, rgba(221, 42, 123, 1) 0%, rgba(151, 71, 255, 1) 50%, rgba(51, 76, 202, 1) 100%)',
        'gradient-card': 'linear-gradient(158deg, rgba(221, 42, 123, 1) 0%, rgba(151, 71, 255, 1) 82%, rgba(51, 76, 202, 1) 100%)',
      },
      borderRadius: {
        '46': '46px',
        '32': '32px',
        '24': '24px',
        '16': '16px',
        '12': '12px',
      },
    },
  },
  plugins: [],
}
