# Project Structure

Personal portfolio built with SvelteKit (Svelte 5 runes), prerendered to static HTML and deployed to
GitHub Pages (`.github/workflows/static.yml` uploads `me/build/`, so run `npm run build` before pushing).

## Pages

- `/` (`src/routes/+page.svelte`): hero, selected work (projects that have a `figure`), index of all
  projects with a filter, papers, about + skills, contact.
- `/projects/[id]` (`src/routes/projects/[id]/`): one page per project, prerendered from `entries()`.
  Article layout with a sticky margin column (role, dates, stack, papers) and previous/next links.
- `src/routes/+layout.svelte`: sticky header with section links.

## Design

- Five colors (`src/routes/layout.css`): paper `--paper`, ink `--ink`/`--ink-2`/`--ink-3`, deep green
  `--green`, moss `--moss`, brass `--brass`/`--brass-ink`.
- One typeface: Newsreader (variable weight + optical size), bundled from `src/lib/assets/fonts/` (SIL OFL).
  Old-style numerals in text, lining numerals for metrics, italic for labels and captions.
- Signature details: the brass heartbeat line in the hero (drawn once), and code-drawn figures
  (`src/lib/components/Figure.svelte`) captioned "Fig. n" like a paper.
- Shared classes: `.wrap`, `.label` (italic section label with rule), `.link`, `.btn`, `.btn.primary`, `.chip`.

## Data (`src/lib/data/`)

- `projects.ts`: `Project[]` (schema in `src/lib/types/index.ts`). Order = order on the site.
  - `figure: { kind, caption }` puts a project in "Selected work" with that drawing.
    To add a new drawing, add a `kind` and its SVG block in `Figure.svelte`.
  - `metrics` (first two shown on home), `pipeline` ("How it works"), `highlights` ("What came of it"),
    `longDesc` ("The full story", paragraphs split on blank lines), `note` (caveat), `links`.
  - `images?: { src, caption }[]` is in the schema for real screenshots in `static/projects/{id}/` (not rendered yet).
- `publications.ts`: papers; `projectId` links a paper to a project page.
- `skills.ts`: skill groups (`core: true` = bold) and spoken languages.
- `meta.ts`: area labels and contact info.

Content source: `bishoy_projects.md` (private). Mayo work is public only as aggregate numbers;
Phase 2 of phenotyping is always labeled exploratory.
