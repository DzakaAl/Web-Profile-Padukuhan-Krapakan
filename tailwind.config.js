/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        red: {
          600: "#9c1d1d",
          500: "#ef4444",
          400: "#f87171",
          100: "#fee2e2",
          50: "#fef2f2",
        },
        emerald: {
          950: "#022c22",
          900: "#064e3b",
          800: "#065f46",
          700: "#047857",
          600: "#059669",
          500: "#10b981",
          100: "#d1fae5",
          50: "#ecfdf5",
        },
        amber: {
          600: "#d97706",
          500: "#f59e0b",
          400: "#fbbf24",
          100: "#fef3c7",
          50: "#fffbeb",
        },
        slate: {
          900: "#0f172a",
          800: "#1e293b",
          700: "#334155",
          600: "#475569",
          500: "#64748b",
          400: "#94a3b8",
          200: "#e2e8f0",
          100: "#f1f5f9",
          50: "#f8fafc",
        },
      },
      boxShadow: {
        premium: "0 20px 40px -15px rgba(6, 78, 59, 0.07)",
        "premium-hover": "0 30px 60px -15px rgba(6, 78, 59, 0.15)",
        glass: "0 8px 32px 0 rgba(15, 23, 42, 0.08)",
      },
      borderRadius: {
        "3xl": "24px",
        "4xl": "32px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "spin-slow": "spin-slow 14s linear infinite",
      },
    },
  },
  plugins: [],
};
