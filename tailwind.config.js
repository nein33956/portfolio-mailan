/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Lavender Soft: serif thanh mảnh + sans nhẹ
        sans: ['"Mulish"', '"Segoe UI"', "system-ui", "sans-serif"],
        display: ['"Marcellus"', '"Mulish"', "serif"],
      },
      colors: {
        // brand = TÍM LAVENDER (đậm hơn chút)
        brand: {
          50: "#f4f1fa",
          100: "#e7e1f4",
          200: "#cfc2e9",
          300: "#b09ddb",
          400: "#9077c8",
          500: "#7551b0",
          600: "#623f97",
          700: "#52347c",
          800: "#442d64",
          900: "#392752",
          950: "#241634",
        },
        // peach = cam đào ấm (màu phụ hài hòa với tím)
        peach: {
          50: "#fdf4ee",
          100: "#fbe5d8",
          200: "#f6cbb2",
          300: "#efab86",
          400: "#e68a5d",
          500: "#d97044",
          600: "#c25a33",
          700: "#a0472a",
        },
        // ink = than tím nhạt
        ink: {
          DEFAULT: "#332d3b",
          soft: "#5c5468",
          muted: "#938aa0",
        },
        cream: "#faf7f2",
      },
      boxShadow: {
        glow: "0 18px 50px -22px rgba(120,98,160,0.4)",
        card: "0 16px 44px -24px rgba(51,45,59,0.18)",
        soft: "0 10px 30px -18px rgba(51,45,59,0.16)",
      },
      letterSpacing: {
        airy: "0.24em",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
