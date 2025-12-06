/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        background: '#f5f5f5',
        primary: '#000080',
        fraud: '#dc2626',
        safe: '#138808',
        saffron: '#FF9933',
        govgreen: '#138808',
        accent: '#000080',
      },
    },
  },
  plugins: [],
}

