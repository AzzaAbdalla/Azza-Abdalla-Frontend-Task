/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E0FE13",
        secondary: "#124830",
      },
      fontFamily: {
        league: ["League Spartan", "sans-serif"],
      },
      letterSpacing: {
        league: "-0.02em",
      },
    },
  },
  plugins: [],
};
