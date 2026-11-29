# Gate to Life

An open study journal for GATE CS & IT. Built while learning, shared as we go.

**Domain:** https://gatetolife.in · **Repository:** https://github.com/sreenandh/gatetolife

## Develop

Use Node 22.23.4 or newer and npm. Node 22.14 is too old for the installed Astro release. The `.node-version` file pins Node 24.22.3 for hosted builds.

On this Windows computer, open PowerShell in the project folder and run:

```powershell
cd C:\Users\sreen\Desktop\Gatetolife
.\dev.ps1
```

The launcher uses a compatible installed Node version, including the runtime bundled with Codex when available. Leave the terminal open, then visit `http://localhost:4321` in Edge. Edits in `src` appear automatically. Press **Ctrl+C** in the terminal to stop the server. If dependencies are missing, run `.\dev.ps1 install` first.

With a compatible Node installed normally, the usual commands also work:

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. `npm run validate` runs the tests, TypeScript/Astro checks, and a production build. `npm run preview` serves the resulting `dist` folder.

Astro handles the page files in `src/pages`: `index.astro` is the homepage, and `questions/index.astro` is the question bank. React components in `src/components` handle answer selection, timers, and saved progress. Question Markdown lives in `src/content/questions`. To check the production output locally, run `.\dev.ps1 build` followed by `.\dev.ps1 preview` (or `npm run build` and `npm run preview`). The generated `dist` folder is what Cloudflare hosts; visitors do not need Node or Astro.

## What's here

- Astro static pages, React study interactions, TypeScript, and custom CSS.
- Ten model questions with independently expanded explanations, per-option feedback, mathematical notation, code highlighting, and accessible tables.
- MCQ, MSQ, and numerical-answer support; timed sets, question flags, and timer recovery.
- Local attempts, bookmarks, notes, activity, and portable JSON backups.
- Light/dark themes, reduced-motion support, keyboard controls, and self-hosted fonts.
- No sign-in, hosted database, advertising, analytics, or AI API dependency. Lucide React is intentionally prohibited.

## Daily publishing

1. Add a Markdown file to `src/content/questions` using the format in `CONTRIBUTING.md`. Its filename is its stable public ID.
2. Add its ID to a collection in `src/lib/content.ts`. Keep the original question order for sourced sets.
3. Verify the question, answer, all distractors, assumptions, and worked solution. Increase `revision` when correcting existing material.
4. Run `npm run validate`; review the question on mobile and desktop in both themes.
5. Merge into `main`. GitHub Actions builds and, once configured, deploys to Cloudflare.

The first collection is dated 26 November 2026, when it was supplied. It is **not an official GATE paper**, and the source assigns no marks. Its results use correct-answer counts and accuracy. Do not invent official marks, years, or attribution.

## Cloudflare deployment

This is a static Workers Assets project. It does not need a Worker script, D1, R2, or paid runtime requests. All generated files are in `dist`.

### Deploy from your computer

```sh
npx wrangler login
npm run deploy
```

Wrangler prints the actual deployed address. A domain mentioned in these docs is a target, not proof it is deployed.

### Deploy from GitHub

In the existing repository, add Actions secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. Use an account-scoped token with Workers Scripts edit permission. Add repository variable `CLOUDFLARE_DEPLOY_ENABLED=true`. CI runs tests and builds on pull requests; deployment only runs for `main`, never for a pull request. GitHub stores the static build as a downloadable workflow artifact even before deployment is configured.

### Connect gatetolife.in

1. Add `gatetolife.in` as a Cloudflare Free zone and review/import all existing DNS records, including any MX/TXT email records.
2. At Hostinger, set the domain's nameservers to the exact pair shown for this Cloudflare zone. Leave the registrar at Hostinger.
3. After the zone is active and the Worker has deployed, open Workers & Pages → gatetolife → Settings → Domains & Routes → Add Custom Domain. Attach `gatetolife.in`.
4. Add proxied DNS for `www`, then a Cloudflare redirect rule matching `www.gatetolife.in` and redirecting to `https://gatetolife.in` while preserving the path and query string.
5. Verify HTTPS, root and deep links, the 404 page, theme persistence, and a timed submission on the real domain.

Custom-domain configuration is intentionally not hardcoded into Wrangler before the zone is active. This avoids deployment failure for contributors without access to the domain. Revert a bad content change with a Git revert and deploy; Cloudflare also retains deployment versions.

## Progress and backups

IndexedDB database `gate-to-life` holds one versioned progress record. Theme uses localStorage key `gtl-theme`. No progress leaves the browser unless the user exports it. Import validates the format, merges immutable attempt IDs, and uses last-edited dates for notes/bookmarks. Active timers are not started by importing a backup. The storage abstraction in `src/lib/store.ts` is the boundary for future account sync.

Progress is origin-specific. Moving from localhost or a preview address to the real domain requires export/import. A blocked storage API falls back to memory and displays a notice. Download a backup before leaving in that situation. Timed sets are learning tools; public static answers and a client-side clock do not provide proctored-exam security.

## Validation

Tests cover GATE scoring, numerical boundaries, absolute timer recovery, backup validation/merge, seed content, and the no-Lucide rule. Browser QA covers real answer selection, hints, solution reveal, retries, timers, notes/bookmarks, navigation, themes, and responsive layouts. The application deliberately avoids a service worker so daily content corrections are not held in an offline cache.

## License and sources

Original application code: MIT. Supplied question material remains attributed separately and is not relicensed by the application license. See `CONTENT_SOURCES.md` and `THIRD_PARTY_NOTICES.md` for content provenance and dependency notices.
