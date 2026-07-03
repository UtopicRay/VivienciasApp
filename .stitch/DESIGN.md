---
name: Vivencias Design System
colors:
  surface: "#fff8f3"
  surface-dim: "#e2d9ce"
  surface-bright: "#fff8f3"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#fcf2e8"
  surface-container: "#f6ece2"
  surface-container-high: "#f0e7dc"
  surface-container-highest: "#eae1d7"
  on-surface: "#1f1b15"
  on-surface-variant: "#54433e"
  inverse-surface: "#343029"
  inverse-on-surface: "#f9efe5"
  outline: "#87736d"
  outline-variant: "#dac1ba"
  surface-tint: "#944931"
  primary: "#944931"
  on-primary: "#ffffff"
  primary-container: "#d67d61"
  on-primary-container: "#551905"
  inverse-primary: "#ffb59e"
  secondary: "#50634e"
  on-secondary: "#ffffff"
  secondary-container: "#d2e9ce"
  on-secondary-container: "#566954"
  tertiary: "#615e57"
  on-tertiary: "#ffffff"
  tertiary-container: "#98948c"
  on-tertiary-container: "#2f2d27"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#ffdbd0"
  primary-fixed-dim: "#ffb59e"
  on-primary-fixed: "#3a0b00"
  on-primary-fixed-variant: "#76321c"
  secondary-fixed: "#d2e9ce"
  secondary-fixed-dim: "#b7ccb3"
  on-secondary-fixed: "#0e1f0f"
  on-secondary-fixed-variant: "#394b38"
  tertiary-fixed: "#e7e2d9"
  tertiary-fixed-dim: "#cac6be"
  on-tertiary-fixed: "#1d1c16"
  on-tertiary-fixed-variant: "#494740"
  background: "#fff8f3"
  on-background: "#1f1b15"
  surface-variant: "#eae1d7"
typography:
  display-journal:
    fontFamily: Literata
    fontSize: 40px
    fontWeight: "700"
    lineHeight: 48px
    letterSpacing: -0.02em
  display-journal-mobile:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: "600"
    lineHeight: 32px
  body-entry:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 30px
  label-ui:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 24px
  gutter: 16px
  section-gap: 40px
  max-width-content: 720px
---

## Brand & Style

The design system is centered on the concept of a "Digital Sanctuary"—a private, contemplative space for reflection and memory. The target audience values mindfulness and the tactile feel of physical stationery, translated into a digital medium.

The aesthetic is **Soft Editorial**, blending the clarity of modern interface design with the warmth of high-end publishing. It prioritizes a calm emotional response through the use of a muted, organic palette and generous whitespace. To achieve the "private notebook" feel, the system avoids technical coldness, opting instead for soft-touch surfaces, subtle transitions, and high-quality typography that makes the act of writing feel significant and personal.

## Colors

The palette is intentionally grounded in earth tones to evoke a sense of stability and warmth.

- **Primary (Terracotta):** Used for primary actions, highlight states, and meaningful markers. It provides a warm, energetic contrast to the calm backgrounds.
- **Secondary (Sage Green):** Utilized for success states, growth-related categories, or secondary interactive elements.
- **Surface & Background:** The light mode uses an off-white cream (#FDFCF8) to reduce eye strain and mimic high-quality paper. The dark mode uses a deep warm charcoal (#1E1C1A) to maintain the "warm" soul of the brand even in low-light settings.
- **Typography:** Avoid pure black. Use Dark Warm Gray (#3C3730) for text to maintain a softer, ink-on-paper contrast ratio.

## Typography

This design system employs a dual-font strategy to distinguish between content and utility.

- **Literata (Serif):** This is the soul of the journal. It is used for entry titles and the body text of journal entries. The generous line height (1.6x-1.8x) is critical to creating a comfortable, book-like reading and writing experience.
- **Inter (Sans-serif):** Used for the "machinery" of the app—navigation, buttons, labels, and metadata. This ensures that the UI remains functional and legible without distracting from the personal content.

Use **display-journal** for entry headers and **body-entry** for the main writing area to maximize the editorial feel.

## Layout & Spacing

The layout philosophy is **Centered & Breathable**. It mimics the margins of a printed book.

- **Content Width:** For the main writing experience, the line length is capped at `720px` to maintain optimal readability and prevent the "stretched" look on desktop.
- **Grid:** A simple 12-column fluid grid is used for dashboard views, but the entry view utilizes a single-column layout with wide safe-area margins.
- **Spacing Rhythm:** Use a 4px baseline. Components should generally use 16px or 24px of internal padding to maintain the "soft" and "spacious" requirement.
- **Mobile:** On mobile devices, container padding reduces to 20px, and section gaps are tightened to maintain flow while keeping the distraction-free ethos.

## Elevation & Depth

This design system avoids harsh dropshadows and technical layering. Depth is communicated through **Tonal Elevation** and **Ambient Diffusion**.

- **Surface Layers:** Use subtle shifts in background color (e.g., a slightly darker cream for the "paper" sheet over the main background) rather than heavy shadows.
- **Shadows:** Where elevation is necessary (like floating action buttons or cards), use very large blur radii (20px+) with low-opacity tints of the neutral color (#3C3730). Shadows should feel like ambient light hitting a soft object, not a sharp lift.
- **No Borders:** Structural separation is achieved through color blocks or whitespace. If a border is strictly necessary for accessibility, use a 1px stroke with 5-10% opacity of the neutral color.

## Shapes

The shape language is organic and inviting.

- **Containers:** Journal cards, input fields, and modals use a base radius of 16px (`rounded-xl` in this system) to reinforce the soft aesthetic.
- **Interactive Elements:** Buttons and chips use a "Pill" shape (full rounding) to contrast against the more structured rectangular cards of the journal entries.
- **Avoidance of Sharpness:** No element in the design system should have a radius smaller than 8px, ensuring the "soft" brand promise is consistent across all touchpoints.

## Components

### Buttons & Chips

- **Primary Button:** Pill-shaped, Terracotta (#D67D61) background with cream text. No shadow, or very soft ambient shadow on hover.
- **Chips (Tags):** Pill-shaped, using the Sage Green (#8DA28A) or a light tint of the neutral color. These should feel like small stickers or bookmarks.

### Journal Cards

- Cards represent individual memories. They should have 16px rounded corners, no border, and a very subtle background tint that distinguishes them from the main page background. Use the Serif font for the title and a snippet of the body text.

### Input Fields

- Writing areas should be "borderless" where possible, using a subtle background fill to define the hit area. The cursor should be slightly thicker than default to feel more like a pen stroke.

### Lists

- Lists of entries should be separated by whitespace and perhaps a very faint, partial-width horizontal rule (1px, low opacity).

### Navigation

- Use a bottom navigation bar on mobile and a simple, left-aligned or centered top nav on desktop. Icons should be "Light" or "Thin" weight to match the delicate nature of the typography.
