---
name: x402-service-integration
description: Use this skill when building, reviewing, or publishing an x402-style paid HTTP service with no-spend discovery, listing, sample, plan, and unpaid challenge flows.
---

# x402 Service Integration

Use this skill to create or review an x402-style service without adding wallet
custody, automatic payment signing, or TradeOS-specific paid logic.

## Workflow

1. Verify current official x402 documentation before final publish.
2. Scaffold the repo:

```bash
agent-artifact-scaffold create x402-service \
  --vertical <vertical-slug> \
  --sku-family <sku-family> \
  --owner <github-owner> \
  --output ./<repo-name>
```

3. Ensure the service exposes no-spend resources:

- `.well-known/x402.json`
- listing JSON
- synthetic sample JSON
- unpaid challenge JSON or endpoint
- dry-run plan output

4. Gate paid execution:

- require explicit caller authorization;
- require caller-provided payment or entitlement proof;
- do not custody wallet keys;
- do not sign payments silently.

5. Validate:

```bash
pack-doctor check ./<repo-name> --json
x402-boundary-inspector inspect ./<repo-name>/x402 --json
```

## Required Boundary Copy

Public docs must state:

- discovery, listing, sample, and plan flows are no-spend;
- paid execution requires explicit caller authorization;
- the tool does not custody wallet keys;
- the tool does not automatically sign payments;
- listing presence is not proof of buyers, revenue, settlement, delivery, or
  quality.

## Reference Files

Read these only when needed:

- `references/safety-boundaries.md`
- `references/payment-custody-boundary.md`
- `references/marketplace-claim-policy.md`
- `references/official-docs.md`
