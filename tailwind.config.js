/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        green: {
          950: "#0A1F12",
          900: "#0F3322",
          800: "#1A6B3C",
          700: "#27A55E",
          400: "#4ADE80",
        },
        orange: {
          500: "#F97316",
          600: "#EA580C",
          400: "#FB923C",
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        float2: "float2 3.5s ease-in-out infinite",
        float3: "float3 4s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
        ping2: "ping2 2s ease-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        spin: "spin 0.8s linear infinite",
        slideIn: "slideIn 0.5s ease forwards",
        chatPop: "chatPop 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards",
        dotBounce: "dotBounce 1s ease-in-out infinite",
        gradMove: "gradMove 6s ease infinite",
        particle: "particle 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-22px)" },
        },
        float2: {
          "0%,100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(8deg)" },
        },
        float3: {
          "0%,100%": { transform: "translateY(0px)" },
          "33%": { transform: "translateY(-8px)" },
          "66%": { transform: "translateY(-16px)" },
        },
        glow: {
          "0%,100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
        ping2: {
          "0%": { transform: "scale(1)", opacity: 0.8 },
          "100%": { transform: "scale(2.2)", opacity: 0 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        slideIn: {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        chatPop: {
          from: { opacity: 0, transform: "scale(0.8) translateY(20px)" },
          to: { opacity: 1, transform: "scale(1) translateY(0)" },
        },
        dotBounce: {
          "0%,80%,100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-8px)" },
        },
        gradMove: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        particle: {
          "0%": { transform: "translateY(100vh) translateX(0)", opacity: 0 },
          "10%": { opacity: 1 },
          "90%": { opacity: 1 },
          "100%": { transform: "translateY(-100px) translateX(40px)", opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};
