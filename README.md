<div align="center">

<img src="./assets/pad-paper-studio-banner.svg" alt="HandleVault Digital Pad Paper Studio Banner" width="100%" />

# HandleVault Digital Pad Paper Studio


**[Open Live View](https://handlevault-official.github.io/digital-pad-paper/)** — `handlevault-official.github.io/digital-pad-paper/`

</div>

A lightweight, 100% client-side web studio for digital pad papers from **Nursery to College**, built for fast typing, color-coded notes, school cut formats, and clean printing.

Part of the **HandleVault** ecosystem — mobile-first micro-tools with zero backend, zero login, and `localStorage` persistence.

## Features

- **Age & School Level Presets:** Tailored layouts for *Nursery–Kinder*, *Elementary / High School*, and *College / Board Review*.
- **Paper Colors (College & Review Ready):** Warm Cream, Crisp White, Classic Yellow Pad, Matcha Green, Red/Rose Tint, Sky Blue, and Soft Lavender.
- **Philippine Cut Formats:** Whole Sheet, 1/2 Crosswise, 1/2 Lengthwise, 1/4 Sheet, and 1/8 Sheet with clear size proportions and optional cut guides.
- **Paper Rulings & Modes:** Wide/nursery guides, grade-school and yellow/legal pad lines, math/grid paper, blank sheets, and numbered quiz/recitation lines.
- **Typing-First & Offline Friendly:** Direct typing and quick text copy/save powered by `localStorage`, plus `@media print` support for physical sheets.

## Printable Packs

Individual printable sheets are stored inside `printable-packs/` across all 7 studio colors and Philippine cut formats so users can download or print only the exact sheet they need:

### Whole Sheet (No Cut Guide)
- [`whole-sheet-yellow-pad.svg`](./printable-packs/whole-sheet-yellow-pad.svg) — Classic Yellow Pad lines
- [`whole-sheet-matcha-lines.svg`](./printable-packs/whole-sheet-matcha-lines.svg) — Matcha Green lined notes
- [`whole-sheet-crisp-white.svg`](./printable-packs/whole-sheet-crisp-white.svg) — Crisp White lined notes
- [`whole-sheet-warm-cream.svg`](./printable-packs/whole-sheet-warm-cream.svg) — Warm Cream lined notes

### Cut Sizes (With Cut Guide)
- [`half-crosswise-quiz-1-20.svg`](./printable-packs/half-crosswise-quiz-1-20.svg) — 1/2 crosswise numbered quiz sheet (1–20) in Warm Cream with cut guide
- [`half-lengthwise-notes.svg`](./printable-packs/half-lengthwise-notes.svg) — 1/2 lengthwise reviewer notes in Soft Lavender with cut guide
- [`fourth-sheet-quiz-1-10.svg`](./printable-packs/fourth-sheet-quiz-1-10.svg) — 1/4 sheet short quiz sheet (1–10) in Sky Blue with cut guide
- [`eighth-sheet-flash-notes.svg`](./printable-packs/eighth-sheet-flash-notes.svg) — 1/8 sheet recitation / flash slip in Red/Rose Tint with cut guide

Regenerate or add more sheets anytime using `node generate-printable-packs.js`.

## Tech Stack

- Single-page static `index.html` (HTML, CSS, vanilla JavaScript)
- `localStorage` for saving drafts and settings locally in the browser
- `DM Serif Display` and `DM Sans` (`tabular-nums`) typography
- Ready for static hosting such as GitHub Pages

## Support HandleVault

Free to use with optional **$1 Ko-fi** support or printable sheet packs as the HandleVault ecosystem grows.

## License

MIT License
