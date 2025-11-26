/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
    "./lib/**/*.{js,jsx,ts,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"]
      },
      colors: {
        midnight: "#040824",
        neon: {
          pink: "#ff1e90",
          blue: "#00d8ff",
          yellow: "#ffe600",
          violet: "#7b61ff"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 30, 144, 0.35), 0 0 80px rgba(0, 216, 255, 0.25)"
      },
      backgroundImage: {
        "noise-texture":
          "radial-gradient(circle at center, rgba(255,255,255,0.18) 0%, transparent 55%), linear-gradient(125deg, rgba(4,8,36,0.85) 0%, rgba(12,12,58,0.95) 50%, rgba(20,8,44,0.9) 100%)"
      }
    }
  },
  plugins: []
};

export default config;
