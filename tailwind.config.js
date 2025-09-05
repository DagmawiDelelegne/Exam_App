/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {

      colors: {
        
        white: {
          1 : '#ffffff'
        },
        gray: {
          1: '#f3f4f6',

          2: '#f9fafb',
          
          3: '#e7e8e9'
        },
        blue : {
          1: '#3b82f6',
        },
        black : {
          1: '#1b1c1d'
        }
      }

    },
  },
  plugins: [],
}