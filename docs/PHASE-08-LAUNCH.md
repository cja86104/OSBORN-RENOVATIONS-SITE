# Launch on johnosbornrenovations.com (21 December 2026)

**Status:** code built, acceptance requested. The domain hookup, release and live checks are Chris's.

## What changed

- Every published page dropped `noindex` and gained one canonical link on https://www.johnosbornrenovations.com. The 404 page keeps `noindex`.
- The build writes `sitemap.xml` (every published page) and `robots.txt`.
- `vercel.json` sends `X-Robots-Tag: noindex` on `.vercel.app` addresses, so the test address stays out of search.

## Domain and DNS

Found on 21 December 2026: nameservers `byte.dns-parking.com` and `pixel.dns-parking.com` (Hostinger); `@` A `2.57.91.91` (Hostinger parking page); `www` CNAME to the bare domain; MX `0 .`, SPF `v=spf1 -all`, DMARC `p=reject`.

1. Vercel, `osborn-site`, Settings > Domains: add `www.johnosbornrenovations.com`, and `johnosbornrenovations.com` redirecting to it.
2. Hostinger DNS: replace the `@` A record and the `www` record with the values Vercel shows. Keep the nameservers.

**Email:** those MX, SPF and DMARC records mean the domain accepts and sends no email, so john@johnosbornrenovations.com, shown on the site, cannot receive mail until the mailbox's DNS records are added. If it is not ready, set `COMPANY.email.verified` to false in `app/content/company.ts` (and update the tests that pin the address) to hide it.

## Live checks

- `https://johnosbornrenovations.com` redirects to `https://www.johnosbornrenovations.com`, with a valid certificate.
- Every page in `/sitemap.xml` answers 200; an unknown address answers 404.
- Page source has the canonical link and no `noindex`; `osborn-site-sigma.vercel.app` answers with `X-Robots-Tag: noindex`.
- Call button and gallery on a physical iPhone.
- A test email to john@johnosbornrenovations.com arrives.

## Rollback

Vercel > Deployments > the previous deployment > Instant Rollback. To take the site off the domain, remove the domain from the project.

## Phase 8 items not done

Security headers (CSP, framing), a social share image, the formal accessibility review and performance traces on real devices. Phase 6 (estimate form) stays unpublished.
