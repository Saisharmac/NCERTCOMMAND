# NCERT Command — UPSC Tracker

An Android-first, offline-capable Progressive Web App for tracking UPSC-relevant NCERT reading, revisions and chapter-wise personal notes.

## Features
- Local-first persistence with IndexedDB (no account, server or API key)
- Chapter checklist and study states: Not started, Currently reading, Completed
- Chapter-wise rich-text notes (bold, italic, ordered/unordered lists), PYQ references and keywords
- Debounced autosave for notes, PYQ references and keywords; flushes pending edits when the app is backgrounded or a chapter is changed
- Backup restore validates chapter IDs and merges without overwriting newer local edits
- Revision flag and revision counter
- Separate personal Reference Books shelf with add/edit/delete, author/publisher/edition metadata, UPSC paper mapping, reading status, notes and source links
- Reference book records stored locally in a separate IndexedDB object store and included in JSON backup/restore
- Subject/class/progress filters and global book/chapter search
- Dashboard with overall and subject-level progress
- JSON backup export and merge-based restore
- PWA manifest and versioned service worker for offline use after first successful load; new releases activate updated cached assets
- Mobile-first cosmic dark interface

## Run locally
A service worker requires HTTPS or localhost. From this folder run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. For Android, open the hosted HTTPS URL in Chrome, then use **⋮ → Add to Home screen** or **Install app**.

## GitHub Pages deployment
1. Create a new public repository, e.g. `ncert-command`.
2. Upload the contents of this folder to the repository root (not the parent folder).
3. In GitHub: **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
4. Open the published HTTPS URL on Android Chrome and install it.

The app is a static site; no build step or secrets are required.

## Data safety
Progress and notes are stored in the browser's IndexedDB for this site origin. They are not automatically synced between devices or browsers. Export JSON backups regularly. Clearing site data, uninstalling the browser or changing the hosting origin can make the local database unavailable.

## NCERT catalog and edition caveat
The included catalog is a UPSC-focused reading map, not a claim that every listed legacy textbook remains the current school edition. NCERT is transitioning to new textbooks in stages. Several Classes 6–10 entries are explicitly marked `LEGACY` or `VERIFY EDITION`; use them as supplementary UPSC reading and compare the exact title/contents with the NCERT official portal before study. The Class 11–12 titles are the established subject-specific references. Chapter titles are seeded from commonly used NCERT editions and must be cross-checked against the edition you download, particularly where rationalised contents differ.

Official references:
- NCERT textbook portal: https://ncert.nic.in/textbook.php
- NCERT textbook transition advisory (17 March 2026): https://www.ncert.nic.in/pdf/announcement/notices/Advisory_ncertbooks.pdf
- NCERT Geography syllabus: https://www.ncert.nic.in/pdf/syllabus/08HGPES%20%28XI-XII%29.pdf

## Current catalog coverage
- Current integrated Social Science books are included for Grade 6, Grade 7 Parts I–II, and Grade 8 Part I. The Grade 8 Part II entry is intentionally withheld pending confirmation of the latest NCERT reissue after its recall/revision notice.
- Current Curiosity Science books are included for Grades 6–8, and the new Grade 9 Exploration and Grade 10 Science books are included. Legacy selective Science chapters for Grades 7–8 remain labelled as supplements.
- The catalog is UPSC-focused: not every chapter in a school textbook is equally important, and selected books may be supplementary rather than primary reading.

## Current quality notes
- The catalog is a curated UPSC reading map, not a complete mirror of every current NCERT school textbook. Legacy titles are labelled as supplements and should be checked against the official NCERT portal.
- Notes and progress remain on the browser origin; use JSON backups before clearing site data or changing the hosting URL.

## Data model
`data.js` is the read-only NCERT catalog. `progress` records are keyed by stable chapter IDs in IndexedDB. User-created reference books are stored separately in the `references` object store. Backup JSON includes both chapter progress/notes and reference book records; older backups without a `references` array remain importable.


## UPSC chapter study briefs

The chapter reader includes original UPSC-oriented study briefs where content is available: high-yield points, links to GS syllabus themes and interdisciplinary connections, and Mains-style questions with model answers. The current populated batches cover all 14 chapters of Class 6 integrated Social Science, all 20 chapters of Class 7 integrated Social Science, all 7 chapters of Class 8 integrated Social Science Part I, and all 10 chapters of Class 11 Indian Constitution at Work (51 chapter guides total). Remaining chapters are staged for subsequent content batches. The `study-guides.js` file is cached for offline use. Official NCERT book links open NCERT's own portal; the app does not host or redistribute NCERT textbook PDFs because NCERT's terms prohibit third-party hosting or repackaging of its copyrighted books.
