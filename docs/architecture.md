# Takt architecture

Takt decides which task to offer next. The agent implements and verifies one task. The ledger records what happened. The companion pi-tl extension owns the board, human questions, agent tools and single-task workflows. Takt does not import pi-tl source or start a second board.

## Current code

`src/index.ts` is the composition root. `/takt` reads a snapshot through a narrow read-only port. There is no session listener, background process or execution queue.

| Layer | Responsibility | Allowed project imports |
| --- | --- | --- |
| `src/domain/` | Task ordering and other pure policies | Domain |
| `src/application/` | Preview use case and read port | Domain, application |
| `src/infrastructure/` | SDK adapter and storage errors | Domain, application, infrastructure |
| `src/pi/` | Command registration and presentation | Domain, application, Pi |

`npm run arch` checks imports, including type-only imports. Keep the ledger SDK in `src/infrastructure/sdk-adapter.ts`. Do not assume the SDK's `ready()` is identical to the board's Ready section: expired claims must be excluded.

## Proposed execution design (not shipped)

- **Plan:** select tasks individually and offer a checkbox to include newly ready work. Respect explicit exclusions. Confirmation is the boundary before any claim.
- **Schedule:** before each dispatch, re-read the ledger and recalculate eligibility and ordering for unstarted tasks. Defer a newly blocked task; do not pull in an unapproved prerequisite. Stop once no eligible work remains.
- **Dispatch:** one task at a time. Require the companion's ledger tools before execution. Recheck the claim before editing; a rejected claim must not start work. Do not confuse unrelated Pi activity with a runner-owned request.
- **Verify:** the agent fixes failed checks and retries. If a decision is needed, record the question and let independent work continue. Only verified work may be marked done. Pause on an ambiguous outcome rather than silently advancing.
- **Context:** observe `agent_settled`, not just `agent_end`. Check ledger outcomes before advancing. If compaction is enabled and needed, wait for completion before dispatching again. Keep the plan outside the model's conversation summary.
- **Control:** provide progress, pause, stop and a final report. Persist session-scoped run state separately from `.tl/`; reconcile against the ledger and require explicit resume after interruption.
- **Integration:** validate the standalone workflow first. Add optional board entry and progress through a small versioned Pi event contract, not shared internal modules. Keep pi-tl usable without Takt.

Before enabling mutations, test lock behavior in the actual Pi runtime as well as Node. The SDK's fallback lock does not exclude native CLI writers. Avoid parallel execution, automatic commits and a separate daemon in the first iteration.
