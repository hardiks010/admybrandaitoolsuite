/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',      // 👈 required
    './src/pages/**/*.{js,ts,jsx,tsx}',    // optional, if pages folder exists
    './src/components/**/*.{js,ts,jsx,tsx}', // 👈 your Navbar is probably here
  ],
  theme: {
    extend: {
      backgroundColor: {
        'glass': 'rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
