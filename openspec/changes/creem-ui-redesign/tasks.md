# Tasks

## 1. HTML Structure, Fonts, and Full-Bleed Banding (`index.html`)

- [ ] 1.1 Update `<head>` in `index.html` to load `Gasoek One`, `Geist`, and `Geist Mono` via Google Fonts (`preconnect` + `display=swap`), add `<meta name="theme-color" content="#d1c3fe" />`, and add a visually hidden `Skip to content` link (`href="#main-content"`). Verify font links and skip link exist in `index.html`.
- [ ] 1.2 Restructure `index.html` into full-bleed bands: `<header class="hero-band">` (with `.creem-container`, updated `.theme-switcher` containing `#modeToggle` + 4 `[data-accent]` swatches in `.creem-well`, and `.snapshot.dark`), `70px` `.marketing-wave` SVG divider 1 (`aria-hidden="true"`), `<main id="main-content" tabindex="-1">` (containing `.toc`, `.intro`, Findings `#f1`–`#f11`, and `.finding.finding-conclusion` with inline `style="..."` removed), `70px` `.marketing-wave` SVG divider 2 (`aria-hidden="true"`), and `<footer class="dark">` (with `.creem-container`, `#creditToggle`, and `#creditCard`). Verify all 11 findings, conclusion copy, and existing IDs/hook classes are preserved verbatim.
- [ ] 1.3 Remove the `<script src="js/cursor.js"></script>` tag from `index.html` (and disable active cursor hijacking in `js/cursor.js`). Verify native OS cursor works across text, links, and buttons.

## 2. Design Tokens, Typography, and Tactile CSS Overhaul (`css/style.css`)

- [ ] 2.1 Add Creem's complete `:root, .light` and `.dark` OKLCH + HEX token ramps, `[data-accent="violet|mint|peach|amber"]` overrides, `--font-display`/`--font-sans`/`--font-mono` bindings, `.creem-container`, `.marketing-wave`, `.creem-well`, `.focus-ring`, `.focus-ring-inset`, and tactile `--edge` button/card primitives to `css/style.css`. Verify zero hardcoded legacy neon colors (`#00e5a0`, `#ff2a6d`), zero blurred drop shadows, zero `text-shadow` glows, and no `body::before` grid or `cursor: none`.
- [ ] 2.2 Style the Hero band (`header.hero-band`, `.chip`, `h1`, `h1 .hl`, `.subtitle`, `.meta`, `.theme-switcher`, `.snapshot.dark`), `.toc`, `.intro`, `.finding`, `.num` / `.num.bonus` / conclusion `∞`, `.title-block h2`, `.finding-path`, `.lbl`, `code`, `.box` (`.warn`, `.bonus-box`, `.danger`), and `.tbl` using Creem tokens, `Gasoek One` display headings, `Geist` prose, and `Geist Mono` code/metadata. Verify all pastel fills pair strictly with `#181614` ink.
- [ ] 2.3 Style `.term` nested `.dark` terminal windows (`#27282a` body, `#444547` `.term-bar`, pastel traffic lights, tactile `.copy-btn`/`.replay-btn`/`.skip-btn`, `.copy-btn.copied` Mint state, Creem syntax colors, `.cmd-clickable` hover pill), `.progress-bar` (`3px`, `var(--primary-edge)`), `.side-nav`, `#visitor-badge`, `.nav-hamburger` (`44px × 44px` Peach tactile button), mobile drawer, `footer.dark`, `#creditToggle`, and `#creditCard`. Verify `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` rules are present.

## 3. JavaScript Interactions & Accessibility (`js/`)

- [ ] 3.1 Update `js/ui-toggles.js` to handle `#modeToggle` (`.light` / `.dark` on `document.documentElement`, persisted in `linux_explore_mode`), 4 `[data-accent]` swatches (`data-accent` on `document.documentElement`, persisted in `linux_explore_accent`), and `aria-expanded` state updates on `#tocToggle` and `#creditToggle`. Verify mode and accent persist across page reloads and `aria-expanded` toggles accurately.
- [ ] 3.2 Update `js/navigation.js` to set `aria-label="Toggle file explorer"` on `.nav-hamburger`, `aria-label="File system explorer"` on `#sideNav`, and close `.mobile-open` on `Escape` key press or outside click. Verify keyboard and outside-click dismissal of the mobile drawer.
- [ ] 3.3 Update `js/terminal-animation.js` to use `var(--color-charcoal-100)` for `pwLine.style.color` instead of `var(--text-dim)`. Verify sudo password prompt renders in `#73767d` during terminal playback.

## 4. End-to-End Visual & Interaction Verification

- [ ] 4.1 Serve the static site locally and verify Light Mode default, Dark Mode toggle, all 4 pastel accent swatches, terminal typing/replay/skip/copy, click-line-to-copy, TOC toggle, credit card toggle, `/api/visits` fallback/badge, and scroll-spy file tree across `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `360px` viewports with zero horizontal overflow, crisp `:focus-visible` rings, and `prefers-reduced-motion: reduce` parity.
