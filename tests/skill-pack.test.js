import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { exportSkill, listSkills, readSkill } from "../src/cli.js";

test("lists expected skills", () => {
  const skills = listSkills();
  assert.ok(skills.includes("x402-service-integration"));
  assert.ok(skills.includes("public-mcp-server-publication"));
});

test("reads skill body", () => {
  const body = readSkill("x402-service-integration");
  assert.match(body, /paid execution/i);
});

test("exports a skill", () => {
  const destination = fs.mkdtempSync(path.join(os.tmpdir(), "skill-pack-export-"));
  const result = exportSkill("x402-service-integration", destination);
  assert.equal(result.ok, true);
  assert.equal(fs.existsSync(path.join(destination, "x402-service-integration/SKILL.md")), true);
  assert.equal(fs.existsSync(path.join(destination, "x402-service-integration/references/safety-boundaries.md")), true);
});
