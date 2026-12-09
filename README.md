# IIMB BBA (DBE) Term 1 — Sleek Editorial Study Portal (v2)

A minimalist, scrollytelling study website crafted for zero-background learners, featuring dedicated subject reading rooms, a `scroll-ux.css` choreography engine, a `⌘K` Command Palette, 40 verified NotebookLM masterlinks, and 22 standalone cited source files.

## Architecture
- `index.html` — Uncluttered scrollytelling landing atlas (horizontal scroll-snap deck, sticky stacked roadmap, sticky split-screen chapters).
- `style.css` — Obsidian Dark Luxury + Warm Editorial Paper design system (`Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`).
- `scroll-ux.css` — Dedicated scrolling UI/UX CSS (native CSS scroll-driven progress bar, staggered blur-to-sharp reveals, sticky split-screen, scroll-snap deck, floating glass dock).
- `main.js` — Scroll observer, ambient glow shifting, `⌘K` Command Palette, shared `localStorage` module progress tracker, and interactive quizzes.
- `subjects/*.html` — 7 distraction-free subject reading rooms.
- `sources/*.html` — 22 standalone cited source redirect pages + archive index.
- `hostinger-guide.html` — GitHub + Hostinger deployment playbook.
