import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("root SKILL.md exists for ClawHub-style distribution", () => {
  const skill = fs.readFileSync("SKILL.md", "utf8");
  assert.match(skill, /agent-commerce-integration-skill-pack/);
  assert.match(skill, /agent-artifact-scaffold/);
});
