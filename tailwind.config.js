/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["'Orbitron'", "sans-serif"],
        rajdhani: ["'Rajdhani'", "sans-serif"],
        exo: ["'Exo 2'", "sans-serif"],
      },
      colors: {
        cosmic: {
          bg: "#020409",
          dark: "#050B14",
          card: "#0A1628",
          border: "#1A3A5C",
          cyan: "#00F5FF",
          purple: "#BD00FF",
          pink: "#FF006E",
          gold: "#FFD700",
          blue: "#4FC3F7",
        },
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out",
        orbit: "orbit 15s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          from: { textShadow: "0 0 10px #00F5FF, 0 0 20px #00F5FF" },
          to: { textShadow: "0 0 20px #00F5FF, 0 0 40px #00F5FF, 0 0 60px #00F5FF" },
        },
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 5px #00F5FF, 0 0 10px #00F5FF" },
          "50%": { boxShadow: "0 0 20px #00F5FF, 0 0 40px #00F5FF, 0 0 60px #00F5FF" },
        },
        twinkle: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(50px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        orbit: {
          from: { transform: "rotate(0deg) translateX(120px) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(120px) rotate(-360deg)" },
        },
      },
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
};
