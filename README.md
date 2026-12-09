# IIMB BBA (DBE) Term 1 — Study Portal (`dbe-exams`)

Live Repository: `https://github.com/astitva-tripathi/dbe-exams`

A distraction-free editorial study portal for IIM Bangalore BBA (DBE) Term 1 learners featuring 7 dedicated subject reading rooms, 40 NotebookLM masterlinks, 22 cited source reference pages, a `⌘K` Command Palette, and a **36-file Direct Downloads Vault**.

## Project Structure
- `index.html` — Editorial scrollytelling landing atlas
- `downloads.html` — Filterable 36-file direct Downloads Vault (PDF, DOCX, JPG)
- `style.css` & `scroll-ux.css` — Obsidian & Warm Paper design system + scroll choreography
- `main.js` — Scroll reveals, `⌘K` search (includes all 36 files), module progress tracker, quizzes & download filters
- `subjects/*.html` — 7 dedicated subject reading studios (with embedded subject-specific download sections)
- `sources/*.html` — 22 standalone cited source pages (with direct download buttons) + archive index
- `downloads/` — Organized folder tree (`general/`, `fsbp/`, `bse/`, `mf/`, `eie/`, `cm/`, `fbc/`) where all 36 downloadable study files live (see `downloads/README.md` for exact filenames)
- `.htaccess` — Hostinger HTTPS redirect, MIME types, GZIP & caching
