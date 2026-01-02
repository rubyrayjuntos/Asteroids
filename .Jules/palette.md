## 2024-05-22 - Custom Buttons Missing Focus States
**Learning:** The application uses custom styled buttons (`.screen button`) that override browser defaults but lacked corresponding focus states, rendering keyboard navigation invisible.
**Action:** When auditing custom UI components that define `:hover` states, strictly verify that `:focus-visible` states are also defined with comparable visual weight (e.g., using the primary brand color #4FC3F7).
