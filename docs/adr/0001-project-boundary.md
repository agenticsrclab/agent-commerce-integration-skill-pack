# ADR-0001: Project Boundary

Date: 2026-06-12

Status: Proposed

## Context

Agent commerce integrations span x402, MCP, OpenClaw, ClawHub, provider
markets, discovery catalogs, and agent-to-agent commerce workflows. Builders
need procedural guidance that agents can follow without exposing private
commercial logic.

## Decision

Build `agent-commerce-integration-skill-pack` as a free skill pack plus CLI that
lists, shows, and exports integration skills.

The project teaches public integration workflows. It does not sign payments,
custody wallets, publish marketplace artifacts, or include TradeOS private
logic.

## Public Interfaces

- CLI: `agent-commerce-skill-pack list`
- CLI: `agent-commerce-skill-pack show <skill>`
- CLI: `agent-commerce-skill-pack export <skill> --to <skills-dir>`
- Codex-compatible `skills/*/SKILL.md` files

## Boundaries

Allowed:

- public documentation references;
- no-spend integration workflows;
- synthetic examples;
- scaffolder/validator/inspector handoff instructions.

Not allowed:

- private marketplace credentials;
- wallet custody;
- automatic payment signing;
- TradeOS signal scoring, source weighting, or entitlement routing;
- real customer data.

## Consequences

The skill pack makes the open-source tooling easier for agents to apply while
preserving the commercial TradeOS core.
