import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const requiredFiles = [
  "README.md",
  "LICENSE",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "skills/supabase-rls-review/SKILL.md",
  "skills/supabase-rls-review/references/checklist.md",
  "skills/supabase-rls-review/references/review-prompts.md",
  "skills/supabase-rls-review/references/sample-outputs.md"
];

for (const file of requiredFiles) {
  assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} should exist`);
}

const skill = readFileSync(new URL("../skills/supabase-rls-review/SKILL.md", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
const checklist = readFileSync(new URL("../skills/supabase-rls-review/references/checklist.md", import.meta.url), "utf8");
const prompts = readFileSync(new URL("../skills/supabase-rls-review/references/review-prompts.md", import.meta.url), "utf8");
const outputs = readFileSync(new URL("../skills/supabase-rls-review/references/sample-outputs.md", import.meta.url), "utf8");

assert.match(skill, /^---\nname: supabase-rls-review\n/m);
assert.match(skill, /description: .*Supabase.*RLS.*Storage.*SECURITY DEFINER.*views/i);
assert.match(skill, /references\/checklist\.md/);
assert.match(skill, /Findings, highest severity first/);

assert.match(readme, /How Codex Uses It/);
assert.match(readme, /supabase-rls-audit-kit/);
assert.match(readme, /v?0\.1\.0|MIT|License/);

assert.match(checklist, /RLS and Exposed Schemas/);
assert.match(checklist, /Storage Policies/);
assert.match(checklist, /SECURITY DEFINER Functions/);
assert.match(checklist, /Views/);

assert.match(prompts, /Migration Review/);
assert.match(prompts, /Storage Policy Review/);
assert.match(outputs, /P1/);
assert.match(outputs, /No material security issues/);

console.log("structure ok");
