(async () => {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};
  const profile = data.profile || {};
  const content = data.content || {};
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const projectManifest = Array.isArray(data.projectManifest) ? data.projectManifest : [];
  const projectRegistry = data.projectRecords || (data.projectRecords = Object.create(null));
  const loadProjectRecords = async () => {
    const entries = projectManifest.filter(entry =>
      entry && /^[a-z0-9-]+$/.test(entry.slug || "") &&
      /^[a-z0-9-]+$/.test(entry.slug || "") && entry.file === entry.slug + ".js"
    );
    await Promise.all(entries.map(entry => new Promise((resolve,reject) => {
      if (projectRegistry[entry.slug]) { resolve(); return; }
      const script = document.createElement("script");
      script.src = "data/projects/" + entry.file;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error("Unable to load project file: " + entry.file));
      document.head.append(script);
    })));
    return entries.map(entry => projectRegistry[entry.slug]).filter(Boolean);
  };
  let projects = [];
  try { projects = await loadProjectRecords(); }
  catch (error) { console.error(error); }
  const openSource = Array.isArray(data.openSource) ? data.openSource : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const socials = Array.isArray(data.socials) ? data.socials : [];

  const getPath = (source, path) => path.split(".").reduce((value, key) => (
    value && Object.prototype.hasOwnProperty.call(value, key) ? value[key] : undefined
  ), source);

  const createElement = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined && value !== null) node.textContent = String(value);
    return node;
  };

  // Metadata and all text/attribute placeholders are sourced from data files.
  document.title = typeof content.pageTitle === "string" ? content.pageTitle : "";
  const descriptionMeta = document.querySelector("#page-description");
  if (descriptionMeta && typeof content.pageDescription === "string") {
    descriptionMeta.setAttribute("content", content.pageDescription);
  }

  document.querySelectorAll("[data-profile]").forEach(node => {
    const value = profile[node.dataset.profile];
    if (typeof value === "string") node.textContent = value;
  });

  document.querySelectorAll("[data-content]").forEach(node => {
    const value = getPath(content, node.dataset.content);
    if (typeof value === "string" || typeof value === "number") node.textContent = String(value);
  });

  document.querySelectorAll("*").forEach(node => {
    [...node.attributes].forEach(attribute => {
      if (!attribute.name.startsWith("data-content-attr-")) return;
      const targetAttribute = attribute.name.slice("data-content-attr-".length);
      const value = getPath(content, attribute.value);
      if (typeof value === "string") node.setAttribute(targetAttribute, value);
      node.removeAttribute(attribute.name);
    });
  });

  // Navigation is generated from the content data.
  const nav = document.querySelector("#site-nav");
  if (nav) {
    const fragment = document.createDocumentFragment();
    (Array.isArray(content.navigation) ? content.navigation : []).forEach(item => {
      if (!item || !item.label || !item.href) return;
      const link = createElement("a", item.className || "", item.label);
      link.href = item.href;
      fragment.append(link);
    });
    nav.replaceChildren(fragment);
  }

  // About facts.
  const aboutFacts = document.querySelector("#about-facts");
  if (aboutFacts) {
    const fragment = document.createDocumentFragment();
    (content.about && Array.isArray(content.about.facts) ? content.about.facts : []).forEach((fact, index) => {
      const item = createElement("div", "");
      item.append(
        createElement("span", "", String(index + 1).padStart(2, "0")),
        createElement("strong", "", fact.title || ""),
        createElement("small", "", fact.detail || "")
      );
      fragment.append(item);
    });
    aboutFacts.replaceChildren(fragment);
  }

  // Responsive navigation.
  const menuButton = document.querySelector(".menu-toggle");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Skills.
  const skillsGrid = document.querySelector("#skills-grid");
  if (skillsGrid) {
    const fragment = document.createDocumentFragment();
    skills.forEach((group, index) => {
      const card = createElement("article", "skill-card");
      card.append(
        createElement("span", "", String(index + 1).padStart(2, "0")),
        createElement("h3", "", group.category || (content.fallbacks && content.fallbacks.skillCategory) || ""),
        createElement("p", "", (group.items || []).join(" · "))
      );
      fragment.append(card);
    });
    skillsGrid.replaceChildren(fragment);
  }

  // Featured projects.
  const projectList = document.querySelector("#projects-list");
  const projectCount = document.querySelector("#project-count");
  if (projectList) {
    const fragment = document.createDocumentFragment();
    projects.forEach((project, index) => {
      const title = project.title || (content.fallbacks && content.fallbacks.projectTitle) || "";
      const card = createElement("a", "project-card");
      card.href = "project.html?project=" + encodeURIComponent(project.slug);
      card.setAttribute("aria-label", title + " — " + ((content.projectPage && content.projectPage.cardAction) || "View project details"));
      card.dataset.category = project.category || "Other";
      card.dataset.projectSlug = project.slug || "";
      card.append(createElement("div", "project-number", String(index + 1).padStart(2, "0")));

      const overview = project.overview || {};
      const preview = createElement("div", "project-preview preview-" + (project.theme || "one"));
      preview.append(createElement("span", "", project.preview || (content.fallbacks && content.fallbacks.projectPreview) || ""));
      card.append(preview);

      const info = createElement("div", "project-info");
      info.append(
        createElement("p", "eyebrow", project.label || project.category || (content.fallbacks && content.fallbacks.projectLabel) || ""),
        createElement("h3", "", title),
        createElement("p", "", overview.description || "")
      );

      const tags = createElement("div", "tag-list");
      (overview.technologies || []).forEach(item => tags.append(createElement("span", "", item)));
      info.append(tags);

      const progressValue = Number(overview.progress);
      if (Number.isFinite(progressValue)) {
        const progress = Math.max(0, Math.min(100, progressValue));
        const progressBlock = createElement("div", "project-progress");
        const progressMeta = createElement("div", "project-progress-meta");
        progressMeta.append(
          createElement("span", "", content.projectProgressLabel || ""),
          createElement("strong", "", progress + "%")
        );
        const progressTrack = createElement("div", "project-progress-track");
        progressTrack.setAttribute("role", "progressbar");
        progressTrack.setAttribute("aria-valuemin", "0");
        progressTrack.setAttribute("aria-valuemax", "100");
        progressTrack.setAttribute("aria-valuenow", String(progress));
        progressTrack.setAttribute("aria-label", (content.accessibility && content.accessibility.progress || "") + " " + title);
        const progressFill = createElement("span", "project-progress-fill");
        progressFill.style.width = progress + "%";
        progressTrack.append(progressFill);
        progressBlock.append(progressMeta, progressTrack);
        info.append(progressBlock);
      }

      card.append(
        info,
        createElement("span", "project-status", (overview.status || "").toUpperCase()),
        createElement("span", "project-arrow", (content.projectPage && content.projectPage.cardAction) || "VIEW DETAILS ↗")
      );
      fragment.append(card);
    });
    projectList.replaceChildren(fragment);
  }
  if (projectCount) projectCount.textContent = String(projects.length).padStart(2, "0");

  // Project filters are generated from content data.
  const filters = document.querySelector("#project-filters");
  if (filters) {
    const fragment = document.createDocumentFragment();
    (content.projects && Array.isArray(content.projects.filters) ? content.projects.filters : []).forEach((filter, index) => {
      if (!filter || !filter.value || !filter.label) return;
      const button = createElement("button", "filter-button" + (index === 0 ? " is-active" : ""), filter.label);
      button.type = "button";
      button.dataset.filter = filter.value;
      button.setAttribute("aria-pressed", String(index === 0));
      fragment.append(button);
    });
    filters.replaceChildren(fragment);
  }

  // Project filter interactions.
  if (filters && projectList) {
    filters.querySelectorAll("[data-filter]").forEach(button => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        filters.querySelectorAll("[data-filter]").forEach(item => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        let visible = 0;
        projectList.querySelectorAll(".project-card").forEach(card => {
          const show = filter === "all" || card.dataset.category === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });
        if (projectCount) projectCount.textContent = String(visible).padStart(2, "0");
      });
    });
  }

  // Open-source cards.
  const openSourceList = document.querySelector("#opensource-list");
  if (openSourceList) {
    const fragment = document.createDocumentFragment();
    openSource.forEach(item => {
      const card = createElement("article", "opensource-card");
      const top = createElement("div", "opensource-topline");
      top.append(createElement("span", "opensource-area", item.area || (content.fallbacks && content.fallbacks.openSourceArea) || ""));
      top.append(createElement("span", "opensource-result", item.result || (content.fallbacks && content.fallbacks.openSourceResult) || ""));
      card.append(top);
      card.append(createElement("h3", "", item.project || ""));

      const repositoryLine = createElement(item.repositoryUrl ? "a" : "p", "opensource-repo", item.repository || "");
      if (item.repositoryUrl) {
        repositoryLine.href = item.repositoryUrl;
        repositoryLine.target = "_blank";
        repositoryLine.rel = "noopener noreferrer";
        repositoryLine.setAttribute("aria-label", (item.repository || item.project || "") + " repository");
      }
      card.append(repositoryLine);
      card.append(createElement("p", "opensource-description", item.contribution || ""));

      const links = createElement("div", "opensource-links");
      (item.links || []).forEach(entry => {
        if (!entry.url || !entry.label) return;
        const link = createElement("a", "", entry.label + " ↗");
        link.href = entry.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        links.append(link);
      });
      card.append(links);
      fragment.append(card);
    });
    openSourceList.replaceChildren(fragment);
  }

  // Education and experience timeline.
  const timeline = document.querySelector("#experience-list");
  if (timeline) {
    const fragment = document.createDocumentFragment();
    experience.forEach(item => {
      const row = createElement("article", "timeline-item");
      row.append(createElement("span", "timeline-date", item.period || ""));
      const details = createElement("div", "");
      details.append(createElement("h3", "", item.title || ""));
      details.append(createElement("p", "", [item.organization, item.location].filter(Boolean).join(" · ")));
      details.append(createElement("small", "", item.description || ""));
      row.append(details);
      fragment.append(row);
    });
    timeline.replaceChildren(fragment);
  }

  // Public links.
  const socialLinks = document.querySelector("#social-links");
  if (socialLinks) {
    const fragment = document.createDocumentFragment();
    socials.forEach(item => {
      if (!item.label || !item.url) return;
      const link = createElement("a", "", item.label.toUpperCase() + " ↗");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      fragment.append(link);
    });
    socialLinks.replaceChildren(fragment);
  }

  // Highlight current navigation section.
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
  }


  // Scroll-triggered 3D depth. Keep content visible when motion is reduced
  // or when IntersectionObserver is unavailable.
  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      "main > section:not(#home), .skill-card, .project-card, .opensource-card, .timeline-item"
    );
    if (revealTargets.length) {
      document.documentElement.classList.add("has-scroll-reveal");
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      }, {
        root: null,
        rootMargin: "0px 0px -7% 0px",
        threshold: 0.06
      });
      revealTargets.forEach(target => {
        target.classList.add("scroll-reveal");
        revealObserver.observe(target);
      });
    }
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
