# Project entry point

pi-takt is a Pi extension for dependency-aware execution of Task Ledger tasks. See @docs/architecture.md.

- Follow BDD: see @docs/gherkin-guidelines.md. Run `npm run verify` before handoff.
- Keep the runner separate from pi-tl. Never import sibling checkout files or register duplicate ledger tools.
- Use temporary ledgers in tests. Never start real agent work or use a developer's ledger in verification.

## sub agents

- Delegate independent, bounded tasks to subagents when doing so is likely to improve speed or quality or saves tokens (by narrowing context).
- Avoid delegation when coordination overhead would outweigh the benefit.
- Use the least costly model and thinking level adequate for each task.
- For substantial or high-risk changes, request an independent review. Prefer a different model when available, and use a more capable reviewer when the risk or complexity warrants it. Skip separate review for trivial changes.