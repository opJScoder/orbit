# Orbit — GTU Student Console

A blue-themed, futuristic student dashboard concept for GTU students. Sign in,
enter your name, GTU enrollment number, SPI and CPI through a short guided
setup, then land on a full console with live gauges, a subject grid, an SPI
trend chart and earned badges.

This is a **frontend-only** React project. There is no backend: sign-in
(email or Google) is simulated locally, and the dashboard content is derived
from the numbers you enter at setup — nothing is sent anywhere.

## Stack

- **React 19 + Vite** — app shell and dev server
- **Tailwind CSS v4** — utility styling, theme tokens defined in `src/index.css`
- **Framer Motion** — page transitions, staggered reveals, hover/tap micro-interactions
- **Three.js via `@react-three/fiber` + `@react-three/drei`** — the ambient
  starfield/drift shapes and the signature "ID beacon" that charges up as you
  complete setup
- **Locomotive Scroll (v5, built on Lenis)** — smooth scrolling and
  `data-scroll-speed` parallax on the dashboard
- **Recharts** — the SPI trend chart
- **Lucide** — icons

## Notes

- Fonts (Sora, Inter, JetBrains Mono) load from Google Fonts via `index.html`
  — an internet connection is needed for them to render as designed; the
  layout still works with the system font fallback.
- The Three.js scenes are lazy-loaded (`React.lazy`) so they don't block the
  initial page paint.
- Color/type tokens are defined once via Tailwind v4's `@theme` block in
  `src/index.css` (`--color-*`, `--font-*`) — change them there to retheme.
