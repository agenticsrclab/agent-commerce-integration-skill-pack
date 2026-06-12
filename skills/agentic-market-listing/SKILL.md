---
name: agentic-market-listing
description: Use this skill when preparing an Agentic.Market-style discovery listing for an x402 or agent-commerce service.
---

# Agentic.Market Listing

Use this skill to prepare a discovery listing for an x402 or agent-commerce
service. The listing proves discoverability only.

## Workflow

1. Verify current official Agentic.Market listing requirements.
2. Generate a listing pack:

```bash
agent-artifact-scaffold create marketplace-listing-pack \
  --vertical <vertical-slug> \
  --sku-family <sku-family> \
  --owner <github-owner> \
  --output ./<repo-name>
```

3. Include public source provenance:

- GitHub owner/repo;
- source commit;
- package name;
- service ID;
- listing URL;
- sample URL;
- payment challenge or x402 manifest.

4. Add claim boundary:

```text
Discovery listing is not proof of buyers, revenue, settlement, delivery, or quality.
```

5. Validate before publication:

```bash
pack-doctor check ./<repo-name> --json
x402-boundary-inspector inspect ./<repo-name>/x402 --json
```

## Do Not Add

- unsupported "verified", "trusted", "official", "buyers", or "revenue" claims;
- private keys;
- paid payloads;
- hidden redirects into paid execution.

## Reference Files

- `references/marketplace-claim-policy.md`
- `references/public-private-boundary.md`
- `references/official-docs.md`
