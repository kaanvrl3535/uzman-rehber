import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#112D4E",
        blue: "#3F72AF",
        mist: "#DBE2EF",
        bg: "#F9F7F7",
      },
      fontFamily: {
        display: ["Instrument Serif", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s ease-out forwards",
        "fadeUp-delay-1": "fadeUp 0.8s ease-out 0.15s forwards",
        "fadeUp-delay-2": "fadeUp 0.8s ease-out 0.3s forwards",
        "fadeUp-delay-3": "fadeUp 0.8s ease-out 0.45s forwards",
        fadeIn: "fadeIn 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
