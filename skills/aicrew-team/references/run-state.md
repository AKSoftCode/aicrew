# Run state

Keep a short run record in the project's existing AICrew session state when available. Otherwise keep it in the active session and include it in the handoff. Include the original goal, acceptance criteria, base revision, and the work items below.

| Item | Depends on | Owner and paths | Status | Artifact or evidence |
| --- | --- | --- | --- | --- |
| Contract | — | Designer, read-only | verified | Contract reviewed against existing callers |
| Implementation | Contract | Builder, assigned paths | active | Assigned worktree |
| Integration checks | Implementation | Verifier, read-only | pending | Planned commands and expected outcomes |

Use pending, active, blocked, or verified. Start a dependent item after its prerequisites are verified. Record why a step is blocked and which later items it blocks. Capture changed paths, the last command and exit status, and the next action at a handoff.

When requirements change, record which acceptance criteria remain active and which were superseded. Update affected work items and check any surviving worker output against the revised criteria before integrating.

On resume, reconcile the record with the current revision, worktree diff, and any surviving worker outputs before restarting. Rerun checks for changed inputs. A worker's completion is evidence for its assigned step. The lead verifies the integrated result before reporting completion.
