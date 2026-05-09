import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#161616",
        mist: "#f5f7fb",
        glass: "rgba(255,255,255,0.72)"
      },
      boxShadow: {
        phone: "0 26px 80px rgba(16, 24, 40, 0.22)",
        soft: "0 18px 50px rgba(16, 24, 40, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
