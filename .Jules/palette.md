## 2024-05-23 - Focus Management in Canvas Games
**Learning:** In Single Page Applications (SPAs) and Canvas games, default focus behavior is often insufficient. Users need programmatic focus management when switching "screens" (DOM overlays) to ensure keyboard navigation works immediately.
**Action:** Always verify where focus lands when UI state changes, and manually `.focus()` the primary action button or the game canvas.
