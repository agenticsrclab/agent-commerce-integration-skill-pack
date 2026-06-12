---
name: virtuals-acp-integration
description: Use this skill when planning a Virtuals ACP-style agent commerce workflow with explicit request, quote, authorization, delivery, and outcome boundaries.
---

# Virtuals ACP Integration

Use this skill to plan an ACP-style agent commerce workflow. Keep the public
artifact focused on request/quote/authorization/delivery contracts, not private
business logic.

## Workflow

1. Verify current official Virtuals ACP documentation.
2. Model the commerce flow:

```text
request -> quote -> authorization -> execution -> delivery -> feedback
```

3. Separate no-spend and spend states:

- discovery: no-spend;
- capability listing: no-spend;
- quote: no-spend unless official docs require otherwise;
- authorization: explicit caller action;
- execution: gated;
- delivery: result plus limitations;
- feedback: reviewed before quality claims.

4. Generate a public artifact matching the transport:

```bash
agent-artifact-scaffold create mcp-server \
  --vertical <vertical-slug> \
  --sku-family <sku-family> \
  --owner <github-owner> \
  --output ./<repo-name>
```

5. Validate:

```bash
pack-doctor check ./<repo-name> --json
```

## Do Not Add

- autonomous spend by default;
- wallet custody;
- hidden settlement logic;
- private scoring or fulfillment logic;
- claims that raw feedback proves quality.

## Reference Files

- `references/safety-boundaries.md`
- `references/payment-custody-boundary.md`
- `references/marketplace-claim-policy.md`
- `references/official-docs.md`
