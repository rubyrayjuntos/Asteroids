## 2024-05-22 - [Keyboard Focus in Game UI]
**Learning:** Game loops and input handlers often override default keyboard behavior (like Spacebar), breaking standard accessibility patterns for UI overlays.
**Action:** When working on game UIs, explicitly guard global input handlers to exclude interactive elements (buttons, inputs) and programmatically manage focus when switching game states/screens.
