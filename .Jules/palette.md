# Palette's Journal

## 2025-05-22 - Accessibility in Canvas Games
**Learning:** Canvas-based games often lack accessible fallback content, making them completely invisible to screen readers.
**Action:** Always provide a text description or alternative interface within the `<canvas>` tag.

## 2025-05-22 - Touch Controls and ARIA
**Learning:** Icon-only touch controls are common in mobile games but often lack accessible labels. `alt` text on images helps, but `aria-label` on the button itself provides a better target for assistive technology.
**Action:** Add `aria-label` to all icon-only control buttons.
