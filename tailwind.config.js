/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Urbanist', 'Arial', 'sans-serif'],
        sans: ['Urbanist', 'Arial', 'sans-serif'],
      },
      // Carbón neutro y el naranja Minearte
      colors: {
        carbon: { 950: '#0e0f11', 900: '#15171a', 800: '#1d2024', 700: '#2b2f35' },
        humo: { 50: '#f7f8fa', 100: '#eceef1', 200: '#dfe2e6', 300: '#ced2d8', 400: '#b6bbc3' },
        naranja: { 300: '#ff9533', 400: '#FF7A00', 500: '#e56d00', 600: '#a84f00' },
        palma: '#8fbf6a',
        lava: '#e0785a',
      },
      // Radios con criterio: bloques rectos, controles apenas suavizados
      borderRadius: {
        control: '3px',
      },
    },
  },
  plugins: [],
}
