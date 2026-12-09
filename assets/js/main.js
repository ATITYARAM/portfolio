(() => {
  "use strict";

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
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  const projectCards = [...document.querySelectorAll(".project-card")];
  const count = document.querySelector("#project-count");
  if (count) count.textContent = String(projectCards.length).padStart(2, "0");

  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      projectCards.forEach(card => {
        const category = card.dataset.category || inferCategory(card);
        const show = filter === "all" || category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = String(visible).padStart(2, "0");
    });
    button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
  });

  function inferCategory(card) {
    const text = (card.querySelector(".eyebrow")?.textContent || "").toLowerCase();
    if (text.includes("research") || text.includes("geo")) return "Research & Data";
    if (text.includes("robotics") || text.includes("embedded") || text.includes("assistive")) return "Robotics & Embedded";
    if (text.includes("ai") || text.includes("vision")) return "AI & Vision";
    if (text.includes("design") || text.includes("ui")) return "Design & Product";
    return "Software";
  }

  const sections = [...document.querySelectorAll("main section[id]")];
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
    sections.forEach(section => observer.observe(section));
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();