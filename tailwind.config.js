/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary': '#C01F28',    // Rouge
        'secondary': '#1E7B3D',  // Vert
        'accent': '#F5F5F5',     // Blanc cassé
        'dark': '#333333',       // Noir/gris foncé
      },
      fontFamily: {
        'sans': ['Poppins', 'sans-serif'],
      },
      
    },
  },
  plugins: [],
};