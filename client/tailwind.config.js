/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#0F1115",
        surface: "#1A1F2A",
        border: "#2A3140",

        accent: "#F97316",
        accentHover: "#FB923C",

        text: "#F9FAFB",
        muted: "#9CA3AF",
      },

      boxShadow: {
        glow: "0 0 25px rgba(249, 115, 22, 0.25)",
      },

      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },

  plugins: [],
}