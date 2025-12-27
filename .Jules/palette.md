# Palette's Journal - Critical Learnings

## 2024-05-23 - Game State Focus Management
**Learning:** In canvas-based games, DOM overlays often fail to manage focus, leaving keyboard users stranded. Explicit focus calls on state change are critical.
**Action:** Always couple visual screen transitions (start -> game -> game over) with programmatic focus movement to the primary action button.
