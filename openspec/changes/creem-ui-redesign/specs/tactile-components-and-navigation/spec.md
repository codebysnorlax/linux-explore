# Spec Delta: tactile-components-and-navigation

## Purpose
Defines the Creem-styled tactile UI components: nested dark terminal windows, collapsible Table of Contents card, semantic insight boxes, comparison tables, file-tree explorer sidebar, visitor counter badge, and accessible mobile navigation drawer.

## ADDED Requirements

### Requirement: Nested Dark Terminal Windows
Every `.term` block SHALL render as a nested `.dark` showcase card (`#27282a` body, `1px solid #191a1c` border, `0 4px 0 0 #191a1c` shadow, `12px` radius) with a `#444547` `.term-bar` containing three `11px` pastel traffic-light dots (`#ffaeb7`, `#fad779`, `#a1e0a9`), uppercase `Geist Mono` `.term-ttl`, and compact tactile dark `outline` controls (`.copy-btn`, `.replay-btn`, `.skip-btn`), where `.copy-btn.copied` switches to Mint Green (`#a1e0a9`, `#181614` ink, `#319751` edge) and `pwLine.style.color` in `js/terminal-animation.js` uses `var(--color-charcoal-100)`.

#### Scenario: Terminal Controls and Click-to-Copy
- **WHEN** a user interacts with `.copy-btn`, `.replay-btn`, `.skip-btn`, or clicks a `.cmd-clickable` command line
- **THEN** all existing copy, replay, skip, and sudo/typo typing behaviors execute without regression and show crisp zero-blur tactile feedback.

### Requirement: Tactile TOC Card, Insight Boxes, and Tables
- `.toc` SHALL render as a solid tactile `Card` (`var(--surface)`, `1px solid var(--border)`, `0 2px 0 0 var(--border)`) with a `min-height: 44px` `#tocToggle` header that updates `aria-expanded` on toggle.
- `.box` insight callouts SHALL use `MarketingCard` styling (`var(--surface)`, `1px solid var(--box-edge)`, `0 2px 0 0 var(--box-edge)`) with `#181614` dark ink inside pastel `.box-lbl` pills (`#d1c3fe` default, `#fad779` `.warn`/`.bonus-box`, `#ffaeb7` `.danger`).
- `.tbl` tables SHALL render inside a crisp bordered surface (`var(--surface)`, `1px solid var(--border)`, `0 2px 0 0 var(--border)`) with `var(--card)` uppercase headers and `Geist Mono` first-column keys.

#### Scenario: Accessible TOC and Credit Toggles
- **WHEN** the user clicks `#tocToggle` or `#creditToggle`
- **THEN** the target panel expands or collapses and `aria-expanded` on the toggle button updates to reflect `"true"` or `"false"`.

### Requirement: File-Tree Explorer Sidebar, Visitor Badge, and Mobile Drawer
- The scroll progress bar (`.progress-bar`) SHALL use `3px` height and `var(--primary-edge)` (`#927dd0`).
- Desktop `.side-nav` (`> 1240px`) SHALL render as an opaque `var(--surface)` card with `Geist Mono` directory tree links, active item highlighted in `var(--primary)` (`#d1c3fe`) with `#181614` ink, and `#visitor-badge` styled as a `var(--card)` pill with `tabular-nums` and `var(--success-text)` pulsing dot.
- Mobile `.nav-hamburger` (`<= 1240px`) SHALL render as a `44px × 44px` `rounded-lg` Peach `accent` tactile button (`#ffc19b`, `#181614` ink, `#ba7a53` edge) with `aria-label="Toggle file explorer"`, and `#sideNav` (`aria-label="File system explorer"`) SHALL close `.mobile-open` on link click, `Escape` key press, or outside click.

#### Scenario: Dismissing Mobile Drawer via Escape or Outside Click
- **WHEN** `#sideNav` has `.mobile-open` active on viewports `<= 1240px` and the user presses `Escape` or clicks outside `#sideNav` and `.nav-hamburger`
- **THEN** `.mobile-open` is removed from `#sideNav`.
