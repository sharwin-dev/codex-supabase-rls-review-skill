# Review Prompt Examples

## Migration Review

```text
Use the Supabase RLS review skill to review this migration. Focus on tenant isolation, table grants, and whether the policy order can expose data during deploy.
```

## Pull Request Review

```text
Review this PR as a Supabase security reviewer. Findings first. Cite exact files and lines. Focus on RLS, Storage policies, SECURITY DEFINER functions, and exposed views.
```

## Storage Policy Review

```text
Use the Supabase RLS review skill to check whether these storage.objects policies safely support uploads, downloads, and upserts without cross-tenant access.
```

## Tenant Isolation Review

```text
Review this schema for multi-tenant isolation. Check SELECT, INSERT, UPDATE, DELETE, membership checks, stale JWT risk, and missing negative tests.
```

## No-Code Answer Format

```text
Do not patch. Give me a strict security review with P0-P3 findings, open questions, verification gaps, and a short summary.
```
