/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,css}"],
  theme: {
    extend: {
      colors: {
        ink: "#071018",
        night: "#0c1622",
        panel: "#101c2a",
        line: "rgba(148, 163, 184, 0.18)",
        cyan: "#22d3ee",
        violet: "#8b5cf6",
        mint: "#34d399",
        amber: "#fbbf24"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(34, 211, 238, 0.12)"
      }
    }
  },
  plugins: []
};
