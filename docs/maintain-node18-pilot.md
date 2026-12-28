# Maintain pilot: restore Node 18.0 compatibility

This worked example uses AICrew's own release process. It records one proposed change, matched checks, and a release decision.

## Candidate

- **Baseline:** AICrew commit `80679a8`.
- **Candidate:** AICrew release `v0.1.1`.
- **Requirement:** The documented Node 18.0 minimum applies to the CLI, installer tests, and release build.
- **Source evidence:** Node added [`util.parseArgs` in 18.3.0](https://nodejs.org/docs/latest-v18.x/api/util.html#utilparseargsconfig) and [test context cleanup hooks in 18.13.0](https://nodejs.org/docs/latest-v18.x/api/test.html#contextafterfn-options). The previous release tooling used both.
- **Proposed fix:** Parse the existing release flags with Node 18.0 APIs and clean test directories with `finally`. Keep the same installer assertions and publishing options.

## Matched checks

Run these commands in a fresh checkout of each revision with the same Node 18.0.0 binary, npm 8.6.0, and ZIP tooling. Leave ClawHub flags out of the build.

| Check | Baseline | Candidate |
| --- | --- | --- |
| `node bin/aicrew.js --version` | Exit 0 | Exit 0 |
| `npm test` | Fails because `t.after` is unavailable | Six installer tests pass |
| `node scripts/publish-plugins.js --help` | Fails because `parseArgs` is unavailable | Exit 0 |
| `npm run release:plugins` | Cannot start the build | Produces three ZIPs that pass integrity checks |

## Decision

Ship the compatibility fix. It restores the documented minimum and preserves the existing release commands. For rollback, pin the previous source revision when comparing behavior and return to the last verified package on a compatible Node version. The old revision needs a newer Node release for the affected tooling.

This is a maintainer-led compatibility comparison. It measures command outcomes on a real issue. Model access did not produce a live paired run, so the pilot has no model quality or token result.
