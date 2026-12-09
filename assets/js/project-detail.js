(async () => {
  "use strict";
  const data = window.PORTFOLIO_DATA || {};
  const content = data.content || {};
  const profile = data.profile || {};
  const pageCopy = content.projectPage || {};
  const root = document.querySelector("#project-detail");
  const manifest = Array.isArray(data.projectManifest) ? data.projectManifest : [];
  const registry = data.projectRecords || (data.projectRecords = Object.create(null));
  const createElement = (tag,className,text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  };
  const getPath = (source,path) => path.split(".").reduce((value,key) => value && value[key],source);

  document.querySelectorAll("[data-profile]").forEach(node => {
    const value = profile[node.dataset.profile];
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelectorAll("[data-content]").forEach(node => {
    const value = getPath(content,node.dataset.content);
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelectorAll("*").forEach(node => {
    [...node.attributes].forEach(attribute => {
      if (!attribute.name.startsWith("data-content-attr-")) return;
      const name = attribute.name.slice("data-content-attr-".length);
      const value = getPath(content,attribute.value);
      if (typeof value === "string") node.setAttribute(name,value);
      node.removeAttribute(attribute.name);
    });
  });
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const showError = message => {
    if (root) root.replaceChildren(createElement("div","project-detail-error",message));
    document.title = pageCopy.notFoundTitle || "Project not found";
  };

  const slug = new URLSearchParams(window.location.search).get("project");
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    showError(pageCopy.missingSlug || "No project was selected.");
    return;
  }
  const entry = manifest.find(item => item && item.slug === slug);
  if (!entry || !/^[a-z0-9-]+\\.js$/.test(entry.file || "")) {
    showError(pageCopy.notFound || "This project is not registered in the project manifest.");
    return;
  }

  try {
    if (!registry[slug]) {
      await new Promise((resolve,reject) => {
        const script = document.createElement("script");
        script.src = "data/projects/" + entry.file;
        script.onload = resolve;
        script.onerror = () => reject(new Error("Project data file could not be loaded."));
        document.head.append(script);
      });
    }
    const project = registry[slug];
    if (!project || !project.overview || !project.details) throw new Error("The project file is missing overview or detail data.");
    document.title = project.title + " | " + (content.pageTitle || "ATITYA — Engineer");
    const description = document.querySelector("#page-description");
    if (description) description.content = project.overview.description || pageCopy.defaultDescription || "";

    const hero = createElement("section","project-detail-hero");
    hero.append(
      createElement("p","eyebrow",project.label || project.category || "PROJECT"),
      createElement("h1","",project.title),
      createElement("p","project-detail-lead",project.details.introduction || project.overview.description || "")
    );
    const metadata = createElement("div","project-detail-meta");
    metadata.append(createElement("span","project-detail-category",project.category || ""));
    metadata.append(createElement("span","project-detail-status",project.overview.status || ""));
    hero.append(metadata);

    const overview = createElement("section","project-detail-overview detail-panel");
    overview.append(createElement("p","eyebrow",pageCopy.overviewEyebrow || "PROJECT OVERVIEW"));
    overview.append(createElement("h2","",pageCopy.overviewHeading || "Overview"));
    overview.append(createElement("p","project-overview-copy",project.overview.description || ""));
    overview.append(createElement("h3","detail-small-heading",pageCopy.technologyHeading || "Technologies"));
    const tags = createElement("div","tag-list");
    (project.overview.technologies || []).forEach(value => tags.append(createElement("span","",value)));
    overview.append(tags);

    const progress = Number(project.overview.progress);
    if (Number.isFinite(progress)) {
      const progressWrap = createElement("div","detail-progress");
      const progressMeta = createElement("div","project-progress-meta");
      progressMeta.append(
        createElement("span","",content.projectProgressLabel || ""),
        createElement("strong","",Math.max(0,Math.min(100,progress)) + "%")
      );
      const track = createElement("div","project-progress-track");
      const fill = createElement("span","project-progress-fill");
      fill.style.width = Math.max(0,Math.min(100,progress)) + "%";
      track.append(fill);
      progressWrap.append(progressMeta,track);
      overview.append(progressWrap);
    }
    if (project.overview.repositoryUrl) {
      const link = createElement("a","button button-dark detail-repository-link",pageCopy.repositoryLink || "Open repository ↗");
      link.href = project.overview.repositoryUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      overview.append(link);
    }

    const details = createElement("div","project-detail-sections");
    details.append(createElement("p","eyebrow",pageCopy.detailsEyebrow || "PROJECT NOTES"));
    details.append(createElement("h2","project-detail-section-title",pageCopy.detailsHeading || "Project details"));
    (project.details.sections || []).forEach((section,index) => {
      const block = createElement("section","detail-section");
      const top = createElement("div","detail-section-top");
      top.append(createElement("span","detail-section-number",String(index+1).padStart(2,"0")));
      top.append(createElement("h3","",section.title || ""));
      block.append(top);
      (section.paragraphs || []).forEach(paragraph => block.append(createElement("p","",paragraph)));
      if (Array.isArray(section.items) && section.items.length) {
        const list = createElement("ul","detail-bullet-list");
        section.items.forEach(item => list.append(createElement("li","",item)));
        block.append(list);
      }
      details.append(block);
    });

    const back = createElement("a","button button-dark project-detail-back",pageCopy.bottomBackLink || pageCopy.backLink || "Back to all projects");
    back.href = "index.html#projects";
    root.replaceChildren(hero,overview,details,back);
  } catch (error) {
    console.error(error);
    showError(pageCopy.loadError || "Unable to load this project's details. Check its manifest entry and project file.");
  }
})();
