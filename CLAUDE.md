# CV project rules

- Commands: `npm run dev` for the live preview, `npm run pdf` to export the PDF to `out/`.
- The CV must stay on one A4 page. Check the PDF's page count after every content change.

## This repository is public

Everything committed here, including history, is visible to anyone. Before committing, check that every change is safe to publish:

- Employer-internal figures (traffic, adoption, latency, revenue) are relative or qualitative, never absolute. Example: "~30% of traffic", not a request count.
- No confidential information: unreleased products, internal-only tool names, customers or anything under NDA.
- No compensation, salary expectations, job applications, recruiter messages or job-search notes.
- No personal data beyond what the CV itself shows: no home address, date of birth or ID numbers.
- Private material stays in git-ignored places: `source/`, `REVIEW.md` and `out/`. Never remove them from `.gitignore`.
- If something sensitive was committed, rewrite history before pushing rather than adding a fix-up commit.
