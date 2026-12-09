// Regenerates a PPTX from the resume data (best-effort A4 layout, editable text).
(function () {
  const DARK = "2E3A47";
  const INK = "1D232A";

  // "**bold** text" -> pptxgenjs runs
  function runs(text, base) {
    const out = [];
    String(text).split(/(\*\*.+?\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g).forEach((part) => {
      if (!part) return;
      const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
      if (link) out.push({ text: link[1], options: { ...base, hyperlink: { url: link[2] } } });
      else if (part.startsWith("**")) out.push({ text: part.slice(2, -2), options: { ...base, bold: true } });
      else out.push({ text: part, options: { ...base } });
    });
    return out;
  }

  // Builds an array of paragraphs; each paragraph = array of runs, last run gets breakLine
  function para(rs, popts) {
    const arr = rs.map((r) => ({ text: r.text, options: { ...r.options } }));
    Object.assign(arr[arr.length - 1].options, { breakLine: true });
    arr[0].options = { ...arr[0].options, ...popts };
    return arr;
  }

  function flat(paras) {
    return paras.reduce((a, p) => a.concat(p), []);
  }

  window.exportPptx = async function (d, fileName) {
    const pres = new PptxGenJS();
    pres.defineLayout({ name: "A4", width: 8.27, height: 11.69 });
    pres.layout = "A4";
    pres.title = `${d.name} - Resume`;
    pres.author = d.name;

    const F = "Calibri";
    const body = { fontFace: F, fontSize: 8, color: INK };
    const bul = (indent) => ({ bullet: { indent: indent || 9 }, paraSpaceAfter: 1.5 });
    const heading = (t, color, size) => para([{ text: t, options: { fontFace: F, bold: true, fontSize: size || 11, color } }], { align: "center", paraSpaceBefore: 6, paraSpaceAfter: 3 });

    const expParas = (list) => {
      const ps = [];
      list.forEach((j) => {
        ps.push(para([{ text: `${j.company} (${j.period})`, options: { ...body, bold: true, fontSize: 9, color: DARK } }], { paraSpaceBefore: 5, paraSpaceAfter: 1 }));
        ps.push(para([{ text: `Designation: ${j.designation}`, options: body }], bul()));
        ps.push(para([{ text: "Achievement:", options: body }], bul()));
        (j.achievements || []).filter((a) => a.trim()).forEach((a) => ps.push(para(runs(a, body), { bullet: { indent: 9 }, indentLevel: 1, paraSpaceAfter: 1 })));
        ps.push(para([{ text: "Location: ", options: body }, { text: j.location, options: { ...body, bold: true } }], bul()));
      });
      return ps;
    };

    // ---------- slide 1 ----------
    const s1 = pres.addSlide();
    s1.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 2.55, h: 11.69, fill: { color: DARK }, line: { color: DARK }, objectName: "Sidebar" });
    s1.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 2.55, h: 0.55, fill: { color: "FFFFFF" }, line: { color: "FFFFFF" }, objectName: "Name bar" });
    s1.addText(d.name, { x: 0, y: 0, w: 2.55, h: 0.55, align: "center", valign: "middle", bold: true, fontSize: 15, fontFace: F, color: DARK, isTextBox: true, margin: 0 });

    const sideW = { fontFace: F, fontSize: 7.5, color: "FFFFFF" };
    const side = [];
    (d.contact || []).forEach((c) => {
      const val = { text: c.value, options: { ...sideW, ...(c.href ? { hyperlink: { url: c.href }, color: "FFFFFF" } : {}) } };
      side.push(para([{ text: `${c.label}: `, options: { ...sideW, bold: true } }, val], { paraSpaceAfter: 2 }));
    });
    side.push(para([{ text: "Domain Expertise", options: { ...sideW, bold: true, fontSize: 10, color: DARK, highlight: "FFFFFF" } }], { align: "center", paraSpaceBefore: 8, paraSpaceAfter: 3 }));
    (d.domains || []).filter((x) => x.trim()).forEach((x) => side.push(para([{ text: x, options: sideW }], { bullet: { indent: 9 }, paraSpaceAfter: 2 })));
    side.push(para([{ text: "Technical Skills", options: { ...sideW, bold: true, fontSize: 10, color: DARK, highlight: "FFFFFF" } }], { align: "center", paraSpaceBefore: 8, paraSpaceAfter: 3 }));
    (d.skills || []).forEach((s) => side.push(para([{ text: `${s.label}: `, options: { ...sideW, bold: true } }, { text: s.value, options: sideW }], { bullet: { indent: 9 }, paraSpaceAfter: 2 })));
    s1.addText(flat(side), { x: 0.1, y: 0.65, w: 2.35, h: 10.95, valign: "top", margin: 0, fit: "shrink", isTextBox: true, objectName: "Sidebar text" });

    // summary box
    s1.addText(runs(d.summary, { fontFace: F, fontSize: 9, color: "FFFFFF" }), { x: 2.7, y: 0.2, w: 5.4, h: 0.75, fill: { color: DARK }, valign: "middle", margin: [2, 6, 2, 6], fit: "shrink", isTextBox: true, objectName: "Summary" });

    const n = Math.max(0, Math.min(d.experience.length, Number(d.page1Jobs) || 0));
    const main = [];
    main.push(heading("Education", DARK, 11));
    (d.education || []).forEach((e) => {
      main.push(para([{ text: e.school + (e.period ? ` (${e.period})` : ""), options: { ...body, bold: true, fontSize: 9, color: DARK } }], { paraSpaceBefore: 3 }));
      (e.lines || []).filter((l) => l.trim()).forEach((l) => main.push(para([{ text: l, options: body }], bul())));
    });
    main.push(heading("Work Experience", DARK, 11));
    main.push(...expParas(d.experience.slice(0, n)));
    s1.addText(flat(main), { x: 2.7, y: 1.05, w: 5.4, h: 10.55, valign: "top", margin: 0, fit: "shrink", isTextBox: true, objectName: "Main text" });

    // ---------- slide 2 ----------
    const s2 = pres.addSlide();
    const p2 = [];
    const rest = d.experience.slice(n);
    if (rest.length) {
      p2.push(heading("Work Experience", DARK, 11));
      p2.push(...expParas(rest));
    }
    p2.push(heading("Projects", DARK, 11));
    (d.projects || []).forEach((p) => {
      const nameRun = { text: p.name, options: { ...body, bold: true, fontSize: 9, color: DARK, ...(p.url ? { hyperlink: { url: p.url } } : {}) } };
      p2.push(para([nameRun], { paraSpaceBefore: 3 }));
      (p.points || []).filter((x) => x.trim()).forEach((x) => p2.push(para(runs(x, body), bul())));
    });
    p2.push(heading("Certifications", DARK, 11));
    (d.certifications || []).filter((x) => x.trim()).forEach((x) => p2.push(para(runs(x, body), bul())));
    p2.push(heading("Awards and Recognitions", DARK, 11));
    (d.awards || []).filter((x) => x.trim()).forEach((x) => p2.push(para(runs(x, body), bul())));
    if (d.lastUpdated) p2.push(para([{ text: `Last Updated: ${d.lastUpdated}`, options: { ...body, color: "6B7783", fontSize: 7.5 } }], { align: "right", paraSpaceBefore: 6 }));
    s2.addText(flat(p2), { x: 0.5, y: 0.4, w: 7.27, h: 10.9, valign: "top", margin: 0, fit: "shrink", isTextBox: true, objectName: "Page 2 text" });

    // pptxgenjs writes a stray <a:pPr><a:buNone/> after every run of a rich-text paragraph,
    // which makes viewers drop the bullet. Strip those (any pPr that follows a run).
    const buf = await pres.write({ outputType: "arraybuffer" });
    const zip = await JSZip.loadAsync(buf);
    for (const name of Object.keys(zip.files).filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n))) {
      const xml = await zip.file(name).async("string");
      zip.file(name, xml.replace(/(<\/a:r>)<a:pPr[^>]*?(?:\/>|>.*?<\/a:pPr>)/g, "$1"));
    }
    const out = await zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
    if (fileName === null) return out; // for tests
    const a = document.createElement("a");
    a.href = URL.createObjectURL(out);
    a.download = fileName || "Resume.pptx";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
})();
