(function () {
  const KEY = "resume-builder:v1";
  const $ = (id) => document.getElementById(id);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const esc = window.resumeUtils.esc;

  // Keep the template's footer date current on every load, regardless of the
  // date stored in the source file or a previous browser-local edit.
  function currentResumeDate() {
    const now = new Date();
    return `${String(now.getDate()).padStart(2, "0")} ${now.toLocaleString("en-GB", { month: "short" })}, ${now.getFullYear()}`;
  }
  const today = currentResumeDate();
  window.DEFAULT_RESUME.lastUpdated = today;

  // ---------- load: repo version (js/resume-data.js) vs this browser's edits ----------
  // localStorage keeps { base, data, savedAt }: base = the repo version the edits started from.
  const repoJson = () => JSON.stringify(window.DEFAULT_RESUME);
  const RECENT_SAVE_MS = 10 * 60 * 1000; // Pages needs a minute or so to redeploy after "Save to GitHub"

  function loadState() {
    const fresh = () => ({ base: repoJson(), data: clone(window.DEFAULT_RESUME), savedAt: 0 });
    let st = null;
    try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* ignore */ }
    if (!st) return fresh();
    if (!st.base) st = { base: repoJson(), data: st, savedAt: 0 }; // legacy format
    if (st.base === repoJson()) return st;
    const edited = JSON.stringify(st.data) !== st.base;
    const recentSave = st.savedAt && Date.now() - st.savedAt < RECENT_SAVE_MS;
    if (!edited) return recentSave ? st : fresh();
    return confirm("The resume in the repo changed, and this browser has edits that are not on GitHub.\n\nOK = keep my local edits\nCancel = load the repo version (local edits are discarded)")
      ? st : fresh();
  }
  let state = loadState();
  let data = state.data;
  // Keep Tide's confirmed last working date consistent, including when restoring older local edits.
  const tideJob = data.experience?.find((job) => job.company === "Tide");
  if (tideJob) tideJob.period = "01/09/2025 - 06/02/2027";

  // Refresh the footer date even when this browser restores previously saved local edits.
  data.lastUpdated = today;
  try {
    const baseline = JSON.parse(state.base);
    const baselineTideJob = baseline.experience?.find((job) => job.company === "Tide");
    if (baselineTideJob) baselineTideJob.period = "01/09/2025 - 06/02/2027";
    baseline.lastUpdated = today;
    state.base = JSON.stringify(baseline);
  } catch (e) {
    state.base = repoJson();
  }
  const persist = () => localStorage.setItem(KEY, JSON.stringify({ base: state.base, data, savedAt: state.savedAt || 0 }));
  persist();

  // ---------- schema ----------
  // type: text | area | list (array of strings, one per line) | items (array of objects)
  const SCHEMA = [
    { title: "Basics", open: true, fields: [
      { path: ["name"], label: "Name", type: "text" },
      { path: ["summary"], label: "Summary (**bold** supported)", type: "area" },
      { path: ["lastUpdated"], label: "Last updated", type: "text" },
      { path: ["page1Jobs"], label: "Jobs on page 1 (PPTX export only; the page flows automatically)", type: "number" },
      { path: ["fontSize"], label: "Base font size (pt) - lower it if a page overflows", type: "number", step: "0.1" }
    ]},
    { title: "Contact", fields: [
      { path: ["contact"], type: "items", itemLabel: (i) => i.label, blank: { label: "", value: "", href: "" }, sub: [
        { key: "label", label: "Label", type: "text" }, { key: "value", label: "Text shown", type: "text" }, { key: "href", label: "Link (optional)", type: "text" }
      ]}
    ]},
    { title: "Domain expertise", fields: [{ path: ["domains"], label: "One per line", type: "list" }] },
    { title: "Technical skills", fields: [
      { path: ["skills"], type: "items", itemLabel: (i) => i.label, blank: { label: "", value: "" }, sub: [
        { key: "label", label: "Label", type: "text" }, { key: "value", label: "Values", type: "text" }
      ]}
    ]},
    { title: "Education", fields: [
      { path: ["education"], type: "items", itemLabel: (i) => i.school, blank: { school: "", period: "", lines: [] }, sub: [
        { key: "school", label: "School", type: "text" }, { key: "period", label: "Period", type: "text" }, { key: "lines", label: "Lines (one per line)", type: "list" }
      ]}
    ]},
    { title: "Work experience", fields: [
      { path: ["experience"], type: "items", itemLabel: (i) => `${i.company} (${i.period})`, blank: { company: "", period: "", designation: "", achievements: [], location: "" }, sub: [
        { key: "company", label: "Company", type: "text" }, { key: "period", label: "Period", type: "text" },
        { key: "designation", label: "Designation", type: "text" },
        { key: "achievements", label: "Achievements (one per line, **bold** supported)", type: "list" },
        { key: "location", label: "Location", type: "text" }
      ]}
    ]},
    { title: "Projects", fields: [
      { path: ["projects"], type: "items", itemLabel: (i) => i.name, blank: { name: "", url: "", points: [] }, sub: [
        { key: "name", label: "Name", type: "text" }, { key: "url", label: "Link", type: "text" },
        { key: "points", label: "Points (one per line)", type: "list" }
      ]}
    ]},
    { title: "Certifications", fields: [{ path: ["certifications"], label: "One per line", type: "list" }] },
    { title: "Awards and recognitions", fields: [{ path: ["awards"], label: "One per line (**bold** supported)", type: "list" }] }
  ];

  // ---------- helpers ----------
  const get = (obj, path) => path.reduce((o, k) => (o == null ? o : o[k]), obj);
  function set(obj, path, val) {
    const last = path[path.length - 1];
    get(obj, path.slice(0, -1))[last] = val;
  }

  const isDirty = () => JSON.stringify(data) !== state.base;
  function updateStatus(msg) {
    $("status").textContent = msg || (isDirty() ? "Edited - saved in this browser only, not on GitHub yet" : "Matches the GitHub version");
  }
  function changed(rerenderEditor) {
    persist();
    updateStatus();
    renderPreview();
    if (rerenderEditor) renderEditor();
  }

  // ---------- editor ----------
  function fieldHtml(f, path) {
    const val = get(data, path);
    const p = esc(JSON.stringify(path));
    if (f.type === "list") {
      return `<label>${esc(f.label)}</label><textarea data-path="${p}" data-kind="list" rows="${Math.min(12, Math.max(3, (val || []).length + 1))}">${esc((val || []).join("\n"))}</textarea>`;
    }
    if (f.type === "area") return `<label>${esc(f.label)}</label><textarea data-path="${p}" data-kind="text" rows="5">${esc(val)}</textarea>`;
    if (f.type === "number") return `<label>${esc(f.label)}</label><input type="number" min="0" step="${f.step || 1}" data-path="${p}" data-kind="number" value="${esc(val)}">`;
    return `<label>${esc(f.label)}</label><input type="text" data-path="${p}" data-kind="text" value="${esc(val)}">`;
  }

  function itemsHtml(f) {
    const arr = get(data, f.path) || [];
    const items = arr.map((item, i) => {
      const base = [...f.path, i];
      const inner = f.sub.map((s) => fieldHtml(s, [...base, s.key])).join("");
      return `<div class="item"><div class="item-head"><span class="grow">${i + 1}. ${esc(f.itemLabel(item) || "(untitled)")}</span>
        <button class="mini" data-act="up" data-path="${esc(JSON.stringify(f.path))}" data-i="${i}">&uarr;</button>
        <button class="mini" data-act="down" data-path="${esc(JSON.stringify(f.path))}" data-i="${i}">&darr;</button>
        <button class="mini" data-act="del" data-path="${esc(JSON.stringify(f.path))}" data-i="${i}">Delete</button></div>${inner}</div>`;
    }).join("");
    return items + `<button class="add" data-act="add" data-path="${esc(JSON.stringify(f.path))}">+ Add</button>`;
  }

  function renderEditor() {
    const ed = $("editor");
    const openSet = new Set([...ed.querySelectorAll("details[open] > summary")].map((s) => s.textContent));
    const scroll = ed.scrollTop;
    ed.innerHTML = SCHEMA.map((sec) => {
      const isOpen = openSet.size ? openSet.has(sec.title) : sec.open;
      const body = sec.fields.map((f) => (f.type === "items" ? itemsHtml(f) : fieldHtml(f, f.path))).join("");
      return `<details ${isOpen ? "open" : ""}><summary>${esc(sec.title)}</summary><div class="body">${body}</div></details>`;
    }).join("");
    ed.scrollTop = scroll;
  }

  $("editor").addEventListener("input", (e) => {
    const t = e.target;
    if (!t.dataset.path) return;
    const path = JSON.parse(t.dataset.path);
    let v = t.value;
    if (t.dataset.kind === "list") v = v.split("\n");
    if (t.dataset.kind === "number") v = Number(v) || 0;
    set(data, path, v);
    changed(false);
  });

  $("editor").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    const path = JSON.parse(b.dataset.path);
    const arr = get(data, path);
    const i = Number(b.dataset.i);
    const f = SCHEMA.flatMap((s) => s.fields).find((x) => JSON.stringify(x.path) === JSON.stringify(path));
    if (b.dataset.act === "add") arr.push(clone(f.blank));
    if (b.dataset.act === "del" && confirm("Delete this entry?")) arr.splice(i, 1);
    if (b.dataset.act === "up" && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
    if (b.dataset.act === "down" && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
    changed(true);
  });

  // ---------- preview ----------
  function renderPreview() {
    const pv = $("preview");
    const scroll = [pv.scrollLeft, pv.scrollTop];
    pv.innerHTML = window.renderResume(data);
    window.paginateResume(pv);
    pv.querySelector(".sheets").style.setProperty("--zoom", $("zoom").value);
    pv.querySelectorAll(".sheet").forEach((sh) => {
      // sheet 1: main column or sidebar overflowing; sheet 2: whole sheet
      const over = sh.dataset.page === "1"
        ? [...sh.querySelectorAll(".side, .main")].some((c) => c.scrollHeight > sh.clientHeight + 1)
        : sh.scrollHeight > sh.clientHeight + 1;
      if (over) sh.insertAdjacentHTML("afterbegin", `<div class="overflow-flag">Page ${sh.dataset.page} overflows A4 - trim text or lower the font size</div>`);
    });
    [pv.scrollLeft, pv.scrollTop] = scroll;
  }

  // ---------- toolbar ----------
  $("zoom").addEventListener("change", () => {
    document.querySelector(".sheets").style.setProperty("--zoom", $("zoom").value);
  });

  $("btn-pdf").addEventListener("click", () => {
    const prev = document.title;
    document.title = `${data.name.replace(/\s+/g, "_")}_Resume`;
    window.print();
    document.title = prev;
  });

  $("btn-pptx").addEventListener("click", async () => {
    if (!(window.PptxGenJS && window.JSZip)) return alert("pptxgenjs or JSZip failed to load (needs internet for the CDN).");
    try {
      await window.exportPptx(data, `${data.name.replace(/\s+/g, "_")}_Resume.pptx`);
    } catch (err) {
      alert("PPTX export failed: " + err.message);
    }
  });

  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  $("btn-json").addEventListener("click", () => download("resume.json", JSON.stringify(data, null, 2), "application/json"));
  $("btn-import").addEventListener("click", () => $("file-import").click());
  $("file-import").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const obj = JSON.parse(await f.text());
      if (!obj.name || !Array.isArray(obj.experience)) throw new Error("Not a resume JSON");
      data = obj;
      changed(true);
    } catch (err) {
      alert("Import failed: " + err.message);
    }
    e.target.value = "";
  });
  $("btn-reset").addEventListener("click", () => {
    if (!confirm("Discard browser edits and reload the default resume data?")) return;
    state = { base: repoJson(), data: clone(window.DEFAULT_RESUME), savedAt: 0 };
    data = state.data;
    changed(true);
  });

  // ---------- Save to GitHub (Contents API; token stays in this browser) ----------
  const GH_KEY = "resume-builder:gh";
  const ghCfg = () => {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(GH_KEY)) || {}; } catch (e) { /* ignore */ }
    return Object.assign({ owner: "shubhamsinghaltide", repo: "resume-builder", branch: "main", path: "js/resume-data.js", token: "" }, s);
  };
  const dataFileText = () =>
    "// Resume content (edited via the page's \"Save to GitHub\" button, or by hand).\n" +
    "// Use **double asterisks** for bold and [text](url) for links.\n" +
    "window.DEFAULT_RESUME = " + JSON.stringify(data, null, 2) + ";\n";

  function openGhDialog() {
    const c = ghCfg();
    ["owner", "repo", "branch", "path", "token"].forEach((k) => ($("gh-" + k).value = c[k]));
    $("gh-dialog").showModal();
  }
  $("btn-gh-settings").addEventListener("click", openGhDialog);
  $("gh-cancel").addEventListener("click", () => $("gh-dialog").close());
  $("gh-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const c = {};
    ["owner", "repo", "branch", "path", "token"].forEach((k) => (c[k] = $("gh-" + k).value.trim()));
    localStorage.setItem(GH_KEY, JSON.stringify(c));
    $("gh-dialog").close();
    updateStatus("GitHub settings saved in this browser");
  });
  $("gh-forget").addEventListener("click", () => {
    localStorage.removeItem(GH_KEY);
    $("gh-token").value = "";
    $("gh-dialog").close();
    updateStatus("GitHub token removed from this browser");
  });

  $("btn-gh-save").addEventListener("click", async () => {
    const c = ghCfg();
    if (!c.token) return openGhDialog();
    const api = `https://api.github.com/repos/${c.owner}/${c.repo}/contents/${c.path}`;
    const headers = { Authorization: `Bearer ${c.token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    const btn = $("btn-gh-save");
    btn.disabled = true;
    updateStatus("Saving to GitHub...");
    try {
      // Stamp today's date (e.g. "09 Dec, 2026") so the footer reflects each save
      const now = new Date();
      data.lastUpdated = `${String(now.getDate()).padStart(2, "0")} ${now.toLocaleString("en-GB", { month: "short" })}, ${now.getFullYear()}`;
      renderEditor();
      renderPreview();
      let sha;
      const g = await fetch(`${api}?ref=${encodeURIComponent(c.branch)}`, { headers });
      if (g.ok) sha = (await g.json()).sha;
      else if (g.status !== 404) throw new Error(`GitHub said ${g.status} while reading the file. ${g.status === 401 || g.status === 403 ? "Check the token and its Contents permission." : ""}`);
      const body = { message: "Update resume content", branch: c.branch, content: btoa(unescape(encodeURIComponent(dataFileText()))) };
      if (sha) body.sha = sha;
      const p = await fetch(api, { method: "PUT", headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!p.ok) {
        const m = await p.json().catch(() => ({}));
        throw new Error(`GitHub said ${p.status}: ${m.message || "save failed"}`);
      }
      state.base = JSON.stringify(data);
      state.savedAt = Date.now();
      persist();
      updateStatus("Saved to GitHub. The live page updates after the Pages deploy (about a minute).");
    } catch (err) {
      updateStatus("GitHub save failed");
      alert(err.message);
    } finally {
      btn.disabled = false;
    }
  });

  renderEditor();
  renderPreview();
  updateStatus();
})();
