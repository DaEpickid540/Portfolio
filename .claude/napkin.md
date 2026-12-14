# Napkin Runbook

## Curation Rules
- Re-prioritize on every read.
- Keep recurring, high-value notes only.
- Max 10 items per category.
- Each item includes date + "Do instead".

## Execution & Validation (Highest Priority)
1. **[2026-12-13] A push to main deploys the live site**
   Do instead: work on a branch, run `npm run build`, and push only when asked.
2. **[2026-12-13] `vite` missing on a fresh checkout**
   Do instead: run `npm ci` before `npm run build`.
3. **[2026-12-13] Live links drift between repos and Firebase sites**
   Do instead: curl every `live` URL and check the repo's `.firebaserc` hosting target before assigning it to a card.

## Domain Behavior Guardrails
1. **[2026-12-13] Only public repos get cards**
   Do instead: run `gh repo view DaEpickid540/<repo> --json visibility` before adding a card; private repos 404 for visitors.
2. **[2026-12-13] Project copy must come from the repo, not guesses**
   Do instead: pull descriptions from the project's README and code, and ask the user about personal facts (age, roles, hobbies).
3. **[2026-12-13] `ProjectCard` always renders `project.github`**
   Do instead: give every project a `github` URL (a Hugging Face URL shows a "Hugging Face" button).

## User Directives
1. **[2026-12-13] No AI writing tells in site copy**
   Do instead: no em dashes, no "not X, but Y" lines, no hype words; sentence-case labels.
2. **[2026-12-13] Keep the red BookWare accent and DM fonts**
   Do instead: polish within the existing palette; no glows, hover lifts, or `transition: all`.
