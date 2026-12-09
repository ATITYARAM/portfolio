# Scrolling tyre tracks — isolated background experiment

This prototype is intentionally separate from the portfolio pages. It does not change `index.html`, the homepage CSS, or the live background.

## Test locally

Open `experiments/tyre-tracks/index.html` directly in a browser. It uses only local HTML, CSS, SVG and vanilla JavaScript; no server or external library is required.

## Interaction

- Start at the top of the page.
- Scroll down to progressively reveal two curved tyre contact trails.
- Each trail includes a dark rubber bed, subtle edge definition and repeated herringbone tread impressions.
- Previously revealed marks remain visible as you continue scrolling.
- Scroll back to the top to view the initial state again.
- Resizing rebuilds the paths for the new viewport.
- Reduced-motion preferences show the finished trails without scroll-driven animation.

## Current design direction

Pure black canvas; muted charcoal rubber; low-contrast grey tread grooves. No vehicle image, neon streaks, colour glow, or page-specific portfolio integration.

## Next iteration

Evaluate visibility against dark content, how quickly the tread appears, curve shape, track spacing, and mobile composition. Only after approval should this be adapted into the portfolio background.
