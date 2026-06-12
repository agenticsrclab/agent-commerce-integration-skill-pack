---
name: public-mcp-server-publication
description: Use this skill when creating or reviewing a public MCP server package for agent discovery, installation, and registry publication.
---

# Public MCP Server Publication

Use this skill to create or review a public MCP server package. Keep the public
server safe by default and avoid private TradeOS implementation details.

## Workflow

1. Verify current official MCP registry and server publication documentation.
2. Scaffold:

```bash
agent-artifact-scaffold create mcp-server \
  --vertical <vertical-slug> \
  --sku-family <sku-family> \
  --owner <github-owner> \
  --output ./<repo-name>
```

3. Define tool classes:

- list services: no-spend;
- get listing: no-spend;
- get sample: no-spend;
- plan call: no-spend;
- call service: explicit paid authorization only, if included.

4. Document transport, tool schemas, install command, and source provenance.
5. Validate:

```bash
pack-doctor check ./<repo-name> --json
```

## Do Not Add

- private tokens in examples;
- tools that spend or write by default;
- private source payloads;
- unsupported marketplace claims;
- hidden telemetry.

## Reference Files

- `references/safety-boundaries.md`
- `references/public-private-boundary.md`
- `references/official-docs.md`
