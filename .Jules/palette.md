## 2026-01-06 - Focus Management in Single Page Games
**Learning:** In canvas-based games with HTML overlays, default focus behavior is often lost, requiring manual management when switching "screens" (DOM overlays).
**Action:** Use `setTimeout` with a small delay (e.g., 100ms) when switching screens to ensure the DOM element is visible (`display: block`) before attempting to set focus.
