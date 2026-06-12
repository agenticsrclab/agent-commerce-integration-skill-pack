---
name: cdp-agentkit-wallet-boundary
description: Use this skill when planning Coinbase Developer Platform or AgentKit integrations that touch wallets, payment headers, signer boundaries, or x402 service calls.
---

# CDP AgentKit Wallet Boundary

Use this skill to plan wallet and signer boundaries for agent-commerce
integrations. This skill does not implement custody, signing, funding, or
payment submission.

## Workflow

1. Verify current official CDP and AgentKit documentation before implementation.
2. Classify every operation:

```text
read metadata: no-spend
list services: no-spend
fetch sample: no-spend
plan payment: no-spend
sign payment: caller-controlled only
submit paid call: explicit authorization only
```

3. Keep signer material outside public artifacts.
4. Use caller-provided payment proof or entitlement proof for paid execution.
5. Document which component owns each responsibility:

- agent wrapper;
- user wallet;
- payment facilitator;
- service provider;
- marketplace/discovery surface.

## Do Not Add

- private keys in env examples;
- mnemonic examples;
- auto-signing middleware;
- default-funded wallets;
- background paid calls;
- TradeOS entitlement routing.

## Validation

Run:

```bash
pack-doctor check ./<artifact-repo> --json
x402-boundary-inspector inspect ./<artifact-repo>/x402 --json
```

## Reference Files

- `references/payment-custody-boundary.md`
- `references/public-private-boundary.md`
- `references/official-docs.md`
