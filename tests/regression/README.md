# Regression checks for the v0.3.3 dashboard/Pet hardening

Run from the repository root with Node.js available:

```bash
node tests/regression/dashboard-readback.js
node tests/regression/pet-signed-status.js
node tests/regression/worker-status-mapping.js
```

These extract the real code from the shipped files and exercise it with stubs, so a
regression in the logic fails loudly instead of silently showing a wrong version or
hiding an outage.

## What is asserted

- Dashboard tiles read `CURRENT_POINTER.json` and prefer the 2026-12-16 binding,
  falling back to `plugin_surfaces` when the binding is partial or absent.
- Tiles show `OFFEN` (never a stale hardcoded release) when the readback fails or
  returns implausible values, and the System card is reset to `OFFEN` too.
- `/native-expression` maps malformed/unapprovable carriers to `NO_APPROVED_EVENT`
  (HTTP 200, calm presence) and genuine GitHub/transport failures to
  `SOURCE_UNAVAILABLE` (HTTP 503) with a `diagnostic.category`.
- The Pet surface shows the signed-pipeline reason instead of silently resetting
  to a generic demo state, and stays quiet when there is simply no approved event.