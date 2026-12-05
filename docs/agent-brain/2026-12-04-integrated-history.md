# 2026-12-04 — integrated development history, first checkpoint

## What changed

Added a Korean, English and Japanese history in one Markdown file, an evidence-ID parser, generated TSX article, a standalone Vite/React entry and an isolated build command. The article reuses the editor palette (#fbfaf7, #71354d, #30252d), responsive spacing and visible focus. It lives outside the editing and export runtime; no Electron or product feature code is changed. The separate build avoids altering desktop packaging. The source snapshot is 699f6b878674022e1fff1b21fd36f1bc24a6af0b.

## Decisions and evidence

The source shows the same page renderer used by canvas and export, a constrained layout model, keyboard alternatives to dragging, pending text flush before export and scoped accessibility feedback. The narrative distinguishes code observation from design inference. Historical delivery documentation is not a new build or usability test. Commit listing is not full semantic review.

## Reproduction

Use the repository's existing lockfile with Node >=22.12.0. Run npm ci; npm run history:generate; npm run history:check; npm run history:build. Open docs/history/dist/index.html via a local static server; language links use ?lang=ko, ?lang=en and ?lang=ja. Edit history.md rather than generated TSX. The normal app build is unchanged; a separate history build target runs generation before Vite. No new dependencies or workflows.

## Validation boundary

Full checkout failed in the authoring environment: git clone --no-checkout https://github.com/hslcrb/reisian.git /tmp/p19-reisian returned exit 128, fatal: unable to access 'https://github.com/hslcrb/reisian.git/': Could not resolve host: github.com. A connector read is not a checkout. No full product, Electron, visual or production PASS is asserted. Actual generator checks and pending work are documented separately. The user-facing history avoids private coordination context. Do not merge this draft before review.

## Actual follow-up verification (isolated source mirror)

Copied the published generator, tests, Markdown, package.json, Vite config and entry into a local partial source mirror; all corresponding Git blob hashes matched the published objects. Node v22.16.0. No original full checkout or dependencies.

- `npm run history:check`: exit 0, all four Node tests passed (language/evidence parity, deterministic TSX, single-language edit isolation, missing locale/unsafe link/raw HTML rejection).
- `node scripts/generate-history.mjs`: exit 0, generated TSX blob f8a5dbf33844d98b656fa642e229e86852615797 matched the published object. Source Markdown blob d34b98b3ed8210d1a20c9566d99e59a467fb6c6b.
- Intentional stale source edit: `node scripts/generate-history.mjs --check` exit 1, `Error: Stale generated history`; regeneration exit 0, changed TSX blob e37664a62a2c5af2330b87829176038a80fd470c. Restored source and regenerated original TSX blob; final freshness check exit 0. No temporary edits published.
- `npm run history:build`: generation succeeded, Vite stage failed exit 127, `sh: 1: vite: not found`. Dependencies unavailable in this partial mirror.
- Global TypeScript 5.8.3 `transpileModule` syntax-only transpilation of main.tsx, history.generated.tsx and vite.config.ts: zero diagnostics, exit 0. This is not project typecheck or bundling.

Draft product PR: https://github.com/hslcrb/reisian/pull/8. Full Vite build, real browser and accessibility inspection, original product tests and all-parent historical research still pending. No deployment or merge performed.
