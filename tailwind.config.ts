import type { Config } from "tailwindcss";

const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A1F1C",
        surface: "#10302B",
        border: "#1C4A42",
        foreground: "#F2F6F4",
        muted: "#9DB5AF",
        accent: "#C6FF3D",
        "accent-hover": "#B2EB2A",
        light: "#F2F6F4",
        ink: "#0A1F1C",
      },
      fontFamily: {
        sans: ["var(--font-body-current)", "sans-serif"],
        display: ["var(--font-display-current)", "sans-serif"],
        process: ["var(--font-plus-jakarta)", "sans-serif"],
        testimonial: ["var(--font-nunito)", "sans-serif"],
      },
      fontSize: {
        display: [
          "4rem",
          { lineHeight: "4.75rem", letterSpacing: "-0.05rem", fontWeight: "700" },
        ],
        h1: [
          "3.5rem",
          { lineHeight: "4.125rem", letterSpacing: "-0.04rem", fontWeight: "700" },
        ],
        h2: [
          "3rem",
          { lineHeight: "3.625rem", letterSpacing: "-0.025rem", fontWeight: "700" },
        ],
        h3: [
          "2.5rem",
          { lineHeight: "3rem", letterSpacing: "-0.01875rem", fontWeight: "600" },
        ],
        h4: [
          "2rem",
          { lineHeight: "2.375rem", letterSpacing: "-0.0125rem", fontWeight: "600" },
        ],
        h5: [
          "1.5rem",
          { lineHeight: "1.875rem", letterSpacing: "-0.009375rem", fontWeight: "600" },
        ],
        h6: ["1.25rem", { lineHeight: "1.5rem", fontWeight: "600" }],
        body: ["1rem", { lineHeight: "1.5rem" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75rem" }],
        "body-sm": ["0.875rem", { lineHeight: "1.25rem" }],
        caption: ["0.75rem", { lineHeight: "1rem" }],
      },
      maxWidth: {
        container: "80rem",
        content: "80rem",
        hero: "66.875rem",
      },
      spacing: {
        gutter: "5rem",
        section: "3.75rem",
        "section-sm": "2.75rem",
      },
      borderRadius: {
        card: "1.5rem",
        pill: "9999px",
      },
      borderWidth: {
        1.5: "1.5px",
      },
      boxShadow: {
        card: "0 24px 70px rgb(0 0 0 / 18%)",
        "card-hover":
          "-4px 5px 14px rgb(0 0 0 / 10%), -15px 21px 25px rgb(0 0 0 / 9%), -33px 46px 34px rgb(0 0 0 / 5%), -59px 82px 40px rgb(0 0 0 / 1%), -92px 128px 44px rgb(0 0 0 / 0%)",
        "card-feature-hover":
          "-9px 5px 23px rgb(0 0 0 / 10%), -37px 20px 42px rgb(0 0 0 / 9%), -83px 45px 57px rgb(0 0 0 / 5%), -148px 80px 67px rgb(0 0 0 / 1%), -231px 124px 74px rgb(0 0 0 / 0%)",
      },
      backdropBlur: {
        card: "24px",
        overlay: "12px",
      },
      transitionDuration: {
        card: "1022ms",
      },
      screens: {
        mobile: "360px",
        tablet: "640px",
        desktop: "1024px",
        wide: "1440px",
      },
    },
  },
} satisfies Config;

export default config;
