/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4f46e5",   // Indigo
        secondary: "#06b6d4", // Cyan
        success: "#22c55e",
        danger: "#ef4444",
        bgLight: "#f8fafc",
        bgDark: "#0f172a",
        cardLight: "#ffffff",
        cardDark: "#1e293b",
      },
    },
  },
  plugins: [],
};