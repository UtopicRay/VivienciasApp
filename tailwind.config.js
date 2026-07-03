/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Primary - Terracotta
        primary: "#944931",
        "on-primary": "#ffffff",
        "primary-container": "#d67d61",
        "on-primary-container": "#551905",
        "inverse-primary": "#ffb59e",
        
        // Secondary - Sage Green
        secondary: "#50634e",
        "on-secondary": "#ffffff",
        "secondary-container": "#d2e9ce",
        "on-secondary-container": "#566954",
        
        // Tertiary
        tertiary: "#615e57",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#98948c",
        "on-tertiary-container": "#2f2d27",
        
        // Error
        error: "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        
        // Surface
        surface: "#fff8f3",
        "surface-dim": "#e2d9ce",
        "surface-bright": "#fff8f3",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#fcf2e8",
        "surface-container": "#f6ece2",
        "surface-container-high": "#f0e7dc",
        "surface-container-highest": "#eae1d7",
        
        // On-Surface (text)
        "on-surface": "#1f1b15",
        "on-surface-variant": "#54433e",
        
        // Inverse
        "inverse-surface": "#343029",
        "inverse-on-surface": "#f9efe5",
        
        // Outline
        outline: "#87736d",
        "outline-variant": "#dac1ba",
        
        // Background
        background: "#fff8f3",
        "on-background": "#1f1b15",
        
        // Surface Variant
        "surface-variant": "#eae1d7",
        
        // Tint
        "surface-tint": "#944931",
      },
      fontFamily: {
        serif: ["Literata", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
      spacing: {
        "container-padding": "24px",
        gutter: "16px",
        "section-gap": "40px",
      },
    },
  },
  plugins: [],
};
