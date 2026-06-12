/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This maps the utility class 'font-montserrat' to the Montserrat font family
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}