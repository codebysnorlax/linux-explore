# Design

## Context

`linux-explore` is a pure static HTML/CSS/vanilla JS publication (`index.html`, `css/style.css`, 6 modules in `js/`) deployed on Cloudflare Pages (`functions/api/visits.js`, `_worker.js`, `_routes.json`) with no build step, React, or Tailwind CSS. See `proposal.md` for motivation and scope.

## Goals / Non-Goals

**Goals:**
- Translate Creem.io's OKLCH + HEX token system, dual-mode `.light`/`.dark` nesting, zero-blur vertical 3D lip physics, and typography (`Gasoek One`, `Geist`, `Geist Mono`) into clean native CSS custom properties and semantic classes.
- Restructure `index.html` into full-bleed `100vw` color bands bridged by `70px` `.marketing-wave` SVG dividers while keeping all existing IDs, JS hooks, and editorial copy intact.
- Upgrade `js/ui-toggles.js`, `js/navigation.js`, `js/terminal-animation.js`, and `js/cursor.js` for Light/Dark + 4-accent switching, `aria-expanded` / `Escape` / outside-click accessibility, and native cursor restoration.

**Non-Goals:**
- Introducing a bundler, preprocessor, React, or Tailwind CSS.
- Altering any of the 11 findings copy, terminal command content, or Cloudflare `/api/visits` backend logic.

## Decisions

1. **Native CSS Custom Properties & Scoped `.dark` Classes over Build Tooling**
   - *Choice:* Define `:root, .light` and `.dark` token blocks directly at the top of `css/style.css`, plus `[data-accent="violet" | "mint" | "peach" | "amber"]` overrides for `--hero-bg` and `--hero-edge`.
   - *Rationale:* Matches the zero-build static architecture while enabling Creem's dual-mode nesting (`.snapshot.dark`, `.term`, and `footer.dark` stay dark even when the page is in Light Mode).
   - *Alternative considered:* Adding Tailwind CLI/PostCSS — rejected to preserve zero-build deployment simplicity.

2. **Full-Bleed Banding via `.hero-band`, `.marketing-wave`, `<main>`, and `<footer>`**
   - *Choice:* Move the single outer `.wrap` wrapper into per-band `.creem-container` (`max-width: 80rem`) + reading-column wrappers (`max-width: 760px`–`840px`), separated by inline `70px` `.marketing-wave` SVG dividers (`min-width: 118.75rem`, `aria-hidden="true"`).
   - *Rationale:* Allows `100vw` background color transitions (Pastel Hero → Warm Stone Essay → Charcoal Footer) without horizontal overflow.

3. **Separate Mode (`#modeToggle`) and Accent (`[data-accent]`) Controls**
   - *Choice:* Replace `.theme-btn[data-theme]` with `#modeToggle` (persisted in `linux_explore_mode`, default `light`) and 4 `[data-accent]` swatches (persisted in `linux_explore_accent`, default `violet`) inside a `.creem-well` bar, initialized early to avoid FOUC.
   - *Rationale:* Decouples Light/Dark surface polarity from the hero pastel accent while keeping the UI compact and tactile.

4. **Disabling Custom Cursor (`js/cursor.js`)**
   - *Choice:* Remove `* { cursor: none !important; }` from `css/style.css` and remove the `js/cursor.js` `<script>` tag in `index.html` (and guard `js/cursor.js` as a no-op by default).
   - *Rationale:* Restores native OS pointer, text-selection I-beam, and accessibility tool compatibility.

## Risks / Trade-offs

- **Google Fonts latency / offline fallback** → Mitigation: Use `preconnect` links and `display=swap` with clean system sans/mono fallbacks.
- **Horizontal overflow from `118.75rem` `.marketing-wave` SVGs** → Mitigation: `.marketing-wave` sets `position: relative; overflow: hidden; height: 4.375rem;` and centers the SVG with `left: 50%; transform: translateX(-50%);`.
- **JS/CSS selector drift breaking existing scripts** → Mitigation: Preserve all IDs (`#tocToggle`, `#creditToggle`, `#creditCard`, `#sideNav`, `#progressBar`, `#visitor-badge`, `#f1`–`#f11`) and classes (`.term`, `.term-bar`, `.term-body`, `.ln`, `.pr`, `.ou`, `.nav-hamburger`, `.fade-up`).
