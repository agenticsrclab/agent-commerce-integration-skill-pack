---
name: clawhub-skill-publication
description: Use this skill when creating, validating, or publishing a ClawHub skill package for a public agent-commerce service.
---

# ClawHub Skill Publication

Use this skill to prepare a public ClawHub skill repo.

## Workflow

1. Verify current ClawHub skill package and publication docs.
2. Scaffold:

```bash
agent-artifact-scaffold create clawhub-skill \
  --vertical <vertical-slug> \
  --sku-family <sku-family> \
  --owner <github-owner> \
  --output ./<repo-name>
```

3. Keep `SKILL.md` concise:

- describe when the skill should trigger;
- list no-spend workflow steps;
- document paid execution gate;
- point to references only when needed.

4. Validate:

```bash
pack-doctor check ./<repo-name> --json
```

## Do Not Add

- private source adapters;
- production prompts;
- API tokens;
- wallet keys;
- hidden paid execution;
- unsupported marketplace claims.

## Reference Files

- `references/safety-boundaries.md`
- `references/public-private-boundary.md`
- `references/marketplace-claim-policy.md`
- `references/official-docs.md`
