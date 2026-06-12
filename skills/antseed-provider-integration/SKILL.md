---
name: antseed-provider-integration
description: Use this skill when preparing an AntSeed-style provider listing or marketplace integration for an agent service while keeping credentials, settlement, and paid execution outside the public repo.
---

# AntSeed Provider Integration

Use this skill to prepare an AntSeed-style provider integration. Treat AntSeed
as a public provider/discovery surface unless official docs for the specific
account and publish path say otherwise.

## Workflow

1. Verify current official AntSeed documentation and account requirements.
2. Identify the public artifact type:

- x402 service;
- provider listing pack;
- MCP server;
- public SDK;
- OpenClaw or ClawHub wrapper.

3. Scaffold a neutral artifact:

```bash
agent-artifact-scaffold create marketplace-listing-pack \
  --vertical <vertical-slug> \
  --sku-family <sku-family> \
  --owner <github-owner> \
  --output ./<repo-name>
```

4. Keep marketplace credentials outside the repo.
5. Include no-spend listing and sample artifacts.
6. Document settlement and paid execution as external/caller-authorized flows.

## Public Listing Checklist

- service name and stable ID;
- repository URL and source commit;
- no-spend listing URL;
- no-spend sample URL;
- payment challenge or x402 manifest where applicable;
- supported networks/assets only if verified from official docs;
- claim boundary.

## Do Not Add

- seller credentials;
- private settlement keys;
- real customer payloads;
- private source adapters;
- claims that listing proves revenue or buyers.

## Validation

```bash
pack-doctor check ./<repo-name> --json
x402-boundary-inspector inspect ./<repo-name>/x402 --json
```

## Reference Files

- `references/safety-boundaries.md`
- `references/marketplace-claim-policy.md`
- `references/official-docs.md`
