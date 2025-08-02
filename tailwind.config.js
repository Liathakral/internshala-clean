// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
 content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
   theme: {
     extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
      },
      colors:{
        heading: '#3A643B',
        background:'#FFF7E2',
        iconbackground:"#D2D9D2",
        border:'#DCD8CD',
        customdarkoverlay: 'rgba(11, 11, 11, 0.79)',
        mydarkgray: '#0B0B0B',
        amrutamgreen: {
          DEFAULT: '#3A643B',
          12: 'rgba(58, 100, 59, 0.12)',
        },
      }
     },
   },
   plugins: [],
 }