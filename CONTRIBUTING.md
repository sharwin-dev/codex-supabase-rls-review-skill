# Contributing

Thanks for helping improve this Supabase RLS review skill.

Useful contributions include:

- New review checklist items with concrete examples.
- Sample findings for real Supabase/Postgres security patterns.
- Safer wording for ambiguous checks.
- Tests or scripts that validate skill structure.

## Guidelines

- Keep `SKILL.md` concise.
- Put longer guidance in `skills/supabase-rls-review/references/`.
- Avoid recommending blanket fixes that may not fit every app.
- Separate proven security issues from assumptions.
- Do not include secrets, private project URLs, production database URLs, or customer data in examples.

## Local Review

Before opening a PR:

```bash
find . -maxdepth 4 -type f | sort
```

Confirm the repo still includes:

- `README.md`
- `LICENSE`
- `SECURITY.md`
- `skills/supabase-rls-review/SKILL.md`
- reference examples under `skills/supabase-rls-review/references/`
