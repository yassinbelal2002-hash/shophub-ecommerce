# Design System Strategy: Clinical Editorial

## 1. Overview & Creative North Star
The North Star for this design system is **"The Clinical Curator."** 

In the world of premium aesthetic medicine, trust is built through the intersection of rigorous science and bespoke luxury. We are moving away from the "generic medical template" and toward a high-end editorial experience. This system avoids the clutter of traditional healthcare interfaces by utilizing **intentional asymmetry**, expansive white space, and a high-contrast typographic scale. 

The layout should feel like a premium medical journal—authoritative yet breathable. We replace rigid grid lines with tonal layering to create a sense of depth and sophistication, ensuring that every interaction feels precise, intentional, and surgically clean.

---

## 2. Colors
Our palette balances the "Cool Off-White" sterility of a modern clinic with the "Deep Navy" and "Muted Teal" of professional authority.

### The "No-Line" Rule
To maintain a high-end aesthetic, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background. Use geometry and color weight, not lines, to organize the page.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine frosted glass.
- **Background (`#f7f9ff`):** The canvas.
- **Surface Container Lowest (`#ffffff`):** For primary content cards.
- **Surface Container Low (`#ecf4ff`):** For secondary supporting sections.
- **Surface Container Highest (`#d2e5f8`):** For active or highlighted interactive zones.

### The "Glass & Gradient" Rule
For floating elements (like the fixed navbar), utilize **Glassmorphism**. Use `on-surface` with a 10% opacity and a `backdrop-blur` of 12px. This prevents the UI from feeling "pasted on" and allows the medical-grade precision of the background to bleed through.

### Signature Textures
Main CTAs should not be flat. Use a subtle linear gradient from `primary` (#12647b) to `primary_container` (#367d95) at a 135-degree angle to add a "satin" finish that reflects professional polish.

---

## 3. Typography
Typography is our primary tool for conveying "Evidence-Based Rigor."

*   **Display & Headlines (Space Grotesk, 800):** These are our "Impact" moments. Use tight tracking (-2% to -4%) to create a dense, architectural block of text. This conveys strength and clinical certainty.
*   **Body (Inter, 400):** Designed for maximum readability with a generous line height (1.7). This provides the "Breathing Room" necessary for medical information to feel accessible, not overwhelming.
*   **Labels (Inter, 600, All-Caps):** Used for categories and trust signals. Apply wide letter spacing (+10% to +15%) to create an editorial, "high-fashion" feel that differentiates technical labels from body copy.

---

## 4. Elevation & Depth
We eschew traditional drop shadows for **Tonal Layering**.

### The Layering Principle
Depth is achieved by "stacking" the surface-container tiers. Placing a `surface-container-lowest` card (Pure White) on a `surface-container-low` (Cool Blue-Grey) creates a natural lift that feels organic to the clinical environment.

### Ambient Shadows
When a floating effect is required (e.g., a modal), use a "Misted Shadow":
- **Color:** `on-surface` at 6% opacity.
- **Blur:** 40px.
- **Offset:** 8px Y-axis.
- This mimics natural, ambient light rather than a synthetic digital shadow.

### The "Ghost Border" Fallback
If a border is required for accessibility, it must be a **Ghost Border**. Use the `outline_variant` token at 15% opacity. Never use 100% opaque, high-contrast borders.

---

## 5. Components

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_container`), `on_primary` text, `sm` roundedness (0.125rem). 
*   **Secondary:** Ghost Border (`outline_variant` at 20%) with `primary` text. No background.
*   **Interaction:** On hover, the primary button should shift 2px up with an Ambient Shadow.

### Cards & Lists
*   **Standard:** Use vertical white space (64px+) instead of dividers. 
*   **The Signature Accent:** Every primary card features a 3px top-border in `secondary` (#276581). This is the only place a hard line is permitted—it serves as a "Seal of Quality."

### Input Fields
*   **Styling:** Fields are `surface_container_lowest` with a bottom-only `outline_variant` (20% opacity). On focus, the bottom border transitions to `primary` (#12647b) at 2px thickness.

### Medical Trust Signals (Specialty Component)
*   Small, `label-sm` text modules paired with SVG geometric icons. These use the `tertiary` (#725457) color sparingly to denote "Human-Centric Care" and evidence-based results.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts where text blocks are offset from the center to create an editorial feel.
*   **Do** use `surface-dim` for "Medical Rigor" sections to create a visual pause.
*   **Do** ensure all SVG placeholders use the `outline_variant` for strokes to keep them subtle.

### Don't
*   **Don't** use standard 1px borders to separate content; use `surface` shifts.
*   **Don't** use pure black for text; always use `on_background` (#0b1d2b) for a softer, more premium depth.
*   **Don't** use large border-radii. Keep them `sm` (0.125rem) or `md` (0.375rem) to maintain a precise, clinical edge.
*   **Don't** use photography. If an image is required, use a stylized SVG diagram or a CSS-shaded geometric abstraction.