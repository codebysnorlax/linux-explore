# Proposal

## Why

The **Linux as a Confession** static web publication currently uses a dark neon-green hacker aesthetic (`#080b0f`, `JetBrains Mono` body prose, blurry drop shadows, glowing `text-shadow`, and a forced `cursor: none` custom hex-trail cursor) that strains long-form reading and conflicts with modern accessibility and editorial polish. Overhauling the UI to the **Creem.io Warm Tactile Neo-Brutalist Editorial Design System** replaces the dated terminal-only look with a warm stone light-first editorial canvas, `Gasoek One` + `Geist` + `Geist Mono` typography hierarchy, zero-blur tactile 3D lip physics, full-bleed pastel/dark banding, and native cursor accessibility while preserving 100% of existing content and interactive behavior.

## What Changes

- **Design Token & Theme Architecture (`css/style.css`, `js/ui-toggles.js`, `index.html`):**
  - Replace legacy dark-only hex variables with Creem's full OKLCH + HEX `.light` / `.dark` token ramp, defaulting to Light Mode (`#f8f4f1` warm stone canvas, `#181614` ink) with scoped `.dark` nesting (`#222324` / `#27282a` / `#2f3032`).
  - Replace the 4 legacy hacker themes (`green`, `pink`, `amber`, `orange`) with a Light/Dark mode toggle (`#modeToggle`, persisted via `linux_explore_mode`) and 4 Creem pastel hero/accent presets (`violet`, `mint`, `peach`, `amber`, persisted via `linux_explore_accent`).
  - Switch fonts from `JetBrains Mono` + `Syne` to `Gasoek One` (`--font-display`), `Geist` (`--font-sans` for narrative prose/UI), and `Geist Mono` (`--font-mono` with `tabular-nums` for code, terminals, paths, metadata, and counters).
  - Replace all blurred drop shadows, neon `text-shadow` glows, and hacker grid overlays (`body::before`) with `1px solid var(--edge)` borders and zero-blur vertical 3D lip shadows (`0 2px/3px/1px/4px 0 0 var(--edge)`).
  - Restore the native system cursor by removing `* { cursor: none !important; }` and disabling `js/cursor.js`, and add a `Skip to content` link, `:focus-visible` `.focus-ring`, `@media (prefers-reduced-motion: reduce)`, and `@media (forced-colors: active)` support.
- **Full-Bleed Banding & Editorial Layout (`index.html`, `css/style.css`):**
  - Restructure `index.html` into full-bleed bands (`100vw`) with centered `.creem-container` (`max-width: 80rem`) and constrained editorial prose (`760px`–`840px`): Pastel Violet `<header class="hero-band">` with nested `.dark` `.snapshot`, `70px` `.marketing-wave` SVG dividers, `<main id="main-content" tabindex="-1">` housing `.toc`, `.intro`, Findings `#f1`–`#f11`, and `.finding.finding-conclusion` (removing inline `style="..."` overrides), and a forced-`.dark` `<footer>` with `#creditToggle` and `#creditCard`.
- **Tactile Components, Terminals & Navigation (`css/style.css`, `js/navigation.js`, `js/terminal-animation.js`, `js/ui-toggles.js`):**
  - Restyle `.term` blocks as nested `.dark` terminal windows (`#27282a` body, `#444547` title bar, pastel traffic-light dots, tactile `Copy`/`Replay`/`Skip` buttons) and update `pwLine.style.color` in `js/terminal-animation.js` from `var(--text-dim)` to `var(--color-charcoal-100)`.
  - Restyle `.toc`, `.box` (`.warn`, `.bonus-box`, `.danger`), `.tbl`, `.side-nav`, `#visitor-badge`, and `.nav-hamburger` (`44px × 44px` Peach tactile button) with Creem card/button physics and `aria-expanded` / `aria-label` / `Escape` / outside-click accessibility.
  - Preserve all 11 findings + conclusion copy verbatim, `/api/visits` Cloudflare counter, terminal typing/typo/sudo animation, copy-all and click-line-to-copy, TOC/credit toggles, scroll progress bar, and scroll-spy navigation.

## Capabilities

### New Capabilities
- `design-tokens-and-theming`: Creem OKLCH/HEX light and dark token system, 4 pastel hero/accent presets, persisted Light/Dark mode and accent switching, typography hierarchy (`Gasoek One`, `Geist`, `Geist Mono`), zero-blur 3D lip physics, native cursor restoration, and accessibility/reduced-motion rules.
- `editorial-band-layout`: Full-bleed color-band page architecture (`hero-band` with nested `.dark` snapshot, `70px` `.marketing-wave` SVG dividers, warm stone `<main>` essay canvas, and forced-`.dark` `<footer>` with author credit card) preserving all 11 findings and conclusion copy.
- `tactile-components-and-navigation`: Tactile `.term` nested dark terminal windows, `.toc` card, `.box` semantic insight cards, `.tbl` tables, `.side-nav` file-tree explorer with `#visitor-badge`, and accessible mobile drawer + hamburger trigger.

### Modified Capabilities
<!-- None: no existing specs exist in openspec/specs/. -->

## Impact

- **Modified files:** `index.html`, `css/style.css`, `js/ui-toggles.js`, `js/navigation.js`, `js/terminal-animation.js`, `js/cursor.js`.
- **Unchanged systems:** `js/copy.js`, `js/counter.js`, `functions/api/visits.js`, `_worker.js`, `_routes.json` (all existing IDs, JS hook classes, and Cloudflare Pages Functions remain intact).
- **Dependencies:** Pure static HTML/CSS/vanilla JS (no build step, no React, no Tailwind CSS); Google Fonts CDN for `Gasoek One`, `Geist`, and `Geist Mono`.
