(() => {
  "use strict";
  const projects = window.PORTFOLIO_PROJECTS;
  const certifications = window.PORTFOLIO_CERTIFICATIONS;
  const projectGrid = document.getElementById("project-grid");
  const filters = document.getElementById("project-filters");
  const more = document.getElementById("more-projects");
  const dialog = document.getElementById("project-dialog");
  const detail = document.getElementById("project-detail");
  const subsetSize = 3;
  let activeCategory = null;
  let expanded = false;
  let currentProject = null;
  let opener = null;
  let returnHash = "#proyek";
  const years = projects.map(project => Number(project.year)).filter(year => Number.isInteger(year) && year > 0);
  if (years.length) {
    const label = document.getElementById("project-years");
    const first = Math.min(...years);
    const last = Math.max(...years);
    label.lastElementChild.textContent = first === last ? String(first) : first + "–" + last;
    label.hidden = false;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(name) {
    const span = element("span", "icon i-" + name);
    span.setAttribute("aria-hidden", "true");
    return span;
  }
  function tags(items = []) {
    const list = element("ul", "tags");
    items.forEach(value => list.append(element("li", "", value)));
    return list;
  }
  function externalLink(label, url) {
    if (!url) return null;
    let href;
    if (/^assets\/[\w./-]+$/.test(url) && !url.includes("..")) {
      href = url;
    } else {
      let destination;
      try { destination = new URL(url); } catch { return null; }
      if (!["https:", "http:"].includes(destination.protocol)) return null;
      href = destination.href;
    }
    const link = element("a", "text-link", label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  const visuals = {
    trends: ["chart-line", "#272137", "#856db7", "#e4c9ff"],
    bank: ["database-outline", "#172c30", "#3a8c86", "#a9f1d9"],
    desktop: ["monitor-cellphone", "#241c34", "#885b9e", "#edd0fb"],
    data: ["chart-box-outline", "#132433", "#39749b", "#a3e2ff"]
  };
  function formatPercent(value) {
    return value.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";
  }

  function fallbackVisual(key) {
    const visual = element("div", "abstract-cover");
    visual.setAttribute("aria-hidden", "true");
    if (key === "bank") {
      visual.classList.add("bank-cover");
      const panel = element("div", "mini-console");
      panel.append(element("span", "window-line", "Alur data operasional"));
      [["database-outline","SQL","Pengambilan data"], ["check","Validasi","Pemeriksaan kualitas"], ["chart-box-outline","Metabase","Pemantauan indikator"]].forEach(([symbol,title,note]) => {
        const row = element("div", "flow-row");
        row.append(icon(symbol), element("b", "", title), element("span", "", note));
        panel.append(row);
      });
      visual.append(panel);
      return visual;
    }
    if (key === "research") {
      visual.classList.add("research-cover");
      const panel = element("div", "mini-console");
      panel.append(element("span", "window-line", "Akurasi model"));
      const research = window.PORTFOLIO_RESEARCH;
      research.models.forEach((name,index) => {
        const score = research.metrics[0].values[index];
        const row = element("div", "mini-score");
        const fill = element("i");
        fill.style.width = score + "%";
        const track = element("span", "mini-track");
        track.append(fill);
        row.append(element("b","",name), track, element("small","",formatPercent(score)));
        panel.append(row);
      });
      visual.append(panel);
      return visual;
    }
    const [symbol, base, glow, color] = visuals[key] || visuals.trends;
    visual.style.setProperty("--cover-base", base);
    visual.style.setProperty("--cover-glow", glow);
    visual.style.setProperty("--cover-color", color);
    visual.append(icon(symbol));
    return visual;
  }
  function card(project) {
    const article = element("article", "project-card");
    const cover = element("div", "project-cover");
    if (project.cover) {
      const image = element("img");
      image.alt = "";
      image.loading = "lazy";
      image.width = 790;
      image.height = 474;
      image.addEventListener("error", () => cover.replaceChildren(fallbackVisual(project.visual)), { once: true });
      image.src = project.cover;
      cover.append(image);
    } else {
      cover.append(fallbackVisual(project.visual));
    }
    const body = element("div", "project-body");
    const meta = element("div", "project-meta");
    meta.append(element("span", "", project.demo === "coffee" ? "Demo mandiri" : project.category), element("span", "", project.year));
    const title = element("h3");
    const link = element("a", "project-title-link", project.title);
    link.href = "#proyek/" + encodeURIComponent(project.id);
    link.setAttribute("aria-haspopup", "dialog");
    const detailIcon = element("span", "case-open-icon");
    detailIcon.append(icon("eye-outline"));
    cover.append(detailIcon);
    title.append(link);
    body.append(meta, title, element("p", "", project.summary), tags(project.tools));
    article.append(cover, body);
    return article;
  }

  function refreshProjects() {
    const matches = activeCategory === null ? projects : projects.filter(p => p.category === activeCategory);
    const visible = (activeCategory === null && !expanded) ? matches.slice(0, subsetSize) : matches;
    projectGrid.replaceChildren(...visible.map(card));
    filters.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String((button.dataset.category || null) === activeCategory));
    });
    more.hidden = activeCategory !== null || matches.length <= subsetSize;
    more.setAttribute("aria-expanded", String(expanded));
    more.replaceChildren(icon(expanded ? "chevron-up" : "plus"), document.createTextNode(expanded ? "Tampilkan lebih sedikit" : "Lihat semua proyek (" + matches.length + ")"));
    document.getElementById("projects-status").textContent = visible.length + " dari " + matches.length + " proyek ditampilkan.";
  }
  const categories = [null, ...new Set(projects.map(p => p.category))];
  categories.forEach(category => {
    const button = element("button", "filter", category || "Semua");
    button.type = "button";
    if (category) button.dataset.category = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      expanded = false;
      refreshProjects();
    });
    filters.append(button);
  });
  more.addEventListener("click", () => {
    expanded = !expanded;
    refreshProjects();
    if (expanded) projectGrid.children[subsetSize]?.querySelector("a")?.focus({ preventScroll: true });
    else filters.querySelector("button")?.focus();
  });
  refreshProjects();

  function mountResearch(host) {
    const research = window.PORTFOLIO_RESEARCH;
    const heading = element("h3", "", "Bandingkan hasil uji");
    const caption = element("p", "chart-caption", "Rata-rata tiga seed pada 2.791 citra uji. Skala 0–100%.");
    const picker = element("div", "metric-picker");
    picker.setAttribute("role", "group");
    picker.setAttribute("aria-label", "Pilih metrik evaluasi");
    const chart = element("div", "research-chart");
    chart.setAttribute("aria-live","polite");
    const source = element("p", "chart-source", "Sumber: Tabel 3 naskah penelitian S1 Abiyyu Daib Rizqullah, 2026.");
    function select(index) {
      const metric = research.metrics[index];
      Array.from(picker.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      const rows = research.models.map((name, i) => {
        const value = metric.values[i];
        const row = element("div", "score-row");
        const track = element("div", "score-track");
        track.setAttribute("aria-hidden","true");
        const fill = element("i");
        fill.style.width = value + "%";
        track.append(fill);
        row.append(element("span","",name), track, element("strong","",formatPercent(value)));
        return row;
      });
      chart.replaceChildren(element("p", "metric-note", metric.note), ...rows);
    }
    research.metrics.forEach((metric, i) => {
      const button = element("button", "filter", metric.label);
      button.type = "button";
      button.addEventListener("click", () => select(i));
      picker.append(button);
    });
    host.append(heading, caption, picker, chart, source);
    select(0);
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("a[href^='#proyek/']");
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      opener = link;
      returnHash = location.hash.startsWith("#proyek/") ? "#proyek" : (location.hash || "#proyek");
    }
  });
  function closeProject() {
    if (location.hash.startsWith("#proyek/")) {
      try { history.replaceState(null, "", returnHash); }
      catch { location.hash = "proyek"; }
    }
    if (dialog.open) dialog.close();
  }
  function syncProjectRoute() {
    const prefix = "#proyek/";
    if (!location.hash.startsWith(prefix)) {
      if (dialog.open) dialog.close();
      return;
    }
    let id;
    try { id = decodeURIComponent(location.hash.slice(prefix.length)); }
    catch { closeProject(); return; }
    const project = projects.find(item => item.id === id);
    if (!project) { closeProject(); return; }
    if (dialog.open && currentProject === id) return;
    currentProject = id;
    const context = element("p", "detail-meta", [project.context, project.year].filter(Boolean).join(" · "));
    const title = element("h2", "", project.title);
    title.id = "dialog-title";
    detail.replaceChildren(context, title, element("p", "detail-text", project.detail || project.summary), tags(project.tools));
    if (project.role) {
      detail.append(element("h3", "case-label", "Peran saya"), element("p", "detail-text", project.role));
    }
    if (project.highlights?.length) {
      const list = element("ul", "detail-list");
      project.highlights.forEach(value => list.append(element("li", "", value)));
      detail.append(element("h3", "case-label", "Cara saya mengerjakannya"), list);
    }
    if (project.result) {
      detail.append(element("h3", "case-label", "Hasil"), element("p", "detail-text", project.result));
    }
    if (project.demo === "coffee") {
      const host = element("div");
      detail.append(host);
      window.CoffeeDashboard.mount(host);
    } else if (project.demo === "research") {
      const host = element("section", "research-panel");
      detail.append(host);
      mountResearch(host);
    }
    const link = externalLink(project.linkLabel || "Buka proyek", project.url);
    if (link) detail.append(link);
    if (!dialog.open) dialog.showModal();
    document.body.classList.add("dialog-open");
    dialog.scrollTop = 0;
  }
  dialog.addEventListener("cancel", event => { event.preventDefault(); closeProject(); });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeProject();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    currentProject = null;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  });
  document.getElementById("dialog-close").addEventListener("click", closeProject);
  window.addEventListener("hashchange", syncProjectRoute);
  syncProjectRoute();

  function renderCertificates() {
    const grouped = new Map();
    certifications.forEach(cert => {
      if (!grouped.has(cert.issuer)) grouped.set(cert.issuer, []);
      grouped.get(cert.issuer).push(cert);
    });
    const host = document.getElementById("cert-groups");
    document.getElementById("cert-summary").textContent = "Saya menyelesaikan " + certifications.filter(cert => cert.issuer === "Dicoding").length + " kelas Dicoding. Pilih penerbit untuk melihat daftar kelas, kredensial SQL, dan bukti magang.";
    Array.from(grouped).sort((a,b) => b[1].length - a[1].length).forEach(([issuer, items]) => {
      const group = element("details", "cert-group");
      const head = element("summary", "cert-head");
      const name = element("span", "issuer-name");
      name.append(icon("certificate-outline"), element("b", "", issuer));
      head.append(name, element("span", "cert-count", items.length + (issuer === "Dicoding" || issuer === "DQLab" ? " kelas" : " kredensial")), icon("plus"));
      group.append(head);
      const list = element("ul", "credential-list");
      items.forEach(cert => {
        const item = element("li");
        item.append(element("span", "", cert.title));
        const link = cert.url ? externalLink("Lihat bukti", cert.url) : externalLink("Silabus", cert.courseUrl);
        if (link) {
          link.setAttribute("aria-label", (cert.url ? "Lihat bukti" : "Buka silabus") + " — " + cert.title);
          item.append(link);
        }
        list.append(item);
      });
      group.append(list);
      host.append(group);
    });
  }
  renderCertificates();

  const nav = document.getElementById("nav");
  const navToggle = document.querySelector(".nav-toggle");
  const header = nav.closest(".site-header");
  function setNav(open) {
    nav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
    navToggle.replaceChildren(icon(open ? "close" : "menu"));
  }
  navToggle.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  nav.addEventListener("click", event => { if (event.target.closest("a")) setNav(false); });
  document.addEventListener("click", event => {
    if (nav.classList.contains("open") && !event.composedPath().includes(header)) setNav(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) { setNav(false); navToggle.focus(); }
  });
  if ("IntersectionObserver" in window) {
    const sectionLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      sectionLinks.forEach(a => {
        if (a.hash === "#" + visible[0].target.id) a.setAttribute("aria-current","location");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-12% 0px -55% 0px" });
    [document.getElementById("beranda"), ...sectionLinks.map(a => document.querySelector(a.hash))].filter(Boolean).forEach(s => observer.observe(s));
  }

  const scene = document.getElementById("portrait-scene");
  const motionButton = document.getElementById("motion-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pointerFine = matchMedia("(hover: hover) and (pointer: fine)");
  let savedMotion;
  try { savedMotion = localStorage.getItem("abiyyu-motion"); } catch { /* Optional preference. */ }
  let moving = !reduced.matches && savedMotion !== "off";
  function resetTilt() {
    ["--px","--py","--dx","--dy","--ndx","--ndy"].forEach(key => scene.style.removeProperty(key));
  }
  function updateMotion() {
    scene.classList.toggle("motion-on", moving);
    motionButton.setAttribute("aria-pressed", String(moving));
    motionButton.replaceChildren(icon(moving ? "pause" : "play"));
    if (!moving) resetTilt();
  }
  motionButton.addEventListener("click", () => {
    moving = !moving;
    scene.classList.toggle("motion-requested", moving);
    try { localStorage.setItem("abiyyu-motion", moving ? "on" : "off"); } catch { /* Optional preference. */ }
    updateMotion();
  });
  reduced.addEventListener("change", event => {
    scene.classList.remove("motion-requested");
    if (event.matches) moving = false;
    updateMotion();
  });
  scene.addEventListener("pointermove", event => {
    if (!moving || !pointerFine.matches) return;
    const rect = scene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    scene.style.setProperty("--px", x * 13 + "deg");
    scene.style.setProperty("--py", -y * 10 + "deg");
    scene.style.setProperty("--dx", x * 13 + "px");
    scene.style.setProperty("--dy", y * 13 + "px");
    scene.style.setProperty("--ndx", -x * 13 + "px");
    scene.style.setProperty("--ndy", -y * 13 + "px");
  });
  scene.addEventListener("pointerleave", resetTilt);
  updateMotion();
})();
