---
name: agent-commerce-integration-skill-pack
description: Use this skill when selecting, exporting, or applying agent commerce integration skills for x402, MCP, OpenClaw, ClawHub, AntSeed-style listings, Agentic.Market-style discovery, CDP/AgentKit wallet boundaries, or Virtuals ACP-style workflows.
---

# Agent Commerce Integration Skill Pack

Use this skill pack to choose an integration skill, export it into an agent's
skills directory, and run the scaffold -> validate -> inspect workflow.

## Workflow

```bash
agent-commerce-skill-pack list
agent-commerce-skill-pack show x402-service-integration
agent-commerce-skill-pack export x402-service-integration --to ~/.codex/skills
agent-artifact-scaffold create x402-service --vertical <vertical> --sku-family <sku-family> --owner <owner>
pack-doctor check ./<artifact-repo> --json
x402-boundary-inspector inspect ./<artifact-repo>/x402 --json
```

## Boundaries

- Do not custody wallet keys.
- Do not automatically sign payments.
- Do not add hidden telemetry.
- Do not expose private source data.
- Do not include TradeOS commercial intelligence logic.
