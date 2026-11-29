# Behance Import Folder (`/content/behance/`)

Because Behance blocks automated HTTP scraping, external assets were **not** guessed or fabricated.

Drop your exported Behance material into this folder, then update `src/data/content.ts` and `STYLE-NOTES.md`:

1. **Images (`content/behance/images/` and mirrored to `public/behance/` for static serving):**
   - `nd1-cover.webp` (or `.png` / `.jpg`) — Hero & blurred backdrop source for the ND1 case study
   - `nd1-01-mark.webp`, `nd1-02-system.webp`, `nd1-03-mockup.webp` — Individual crisp deliverables shown inside glass frames
   - Additional graphic design projects (`map-cover.webp`, etc.)
2. **Raw Case Study Text (`content/behance/case-studies.template.json`):**
   - Paste exact title, hook, description, tools, year, and client/collaborator credits from each Behance project.
3. **Profile Bio (`content/behance/bio.template.md`):**
   - Paste your exact Behance "About Me" bio, location line, and any social handles.

After dropping files in `public/behance/`, update the `coverImage`, `deliverables`, `palette`, and copy fields in `src/data/content.ts` and sample your dominant hex values into `src/styles/tokens.css`.
