# Accessibility and resilience checks

## Local verification on 15 December 2026

The local F7–F12 working tree based on c0257a1 with the new accessibility tests passed 22 Vitest checks across 12 files, ESLint and the production build. Codex assisted with this implementation, test design and verification. Repeat the checks after editing. The new tests check current-page semantics, theme button naming, keyboard focus and the pressed state of the favourite button.

Chrome 158.0.8127.108 loaded the production bundle with a fixed Mojito response, one saved recipe and external photography blocked. Checks covered /, /cocktails, /cocktails/11000, /favourites, /contact and /missing at 360 × 850, 768 × 850, 1280 × 850 and 740 × 360 CSS pixels in light and dark modes. All 48 cases had zero horizontal document overflow. At 740 × 360 the header was static. The focused light-theme catalogue search field had a 3 px outline. The axe-core 4.14.1 color-contrast rule reported no violations in the sampled states. This check does not establish full WCAG compliance or replace a live Lighthouse run.

At 360 px, navigation links, letter filters and recipe tabs measured at least 44 by 44 CSS pixels. The light control border changed from #aebcaf to #62776a against #fbf8ee, increasing the calculated contrast ratio from 1.86 to 4.53. Active navigation also uses an underline and the current tab has an inset marker.

## Repeat before merging

1. Install dependencies with npm ci. Run npm test, npm run lint and npm run build. Start the preview with npm run preview.
2. Open the catalogue, switch themes and resize the viewport. Check that the clear-search button, alphabet and category selector remain usable. Test a short landscape viewport for sticky header obstruction.
3. Open a recipe by ID. Use Tab, Home, End and both horizontal arrows. Tab should enter the selected panel. Modified arrows must remain available for browser shortcuts.
4. Use Space to save a recipe. Check the visible action and pressed state. Open Contact from the header and verify its current-page indicator. Tab through the form and correct an invalid field.
5. Use the browser offline setting after loading Home. Try Surprise Me, restore connectivity and retry. A stalled request should stop after 12 seconds. Leaving a page should cancel its request without showing a false error on the next page.
6. Repeat with live images and record any contrast, clipping or keyboard issues. Keep live results distinct from the fixture checks.
