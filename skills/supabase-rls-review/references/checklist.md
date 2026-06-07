# Supabase Security Review Checklist

## RLS and Exposed Schemas

- Is every table in an exposed schema protected with RLS?
- Are exposed schemas intentionally exposed through Supabase Data API settings?
- Do client roles have table grants that match intended access?
- Are policies present for every operation the app performs?
- Are deny-by-default tables documented when RLS has no policies?

## Tenant and Owner Isolation

- Does `SELECT` prevent users from reading other tenants' rows?
- Does `INSERT ... WITH CHECK` prevent creating rows for another owner or tenant?
- Does `UPDATE` include both `USING` and `WITH CHECK` when ownership or tenant fields can change?
- Does `DELETE` use the same access boundary as sensitive reads?
- Are membership checks based on trusted tables rather than user-editable JWT fields?
- Are organization roles checked with the right role hierarchy?
- Can stale JWT claims preserve access after role removal?

## Auth Claims

- Flag `auth.jwt() -> 'user_metadata'`, `auth.jwt() ->> 'user_metadata'`, `raw_user_meta_data`, and `user_metadata` in authorization logic.
- Prefer `auth.uid()` for user identity and trusted membership tables for authorization.
- Treat `app_metadata` as safer than `user_metadata`, but still consider stale JWT behavior.

## SECURITY DEFINER Functions

- Is the function in a private schema?
- Does it set `search_path` explicitly?
- Are all referenced objects schema-qualified?
- Is `EXECUTE` revoked from `public`, `anon`, and `authenticated` unless intentionally exposed?
- Could user input reach dynamic SQL?
- Does the function bypass RLS in a way the caller should not control?

## Views

- Is the view in an exposed schema?
- On Postgres 15+, does it use `WITH (security_invoker = true)` when it should respect caller RLS?
- On older Postgres versions, are grants revoked or is the view moved to an unexposed schema?
- Does the view join sensitive tables in a way that leaks rows across tenants?

## Storage Policies

- Are policies on `storage.objects` scoped by `bucket_id`?
- Are object paths scoped by owner, tenant, or allowed folders when needed?
- Does public download access intentionally avoid bucket listing?
- Are broad `USING (true)` or `WITH CHECK (true)` policies justified?
- Do authenticated upsert flows include `SELECT`, `INSERT`, and `UPDATE` policies?
- Are service-role uploads isolated to backend code?

## Migrations and Data Integrity

- Can the migration run on existing production data?
- Does it add `NOT NULL`, unique, or foreign key constraints safely?
- Does it backfill before enforcing constraints?
- Are grants and RLS policies created in the right order?
- Could a partially applied migration leave tables exposed?
- Are indexes added for policy predicates used on large tables?

## Testing Expectations

- Include negative tests for cross-user and cross-tenant access.
- Test anonymous, authenticated, owner/member, admin, and service-role paths separately.
- Test `INSERT`, `UPDATE`, and `DELETE`, not only `SELECT`.
- For Storage, test upload, download, list, update/upsert, and delete separately.
