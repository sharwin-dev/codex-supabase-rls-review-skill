---
name: supabase-rls-review
description: Use when reviewing Supabase or Postgres security changes, especially RLS policies, Storage policies, SECURITY DEFINER functions, exposed views, grants, tenant isolation, auth.uid/auth.jwt usage, migrations, or pull requests that affect database access control.
---

# Supabase RLS Review

Use this skill for Supabase/Postgres security reviews. Default to a code-review stance: findings first, exact file/line references, and no implementation unless the user explicitly asks.

## Core Workflow

1. Identify the database surface: tables, policies, grants, functions, views, Storage objects, triggers, migrations, and client/server code that uses them.
2. Classify the access boundary: public, authenticated user, owner, tenant/org member, admin, service role, or private backend-only.
3. Review each operation separately: `SELECT`, `INSERT`, `UPDATE`, `DELETE`, function `EXECUTE`, and Storage upload/download/list/update/delete.
4. Prefer negative reasoning: ask what another user, tenant, anonymous client, or stale JWT can do.
5. Report only findings supported by the current files/diff. Mark uncertainty as an assumption or open question.
6. Include verification gaps when the repo lacks policy tests, catalog checks, or live database proof.

## Severity

- `P0`: exploitable data breach, privilege escalation, destructive data loss.
- `P1`: broken authorization boundary, tenant isolation failure, unsafe privileged execution, app-breaking migration risk.
- `P2`: fragile policy, incomplete operation coverage, stale JWT risk, missing negative tests, broad grants requiring justification.
- `P3`: clarity, naming, comments, docs, or maintainability polish.

## Required Checks

For detailed checklists, read only what matches the review:

- RLS and tenant isolation: `references/checklist.md`
- Prompt examples: `references/review-prompts.md`
- Output examples: `references/sample-outputs.md`

## Supabase-Specific Rules

- Enable RLS on every table in exposed schemas such as `public` and `storage`.
- Do not authorize with `user_metadata` or `raw_user_meta_data`; these are user-editable.
- Prefer trusted authorization state in database tables or `app_metadata`.
- Remember JWT claims can be stale until token refresh.
- `UPDATE` requires a usable `SELECT` policy before the row can be updated.
- Keep `SECURITY DEFINER` functions out of exposed schemas, set a safe `search_path`, and restrict `EXECUTE`.
- Views bypass RLS by default unless Postgres 15+ `security_invoker = true` is used.
- Storage uploads require `INSERT`; Storage upserts additionally require `SELECT` and `UPDATE`.
- Service-role code bypasses RLS. Confirm it never runs with user-controlled filters that expand access.

## Review Output Shape

Use this order:

1. Findings, highest severity first.
2. Open questions or assumptions.
3. Verification gaps.
4. Brief summary only after findings.

Every finding should include:

- Severity.
- Exact file and line.
- Why it matters.
- Minimal fix direction.

If no material issues are found, say that clearly and list remaining unverified areas.
