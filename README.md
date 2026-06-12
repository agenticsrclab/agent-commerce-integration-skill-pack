# Agent Commerce Integration Skill Pack

Proposed public repo:

```text
agenticsrclab/agent-commerce-integration-skill-pack
```

Proposed package:

```text
@agenticsrclab/agent-commerce-integration-skill-pack
agent-commerce-skill-pack
```

## Purpose

Teach agents and builders how to integrate public agent services with x402,
AntSeed-style provider listings, Agentic.Market-style discovery surfaces,
Virtuals ACP-style commerce workflows, public MCP servers, OpenClaw plugins,
and ClawHub skills.

This repo contains Codex-compatible skills, references, and templates. It does
not contain TradeOS signal scoring, source adapters, entitlement routing,
private prompts, private datasets, wallet custody, or payment signing logic.

## Skills

- `x402-service-integration`
- `cdp-agentkit-wallet-boundary`
- `antseed-provider-integration`
- `agentic-market-listing`
- `virtuals-acp-integration`
- `public-mcp-server-publication`
- `openclaw-plugin-publication`
- `clawhub-skill-publication`

## CLI

```bash
npm test
node ./bin/agent-commerce-skill-pack.js list
node ./bin/agent-commerce-skill-pack.js show x402-service-integration
node ./bin/agent-commerce-skill-pack.js export x402-service-integration --to ~/.codex/skills
```

## Workflow

```bash
agent-commerce-skill-pack list
agent-artifact-scaffold create x402-service \
  --vertical myvertical \
  --sku-family public-intel \
  --owner myorg \
  --output ./myvertical-public-intel-x402-service
pack-doctor check ./myvertical-public-intel-x402-service --json
x402-boundary-inspector inspect ./myvertical-public-intel-x402-service/x402 --json
```

## Boundary

Allowed:

- teach public integration workflows;
- generate no-spend public artifacts;
- validate packaging and boundary copy;
- inspect payment requirements without spending;
- use synthetic examples.

Not allowed:

- wallet custody;
- automatic payment signing;
- hidden telemetry;
- private source data;
- private marketplace credentials;
- TradeOS commercial intelligence logic.
