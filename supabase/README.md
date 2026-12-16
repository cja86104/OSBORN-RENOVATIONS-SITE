# Website database (Supabase)

The website's own Supabase projects hold estimate requests (Phase 6). They are separate from
the Contractor OS app's database. Only the website's server functions use them, with the secret
key. Visitors' browsers hold no key: they only upload photos, through one-time links the server issues.

| Project | Used by | Email goes to |
| --- | --- | --- |
| Production | the main Vercel deployment only | John |
| Test | Vercel previews, local runs and `npm run test:db` | Chris |

## Migrations

`migrations/` holds every change to the database as numbered SQL files. Both projects get the
same files, in number order, and a file is never edited once it has been applied anywhere: a
change is a new file. Every new table needs its grants to `service_role` written out: this project
does not grant new tables to `service_role` automatically, so without them the server is refused.

To apply a file (Chris):

1. Open the project in the Supabase dashboard and go to its SQL Editor.
2. Paste the whole file and run it. It should finish with no errors.
3. Apply it to the **test** project first and run `npm run test:db`; apply it to production only
   once that passes.
4. Note it in the table below.

| File | Test project | Production |
| --- | --- | --- |
| `20261216000001_estimate_requests.sql` | | |
| `20261216000002_server_role_access.sql` | | |

## Database tests

`npm run test:db` checks the test project (never production): requests saved once per operation,
all-or-nothing saves, the 2-year deletion date, and that the publishable key reaches no table,
function or photo. It needs, in `.env.local` (git-ignored, never committed):

```
TEST_SUPABASE_URL=
TEST_SUPABASE_SECRET_KEY=
TEST_SUPABASE_PUBLISHABLE_KEY=
```

The values are on the test project's API keys page. The test creates only test data and deletes
it when it finishes.
