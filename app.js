import { PROFILE } from "./data/profile.js";
import { CONFIG } from "./config.js";

const $ = (id) => document.getElementById(id);
const TINTS = ["var(--tint-1)", "var(--tint-2)", "var(--tint-3)", "var(--tint-4)"];
const byId = Object.fromEntries(PROFILE.projects.map((p) => [p.id, p]));

/** Small DOM builder: h("p", { class: "x" }, "text", childNode) */
function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === false || value == null) continue;
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

/* ---------- Static sections ---------- */

function renderProfile() {
  $("hero-title").textContent = PROFILE.title;
  $("hero-headline").textContent = PROFILE.headline;
  $("linkedin-link").href = PROFILE.links.linkedin;
  $("about-text").append(...PROFILE.about.map((text) => h("p", {}, text)));

  const initials = h("div", { class: "initials", "aria-hidden": "true" }, "SL");
  const photo = h("img", { src: CONFIG.PHOTO, alt: `Portrait of ${PROFILE.name}` });
  photo.addEventListener("error", () => photo.replaceWith(initials));
  $("photo").append(CONFIG.PHOTO ? photo : initials);

  $("glance").append(
    ...PROFILE.glance.map((g) => h("div", { class: "card" }, h("div", { class: "num" }, g.value), h("p", {}, g.caption))),
  );

  $("timeline").append(
    ...PROFILE.experience.map((job) =>
      h("div", { class: job.current ? "job current" : "job" },
        h("p", { class: "tag" }, job.dates),
        h("h3", {}, job.org),
        h("p", {}, h("strong", {}, job.role)),
        h("p", { class: "note" }, job.note)),
    ),
  );

  $("skills").append(...PROFILE.skills.map((s) => h("div", {}, h("h3", {}, s.area), h("p", {}, s.items))));

  $("info-grid").append(
    ...PROFILE.sections.map((section) =>
      h("section", { class: "card", id: section.id },
        h("h3", {}, section.title),
        h("ul", {}, section.items.map((item) => h("li", {}, item.href ? h("a", { href: item.href }, item.text) : item.text)))),
    ),
  );

  if (PROFILE.testimonials.length) {
    $("testimonials").hidden = false;
    $("quotes").append(
      ...PROFILE.testimonials.map((t) =>
        h("figure", {}, h("blockquote", {}, t.quote), h("figcaption", { class: "tag" }, `${t.name} · ${t.role}`))),
    );
  }
}

function renderProjects() {
  PROFILE.groups.forEach((group, index) => {
    const projects = PROFILE.projects.filter((p) => p.group === index);
    if (!projects.length) return;
    $("project-groups").append(
      h("div", { class: "group-head" }, h("h3", {}, group.title), h("p", { class: "tag" }, group.caption)),
      h("div", { class: "grid" }, projects.map((project, i) => projectCard(project, TINTS[i % TINTS.length]))),
    );
  });
}

function projectCard(project, tint) {
  const flow = h("div", { class: "flow", style: `background: ${tint}`, role: "img", "aria-label": `Flow: ${project.steps.join(", then ")}` });
  project.steps.forEach((step, i) => {
    if (i) flow.append(h("span", { class: "arr", "aria-hidden": "true" }, "→"));
    flow.append(h("span", { class: i === project.highlight ? "pill on" : "pill" }, step));
  });
  return h("article", { class: "card project" },
    flow,
    h("p", { class: "tag kind" }, project.kind),
    h("h3", {}, project.title),
    h("p", {}, project.summary),
    project.metric && h("div", { class: "metric" }, project.metric, h("small", {}, project.metricCaption)),
    h("button", { type: "button", class: "btn ghost", onclick: () => openCase(project.id) }, "Open case study"),
  );
}

/* ---------- Case study dialog and architecture diagram ---------- */

const SVG_NS = "http://www.w3.org/2000/svg";
function svg(tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

/** Draws inputs → core → outputs, with an optional two-way branch under the core. */
function drawDiagram(host, diagram) {
  const rows = (n) => (n === 1 ? [116] : [68, 164]);
  const height = diagram.branch ? 328 : 208;
  host.replaceChildren();
  host.style.height = `${height}px`;
  const wires = svg("svg", { width: 688, height, viewBox: `0 0 688 ${height}`, "aria-hidden": "true" });
  host.append(wires);

  const arrow = (x1, y1, x2, y2) => {
    const horizontal = y1 === y2;
    const dir = horizontal ? Math.sign(x2 - x1) : Math.sign(y2 - y1);
    const tipX = x2, tipY = y2;
    const endX = horizontal ? x2 - dir * 6 : x2;
    const endY = horizontal ? y2 : y2 - dir * 6;
    wires.append(svg("path", { class: "wire", d: `M ${x1} ${y1} L ${endX} ${endY}` }));
    const points = horizontal
      ? `${tipX},${tipY} ${tipX - dir * 8},${tipY - 4} ${tipX - dir * 8},${tipY + 4}`
      : `${tipX},${tipY} ${tipX - 4},${tipY - dir * 8} ${tipX + 4},${tipY - dir * 8}`;
    wires.append(svg("polygon", { class: "head", points }));
  };
  const node = (cls, left, top, width, boxHeight, ...content) =>
    host.append(h("div", { class: cls, style: `left:${left}px;top:${top}px;width:${width}px;height:${boxHeight}px` }, content));
  const label = (left, top, text, align = "center") =>
    host.append(h("div", { class: "edge-label", style: `left:${left}px;top:${top}px;text-align:${align}` }, text));

  diagram.inputs.forEach((input, i) => {
    const y = rows(diagram.inputs.length)[i];
    arrow(160, y, 271, y);
    node("node", 0, y - 28, 160, 56, input.text);
    label(168, y - 28, input.label);
  });
  diagram.outputs.forEach((output, i) => {
    const y = rows(diagram.outputs.length)[i];
    arrow(416, y, 527, y);
    node("node", 528, y - 28, 160, 56, output.text);
    label(424, y - 28, output.label);
  });
  node("node core", 272, 40, 144, 152, h("span", {}, h("b", {}, diagram.core.title), h("br"), diagram.core.sub));
  if (diagram.branch) {
    arrow(320, 192, 320, 239);
    arrow(368, 240, 368, 193);
    node("node", 224, 240, 240, 72, h("span", {}, h("b", {}, diagram.branch.title), h("br"), diagram.branch.sub));
    label(380, 208, diagram.branch.label, "left");
  }

  const d = diagram;
  host.setAttribute("role", "img");
  host.setAttribute("aria-label",
    `${d.inputs.map((i) => i.text).join(" and ")} go into ${d.core.title}` +
    (d.branch ? `, which works with ${d.branch.title},` : "") +
    ` and produce ${d.outputs.map((o) => o.text).join(" and ")}.`);
}

function openCase(id) {
  const project = byId[id];
  if (!project) return;
  $("case-kind").textContent = `${PROFILE.groups[project.group].title} · ${project.kind}`;
  $("case-title").textContent = project.title;
  drawDiagram($("case-diagram"), project.diagram);
  const columns = [
    ["Problem", project.problem, "var(--tint-3)"],
    ["Approach", project.approach, "var(--tint-1)"],
    ["Result", project.result, "var(--tint-2)"],
  ].filter(([, text]) => text);
  $("case-cols").replaceChildren(
    ...columns.map(([title, text, tint]) => h("div", { style: `background:${tint}` }, h("h3", {}, title), h("p", {}, text))),
  );
  const link = $("case-link");
  link.hidden = !project.link;
  if (project.link) link.href = project.link;
  $("case-dialog").showModal();
}

/* ---------- Résumé request ---------- */

function openResume() {
  const form = $("resume-form");
  const status = $("resume-status");
  status.replaceChildren();
  form.hidden = false;
  if (!CONFIG.RESUME_FORM_URL) {
    form.hidden = true;
    status.append("Résumés are shared on request. Please ",
      h("a", { href: PROFILE.links.linkedin }, "message me on LinkedIn"),
      " with your company and the role, and I will send it over.");
  }
  $("resume-dialog").showModal();
}

async function sendResumeRequest(event) {
  event.preventDefault();
  const form = $("resume-form");
  const status = $("resume-status");
  const button = $("rq-send");
  const data = Object.fromEntries(new FormData(form));
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    const response = await fetch(CONFIG.RESUME_FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, subject: "Résumé request from portfolio site" }),
    });
    if (!response.ok) throw new Error(`Form service answered ${response.status}`);
    form.reset();
    form.hidden = true;
    status.textContent = "Thanks. Your request is with me, and I will reply to your work email.";
  } catch {
    status.replaceChildren("That did not go through. Please try again, or ",
      h("a", { href: PROFILE.links.linkedin }, "message me on LinkedIn"), ".");
  } finally {
    button.disabled = false;
  }
}

/* ---------- Agent chat ---------- */

const SUGGESTIONS = [
  "What has Sree built with MCP?",
  "How does Sree evaluate agents?",
  "Match Sree to my job description",
  "Can I get the résumé?",
];
const history = []; // { role: "user" | "assistant", content: string } — what the agent is sent
let busy = false;

function addToThread(...nodes) {
  const thread = $("thread");
  thread.append(...nodes);
  thread.scrollTop = thread.scrollHeight;
}

function showAnswer(answer) {
  for (const call of answer.tools ?? []) addToThread(h("div", { class: "trace" }, `tool call → ${call}`));
  addToThread(h("div", { class: "msg agent" }, answer.reply));
  const extras = [];
  for (const id of answer.show ?? []) {
    if (byId[id]) extras.push(h("button", { type: "button", class: "chip", onclick: () => openCase(id) }, byId[id].title));
  }
  if (answer.action === "resume") {
    extras.push(h("button", { type: "button", class: "chip", onclick: openResume }, "Request résumé"));
  }
  if (extras.length) addToThread(h("div", { class: "msg-extras" }, extras));
}

async function ask(question) {
  const text = question.trim();
  if (!text || busy) return;
  busy = true;
  $("ask-button").disabled = true;
  addToThread(h("div", { class: "msg user" }, text));
  history.push({ role: "user", content: text });
  const typing = h("div", { class: "typing" }, "Thinking…");
  addToThread(typing);
  try {
    const answer = CONFIG.AGENT_URL ? await askAgent() : demoAnswer(text);
    typing.remove();
    showAnswer(answer);
    history.push({ role: "assistant", content: answer.reply });
  } catch (error) {
    typing.remove();
    history.pop();
    addToThread(h("div", { class: "msg agent" }, error.userMessage ?? "The agent could not answer just now. Please try again in a minute."));
  } finally {
    busy = false;
    $("ask-button").disabled = false;
  }
}

async function askAgent() {
  const response = await fetch(CONFIG.AGENT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: history.slice(-12) }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(`Agent answered ${response.status}`);
    if (body.error) error.userMessage = body.error;
    throw error;
  }
  return body;
}

/** Demo mode: plain keyword search in the browser, used until the agent Worker is connected. */
function demoAnswer(question) {
  const q = question.toLowerCase();
  if (/r[ée]sum[ée]|\bcv\b/.test(q)) {
    return { tools: ["offer_resume_request()"], action: "resume",
      reply: "Résumés are shared on request. Use the button below to ask Sree for it." };
  }
  if (/job description|\bjd\b/.test(q) && q.length < 80) {
    return { tools: ["match_job_description()"],
      reply: "Paste the job description here and I will list the projects that overlap with it most." };
  }
  const stop = new Set(["what", "has", "have", "does", "did", "the", "with", "and", "for", "sree", "built", "build", "about", "how", "can", "you", "her", "she", "tell", "show", "me", "any", "is", "are", "to", "of", "in", "a", "an", "my"]);
  const words = q.split(/[^a-z0-9+#.]+/).filter((w) => w.length > 1 && !stop.has(w));
  const uniqueWords = [...new Set(words)];
  const scored = PROFILE.projects
    .map((p) => {
      const d = p.diagram;
      const text = [p.title, p.kind, p.summary, p.approach, p.result, p.steps.join(" "), d.core.sub, d.branch?.label ?? "",
        d.branch?.title ?? "", ...d.outputs.map((o) => o.text)].join(" ").toLowerCase();
      // Compare on the first six letters so "evaluate" finds "evaluation" and "agents" finds "agent".
      return { p, score: uniqueWords.reduce((n, w) => n + (text.includes(w.slice(0, 6)) ? 1 : 0), 0) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const tools = [words.length > 6 ? "match_job_description(text)" : `search_projects(${JSON.stringify(words.join(" "))})`];
  if (!scored.length) {
    return { tools, reply: "I search Sree's projects by keyword and found no match for that. Try a technology such as MCP, Airflow, Spark or evaluation." };
  }
  const lines = scored.map(({ p }) => `${p.title}: ${p.summary}${p.metric ? ` (${p.metric} ${p.metricCaption})` : ""}`);
  return { tools, show: scored.map(({ p }) => p.id), reply: `Closest projects:\n${lines.join("\n")}` };
}

function setUpChat() {
  if (!CONFIG.AGENT_URL) {
    const badge = $("mode-badge");
    badge.hidden = false;
    badge.textContent = "Project search";
    document.querySelector(".chat-title h2").textContent = "Ask about my work";
  }
  $("chips").append(...SUGGESTIONS.map((text) => h("button", { type: "button", class: "chip", onclick: () => ask(text) }, text)));
  $("ask-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("ask-input");
    ask(input.value);
    input.value = "";
  });
  addToThread(h("div", { class: "msg agent" },
    CONFIG.AGENT_URL
      ? "Hi, I am Sree's portfolio agent. Ask me about a project, a skill or a result, or paste a job description and I will show where Sree fits."
      : "Hi. Ask about a technology, a skill or a result and I will find the matching projects. You can also paste a job description."));
}

/* ---------- Wiring ---------- */

renderProfile();
renderProjects();
setUpChat();
document.querySelectorAll("[data-open-resume]").forEach((button) => button.addEventListener("click", openResume));
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
document.querySelectorAll("dialog").forEach((dialog) =>
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); }));
$("resume-form").addEventListener("submit", sendResumeRequest);
