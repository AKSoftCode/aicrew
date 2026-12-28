# Agent harness research and evaluation

Reviewed on 2026-12-28. The arXiv search covered recent title matches for coding agents and agent harnesses. The December results below are preprints. Their reported results are evidence from their own setups.

| Design choice | Evidence |
| --- | --- |
| Default to a single loop for tightly coupled work. Delegate independent outputs with a lead who verifies and integrates them. | [Towards a Science of Scaling Agent Systems](https://arxiv.org/abs/2512.08296) reports that coordination effects depend on task structure and that independent errors propagate more without centralized verification. [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657) identifies design, inter-agent alignment, and verification failures across seven frameworks. |
| Represent real dependencies and handoffs explicitly. Persist a compact checkpoint for interrupted work. | [LangGraph](https://github.com/langchain-ai/langgraph) documents durable workflows and resuming from checkpoints. AICrew uses a host-managed workflow whose state is recorded in the run record. |
| Start with a short role brief and read supporting context on demand. | [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988) reports higher average inference cost and no general improvement from the context files it evaluated. [Agent Skills](https://agentskills.io/specification) specifies progressive disclosure. |
| Verify integrated behavior with executable checks and preserve the original fix during regression repair. | [OpenAI's harness engineering report](https://openai.com/index/harness-engineering/) describes making behavior observable and enforcing architecture mechanically. [Anthropic's harness design report](https://www.anthropic.com/engineering/harness-design-long-running-apps) discusses evaluation for longer coding work. [Patch-Conditioned Regression Recovery](https://arxiv.org/abs/2612.41320) examines cases where an edit fixes the target behavior and introduces a separate regression. |
| Give the team only authorized paths and capabilities. Verify observed effects as well as task completion. | [DiffScope](https://arxiv.org/abs/2612.39844) compares harness configurations with a fixed model using observed system effects. [The Harness](https://arxiv.org/abs/2612.39739) uses deterministic checks and bounded skills in GUI and robotics tasks. |
| Keep old session records scoped to concrete resume or diagnosis needs. | [Memory in the Last Place](https://arxiv.org/abs/2612.41406) finds that retrieved records can harm passes and studies bounded use in a small offline code-repair setting. |

## Compare the team workflow to a single agent

1. Choose a fixed task set with scoped edits, tightly coupled repairs, and projects with independent implementation or verification work. Include regression recovery cases and explicit file scope. Use fresh checkouts and private acceptance checks. For longer public tasks, see [SWE-Bench Pro](https://arxiv.org/abs/2509.16941).
2. Run both variants with the same model, host, permissions, tools, time budget, and task inputs. Use the standalone AICrew Harness for the single-agent variant and AICrew Team for the adaptive variant. Record the route taken and repeat close comparisons.
3. Score final repository effects with checks for both the requested change and preserved behavior. Log all model usage across the lead and workers, including failed attempts. Compare solved tasks, out-of-scope effects, tokens per solved task, cost, and elapsed time. Report missing usage telemetry explicitly.
4. Adopt a route for a task category when the paired results justify it. AICrew's legacy benchmark models illustrative savings from assumptions. It cannot establish these outcomes.
