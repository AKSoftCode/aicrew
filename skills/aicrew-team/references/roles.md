# Roles and handoffs

The lead selects only the roles the task needs. One agent can fill several roles sequentially. A reviewer in the same session gives a review pass with shared context.

| Role | Use when | Expected result |
| --- | --- | --- |
| Scout | A call chain, failure path, or affected surface is unclear | Verified paths, relevant behavior, and the smallest next inspection |
| Designer | A migration, compatibility promise, or interface decision constrains downstream work | Contract, compatibility requirements, and validation criteria |
| Builder | An implementation slice has explicit ownership and checks | Patch or commit reference, changed paths, and focused check results |
| Verifier | Acceptance needs a reproduction, integration check, or independent test run | Exact commands, exit status, and failed or untested criteria |
| Reviewer | A change affects shared behavior, data integrity, or permissions | Findings with file locations, reproduction evidence where available, and severity |

A brief includes the task and acceptance check, exact constraints, base revision and workspace, permitted scope, dependencies, expected output, and stop condition. A response reports status, artifact path or revision, commands and outcomes, and blockers. The lead investigates unresolved conflicts before merging dependent work.

For a migration, settle the data contract before implementation. Once agreed, a Builder can implement the migration while a Verifier designs compatibility checks without editing the same files. The lead integrates the patch and runs the migration tests together with the affected application checks.
