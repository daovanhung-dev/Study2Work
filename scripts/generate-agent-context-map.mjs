#!/usr/bin/env node

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";

const repoRoot = resolve(process.cwd());
const manifestPath = resolve(repoRoot, ".agents/context-manifest.json");

function repoPath(path) {
  return String(path ?? "").split("\\").join("/");
}

function markdownPath(fromFile, targetPath, label = targetPath) {
  const target = repoPath(targetPath);
  const relativePath = relative(dirname(resolve(repoRoot, fromFile)), resolve(repoRoot, target))
    .split(sep).join("/");
  return `[${label}](${relativePath || "."})`;
}

function maybeLink(fromFile, targetPath, label = targetPath) {
  const target = repoPath(targetPath);
  return existsSync(resolve(repoRoot, target))
    ? markdownPath(fromFile, target, label)
    : `\`${target}\``;
}

function pageTreeLines(fromFile, baseDirectory, pages) {
  const root = new Map();
  for (const path of pages) {
    const normalized = repoPath(path);
    const prefix = `${repoPath(baseDirectory)}/`;
    const local = normalized.startsWith(prefix) ? normalized.slice(prefix.length) : normalized;
    const parts = local.split("/").filter(Boolean);
    let level = root;
    for (const part of parts) {
      if (!level.has(part)) level.set(part, new Map());
      level = level.get(part);
    }
    level.__path = normalized;
  }
  const render = (level, depth = 0) => {
    const lines = [];
    const entries = [...level.entries()].filter(([key]) => key !== "__path").sort(([a], [b]) => a.localeCompare(b));
    for (const [name, child] of entries) {
      const indent = "  ".repeat(depth);
      const target = child.__path;
      const isFile = Boolean(target);
      const label = isFile ? markdownPath(fromFile, target, name) : `\`${name}/\``;
      lines.push(`${indent}- ${label}`);
      lines.push(...render(child, depth + 1));
    }
    return lines;
  };
  return render(root);
}

function validateNode(name, node, knownPages, knownSkills, knownWorkflows) {
  if (!node.map) throw new Error(`${name}: missing map output path`);
  if (!node.routing?.when) throw new Error(`${name}: missing routing.when`);
  if (!Array.isArray(node.routes)) throw new Error(`${name}: routes must be an array`);
  for (const [index, route] of node.routes.entries()) {
    if (!route.intent || !route.when) throw new Error(`${name} route ${index + 1}: intent and when are required`);
    for (const taskType of route.taskTypes ?? []) {
      if (!["coding", "fix", "docs", "test", "review"].includes(taskType)) {
        throw new Error(`${name} route ${route.intent}: unknown task type ${taskType}`);
      }
    }
    for (const path of route.pages ?? []) {
      if (!knownPages.has(path)) throw new Error(`${name} route ${route.intent}: unregistered page ${path}`);
    }
    for (const child of route.subcontexts ?? []) {
      if (!node.subcontexts?.[child]) throw new Error(`${name} route ${route.intent}: unknown subcontext ${child}`);
    }
    for (const skill of route.skills ?? []) {
      if (!knownSkills.has(skill)) throw new Error(`${name} route ${route.intent}: unknown skill ${skill}`);
    }
    for (const workflow of route.workflows ?? []) {
      if (!knownWorkflows.has(workflow)) throw new Error(`${name} route ${route.intent}: unknown workflow ${workflow}`);
    }
  }
}

function routeLines(fromFile, name, node, manifest) {
  const lines = [];
  for (const route of node.routes ?? []) {
    lines.push(`### ${route.intent}`);
    lines.push("");
    lines.push(`- **Chọn khi:** ${route.when}`);
    if ((route.taskTypes ?? []).length) lines.push(`- **Task type:** ${(route.taskTypes ?? []).join(", ")}.`);
    for (const page of route.pages ?? []) {
      lines.push(`- **Context:** ${markdownPath(fromFile, page)}`);
    }
    if ((route.taskTypes ?? []).includes("coding") || (route.taskTypes ?? []).includes("fix") || (route.workflows ?? []).some((workflow) => ["coding", "fix"].includes(workflow))) {
      lines.push(`- **Scope rule for source edits:** Search ${markdownPath(fromFile, node.entry)} for the rule matching this layer; read only that section.`);
    }
    for (const childName of route.subcontexts ?? []) {
      const child = node.subcontexts[childName];
      lines.push(`- **Nhánh:** ${markdownPath(fromFile, child.map, `${name}/${childName}`)}`);
    }
    if (route.lookup) lines.push(`- **Giới hạn tra cứu:** ${route.lookup}`);
    for (const skillName of route.skills ?? []) {
      const skill = manifest.skills[skillName];
      lines.push(`- **Skill khi đúng trigger:** ${markdownPath(fromFile, skill.entry, skillName)}`);
    }
    if ((route.workflows ?? []).length) {
      const options = route.workflows.map((workflowName) => {
        const workflow = manifest.workflows[workflowName];
        return markdownPath(fromFile, workflow.entry, workflowName);
      });
      lines.push(`- **Workflow theo task type:** ${options.join(", ")} — chỉ nạp workflow khớp \`primary_task_type\`.`);
    }
    if (route.note) lines.push(`- **Ghi chú:** ${route.note}`);
    lines.push("");
  }
  if (lines.length === 0) {
    lines.push("Không có route thực thi trong checkout hiện tại.", "");
  }
  return lines;
}

function renderScopeMap(name, node, manifest) {
  const output = node.map;
  const lines = [
    `# Context map: ${name}`,
    "",
    `- **Trạng thái registry:** \`${node.status ?? "UNSPECIFIED"}\``,
    `- **Chọn scope khi:** ${node.routing.when}`,
  ];
  if (node.sourceRoots?.length) lines.push(`- **Source owner:** ${node.sourceRoots.map((path) => `\`${path}/\``).join(", ")}`);
  if (node.routing.availabilityNote) lines.push(`- **Availability:** ${node.routing.availabilityNote}`);
  lines.push(
    "",
    "Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.",
    "Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.",
    "",
    "## Task routes",
    "",
  );
  lines.push(...routeLines(output, name, node, manifest));

  const children = Object.entries(node.subcontexts ?? {});
  if (children.length) {
    lines.push("## Subcontext tree", "");
    for (const [childName, child] of children) {
      lines.push(`- ${markdownPath(output, child.map, childName)} — ${child.routing?.when ?? "subcontext"}`);
    }
    lines.push("");
  }

  lines.push("## Registered page tree", "");
  lines.push(`- Entry: ${markdownPath(output, node.entry)}`);
  lines.push(`- Index: ${markdownPath(output, node.index)}`);
  const pageLines = pageTreeLines(output, dirname(node.entry), node.pages ?? []);
  lines.push(...pageLines);
  if (!(node.pages ?? []).length) lines.push("- Chưa có trang lá đăng ký.");
  lines.push("");
  return `${lines.join("\n").trimEnd()}\n`;
}

function renderRootMap(manifest) {
  const output = manifest.contextMap;
  const lines = [
    "# Study2Work Agent Context Map",
    "",
    "Đây là cửa vào định tuyến bắt buộc. Task type và project scope là hai quyết định riêng.",
    "",
    "## Cách chọn context",
    "",
    "1. Phân loại `primary_task_type` theo yêu cầu; loại task không tự quyết định scope.",
    "2. Dùng cây scope bên dưới để chọn app sở hữu thay đổi hoặc dữ liệu cần xác minh.",
    "3. Nếu task qua API, event hoặc boundary dùng chung, chỉ thêm producer/consumer có liên quan theo contract tree.",
    "4. Mở map của scope đã chọn, chọn route hẹp nhất, ghi các path đó vào `READ_PLAN`, rồi mới đọc nội dung.",
    "5. Mở trang lá và source/test/config chính xác mà route chỉ định; không đọc cả scope, cả manifest hoặc index lớn.",
    "",
    "## Scope tree",
    "",
  ];
  for (const [name, scope] of Object.entries(manifest.scopes ?? {})) {
    lines.push(`- **${name}** → ${markdownPath(output, scope.map, `${name}/MAP.md`)}`);
    lines.push(`  - Chọn khi: ${scope.routing.when}`);
    if (scope.status === "NOT_FOUND" && scope.routing.availabilityNote) {
      lines.push(`  - Trạng thái: \`NOT_FOUND\` — ${scope.routing.availabilityNote}`);
    }
    for (const [childName, child] of Object.entries(scope.subcontexts ?? {})) {
      lines.push(`  - **${childName}** → ${markdownPath(output, child.map, `${childName}/MAP.md`)}`);
      lines.push(`    - Chọn khi: ${child.routing?.when ?? "xem scope map"}`);
    }
  }

  lines.push("", "## Cross-scope contract tree", "");
  for (const [name, contract] of Object.entries(manifest.contracts ?? {})) {
    const path = contract.status === "NOT_FOUND"
      ? `\`${repoPath(contract.path)}\``
      : maybeLink(output, contract.path, repoPath(contract.path));
    lines.push(`- **${name}** — \`${contract.status}\`: ${contract.producer} → ${(contract.consumers ?? []).join(", ")}; ${path}`);
  }

  lines.push(
    "",
    "## Shared context",
    "",
    `- Boundary/global task: ${markdownPath(output, manifest.project.index)}; chỉ mở khi task thực sự qua nhiều scope.`,
    `- Skills và workflow: ${markdownPath(output, manifest.skillsIndex)}; chỉ nạp resource khi route hoặc yêu cầu kích hoạt.`,
    `- Worklog: ${markdownPath(output, manifest.worklog.index)} và template; tạo preflight trước khi đọc sâu.`,
    `- Target đang mở: ${markdownPath(output, manifest.targetTracker.path)}.`,
    `- Registry/generator chỉ dùng khi bảo trì context: \`${manifest.registry}\`, \`${manifest.contextMapGenerator}\`.`,
    "",
  );
  return `${lines.join("\n").trimEnd()}\n`;
}

export function renderContextMaps(manifest, root = repoRoot) {
  if (resolve(root) !== repoRoot) {
    throw new Error("renderContextMaps must run from the repository root");
  }
  const knownPages = new Set(manifest.project?.pages ?? []);
  const knownSkills = new Set(Object.keys(manifest.skills ?? {}));
  const knownWorkflows = new Set(Object.keys(manifest.workflows ?? {}));
  const outputs = new Map();

  const collectPages = (node) => {
    for (const path of [node.entry, node.index, node.map, ...(node.pages ?? [])]) {
      if (path) knownPages.add(path);
    }
    for (const child of Object.values(node.subcontexts ?? {})) collectPages(child);
  };
  for (const node of Object.values(manifest.scopes ?? {})) collectPages(node);

  const addNode = (name, node) => {
    validateNode(name, node, knownPages, knownSkills, knownWorkflows);
    outputs.set(node.map, renderScopeMap(name, node, manifest));
    for (const [childName, child] of Object.entries(node.subcontexts ?? {})) {
      addNode(`${name}/${childName}`, child);
    }
  };
  for (const [name, node] of Object.entries(manifest.scopes ?? {})) addNode(name, node);
  outputs.set(manifest.contextMap, renderRootMap(manifest));
  return outputs;
}

function main() {
  const args = new Set(process.argv.slice(2));
  const write = args.has("--write");
  const check = args.has("--check");
  if (write === check || [...args].some((arg) => !["--write", "--check"].includes(arg))) {
    console.error("Usage: deno run --allow-read --allow-write scripts/generate-agent-context-map.mjs --write|--check");
    process.exitCode = 2;
    return;
  }

  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const outputs = renderContextMaps(manifest);
  let stale = false;
  for (const [path, expected] of outputs) {
    const absolute = resolve(repoRoot, path);
    if (check) {
      if (!existsSync(absolute) || readFileSync(absolute, "utf8") !== expected) {
        console.error(`STALE_CONTEXT_MAP ${path}`);
        stale = true;
      }
      continue;
    }
    mkdirSync(dirname(absolute), { recursive: true });
    writeFileSync(absolute, expected, "utf8");
    console.log(`WROTE_CONTEXT_MAP ${path}`);
  }
  if (check && stale) process.exitCode = 1;
  else if (check) console.log(`CONTEXT_MAPS_OK (${outputs.size} maps)`);
}

if (typeof Deno !== "undefined" ? Deno.mainModule === import.meta.url : process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) {
  main();
}
