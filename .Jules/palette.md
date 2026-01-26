## 2025-01-26 - Keyboard Hijacking in Game Loops
**Learning:** Game loops with global keydown/keyup listeners (e.g. for ship control) hijack standard keyboard navigation, breaking accessibility for UI overlays like Start/Game Over screens. Pressing Space to activate a button instead fires the ship's weapon.
**Action:** Always add an exclusion check at the start of global input handlers: `if (['BUTTON', 'A', 'INPUT'].includes(event.target.tagName)) return;`. This restores native keyboard behavior for UI elements.

## 2025-01-26 - Visible Focus Management
**Learning:** Single Page Apps (SPAs) and games often fail to manage focus when switching "screens" (DOM overlays). Users lose context when a screen changes but focus remains on the body or a hidden element.
**Action:** Explicitly call `.focus()` on the primary action button when showing a new screen overlay. Combine this with `:focus-visible` CSS using the brand's high-contrast color (neon cyan #4FC3F7) to ensure keyboard users can navigate.
