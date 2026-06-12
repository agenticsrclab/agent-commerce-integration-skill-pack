# Payment Custody Boundary

Default stance:

```text
read/list/sample/plan: allowed without payment
execute paid call: blocked until explicit authorization
wallet key custody: never
automatic signing: never
```

Allowed inputs:

- caller-provided payment header;
- caller-provided entitlement proof;
- SecretRef-backed runtime config controlled by the installer;
- dry-run plan data.

Disallowed inputs:

- private keys committed to repo;
- mnemonic phrases;
- hard-coded payment headers;
- hidden payment middleware;
- generated examples that look like real wallet material.
