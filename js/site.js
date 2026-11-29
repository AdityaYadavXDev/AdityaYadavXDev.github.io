// Render all pages using the content in data/content.js
const p = PORTFOLIO;
const byId = (id) => document.getElementById(id);
const safeText = (el, value) => { if (el) el.textContent = value || ""; };
document.documentElement.classList.add("js");

document.querySelectorAll("[data-name]").forEach(el => safeText(el, p.name));
document.querySelectorAll("[data-year]").forEach(el => safeText(el, new Date().getFullYear()));
document.querySelectorAll("[data-greeting]").forEach(el => safeText(el, p.greeting));
document.querySelectorAll("[data-role]").forEach(el => safeText(el, p.role));
document.querySelectorAll("[data-description]").forEach(el => safeText(el, p.description));
document.querySelectorAll("[data-about-intro]").forEach(el => safeText(el, p.aboutIntro));
document.querySelectorAll("[data-project-button]").forEach(el => safeText(el, p.buttons.projects));
document.querySelectorAll("[data-contact-button]").forEach(el => safeText(el, p.buttons.contact));
document.querySelectorAll("[data-github-link]").forEach(el => {
  if (p.github) el.href = p.github; else el.removeAttribute("href");
});

// Home learning cards
const learningGrid = byId("learning-grid");
if (learningGrid) learningGrid.innerHTML = p.learning.map((item, i) => `
  <article class="card learning-card"><span class="card-number">0${i+1}</span><h3>${item.title}</h3><p>${item.detail}</p></article>
`).join("");

// About page education and skills
const educationList = byId("education-list");
if (educationList) educationList.innerHTML = p.education.map(item => `
  <article class="timeline-item"><h3>${item.title}</h3><p>${item.detail}</p></article>
`).join("");
const skillsList = byId("skills-list");
if (skillsList) skillsList.innerHTML = p.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join("");
const aboutLearning = byId("about-learning");
if (aboutLearning) aboutLearning.innerHTML = p.learning.map(item => `
  <article class="card"><h3>${item.title}</h3><p>${item.detail}</p></article>
`).join("");

// Projects: adding a project object in content.js creates a card automatically.
const projectsGrid = byId("projects-grid");
if (projectsGrid) projectsGrid.innerHTML = p.projects.map((project, i) => `
  <article class="project-card"><div class="project-visual"><span>PROJECT ${String(i+1).padStart(2,"0")}</span><div class="project-mark">⌘</div></div>
  <div class="project-content"><div class="project-meta">${project.status || "Project"}</div><h2>${project.name}</h2><p>${project.detail}</p>
  <div class="tech-list">${project.tech.map(tech => `<span>${tech}</span>`).join("")}</div>
  ${project.github ? `<a class="project-link" href="${project.github}" target="_blank" rel="noreferrer">View repository ↗</a>` : `<span class="project-link muted">Repository link coming soon</span>`}
  </div></article>
`).join("");

// Contact links; hide empty links automatically.
const contactLinks = byId("contact-links");
if (contactLinks) {
  const items = [
    {label:"Email", value:p.email, href:p.email ? `mailto:${p.email}` : ""},
    {label:"GitHub", value:p.github, href:p.github},
    {label:"LinkedIn", value:p.linkedin, href:p.linkedin}
  ].filter(item => item.value && item.href);
  contactLinks.innerHTML = items.map(item => `<a class="contact-link" href="${item.href}" ${item.label !== "Email" ? 'target="_blank" rel="noreferrer"' : ""}><span>${item.label}</span><strong>${item.label === "Email" ? item.value : "Open profile"} ↗</strong></a>`).join("");
}
const messageForm = byId("message-form");
if (messageForm) messageForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = byId("sender-name").value.trim();
  const email = byId("sender-email").value.trim();
  const message = byId("sender-message").value.trim();
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${p.email}?subject=${subject}&body=${body}`;
});

// Mobile menu
const toggle = byId("nav-toggle");
const nav = byId("site-nav");
if (toggle && nav) {
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", e => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  window.matchMedia("(min-width:641px)").addEventListener("change", () => setMenu(false));
}

// Gentle reveal for sections below the first screen
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: .12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("in"));
}
