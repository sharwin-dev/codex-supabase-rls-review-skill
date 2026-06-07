# Sample Review Outputs

## Finding Example

```md
Findings

- P1 `supabase/migrations/20260607120000_add_projects.sql:42`
  `projects_insert` uses `with check (true)`, so any authenticated user can create a project row for another `owner_id`. This breaks owner isolation on writes even if SELECT is scoped correctly.
  Minimal fix: require `owner_id = auth.uid()` or a trusted tenant-membership check in `WITH CHECK`.

Open questions

- Is `owner_id` ever assigned server-side only? If yes, point me to that write path.

Verification gaps

- No negative INSERT test proves user A cannot create rows for user B.
```

## No Material Findings Example

```md
No material security issues found in the reviewed diff.

Verified from the files:
- RLS is enabled before client grants are useful.
- SELECT, INSERT, UPDATE, and DELETE use the same tenant-membership boundary.
- UPDATE has both USING and WITH CHECK.
- No user_metadata authorization was introduced.

Residual risk:
- I did not run these policies against a live Supabase database.
- Add negative pgTAP or integration tests for cross-tenant SELECT and UPDATE.
```
