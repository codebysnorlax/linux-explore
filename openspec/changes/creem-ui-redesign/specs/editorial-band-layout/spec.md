# Spec Delta: editorial-band-layout

## Purpose
Defines the full-bleed color-band page architecture, organic SVG wave dividers, editorial measure constraints, and preservation of all 11 Linux findings and conclusion copy.

## ADDED Requirements

### Requirement: Full-Bleed Color-Band Architecture
The page SHALL use a full-bleed `100vw` banding structure where inner content is centered inside `.creem-container` (`max-width: 80rem` with `16px` → `32px` → `40px` responsive gutters) and editorial prose is constrained to `760px`–`840px`:
1. `<header class="hero-band">` using `var(--hero-bg, var(--primary))` with `#181614` ink, housing `.chip`, `h1`, `.subtitle`, `.meta`, `.theme-switcher`, and `.snapshot.dark`.
2. Wave Divider 1 (`.marketing-wave`, `70px` tall, `min-width: 118.75rem`, `aria-hidden="true"`) colored with `var(--background)` bridging the hero into the essay canvas.
3. `<main id="main-content" tabindex="-1">` on warm stone `var(--background)` housing `.toc`, `.intro`, Findings `#f1`–`#f11`, and `.finding.finding-conclusion` (with no inline `style="..."` attributes).
4. Wave Divider 2 (`.marketing-wave`, `70px` tall, `aria-hidden="true"`) colored with `#222324` bridging the essay into the footer.
5. `<footer class="dark">` forced dark band (`#222324` canvas, `#ffffff` ink) housing environment metadata, `#creditToggle`, and `#creditCard`.

#### Scenario: Seamless Full-Bleed Wave Transitions
- **WHEN** the page is viewed at any viewport from `360px` to `1440px+`
- **THEN** `.marketing-wave` SVG dividers span edge-to-edge without seam gaps or horizontal page overflow.

### Requirement: Verbatim Content and Landmark Preservation
All 11 findings (`#f1`–`#f11`), conclusion copy, author credit details, and existing DOM `id`s and JS hook classes SHALL be preserved verbatim.

#### Scenario: All Findings Reachable by ID
- **WHEN** navigating to `#f1` through `#f11` or `#main-content`
- **THEN** every finding section exists with its exact original copy, terminal examples, tables, and callout boxes intact.
