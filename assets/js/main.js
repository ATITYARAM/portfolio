(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};
  const profile = data.profile || {};
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const openSource = Array.isArray(data.openSource) ? data.openSource : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const socials = Array.isArray(data.socials) ? data.socials : [];

  document.querySelectorAll("[data-profile]").forEach(node => {
    const key = node.dataset.profile;
    if (typeof profile[key] === "string") node.textContent = profile[key];
  });

  const createElement = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };

  // Responsive navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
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
        createElement("h3", "", group.category || "Skills"),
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
      const card = createElement("article", "project-card");
      card.dataset.category = project.category || "Other";
      card.append(createElement("div", "project-number", String(index + 1).padStart(2, "0")));

      const preview = createElement("div", "project-preview preview-" + (project.theme || "one"));
      preview.append(createElement("span", "", project.preview || "PROJECT"));
      card.append(preview);

      const info = createElement("div", "project-info");
      info.append(
        createElement("p", "eyebrow", project.label || project.category || "PROJECT"),
        createElement("h3", "", project.title || "Untitled project"),
        createElement("p", "", project.description || "")
      );
      const tags = createElement("div", "tag-list");
      (project.technologies || []).forEach(item => tags.append(createElement("span", "", item)));
      info.append(tags);
      const progressValue = Number(project.progress);
      if (Number.isFinite(progressValue)) {
        const progress = Math.max(0, Math.min(100, progressValue));
        const progressBlock = createElement("div", "project-progress");
        const progressMeta = createElement("div", "project-progress-meta");
        progressMeta.append(
          createElement("span", "", "DEVELOPMENT PROGRESS"),
          createElement("strong", "", progress + "%")
        );
        const progressTrack = createElement("div", "project-progress-track");
        progressTrack.setAttribute("role", "progressbar");
        progressTrack.setAttribute("aria-valuemin", "0");
        progressTrack.setAttribute("aria-valuemax", "100");
        progressTrack.setAttribute("aria-valuenow", String(progress));
        progressTrack.setAttribute("aria-label", (project.title || "Project") + " development progress");
        const progressFill = createElement("span", "project-progress-fill");
        progressFill.style.width = progress + "%";
        progressTrack.append(progressFill);
        progressBlock.append(progressMeta, progressTrack);
        info.append(progressBlock);
      }
      card.append(info, createElement("span", "project-status", (project.status || "PROJECT").toUpperCase()));

      if (project.url) {
        const link = createElement("a", "project-arrow", "↗");
        link.href = project.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", "Open " + (project.title || "project"));
        card.append(link);
      } else {
        card.append(createElement("span", "project-arrow project-arrow-muted", "—"));
      }
      fragment.append(card);
    });
    projectList.replaceChildren(fragment);
  }
  if (projectCount) projectCount.textContent = String(projects.length).padStart(2, "0");

  // Project filters.
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      projectList?.querySelectorAll(".project-card").forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (projectCount) projectCount.textContent = String(visible).padStart(2, "0");
    });
  });

  // Open-source contribution cards with direct upstream PR links.
  const openSourceList = document.querySelector("#opensource-list");
  if (openSourceList) {
    const fragment = document.createDocumentFragment();
    openSource.forEach(item => {
      const card = createElement("article", "opensource-card");
      const top = createElement("div", "opensource-topline");
      top.append(createElement("span", "opensource-area", item.area || "OPEN SOURCE"));
      top.append(createElement("span", "opensource-result", item.result || "CONTRIBUTION"));
      card.append(top);
      card.append(createElement("h3", "", item.project || ""));
      const repositoryLine = createElement(
        item.repositoryUrl ? "a" : "p",
        "opensource-repo",
        item.repository || ""
      );
      if (item.repositoryUrl) {
        repositoryLine.href = item.repositoryUrl;
        repositoryLine.target = "_blank";
        repositoryLine.rel = "noopener noreferrer";
        repositoryLine.setAttribute("aria-label", "Open source repository: " + (item.repository || item.project || "repository"));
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
      const content = createElement("div", "");
      content.append(createElement("h3", "", item.title || ""));
      content.append(createElement("p", "", [item.organization, item.location].filter(Boolean).join(" · ")));
      content.append(createElement("small", "", item.description || ""));
      row.append(content);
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

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();