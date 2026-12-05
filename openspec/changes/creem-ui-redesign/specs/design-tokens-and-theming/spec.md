# Spec Delta: design-tokens-and-theming

## Purpose
Defines the Creem.io Warm Tactile Neo-Brutalist color token system, dual-mode Light/Dark theming, pastel hero accent presets, editorial typography hierarchy, zero-blur tactile press physics, native cursor restoration, and accessibility rules for the static site.

## ADDED Requirements

### Requirement: Dual-Mode OKLCH and HEX Token System
The stylesheet SHALL define Creem's complete `:root, .light` and `.dark` CSS custom property ramps (warm stone neutrals `#f8f4f1` / `#fbf9f8` / `#ffffff` / `#181614` for light mode, cool charcoal `#222324` / `#27282a` / `#2f3032` / `#191a1c` / `#ffffff` for dark mode, and brand/semantic pastel-to-edge pairs) and support `.light` and `.dark` as reusable container classes for dual-mode nesting.

#### Scenario: Default Light Mode Canvas
- **WHEN** the page loads with no saved mode preference in `localStorage`
- **THEN** the document defaults to Light Mode with `#f8f4f1` (`--background`) warm stone canvas and `#181614` (`--foreground`) warm charcoal ink.

#### Scenario: Scoped Dark Mode Nesting
- **WHEN** a `.dark` class is applied to `.snapshot`, `.term`, or `<footer>` while the root page is in Light Mode
- **THEN** those nested containers render using dark charcoal surfaces (`#27282a` / `#222324`), `#191a1c` borders, and `#ffffff` foreground ink without affecting the surrounding light-mode essay canvas.

### Requirement: Light/Dark Mode and Pastel Accent Switching
The header `.theme-switcher` SHALL provide a Light/Dark mode toggle (`#modeToggle`) and 4 Creem pastel accent swatches (`violet`, `mint`, `peach`, `amber`) inside a recessed `.creem-well` bar, persisting selections in `localStorage` under `linux_explore_mode` and `linux_explore_accent`.

#### Scenario: Toggling Light and Dark Mode
- **WHEN** the user clicks `#modeToggle`
- **THEN** `document.documentElement` switches between `.light` and `.dark`, updates the mode toggle state, and persists the choice in `localStorage` (`linux_explore_mode`) across reloads.

#### Scenario: Selecting a Pastel Accent Swatch
- **WHEN** the user clicks one of the 4 `[data-accent]` swatch buttons (`violet`, `mint`, `peach`, `amber`)
- **THEN** `document.documentElement` updates `data-accent`, swaps `--hero-bg`, `--hero-edge`, and accent highlights while maintaining `#181614` dark warm ink on all pastel fills, and persists the choice in `localStorage` (`linux_explore_accent`).

### Requirement: Editorial Typography Hierarchy
The site SHALL load `Gasoek One`, `Geist`, and `Geist Mono` from Google Fonts and apply `--font-display` (`Gasoek One`, weight `400`, tight `0.92–1.05` line-height, `clamp()` sizing) to `h1`, finding `h2` headings, and `.num` tiles; `--font-sans` (`Geist`, `16px`, `line-height: 1.65`–`1.7`) to all narrative prose, intro paragraphs, callout text, and buttons; and `--font-mono` (`Geist Mono` with `font-variant-numeric: tabular-nums`) strictly to inline `<code>`, `.finding-path`, `.meta`, `.snapshot`, `.term`, `.tbl` first-column keys, `.side-nav` paths, and `#visitor-badge`.

#### Scenario: Narrative Prose Uses Sans-Serif
- **WHEN** the editorial intro, finding paragraphs, and callout boxes render
- **THEN** they use `Geist` (`--font-sans`) rather than monospace.

### Requirement: Zero-Blur Tactile 3D Lip Physics
All raised buttons, swatches, inputs, and cards SHALL derive their `1px solid var(--edge)` border and solid zero-blur bottom extrusion shadow from a single `--edge` custom property (`0 2px 0 0 var(--edge)` at rest, `0 3px 0 0 var(--edge)` + `translateY(-1px)` on `@media (hover: hover)`, `0 1px 0 0 var(--edge)` + `translateY(1px)` on `:active`, and `0 4px 0 0 var(--edge)` on elevated showcase cards), with zero blurred drop shadows, zero neon `text-shadow` glows, and no `body::before` hacker grid.

#### Scenario: Tactile Button Press
- **WHEN** a user hovers over and presses a tactile button
- **THEN** it lifts `-1px` with a `3px` solid lip on hover and depresses `+1px` with a `1px` solid lip on active press over `150ms cubic-bezier(0.4, 0, 0.2, 1)`.

### Requirement: Native Cursor and Accessibility Parity
The site SHALL restore the native OS cursor (no `* { cursor: none !important; }` and no active `0xFF` cursor-trail overlay), provide a visually hidden `Skip to content` link targeting `#main-content`, apply `2px solid var(--ring)` `.focus-ring` outlines on `:focus-visible`, and honor `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)`.

#### Scenario: Reduced Motion Preference
- **WHEN** `prefers-reduced-motion: reduce` is enabled
- **THEN** all `.fade-up` `.finding` blocks and `.term` lines are immediately visible (`opacity: 1`, `transform: none`) without waiting for animations.
