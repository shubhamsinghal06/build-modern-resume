// Renders the resume data as two A4 sheets (HTML).
(function () {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // **bold** markup -> <strong>; bare URLs -> links
  const md = (s) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
      .replace(/(?<!["'>=])(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>');

  const lines = (arr) => (arr || []).filter((x) => String(x).trim());

  function sideHtml(d) {
    const contact = (d.contact || [])
      .map((c) => {
        const val = c.href ? `<a href="${esc(c.href)}">${esc(c.value)}</a>` : esc(c.value);
        return `<div><strong>${esc(c.label)}:</strong> ${val}</div>`;
      })
      .join("");
    const domains = lines(d.domains).map((x) => `<li>${esc(x)}</li>`).join("");
    const skills = (d.skills || []).map((s) => `<li><strong>${esc(s.label)}:</strong> ${esc(s.value)}</li>`).join("");
    return `<div class="side">
      <div class="name">${esc(d.name)}</div>
      <div class="contact">${contact}</div>
      <h3>Domain Expertise</h3><ul>${domains}</ul>
      <h3>Technical Skills</h3><ul>${skills}</ul>
    </div>`;
  }

  function eduHtml(d) {
    return (d.education || [])
      .map((e) => {
        const head = esc(e.school) + (e.period ? ` (${esc(e.period)})` : "");
        return `<div class="entry blk"><div class="head">${head}</div><ul>${lines(e.lines).map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>`;
      })
      .join("");
  }

  function expHtml(list) {
    return list
      .map((j) => {
        const ach = lines(j.achievements).map((a) => `<li>${md(a)}</li>`).join("");
        return `<div class="entry blk"><div class="head">${esc(j.company)} (${esc(j.period)})</div>
          <ul>
            <li>Designation: ${esc(j.designation)}</li>
            <li>Achievement:<ul>${ach}</ul></li>
            <li>Location: <strong>${esc(j.location)}</strong></li>
          </ul></div>`;
      })
      .join("");
  }

  function projHtml(d) {
    return (d.projects || [])
      .map((p) => {
        const name = p.url ? `<a href="${esc(p.url)}">${esc(p.name)} &#128279;</a>` : esc(p.name);
        return `<div class="proj entry blk" data-grid="1"><div class="head">${name}</div><ul>${lines(p.points).map((l) => `<li>${md(l)}</li>`).join("")}</ul></div>`;
      })
      .join("");
  }

  function plainList(arr) {
    return `<ul class="list-plain blk">${lines(arr).map((x) => `<li>${md(x)}</li>`).join("")}</ul>`;
  }

  // Page 1 is rendered with ALL content; paginate() then moves whole blocks onto extra pages.
  window.renderResume = function (d) {
    const fs = Number(d.fontSize) || 8;
    const t = (s) => `<div class="sec-title blk">${s}</div>`;
    return `<div class="sheets" style="--fs:${fs}pt"><div class="sheet p1" data-page="1" style="font-size:${fs}pt">
      ${sideHtml(d)}
      <div class="main">
        <div class="summary">${md(d.summary)}</div>
        ${t("Education")}${eduHtml(d)}
        ${t("Work Experience")}${expHtml(d.experience || [])}
        ${t("Projects")}${projHtml(d)}
        ${t("Certifications")}${plainList(d.certifications)}
        ${t("Awards and Recognitions")}${plainList(d.awards)}
        ${d.lastUpdated ? `<div class="updated blk">Last Updated: ${esc(d.lastUpdated)}</div>` : ""}
      </div></div></div>`;
  };

  // Flows blocks across A4 sheets without cropping. Page 1 = sidebar + main column; later pages = full width.
  window.paginateResume = function (root) {
    const sheets = root.querySelector(".sheets");
    const p1 = sheets.querySelector(".sheet.p1");
    const main = p1.querySelector(".main");
    const fs = sheets.style.getPropertyValue("--fs");
    const blocks = [...main.querySelectorAll(":scope > .blk")];
    blocks.forEach((b) => b.remove());

    const append = (container, b) => {
      if (b.dataset.grid) {
        let g = container.lastElementChild;
        if (!g || !g.classList.contains("proj-grid")) {
          g = document.createElement("div");
          g.className = "proj-grid";
          container.appendChild(g);
        }
        g.appendChild(b);
      } else container.appendChild(b);
    };
    const detach = (b) => {
      const g = b.parentElement;
      b.remove();
      if (g && g.classList.contains("proj-grid") && !g.children.length) g.remove();
    };

    // returns the blocks that did not fit
    const fill = (container, list, isOver) => {
      const placed = [];
      for (const b of list) {
        append(container, b);
        placed.push(b);
        if (!isOver()) continue;
        const popped = [placed.pop()];
        detach(popped[0]);
        while (placed.length && placed[placed.length - 1].classList.contains("sec-title")) {
          const t = placed.pop();
          detach(t);
          popped.unshift(t);
        }
        if (!placed.length) {
          // nothing fits even on an empty page: keep it (flagged as overflow) to avoid looping forever
          popped.forEach((p) => { append(container, p); placed.push(p); });
        }
        break;
      }
      return list.slice(placed.length);
    };

    let rest = fill(main, blocks, () => main.offsetHeight > p1.clientHeight);
    let pageNo = 1;
    while (rest.length && pageNo < 10) {
      pageNo++;
      const sh = document.createElement("div");
      sh.className = "sheet p2";
      sh.dataset.page = String(pageNo);
      sh.style.fontSize = fs;
      sheets.appendChild(sh);
      rest = fill(sh, rest, () => sh.scrollHeight > sh.clientHeight + 1);
    }
  };
  window.resumeUtils = { esc, md };
})();
