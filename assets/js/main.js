/* Builds the pages from content.js. You shouldn't need to edit this file.

   Draft mode: when you open the site from your computer (or add ?draft=1
   to the address), TODO placeholders and missing images are shown in
   yellow so you can see what is left to fill in. On the live site they
   are hidden automatically. */

(function () {
  const S = SITE;
  const params = new URLSearchParams(location.search);
  const DRAFT =
    location.protocol === "file:" ||
    ["localhost", "127.0.0.1"].includes(location.hostname) ||
    params.has("draft");

  const isTodo = (t) => typeof t === "string" && t.trim().toUpperCase().startsWith("TODO");
  const keep = (t) => t && (!isTodo(t) || DRAFT);
  const esc = (t) =>
    String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const txt = (t) => (isTodo(t) ? `<span class="todo">${esc(t)}</span>` : esc(t));
  const $ = (id) => document.getElementById(id);
  const imgPath = (p, file) =>
    file.startsWith("youtube:") ? `https://img.youtube.com/vi/${file.slice(8)}/hqdefault.jpg` : `assets/img/projects/${p.id}/${file}`;
  const list = (items, sep) => items.filter(keep).map(txt).join(sep);
  const badge = (p) => (p.status ? `<span class="badge">${esc(p.status)}</span>` : "");
  const catOf = (p) => (S.categories || []).find((c) => c.name === p.category);

  // Small hand-drawn doodles, one per category (like the Project Notes doc).
  // The "wobble" filter roughens the lines so they look drawn with a pen.
  const DOODLES = {
    antenna: '<path d="M20 34 L20 16 M14 34 L20 22 L26 34 M15 34 L25 34"/><circle cx="20" cy="13" r="2.6"/><path d="M13 8 Q9.5 13 13 18 M27 8 Q30.5 13 27 18 M9 5 Q3.5 13 9 21 M31 5 Q36.5 13 31 21"/>',
    wave: '<path d="M4 22 Q9 6 14 20 T24 20 T36 14"/>',
    notes: '<path d="M14 30 L14 9 L30 6 L30 26"/><ellipse cx="10.5" cy="30" rx="4" ry="3"/><ellipse cx="26.5" cy="26" rx="4" ry="3"/><path d="M14 14 L30 11"/>',
    network: '<circle cx="8" cy="12" r="3"/><circle cx="8" cy="28" r="3"/><circle cx="20" cy="8" r="3"/><circle cx="20" cy="20" r="3"/><circle cx="20" cy="32" r="3"/><circle cx="32" cy="20" r="3"/><path d="M11 12 L17 8 M11 12 L17 20 M11 28 L17 20 M11 28 L17 32 M23 8 L29 20 M23 20 L29 20 M23 32 L29 20"/>',
    phone: '<rect x="12" y="5" width="16" height="30" rx="3.5"/><path d="M18 31 L22 31 M16 9 L24 9"/><path d="M16 15 L24 15 M16 19 L22 19 M16 23 L23 23" opacity=".6"/>'
  };
  const doodle = (name, color) =>
    `<svg class="doodle" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#wobble)">${DOODLES[name] || ""}</g><path d="M34 4 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1z" fill="#cdbbe6"/></svg>`;
  // The lilac-to-sea-green squiggle with a tiny star at each end, as under the notes' title.
  const SQUIGGLE = `<svg class="squiggle" viewBox="0 0 260 18" aria-hidden="true"><path d="M12 9 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="url(#sq)" stroke-width="2.4" stroke-linecap="round"/><path d="M4 9 l1 -3 1 3 3 1 -3 1 -1 3 -1 -3 -3 -1z" fill="#cdbbe6"/><path d="M254 9 l1 -3 1 3 3 1 -3 1 -1 3 -1 -3 -3 -1z" fill="#a8d6c3"/></svg>`;
  document.body.insertAdjacentHTML("afterbegin", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="sq" x1="0" x2="1"><stop offset="0" stop-color="#cdbbe6"/><stop offset=".5" stop-color="#b9b3e3"/><stop offset="1" stop-color="#a8d6c3"/></linearGradient></defs><filter id="wobble"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter></svg>');
  document.querySelectorAll(".section-head h2").forEach((h) => h.insertAdjacentHTML("afterend", SQUIGGLE));

  // Missing image: dashed box in draft mode, removed on the live site.
  window.__imgMissing = function (el) {
    const box = el.closest("[data-media]") || el;
    if (DRAFT) {
      const ph = document.createElement("div");
      ph.className = "ph";
      ph.textContent = "missing: " + el.getAttribute("src");
      el.replaceWith(ph);
    } else {
      box.remove();
    }
  };

  // Anything marked .reveal fades and rises into place the first time it scrolls into view.
  function reveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
    );
    targets.forEach((el) => io.observe(el));
  }

  // Shared header and footer
  if ($("nav-resume")) $("nav-resume").href = S.resume;
  if ($("portfolio-link")) {
    const link = $("portfolio-link");
    link.hidden = true;
    if (S.portfolioPdf) {
      link.href = S.portfolioPdf;
      fetch(S.portfolioPdf, { method: "HEAD" }).then((r) => { link.hidden = !r.ok; }).catch(() => {});
    }
  }
  if ($("footer")) $("footer").textContent = `© ${new Date().getFullYear()} ${S.name}`;

  /* ---------------- Home page ---------------- */
  if ($("project-grid")) {
    document.title = `${S.name} | ${S.title}`;
    $("hero-kicker").textContent = `${S.title} · ${S.school} · May 2028`;
    $("hero-name").textContent = S.name;
    $("hero-name").insertAdjacentHTML("afterend", SQUIGGLE);
    $("hero-tagline").innerHTML = keep(S.tagline) ? txt(S.tagline) : "";
    $("hero-tagline").hidden = !keep(S.tagline);
    if (S.photo) $("hero-photo").innerHTML = `<img src="${esc(S.photo)}" alt="${esc(S.name)}" onerror="this.parentNode.remove()">`;
    $("hero-seeking").textContent = S.contactNote || "";

    // Projects: one colored block per category, like the contents page of the Project Notes doc.
    const shown = S.projects.filter((p) => p.featured);
    const row = (p, c) => `
      <a class="row" href="project.html?id=${encodeURIComponent(p.id)}" style="--cat-tint:${c.tint}; --cat-ink:${c.ink}">
        ${p.cover ? `<span class="row-pic" data-media><img src="${imgPath(p, p.cover)}" alt="" loading="lazy" onerror="__imgMissing(this)"></span>` : ""}
        <span class="row-main">
          <span class="row-title">${esc(p.title)}</span>
          <span class="row-sum">${keep(p.summary) ? txt(p.summary) : ""}</span>
        </span>
        <span class="row-side">${p.status ? `<span class="badge">${esc(p.status)}</span>` : ""}<span class="row-date">${keep(p.date) ? txt(p.date) : ""}</span></span>
      </a>`;
    $("project-grid").innerHTML =
      (S.categories || [])
        .map((c) => {
          const ps = shown.filter((p) => p.category === c.name);
          if (!ps.length) return "";
          return `<div class="cat reveal">
            <div class="cat-chip" style="background:${c.fill}; color:${c.ink}">${doodle(c.doodle, c.ink)}<span class="hand">${esc(c.name)}</span></div>
            <div class="cat-rows">${ps.map((p) => row(p, c)).join("")}</div>
          </div>`;
        })
        .join("");

    const job = (e) => {
      const pts = e.points.filter(keep);
      return `
      <div class="panel reveal">
        <div class="panel-head">
          <h3>${esc(e.role)}</h3>
          ${keep(e.date) ? `<span class="when">${txt(e.date)}</span>` : ""}
        </div>
        <p class="panel-sub">${esc(e.org)}</p>
        ${pts.length ? `<ul>${pts.map((x) => `<li>${txt(x)}</li>`).join("")}</ul>` : ""}
      </div>`;
    };
    const groups = [...new Set(S.experience.map((e) => e.group || "Experience"))];
    $("experience-list").innerHTML = groups
      .map((g) => `<h3 class="group-title">${esc(g)}</h3>${S.experience.filter((e) => (e.group || "Experience") === g).map(job).join("")}`)
      .join("");

    $("about-text").innerHTML = S.about.filter(keep).map((p) => `<p>${txt(p)}</p>`).join("");
    const facts = [
      ["Honors", (S.honors || []).map(esc).join(", ")],
      ["Relevant Coursework", (S.coursework || []).map(esc).join(", ")],
      ["Languages", S.languages.map(esc).join(", ")],
      ["Interests", (S.interests || []).map(esc).join(", ")],
      ...Object.entries(S.skills).map(([group, items]) => [group, list(items, ", ")])
    ].filter(([, text]) => text);
    const shades = S.categories || [];
    $("about-facts").innerHTML = facts
      .map(([label, text], i) => {
        const c = shades[i % shades.length] || {};
        return `<div class="fact reveal"><h3 class="hand" style="background:${c.fill}; color:${c.ink}">${esc(label)}</h3><p style="background:${c.tint}">${text}</p></div>`;
      })
      .join("");

    if (S.contactLine) $("contact-note").textContent = S.contactLine;
    else $("contact-note").remove();
    const ways = [
      ["Personal Email", S.email, `mailto:${S.email}`],
      ["Phone", S.phone, S.phone ? `tel:+1${String(S.phone).replace(/\D/g, "")}` : ""],
      ["School Email", S.schoolEmail, S.schoolEmail ? `mailto:${S.schoolEmail}` : ""],
      ["LinkedIn", (S.linkedin || "").replace(/^https?:\/\/(www\.)?/, ""), S.linkedin],
      ["GitHub", (S.github || "").replace(/^https?:\/\//, ""), S.github]
    ].filter(([, text, url]) => text && (!String(url).includes("TODO") || DRAFT));
    $("contact-links").innerHTML = ways
      .map(([label, text, url]) =>
        url
          ? `<a class="way" href="${esc(url)}" target="_blank" rel="noopener"><span>${label}</span><b>${esc(text)}</b></a>`
          : `<div class="way"><span>${label}</span><b>${esc(text)}</b></div>`
      )
      .join("");
  }

  /* ---------------- Project page ---------------- */
  if ($("project")) {
    const p = S.projects.find((x) => x.id === params.get("id"));
    if (!p) {
      $("project").innerHTML = `<div class="project-head"><h1>Project not found</h1><p><a href="index.html#projects">Back to all projects</a></p></div>`;
      return;
    }
    document.title = `${p.title} | ${S.name}`;

    const sections = p.sections
      .map((s) => ({ ...s, body: (s.body || []).filter(keep) }))
      .filter((s) => s.body.length || s.image || s.fix);

    const caption = (g) => (keep(g.caption) ? `<figcaption>${txt(g.caption)}</figcaption>` : "");
    const gallery = p.gallery
      .map((g) => {
        if (g.type === "youtube") {
          return `<figure class="${g.vertical ? "tall" : g.half ? "half" : "wide"}"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(g.id)}" title="${esc(g.caption || p.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>${caption(g)}</figure>`;
        }
        const src = imgPath(p, g.src);
        const media =
          g.type === "video"
            ? `<video src="${src}" controls preload="metadata" onerror="__imgMissing(this)"></video>`
            : `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(g.caption || p.title)}" loading="lazy" onerror="__imgMissing(this)"></a>`;
        return `<figure data-media${g.wide ? ` class="wide"` : ""}>${media}${caption(g)}</figure>`;
      })
      // pair: true puts an image beside the next one, both the same height.
      .map((html, i, all) => {
        if (p.gallery[i].pair && all[i + 1] !== undefined) {
          const sized = (h) => h.replace("<img ", `<img onload="this.closest('figure').style.flex=this.naturalWidth/this.naturalHeight+' 1 0'" `);
          const pairHtml = `<div class="duo">${sized(html)}${sized(all[i + 1])}</div>`;
          all[i + 1] = "";
          return pairHtml;
        }
        return html;
      })
      .join("");

    // A section is plain paragraphs, or a picture beside "what was missing" and "what this does".
    const section = (s) => {
      const words = `${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}
          ${keep(s.missing) ? `<p class="pair"><span>The Gap</span>${txt(s.missing)}</p>` : ""}
          ${keep(s.fix) ? `<p class="pair"><span>The Solution</span>${txt(s.fix)}</p>` : ""}
          ${s.body.map((b) => `<p${b.includes("→") ? ' class="chain"' : ""}>${txt(b)}</p>`).join("")}`;
      if (!s.image) return `<section class="panel reveal">${words}</section>`;
      const src = imgPath(p, s.image);
      return `<section class="panel reveal with-pic"><a class="pic" data-media href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(s.heading)}" loading="lazy" onerror="__imgMissing(this)"></a><div>${words}</div></section>`;
    };

    const links = p.links.filter((l) => l.url && (l.url !== "TODO" || DRAFT));
    const cover = p.cover && !sections.some((s) => s.image) ? `<div class="gallery"><figure class="wide" data-media><img src="${imgPath(p, p.cover)}" alt="${esc(p.title)}" onerror="__imgMissing(this)"></figure></div>` : "";

    const c = catOf(p) || {};
    if (c.ink) $("project").style.cssText = `--cat-ink:${c.ink}; --cat-tint:${c.tint}; --cat-fill:${c.fill}`;
    $("project").innerHTML = `
      <a class="back" href="index.html#projects">↑ Back to projects</a>
      <div class="project-head">
        ${c.name ? `<p class="cat-label hand">${doodle(c.doodle, c.ink)}${esc(c.name)}</p>` : ""}
        <p class="eyebrow">${badge(p)}${[p.course, p.date].filter(keep).map(txt).join(" · ")}</p>
        <h1>${esc(p.title)}</h1>
        ${keep(p.summary) ? `<p class="lead">${txt(p.summary)}</p>` : ""}
        ${links.length ? `<div class="btn-row">${links.map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : ""}
      </div>
      ${(p.tools || []).length ? `<dl class="facts panel">
        <div><dt>Tools</dt><dd>${list(p.tools, ", ")}</dd></div>
      </dl>` : ""}
      ${gallery ? `<div class="gallery">${gallery}</div>` : cover}
      ${sections.map(section).join("")}
    `;
  }

  // The banner links are tabs: only the chosen section is on screen (About when nothing is chosen).
  const panels = [...document.querySelectorAll(".tab-panel")];
  function showTab() {
    const id = panels.some((p) => p.dataset.tab === location.hash.slice(1)) ? location.hash.slice(1) : "about";
    panels.forEach((p) => (p.hidden = p.dataset.tab !== id));
    document.querySelectorAll("nav.top a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
    window.scrollTo(0, 0);
  }
  if (panels.length) {
    window.addEventListener("hashchange", showTab);
    showTab();
  }

  reveal();
})();
