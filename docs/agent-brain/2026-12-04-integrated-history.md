# 2026-12-04 — integrated development history, first checkpoint

## What changed

Added a Korean, English and Japanese history in one Markdown file, an evidence-ID parser, generated TSX article, a standalone Vite/React entry and an isolated build command. The article reuses the editor palette (#fbfaf7, #71354d, #30252d), responsive spacing and visible focus. It lives outside the editing and export runtime; no Electron or product feature code is changed. The separate build avoids altering desktop packaging. The source snapshot is 699f6b878674022e1fff1b21fd36f1bc24a6af0b.

## Decisions and evidence

The source shows the same page renderer used by canvas and export, a constrained layout model, keyboard alternatives to dragging, pending text flush before export and scoped accessibility feedback. The narrative distinguishes code observation from design inference. Historical delivery documentation is not a new build or usability test. Commit listing is not full semantic review.

## Reproduction

Use the repository's existing lockfile with Node >=22.12.0. Run npm ci; npm run history:generate; npm run history:check; npm run history:build. Open docs/history/dist/index.html via a local static server; language links use ?lang=ko, ?lang=en and ?lang=ja. Edit history.md rather than generated TSX. The normal app build is unchanged; a separate history build target runs generation before Vite. No new dependencies or workflows.

## Validation boundary

Full checkout failed in the authoring environment: git clone --no-checkout https://github.com/hslcrb/reisian.git /tmp/p19-reisian returned exit 128, fatal: unable to access 'https://github.com/hslcrb/reisian.git/': Could not resolve host: github.com. A connector read is not a checkout. No full product, Electron, visual or production PASS is asserted. Actual generator checks and pending work are documented separately. The user-facing history avoids private coordination context. Do not merge this draft before review.
