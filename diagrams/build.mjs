// Turns diagrams/src/*.txt and the section mind map into light and dark SVGs with Archify.
// Usage: ARCHIFY_DIR=<archify clone>/archify node diagrams/build.mjs   (needs Chrome)
//
// Source format:  title: ...  |  main: id id id
//                 id type Label | sublabel        (types: start active decision success failure)
//                 from -> to : label
// Architecture (name.json): Archify architecture fields plus a title, passed through as they are
// Circle format (name.circle.txt):  title: ...  |  note: ...  |  step: Label (one per line, clockwise)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const here = import.meta.dirname;
const root = path.dirname(here);
const outDir = path.join(here, "svg");
const cli = path.join(process.env.ARCHIFY_DIR ?? "", "bin/archify.mjs");
if (!process.env.ARCHIFY_DIR || !fs.existsSync(cli)) {
  throw new Error("Set ARCHIFY_DIR to the archify/ folder inside a clone of github.com/tt-a1i/archify");
}

function parseFlow(name, text) {
  const flow = { title: name, main: [], states: [], transitions: [] };
  for (const line of text.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const meta = line.match(/^(title|main):\s*(.+)$/);
    const arrow = line.match(/^(\w+)\s*->\s*(\w+)(?:\s*:\s*(.+))?$/);
    const state = line.match(/^(\w+)\s+(\w+)\s+([^|]+?)(?:\s*\|\s*(.+))?$/);
    if (meta) flow[meta[1]] = meta[1] === "main" ? meta[2].split(/\s+/) : meta[2];
    else if (arrow) flow.transitions.push({ from: arrow[1], to: arrow[2], label: arrow[3] });
    else if (state) flow.states.push({ id: state[1], type: state[2], label: state[3], sublabel: state[4] });
    else throw new Error(`${name}: cannot read line "${line}"`);
  }
  // consecutive main steps are connected unless the source labels that arrow itself
  flow.main.slice(1).forEach((to, i) => {
    const from = flow.main[i];
    if (!flow.transitions.some((t) => t.from === from && t.to === to)) flow.transitions.push({ from, to });
  });
  return {
    schema_version: 3,
    diagram_type: "lifecycle",
    meta: { title: flow.title, locale: "en", output: `${name}.html`, quality_profile: "standard", legend: { mode: "hidden" } },
    mainPath: flow.main,
    states: flow.states,
    transitions: flow.transitions,
  };
}

// Sections come from the numbered folders, so a new folder is in the map after a rebuild.
const sections = fs.readdirSync(root).filter((d) => /^\d+_/.test(d)).sort().map((dir) => {
  const name = dir.replace(/^\d+_/, "");
  const topics = fs.readdirSync(path.join(root, dir)).filter((f) => /^(?!README)[^.]+\.md$/.test(f)).length;
  return { slug: name.toLowerCase(), label: name.replaceAll("-", " "), topics };
});

const architecture = (name, { title, ...fields }) => ({
  schema_version: 1,
  diagram_type: "architecture",
  meta: { title, locale: "en", output: `${name}.html`, quality_profile: "standard", legend: { mode: "hidden" } },
  ...fields,
});

function mindMap() {
  const half = Math.ceil(sections.length / 2);
  const id = (s) => `s-${s.slug}`;
  return architecture("mind-map", {
    title: "MCP and WebMCP notes: all sections",
    layout: { mode: "grid", cols: 3, cellW: 210, cellH: 64, gapX: 90, gapY: 26 },
    components: [
      { id: "hub", type: "cloud", label: "MCP + WebMCP", sublabel: `${sections.length} sections`, icon: "none", row: Math.floor(half / 2), col: 1, size: [210, 64] },
      ...sections.map((s, i) => ({
        id: id(s), type: i < half ? "frontend" : "backend", label: s.label, icon: "none",
        sublabel: `${s.topics} ${s.topics === 1 ? "topic" : "topics"}`,
        row: i % half, col: i < half ? 0 : 2, size: [210, 64],
      })),
    ],
    connections: sections.map((s, i) => ({ from: "hub", to: id(s), fromSide: i < half ? "left" : "right", toSide: i < half ? "right" : "left" })),
  });
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "diagrams-"));
const sources = fs.readdirSync(path.join(here, "src")).filter((f) => f.endsWith(".txt"));
const jobs = sources.filter((f) => !f.endsWith(".circle.txt")).map((f) => {
  const name = path.basename(f, ".txt");
  return [name, parseFlow(name, fs.readFileSync(path.join(here, "src", f), "utf8"))];
});
for (const f of fs.readdirSync(path.join(here, "src")).filter((f) => f.endsWith(".json"))) {
  const name = path.basename(f, ".json");
  jobs.push([name, architecture(name, JSON.parse(fs.readFileSync(path.join(here, "src", f), "utf8")))]);
}
jobs.push(["mind-map", mindMap()]);
const circles = {};
for (const f of sources.filter((f) => f.endsWith(".circle.txt"))) {
  const name = path.basename(f, ".circle.txt");
  const lines = fs.readFileSync(path.join(here, "src", f), "utf8").split("\n").map((l) => l.match(/^(title|note|step):\s*(.+)$/)).filter(Boolean);
  const value = (key) => lines.find((m) => m[1] === key)?.[2] ?? "";
  circles[name] = { title: value("title"), note: value("note"), steps: lines.filter((m) => m[1] === "step").map((m) => m[2]) };
  // Archify has no circle layout: export a two-step flow for its colours and arrowheads, then redraw the inside.
  jobs.push([name, parseFlow(name, `title: ${value("title")}\nmain: a b\na active a\nb active b`)]);
}

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

function drawCircle(svg, { title, note, steps }) {
  const [W, H, R, BW, BH, GAP] = [740, 560, 210, 172, 56, 6];
  const turn = (2 * Math.PI) / steps.length;
  const at = (a) => [W / 2 + R * Math.sin(a), H / 2 - R * Math.cos(a)];
  const inBox = (a, i) => {
    const [[x, y], [cx, cy]] = [at(a), at(i * turn)];
    return Math.abs(x - cx) < BW / 2 + GAP && Math.abs(y - cy) < BH / 2 + GAP;
  };
  const point = (a) => at(a).map((n) => n.toFixed(1)).join(" ");
  const arrows = steps.map((_, i) => {
    // walk the ring from this box's edge to the next one's; the last step's next is the first
    let a = i * turn;
    let b = (i + 1) * turn;
    while (inBox(a, i)) a += 0.005;
    while (inBox(b, i + 1)) b -= 0.005;
    return `<path data-edge-from="s${i}" data-edge-to="s${(i + 1) % steps.length}" d="M ${point(a)} A ${R} ${R} 0 0 1 ${point(b)}" class="a-emphasis" fill="none" stroke-width="1.8" marker-end="url(#arrowhead-emphasis)"/>`;
  });
  const boxes = steps.map((label, i) => {
    const [x, y] = at(i * turn);
    const rect = `x="${(x - BW / 2).toFixed(1)}" y="${(y - BH / 2).toFixed(1)}" width="${BW}" height="${BH}" rx="8"`;
    return `<g><rect ${rect} class="c-mask"/><rect ${rect} class="c-frontend" stroke-width="1.5"/><text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" class="t-primary" font-size="13" font-weight="600" text-anchor="middle">${i + 1}. ${esc(label)}</text></g>`;
  });
  const centre = `<text x="${W / 2}" y="${H / 2 - 4}" class="t-primary" font-size="20" font-weight="700" text-anchor="middle">${esc(title)}</text><text x="${W / 2}" y="${H / 2 + 22}" class="t-muted" font-size="13" text-anchor="middle">${esc(note)}</text>`;
  return svg
    .replace(/viewBox="[^"]*"/, `viewBox="0 0 ${W} ${H}"`)
    .replace(/ width="\d+" height="\d+" data-theme/, ` width="${W}" height="${H}" data-theme`)
    .replace(/(class="archify-bake-background"[^>]*?) width="\d+" height="\d+"/, `$1 width="${W}" height="${H}"`)
    .replace(/(<\/defs>)[\s\S]*<\/svg>/, (_, defs) => [defs, ...arrows, ...boxes, centre, "</svg>"].join("\n"));
}

// Runs inside Chrome: drops fonts, CSS rules that match nothing, and roles only the live viewer needs.
function slim(source, links) {
  const doc = new DOMParser().parseFromString(source, "image/svg+xml");
  const svg = doc.documentElement;
  for (const old of svg.querySelectorAll("style")) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(old.textContent);
    const used = [...sheet.cssRules].filter((r) => r instanceof CSSStyleRule &&
      (svg.matches(r.selectorText) || svg.querySelector(r.selectorText)));
    old.textContent = used.map((r) => r.cssText).join("\n");
  }
  for (const rule of svg.querySelectorAll("style")) {
    if (!/var\(/.test(svg.outerHTML)) rule.textContent = rule.textContent.replace(/^svg\[data-theme[^{]*\{ --[^}]*\}$/gm, "");
  }
  for (const marker of svg.querySelectorAll("marker")) {
    if (!svg.outerHTML.includes(`url(#${marker.id})`)) marker.remove();
  }
  for (const node of svg.querySelectorAll("[data-node-id]")) {
    for (const a of ["role", "tabindex", "aria-pressed", "aria-label"]) node.removeAttribute(a);
    node.querySelector("title")?.remove();
    const href = links[node.dataset.nodeId];
    if (href) {
      const a = doc.createElementNS("http://www.w3.org/2000/svg", "a");
      a.setAttribute("href", href);
      a.setAttribute("target", "_top");
      node.replaceWith(a);
      a.append(node);
    }
  }
  return new XMLSerializer().serializeToString(svg).replace(/^\s*\n/gm, "");
}

const links = Object.fromEntries(sections.map((s) => [`s-${s.slug}`, `/docs/${s.slug}`]));
fs.mkdirSync(outDir, { recursive: true });

for (const [name, diagram] of jobs) {
  const input = path.join(tmp, `${name}.json`);
  fs.writeFileSync(input, JSON.stringify(diagram));
  execFileSync(process.execPath, [cli, "export-svg", diagram.diagram_type, input, path.join(tmp, name), "--theme", "both", "--quality", "standard"], { stdio: ["ignore", "ignore", "inherit"], cwd: tmp });

  for (const theme of ["light", "dark"]) {
    const page = path.join(tmp, "slim.html");
    const exported = fs.readFileSync(path.join(tmp, `${name}-${theme}.svg`), "utf8");
    const source = Buffer.from(circles[name] ? drawCircle(exported, circles[name]) : exported).toString("base64");
    fs.writeFileSync(page, `<meta charset="utf-8"><pre id="out"></pre><script>
      const decode = (b) => new TextDecoder().decode(Uint8Array.from(atob(b), (c) => c.charCodeAt(0)));
      const encode = (t) => btoa(String.fromCharCode(...new TextEncoder().encode(t)));
      ${slim}
      out.textContent = "SVG:" + encode(slim(decode("${source}"), ${JSON.stringify(name === "mind-map" ? links : {})})) + ":END";
    </script>`);
    const dom = execFileSync(chrome, ["--headless=new", "--disable-gpu", `--user-data-dir=${path.join(tmp, "profile")}`, "--dump-dom", `file://${page}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1e8 });
    const result = dom.match(/SVG:([A-Za-z0-9+/=]+):END/);
    if (!result) throw new Error(`${name}.${theme}: Chrome returned no SVG`);
    fs.writeFileSync(path.join(outDir, `${name}.${theme}.svg`), Buffer.from(result[1], "base64").toString("utf8") + "\n");
  }
  console.log(`built ${name}`);
}

for (const file of ["LICENSE", "LICENSE-MIT", "NOTICE"]) fs.copyFileSync(path.join(process.env.ARCHIFY_DIR, file), path.join(outDir, file));
fs.rmSync(tmp, { recursive: true, force: true });
