## 2024-05-22 - Focus Management in Canvas Games
**Learning:** Single Page Applications (SPAs) and Canvas games often lose keyboard focus when switching "screens" (DOM overlays), confusing keyboard/screen reader users.
**Action:** Always programmatically shift focus to the primary action button (e.g., "Start Game", "Play Again") using `setTimeout` (to await visibility) when toggling UI layers.
