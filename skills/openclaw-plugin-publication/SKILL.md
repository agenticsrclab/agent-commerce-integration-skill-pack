---
name: openclaw-plugin-publication
description: Use this skill when building, validating, or publishing an OpenClaw plugin repo for a public agent-commerce service.
---

# OpenClaw Plugin Publication

Use this skill to prepare a public OpenClaw plugin repo.

## Workflow

1. Verify current OpenClaw package and plugin publication docs.
2. Scaffold:

```bash
agent-artifact-scaffold create openclaw-plugin \
  --vertical <vertical-slug> \
  --sku-family <sku-family> \
  --owner <github-owner> \
  --output ./<repo-name>
```

3. Confirm tool surface:

- list services;
- get listing;
- get sample;
- plan call;
- call service only with explicit authorization.

4. Confirm `openclaw.plugin.json` includes:

- stable plugin name;
- version;
- tool list;
- custody/signing boundary;
- paid authorization gate.

5. Validate:

```bash
pack-doctor check ./<repo-name> --json
```

## Do Not Add

- private TradeOS API calls;
- wallet custody;
- automatic signing;
- private prompts;
- real customer examples.

## Reference Files

- `references/safety-boundaries.md`
- `references/public-private-boundary.md`
- `references/payment-custody-boundary.md`
- `references/official-docs.md`
