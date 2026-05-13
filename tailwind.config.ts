import type { Config } from "tailwindcss";
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A0A0A",
        secondary: "#D4AF37",
        accent: "#F5F5F5",
      },
      fontFamily: {
        heading: ["Cormorant Garamond"],
        sans: ["Outfit"],
      }
    }
  }
} satisfies Config;