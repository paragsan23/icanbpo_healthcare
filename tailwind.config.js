/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        muted: "#64748b",
        brand: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          600: "#ea580c",
          700: "#c2410c",
          900: "#7c2d12"
        },
        teal: {
          50: "#fafafa",
          100: "#f4f4f5",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 50px rgba(15, 23, 42, 0.08)",
        premium: "0 24px 70px rgba(15, 23, 42, 0.12)",
        line: "0 1px 0 rgba(15, 23, 42, 0.08)",
        glow: "0 0 0 1px rgba(249, 115, 22, 0.16), 0 24px 80px rgba(249, 115, 22, 0.18)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "pulse-line": {
          "0%, 100%": { opacity: "0.38", transform: "scaleX(0.82)" },
          "50%": { opacity: "1", transform: "scaleX(1)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms ease-out both",
        "pulse-line": "pulse-line 2.6s ease-in-out infinite",
        float: "float 5s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
