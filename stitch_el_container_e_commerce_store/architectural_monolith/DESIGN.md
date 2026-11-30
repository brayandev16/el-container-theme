# Design System: The Architectural Monolith

## 1. Overview & Creative North Star
**The Creative North Star: "The Brutalist Gallery"**

This design system is a rejection of the "soft" web. It draws inspiration from high-end architectural monographs and luxury brutalism. We are not building a typical e-commerce site; we are curating a digital monolith for "El Container." 

To move beyond the "template" look, this system relies on **intentional asymmetry** and **extreme contrast**. By utilizing a strictly monochromatic palette, we shift the user's focus entirely toward the product's form and the architectural layout of the interface. The design breaks the grid through staggered image placements and oversized typography that "bleeds" into white space, creating an editorial experience that feels more like a physical exhibition than a digital store.

---

## 2. Colors & Tonal Depth
The palette is a study in monochromatic discipline. We utilize deep blacks (`#000000`) and a spectrum of grays to create hierarchy without the need for traditional decorative elements.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning content. Boundaries must be defined solely through background color shifts. For instance, a `surface-container-low` (`#f3f3f3`) section should sit directly against a `surface` (`#f9f9f9`) background. The "line" is created by the change in tone, not a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, solid slabs.
*   **Base:** `surface` (`#f9f9f9`) for general page backgrounds.
*   **The Inset:** Use `surface-container` (`#eeeeee`) to create recessed areas for secondary content.
*   **The Feature:** Use `primary` (`#000000`) for high-impact zones, forcing the eye to settle on specific call-outs.

### Signature Textures (The Matte Gradient)
While bright colors are forbidden, we avoid "flatness" by using subtle, matte-finish gradients. For primary CTAs or hero backgrounds, transition from `primary` (#000000) to `primary_container` (#3b3b3b). This mimics the way light hits a matte carbon fiber or brushed metal surface, providing a professional polish that flat black lacks.

---

## 3. Typography
The typography is architectural—heavy, stable, and unapologetic. We use **Manrope** for structural displays and **Inter** for precision data.

*   **Display & Headline (Manrope):** These are the "beams" of the layout. Use `display-lg` (3.5rem) with tight letter-spacing to create a sense of massive scale. Headlines should often be the largest element on the screen, dwarfing the navigation.
*   **Body & Labels (Inter):** These are the "technical specs." Inter provides a neutral, functional contrast to the bold Manrope headers. Use `body-md` (0.875rem) for product descriptions to maintain a clean, airy feel.
*   **Hierarchy as Brand:** High-end feel is achieved through extreme scale variance. A `display-lg` headline paired with a `label-sm` technical detail creates an "Architectural Monograph" aesthetic.

---

## 4. Elevation & Depth
In "The Architectural Monolith," we do not use "fuzziness" or "blur." Depth is achieved through **Tonal Layering**.

### The Layering Principle
Depth is achieved by "stacking" solid tiers. To elevate a card:
1.  Place a `surface_container_lowest` (#ffffff) card on a `surface_container_low` (#f3f3f3) background.
2.  The "lift" comes from the 100% white against the off-white, mimicking a sheet of premium paper on a concrete desk.

### The "Ghost Border" Fallback
If accessibility requires a container boundary, use a "Ghost Border." This is a 1px stroke using `outline_variant` (#c6c6c6) at **10% opacity**. It should be barely perceptible, serving as a suggestion of a boundary rather than a hard wall.

### Forbidding Glassmorphism
Per the brand requirements, **glassmorphism is strictly prohibited.** There are no blurs. Surfaces are either opaque or transparent; they are never "frosted." This reinforces the "Monolith" concept—everything is solid, heavy, and permanent.

---

## 5. Components

### Buttons: The Kinetic Slab
*   **Primary:** Solid `primary` (#000000) with `on_primary` (#e2e2e2) text. **Radius: 0px.** The button must look like a solid block.
*   **Secondary:** `outline` (#777777) at 20% opacity with a 1px "Ghost Border."
*   **Hover State:** Shift from `primary` to `primary_fixed` (#5e5e5e). The transition should be instant (0.1s) to mimic a mechanical switch.

### Cards & Lists: The Borderless Frame
*   **Constraint:** Forbid the use of divider lines.
*   **Execution:** Separate list items using generous vertical white space (e.g., 32px or 48px). For cards, use `surface_container_highest` (#e2e2e2) as a background for the image container to create a "frame" without using strokes.

### Input Fields: The Technical Line
*   Input fields are purely bottom-aligned. No boxes. A 1px line using `outline` (#777777) at the bottom of the field. Labels should use `label-md` in uppercase to feel like architectural annotations.

### Specialized Component: The Photography Stage
A full-width, zero-margin container using `inverse_surface` (#303030) specifically designed to house high-end product photography. This "Stage" creates a high-contrast break in the white-space-heavy scrolling experience.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace the Void:** Use more white space than you think is necessary. Let the products breathe.
*   **Align to the Edge:** Use hard-left alignments for typography to create a strong vertical axis.
*   **Scale the Type:** Don't be afraid to let a headline occupy 50% of the viewport height.

### Don’t:
*   **Don't Round Corners:** The `roundedness` scale is strictly **0px**. Any radius softens the "Monolith" and weakens the brand.
*   **Don't Use Shadows:** Shadows are a shortcut for depth. Use tonal shifts (`surface` to `surface-dim`) instead.
*   **Don't Decorate:** If an element doesn't serve a functional or structural purpose, remove it. No icons for the sake of icons.