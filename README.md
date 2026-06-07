# codex-supabase-rls-review-skill

A Codex skill for reviewing Supabase/Postgres security changes, with a focus on Row Level Security, Storage policies, `SECURITY DEFINER` functions, exposed views, and migration review.

This repo is a companion to [`supabase-rls-audit-kit`](https://github.com/sharwin-dev/supabase-rls-audit-kit). The CLI catches catalog-level footguns; this skill guides Codex through code-review style reasoning for migrations, policies, pull requests, and security-sensitive changes.

## What It Helps Review

- RLS enabled on exposed schemas.
- Policy scope for `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
- Tenant isolation and owner/user boundaries.
- Unsafe `user_metadata` / `raw_user_meta_data` authorization.
- `SECURITY DEFINER` placement, search path, and grants.
- Views that bypass RLS unless `security_invoker` is used.
- Supabase Storage policy boundaries and upsert requirements.
- Migration review risks: reversibility, locking, data integrity, and grants.

## Repository Layout

```text
skills/supabase-rls-review/SKILL.md
skills/supabase-rls-review/references/checklist.md
skills/supabase-rls-review/references/review-prompts.md
skills/supabase-rls-review/references/sample-outputs.md
```

## How Codex Uses It

When a user asks Codex to review Supabase migrations, RLS policies, Storage rules, or security-sensitive Postgres code, the skill instructs Codex to:

1. Identify the changed database surface.
2. Classify the security boundary.
3. Review policy behavior by operation.
4. Prioritize findings by severity.
5. Report exact file and line references.
6. Separate proven findings from assumptions.

## Example Prompt

```text
Use the Supabase RLS review skill to review this migration for tenant-isolation issues and unsafe Storage policies.
```

More prompt examples are in [`references/review-prompts.md`](skills/supabase-rls-review/references/review-prompts.md).

## Companion CLI

For live database catalog checks, use:

```bash
npx supabase-rls-audit-kit --database-url "$DATABASE_URL"
```

The skill and CLI are complementary:

- Skill: review reasoning for code, diffs, migrations, and PRs.
- CLI: repeatable catalog-level checks against a database.

## Maturity

Early-stage OSS. This skill is not a substitute for manual security review, database tests, Supabase advisors, or production threat modeling.

## License

MIT
