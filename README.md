# Agent Commerce Integration Skill Pack

Codex-compatible skills that teach agents and builders how to integrate public
agent services with x402, CDP/AgentKit wallet boundaries, AntSeed-style provider
listings, Agentic.Market-style discovery, Virtuals ACP-style workflows, public
MCP servers, OpenClaw plugins, and ClawHub skills.

## Value Proposition

Most agent-commerce failures are process failures: unclear payment boundaries,
unsafe credential handling, missing public source provenance, unsupported
marketplace claims, and wrapper repos that do not explain how an agent should
discover, sample, plan, and execute a service.

This skill pack gives an AI coding agent a repeatable integration playbook. It
does not implement paid business logic. It teaches the agent what to build, what
to verify, and which companion tools to run.

## Who Should Use This

Use this repo if you are:

- publishing an x402-style paid HTTP service;
- preparing a public MCP server;
- packaging an OpenClaw plugin or ClawHub skill;
- preparing marketplace listing metadata;
- reviewing wallet/signing boundaries for CDP or AgentKit-style integrations;
- planning AntSeed-style, Agentic.Market-style, or Virtuals ACP-style
  distribution.

Do not use this repo as a marketplace credential manager, wallet signer, or
source of TradeOS private implementation logic.

## Current Status

Local release candidate implemented and E2E tested.

Public repo target:

```text
agenticsrclab/agent-commerce-integration-skill-pack
```

Package target:

```text
@agenticsrclab/agent-commerce-integration-skill-pack
```

The package has not been published from this local workspace yet. Use the local
source commands below until the public package exists.

## Install

From local source:

```bash
cd /Users/dtle/phoenix/non-profit-opensource/agent-commerce-integration-skill-pack
npm test
node ./bin/agent-commerce-skill-pack.js list
```

After npm publication:

```bash
npm install -g @agenticsrclab/agent-commerce-integration-skill-pack
agent-commerce-skill-pack list
```

## Quickstart

List available skills:

```bash
node ./bin/agent-commerce-skill-pack.js list
```

Show a skill:

```bash
node ./bin/agent-commerce-skill-pack.js show x402-service-integration
```

Export a skill into a Codex skills directory:

```bash
node ./bin/agent-commerce-skill-pack.js export x402-service-integration \
  --to ~/.codex/skills
```

The export command copies the selected `SKILL.md` plus shared reference files so
the skill is self-contained after installation.

## Available Skills

| Skill | Use When |
|---|---|
| `x402-service-integration` | Building or reviewing x402-style services with no-spend listing/sample/challenge flows. |
| `cdp-agentkit-wallet-boundary` | Planning CDP/AgentKit wallet, signer, payment-header, and custody boundaries. |
| `antseed-provider-integration` | Preparing AntSeed-style provider listings without exposing seller credentials or settlement keys. |
| `agentic-market-listing` | Preparing discovery metadata for Agentic.Market-style x402 listings. |
| `virtuals-acp-integration` | Planning ACP-style request, quote, authorization, delivery, and feedback flows. |
| `public-mcp-server-publication` | Creating or reviewing public MCP server packages. |
| `openclaw-plugin-publication` | Creating or reviewing OpenClaw plugin repos. |
| `clawhub-skill-publication` | Creating or reviewing ClawHub skill packages. |

## Command Reference

```bash
agent-commerce-skill-pack list
agent-commerce-skill-pack show <skill>
agent-commerce-skill-pack export <skill> --to <skills-dir> [--force]
```

Output is plain text for `list` and `show`, and JSON for `export`.

## Companion Workflow

Use this repo with the other P0 tools:

```bash
agent-commerce-skill-pack list
agent-artifact-scaffold create x402-service --vertical demo --sku-family public-intel --owner myorg
pack-doctor check ./demo-public-intel-x402-service --json
x402-boundary-inspector inspect ./demo-public-intel-x402-service/x402 --json
```

## Safety Boundary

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
- TradeOS signal scoring, source adapters, entitlement routing, private prompts,
  private datasets, or commercial intelligence logic.

## Development

```bash
npm test
node ./bin/agent-commerce-skill-pack.js list
node ./bin/agent-commerce-skill-pack.js show public-mcp-server-publication
```
