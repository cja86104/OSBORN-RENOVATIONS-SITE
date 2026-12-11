# Security and privacy review checklist

This is a gate register, not a security attestation. No application or provider implementation currently exists. A check becomes verified only when actual test evidence is recorded in its owning phase. Review this list alongside the master blueprint.

| Gate | Owning phase | Required evidence | State |
| --- | --- | --- | --- |
| Supported runtime and dependency provenance | 1 | Verified registry metadata, exact versions, integrity lockfile and clean install | Blocked |
| Strict compilation / lint / production gates | 1 | Actual command output, nonzero error fails build | Pending |
| Browser/server separation | 1, 6, 7 | No server-only imports or secrets in browser bundles; configuration validation | Pending |
| Public routing boundary | 1, 8 | Known routes prerendered; unknown routes return real 404; no unapproved redirects | Pending |
| Accessible and responsive interface | 2, 4, 8 | Keyboard, reduced motion, contrast, screen-reader and physical-device evidence | Pending |
| Public facts and approved imagery | 3, 5 | Verified source and explicit publication authorization; no private identifiers | Pending |
| Renderer and asset lifecycle | 4 | No blocked scroll or graphics failure breaking public routes; resource cleanup | Pending |
| Consent and publication revocation | 5, 7 | Controlled removal, purge and missing-authority denial proof | Pending |
| Public intake validation / abuse controls | 6 | Schema, bounds, origin policy, abuse limits, malformed inputs, private attachment checks | Pending |
| Durable intake, idempotency and recovery | 6 | Committed receipt, duplicates, interruption, verified delivery, redacted alert and recovery | Pending |
| Private storage/auth/database | 6, 7 | Auth before authorized private access; private files; if Supabase selected, reviewed migrations and direct RLS denial tests | Pending |
| App independence and tenant boundary | 7 | Correct authorized destination, no cross-company exposure, app-disabled mode, credential revocation | Pending |
| External delivery contract | 7 | Verified authentication, version, idempotency, acknowledgment and reconciliation | Pending |
| Portal redirect | 7 | Allowlisted verified HTTPS origin; no arbitrary redirect or shared session | Pending |
| Telemetry/consent | 6, 8 | No PII or secret leakage in analytics, logs, errors or URLs; truthful privacy notice | Pending |
| Deployment security headers | 8 | Actual CSP/framing/transport policy and regression results | Pending |
| Production commissioning / recovery | 9 | Explicit release authorization, configuration audit, recovery and rollback evidence | Pending |

No provider is commissioned, no account credentials have been collected, and no live security test has been performed. Blocked or pending gates cannot be represented as passed.
