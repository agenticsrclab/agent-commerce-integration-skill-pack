import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = path.resolve(new URL("..", import.meta.url).pathname);
const SKILLS_DIR = path.join(ROOT, "skills");
const REFERENCES_DIR = path.join(ROOT, "references");

export async function main(argv) {
  const [command, ...rest] = argv;

  if (!command || command === "help" || command === "--help" || command === "-h") {
    printHelp();
    return;
  }

  if (command === "list") {
    for (const skill of listSkills()) console.log(skill);
    return;
  }

  if (command === "show") {
    const skill = rest[0];
    if (!skill) throw new Error("Missing skill name.");
    console.log(readSkill(skill));
    return;
  }

  if (command === "export") {
    const skill = rest[0];
    const options = parseOptions(rest.slice(1));
    if (!skill) throw new Error("Missing skill name.");
    if (!options.to) throw new Error("Missing --to <directory>.");
    const result = exportSkill(skill, path.resolve(options.to), Boolean(options.force));
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

export function listSkills() {
  return fs.readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function readSkill(name) {
  const skillPath = path.join(SKILLS_DIR, safeSkillName(name), "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    throw new Error(`Unknown skill: ${name}`);
  }
  return fs.readFileSync(skillPath, "utf8");
}

export function exportSkill(name, destinationRoot, force = false) {
  const safeName = safeSkillName(name);
  const source = path.join(SKILLS_DIR, safeName);
  const destination = path.join(destinationRoot, safeName);
  if (!fs.existsSync(source)) throw new Error(`Unknown skill: ${name}`);
  if (fs.existsSync(destination) && !force) {
    throw new Error(`Destination already exists: ${destination}. Use --force to overwrite.`);
  }
  copyDir(source, destination);
  copyDir(REFERENCES_DIR, path.join(destination, "references"));
  return { ok: true, skill: safeName, destination };
}

function parseOptions(args) {
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--force") {
      options.force = true;
      continue;
    }
    if (arg === "--to") {
      const value = args[index + 1];
      if (!value) throw new Error("Missing value for --to");
      options.to = value;
      index += 1;
      continue;
    }
    throw new Error(`Unknown option: ${arg}`);
  }
  return options;
}

function copyDir(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, destinationPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

function safeSkillName(name) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) {
    throw new Error(`Invalid skill name: ${name}`);
  }
  return name;
}

function printHelp() {
  console.log(`Usage:
  agent-commerce-skill-pack list
  agent-commerce-skill-pack show <skill>
  agent-commerce-skill-pack export <skill> --to <skills-dir> [--force]
`);
}
