(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelector("#year").textContent = new Date().getFullYear();

  // CSV files are the editable content source. Keep their headers unchanged.
  const csvFiles = [
    ["data/profile.csv", renderProfile],
    ["data/skills.csv", renderSkills],
    ["data/projects.csv", renderProjects],
    ["data/experience.csv", renderExperience],
    ["data/socials.csv", renderSocials]
  ];

  Promise.all(csvFiles.map(async ([path, render]) => {
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
      render(parseCSV(await response.text()));
    } catch (error) {
      console.info(`Using built-in placeholder content for ${path}.`, error);
    }
  }));

  function parseCSV(text) {
    const rows = [];
    let row = [], cell = "", quoted = false;
    const input = text.replace(/^\uFEFF/, "");
    for (let i = 0; i < input.length; i++) {
      const char = input[i], next = input[i + 1];
      if (char === '"' && quoted && next === '"') { cell += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if (char === "," && !quoted) { row.push(cell); cell = ""; }
      else if ((char === "\n" || char === "\r") && !quoted) {
        if (char === "\r" && next === "\n") i++;
        row.push(cell); cell = "";
        if (row.some(value => value.trim() !== "")) rows.push(row);
        row = [];
      } else cell += char;
    }
    row.push(cell);
    if (row.some(value => value.trim() !== "")) rows.push(row);
    if (rows.length < 2) return [];
    const headers = rows.shift().map(header => header.trim());
    return rows.map(values => Object.fromEntries(headers.map((header, i) => [header, (values[i] || "").trim()])));
  }

  function renderProfile(rows) {
    const profile = Object.fromEntries(rows.map(item => [item.key, item.value]));
    document.querySelectorAll("[data-profile]").forEach(element => {
      const key = element.dataset.profile;
      if (profile[key]) element.textContent = profile[key];
    });
    document.querySelectorAll("[data-profile-href]").forEach(element => {
      const key = element.dataset.profileHref;
      if (profile[key]) {
        element.href = key === "email" ? `mailto:${profile[key]}` : profile[key];
        if (key === "email") element.textContent = `${profile[key]} ↗`;
      }
    });
    if (profile.name) document.title = `${profile.name} — Portfolio`;
  }

  function renderSkills(rows) {
    const container = document.querySelector("#skills-grid");
    if (!rows.length || !container) return;
    container.replaceChildren(...rows.map((item, index) => {
      const card = document.createElement("article");
      card.className = "skill-card";
      const number = document.createElement("span"); number.textContent = String(index + 1).padStart(2, "0");
      const title = document.createElement("h3"); title.textContent = item.category;
      const description = document.createElement("p"); description.textContent = item.items;
      card.append(number, title, description);
      return card;
    }));
  }

  function renderProjects(rows) {
    const container = document.querySelector("#projects-list");
    if (!rows.length || !container) return;
    container.replaceChildren(...rows.map((item, index) => {
      const article = document.createElement("article"); article.className = "project-card";
      const number = document.createElement("div"); number.className = "project-number"; number.textContent = String(index + 1).padStart(2, "0");
      const preview = document.createElement("div"); preview.className = `project-preview preview-${["one","two","three"][index % 3]}`;
      const previewLabel = document.createElement("span"); previewLabel.textContent = item.preview || "PROJECT PREVIEW"; preview.append(previewLabel);
      const info = document.createElement("div"); info.className = "project-info";
      const category = document.createElement("p"); category.className = "eyebrow"; category.textContent = item.category;
      const title = document.createElement("h3"); title.textContent = item.title;
      const description = document.createElement("p"); description.textContent = item.description;
      const tags = document.createElement("div"); tags.className = "tag-list";
      (item.technologies || "").split("|").map(tag => tag.trim()).filter(Boolean).forEach(tag => { const span = document.createElement("span"); span.textContent = tag; tags.append(span); });
      info.append(category, title, description, tags);
      const link = document.createElement("a"); link.className = "project-arrow"; link.href = safeUrl(item.link) || "#contact"; link.textContent = "↗"; link.setAttribute("aria-label", `Open ${item.title}`);
      if (link.href !== location.href + "#contact") { link.target = "_blank"; link.rel = "noreferrer"; }
      article.append(number, preview, info, link);
      return article;
    }));
    document.querySelector("#project-count").textContent = String(rows.length).padStart(2, "0");
  }

  function renderExperience(rows) {
    const container = document.querySelector("#experience-list");
    if (!rows.length || !container) return;
    container.replaceChildren(...rows.map(item => {
      const article = document.createElement("article"); article.className = "timeline-item";
      const date = document.createElement("span"); date.className = "timeline-date"; date.textContent = item.period;
      const details = document.createElement("div");
      const title = document.createElement("h3"); title.textContent = item.title;
      const organization = document.createElement("p"); organization.textContent = [item.organization, item.location].filter(Boolean).join(" · ");
      const description = document.createElement("small"); description.textContent = item.description;
      details.append(title, organization, description); article.append(date, details); return article;
    }));
  }

  function renderSocials(rows) {
    const container = document.querySelector("#social-links");
    if (!rows.length || !container) return;
    container.replaceChildren(...rows.filter(item => safeUrl(item.url)).map(item => {
      const link = document.createElement("a"); link.href = safeUrl(item.url); link.textContent = `${item.label.toUpperCase()} ↗`; link.target = "_blank"; link.rel = "noreferrer"; return link;
    }));
  }

  function safeUrl(value) {
    try { const url = new URL(value, location.href); return ["http:", "https:"].includes(url.protocol) ? url.href : ""; }
    catch { return ""; }
  }
})();