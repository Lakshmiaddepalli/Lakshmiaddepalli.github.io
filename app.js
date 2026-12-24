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
  $("hero-title").textContent = [PROFILE.title, PROFILE.location].filter(Boolean).join(" · ");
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

  $("skills-list").append(...PROFILE.skills.map((s) =>
    h("div", {}, h("h3", {}, s.area),
      // Split on commas, but not the ones inside brackets.
      h("ul", { class: "tags" }, s.items.split(/,\s*(?![^(]*\))/).map((item) => h("li", {}, item))))));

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

/* ---------- Built-in answers (no AI service): intent matching over the profile data ---------- */

const STOP = new Set(("what has have does did do the with and for sree built build about how can you her she tell show me any is are to of in a an my on at it this that we our will be or as from by who which when where your their they them more need needs looking experience experienced years year work working role team strong plus must should ability using use used knowledge skills skill etc including such know knows senior engineer engineers hiring hire desirable code new help good great").split(" "));
/** True when the word, or a close form of it ("agents"/"agent", "evaluate"/"evaluation"), is among the text's words. */
function mentions(textWords, word) {
  if (textWords.has(word)) return true;
  if (word.length < 5) return false;
  const prefix = word.slice(0, Math.min(6, word.length - 1));
  for (const t of textWords) if (t.startsWith(prefix)) return true;
  return false;
}
const wordSet = (text) => new Set(text.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean));
const tokens = (text) => [...new Set(text.toLowerCase().split(/[^a-z0-9+#]+/).filter((w) => w.length > 1 && !STOP.has(w)))];
let lastProject = null; // lets "tell me more" and "how does it work" follow on from the previous answer

function projectText(p) {
  const d = p.diagram;
  return [p.title, p.kind, p.summary, p.problem, p.approach, p.result, p.steps.join(" "), d.core.sub,
    d.branch ? `${d.branch.title} ${d.branch.sub} ${d.branch.label}` : "", ...d.outputs.map((o) => o.text)].join(" ").toLowerCase();
}

function rankProjects(words) {
  return PROFILE.projects
    .map((p) => { const text = wordSet(projectText(p)); return { p, hits: words.filter((w) => mentions(text, w)) }; })
    .filter((x) => x.hits.length)
    .sort((a, b) => b.hits.length - a.hits.length);
}

const oneLine = (p) => `${p.title}: ${p.summary}${p.metric ? ` (${p.metric} ${p.metricCaption})` : ""}`;

function describeProject(p, how) {
  const d = p.diagram;
  lastProject = p;
  const parts = [`${p.title} (${PROFILE.groups[p.group].title}). ${p.summary}`];
  if (how) {
    parts.push(`Flow: ${d.inputs.map((i) => i.text).join(" + ")} → ${d.core.title} (${d.core.sub})` +
      (d.branch ? ` ⇄ ${d.branch.title} (${d.branch.label})` : "") +
      ` → ${d.outputs.map((o) => o.text).join(" + ")}.`);
    if (p.approach) parts.push(p.approach);
  } else {
    if (p.problem) parts.push(`Problem: ${p.problem}`);
    if (p.approach) parts.push(`Approach: ${p.approach}`);
    if (p.result) parts.push(`Result: ${p.result}`);
  }
  return { tools: [`get_project("${p.id}")`], show: [p.id], reply: parts.join("\n") };
}

function sectionAnswer(id, intro) {
  const section = PROFILE.sections.find((s) => s.id === id);
  return { tools: [`get_profile("${id}")`], reply: `${intro}\n${section.items.map((i) => `• ${i.text}`).join("\n")}` };
}

function matchJob(text) {
  const words = tokens(text);
  const ranked = rankProjects(words).slice(0, 4);
  const skillHits = PROFILE.skills
    .map((s) => ({ s, hits: words.filter((w) => mentions(wordSet(`${s.area} ${s.items}`), w)) }))
    .filter((x) => x.hits.length);
  if (!ranked.length && !skillHits.length) {
    return { tools: ["match_job_description(text)"],
      reply: "I could not find an overlap between that text and Sree's projects or skills. Paste the full description, or ask about a technology directly." };
  }
  const lines = ["Where this role overlaps with Sree's work:"];
  for (const { p, hits } of ranked) lines.push(`• ${p.title} — matches ${hits.slice(0, 5).join(", ")}. ${p.result || p.summary}`);
  if (skillHits.length) lines.push(`Skill areas that match: ${skillHits.map((x) => x.s.area).join(", ")}.`);
  lines.push("This is a keyword match, so ask Sree on LinkedIn about anything it missed.");
  return { tools: ["match_job_description(text)"], show: ranked.map((x) => x.p.id), reply: lines.join("\n") };
}

function demoAnswer(question) {
  const q = question.toLowerCase().trim();
  const has = (pattern) => pattern.test(q);

  if (q.length > 280) return matchJob(question);
  if (has(/job description|\bjd\b/)) {
    return { tools: ["match_job_description()"], reply: "Paste the job description here and I will show which projects and skills overlap with it." };
  }
  if (has(/r[ée]sum[ée]|\bcv\b/)) {
    return { tools: ["offer_resume_request()"], action: "resume", reply: "Résumés are shared on request. Use the button below to ask Sree for it." };
  }
  if (has(/^(hi|hello|hey|hola|good (morning|afternoon|evening))\b/)) {
    return { reply: "Hello. I can tell you about Sree's projects, experience, skills, awards and education, or check a job description against her work. What would you like to know?" };
  }
  if (has(/salary|compensation|visa|sponsor|relocat|notice period|\bage\b|address|phone|email/)) {
    return { reply: "I don't have that information. The best way to ask Sree directly is a message on LinkedIn.", tools: [] };
  }
  if (has(/contact|reach|hire|hiring|interview|get in touch|connect|available|linkedin/)) {
    return { tools: ['get_profile("contact")'], action: "resume",
      reply: `The best way to reach Sree is a LinkedIn message: ${PROFILE.links.linkedin}\nYou can also request her résumé below.` };
  }

  // A named project, or a follow-up about the previous one.
  const named = PROFILE.projects.find((p) => {
    const title = p.title.toLowerCase();
    const short = title.replace(/\b(agent|connector|workflows|vs deep rl| for datahub)\b/g, "").trim();
    return q.includes(title) || (short.length > 4 && q.includes(short)) || q.includes(p.id + " ") ;
  });
  const asksHow = has(/how (does|did|do)|architecture|work(s|ed)?\b|under the hood|design|diagram|built\?/);
  if (named) return describeProject(named, asksHow && !has(/evaluate/));
  if (lastProject && has(/^(tell me more|more|go on|details?|and\b|what about it|how (does|did) (it|that) work|the (result|problem|approach)|why)/)) {
    return describeProject(lastProject, asksHow);
  }

  if (has(/award|prize|recogni|hackathon win|won\b/)) return sectionAnswer("awards", "Sree's awards:");
  if (has(/open.?source|contribut|pull request|\bpr\b/)) return sectionAnswer("open-source", "Sree's open source work:");
  if (has(/educat|degree|master|universit|nyu|study|studied|paper|publication|publish/)) return sectionAnswer("education", "Education and publication:");
  if (has(/certif/)) return sectionAnswer("certifications", "Certifications:");
  if (has(/conference|summit|speak|talk/)) return sectionAnswer("conferences", "Conferences Sree has attended:");
  if (has(/communit|mentor|volunteer|judge|women/)) return sectionAnswer("community", "Community work:");

  const company = PROFILE.experience.find((job) => q.includes(job.org.toLowerCase().split(" ")[0]));
  if (company && !has(/project|built|build/)) {
    const group = PROFILE.groups.findIndex((g) => g.title.toLowerCase().includes(company.org.toLowerCase().split(" ")[0]));
    const projects = group >= 0 ? PROFILE.projects.filter((p) => p.group === group) : PROFILE.projects.filter((p) => projectText(p).includes(company.org.toLowerCase()));
    return { tools: [`get_profile("experience", "${company.org}")`], show: projects.slice(0, 4).map((p) => p.id),
      reply: `${company.org}, ${company.dates}: ${company.role}. ${company.note}` + (projects.length ? `\nProjects there: ${projects.map((p) => p.title).join(", ")}.` : "") };
  }
  if (has(/experience|background|career|worked|work history|companies|how long|how many years|current(ly)? (role|job|work)|where does|does she work/)) {
    return { tools: ['get_profile("experience")'],
      reply: `Sree has ${PROFILE.glance[0].value} of software engineering experience:\n${PROFILE.experience.map((j) => `• ${j.dates}: ${j.role}, ${j.org}`).join("\n")}` };
  }
  if (has(/skill|tech stack|technolog|tools|languages|good at|strength|expert/)) {
    return { tools: ['get_profile("skills")'], reply: `Sree's main skill areas:\n${PROFILE.skills.map((s) => `• ${s.area}: ${s.items}`).join("\n")}` };
  }
  if (has(/who is|about (sree|her|you)|introduc|summary|summari[sz]e|overview|tell me about sree|what does (sree|she) do/)) {
    return { tools: ['get_profile("about")'], reply: `${PROFILE.name} is a ${PROFILE.title} with ${PROFILE.glance[0].value} of experience. In her words: "${PROFILE.about[0]}"` };
  }
  if (has(/\b(best|top|favou?rite|main|biggest|impressive|proud)\b.*\b(projects?|work)\b|\b(all|list|how many)\b.*\bprojects?\b|^(what|which) projects|^projects?\??$/)) {
    const top = has(/best|top|favou?rite|main|biggest|impressive/) ? PROFILE.projects.filter((p) => p.group === 0).slice(0, 4) : null;
    if (top) return { tools: ["search_projects(featured)"], show: top.map((p) => p.id), reply: `The work Sree leads with:\n${top.map((p) => `• ${oneLine(p)}`).join("\n")}` };
    return { tools: ["list_projects()"],
      reply: PROFILE.groups.map((g, i) => `${g.title}: ${PROFILE.projects.filter((p) => p.group === i).map((p) => p.title).join(", ")}.`).join("\n") + "\nName one and I will go into detail." };
  }

  // Otherwise: search the projects for the topic.
  const words = tokens(q);
  const ranked = rankProjects(words).slice(0, 3);
  const tools = [`search_projects(${JSON.stringify(words.join(" "))})`];
  const skill = PROFILE.skills.find((sk) => words.some((w) => mentions(wordSet(sk.items), w)));
  if (!ranked.length && skill) {
    return { tools: ['get_profile("skills")'], reply: `Yes, that is part of Sree's ${skill.area} work: ${skill.items}.` };
  }
  if (!ranked.length) {
    return { tools, reply: "I did not find that in Sree's projects. Try a technology (MCP, Airflow, Spark, evaluation), a company, or ask about her experience, skills or awards." };
  }
  if (ranked.length === 1 || ranked[0].hits.length > ranked[1].hits.length + 1) {
    const answer = describeProject(ranked[0].p, asksHow);
    return { ...answer, tools: [...tools, ...answer.tools] };
  }
  lastProject = ranked[0].p;
  const topic = words.filter((w) => ranked.some((r) => r.hits.includes(w))).join(", ");
  return { tools, show: ranked.map((x) => x.p.id),
    reply: `Projects that involve ${topic}:\n${ranked.map(({ p }) => `• ${oneLine(p)}`).join("\n")}\nName one for the details, or open its case study below.` };
}

function setUpChat() {
  if (!CONFIG.AGENT_URL) {
    const badge = $("mode-badge");
    badge.hidden = false;
    badge.textContent = "Answers from my project data";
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
      : "Hi. Ask me about Sree's projects, experience, skills or awards, or paste a job description and I will show where her work overlaps."));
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

// The sections are drawn by this script, so a link like #skills has to be followed again once they exist.
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
