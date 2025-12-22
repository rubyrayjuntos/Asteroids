# Palette's Journal

## 2024-05-22 - Missing ARIA labels and Focus Management
**Learning:** The touch controls on mobile are just images inside buttons. While they have alt text, the buttons themselves lack `aria-label`, which can lead to redundant or confusing announcements like "Left graphic button". Adding `aria-label` directly to the button provides a cleaner experience. Also, the "Down" button having an "Fire" alt text is a potential mismatch visually if not clarified.
**Action:** Always verify that icon-only buttons have descriptive `aria-label` attributes that describe the *action*, not just the icon.

**Learning:** When the game ends, the "Game Over" screen appears, but focus is not managed. A keyboard user might be left focusing on the body or the last active element, requiring them to tab around to find the "Play Again" button.
**Action:** Implementing focus management for modal-like screens (Start, Game Over) is crucial for keyboard accessibility.
