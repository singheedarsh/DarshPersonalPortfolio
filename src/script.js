const projectDetails = {
  studysnap: {
    index: "01",
    category: "AI / EDTECH",
    title: "StudySnap AI",
    summary: "An educational web application built for laptops that transforms static school and Geography study notes into Instagram Reels-style vertical short-form video lessons.",
    status: "Active development · prototyped from StudyTok AI Studio",
    problem: "Reading long walls of static textbook notes makes revision slow and easy to zone out on. StudySnap reframes the same material as short, visual, active learning moments.",
    features: [
      "A vertical short-form lesson feed modeled after Reels and TikTok for fast-paced revision.",
      "A kinetic typography engine that animates key definitions and concepts dynamically.",
      "Inline concept illustrations rendered with the HTML5 Canvas API.",
      "Voiceover narration support paired with end-of-card flash quizzes for active recall."
    ],
    highlight: "Each lesson moves from a quick visual hook to a compact explanation, then gives the learner a question to retrieve the idea before moving on.",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Canvas API", "Web Speech API"],
    links: []
  },
  rsvp: {
    index: "02",
    category: "TOOLS & EVENTS",
    title: "Black & Gold Event RSVP",
    summary: "A bespoke, mobile-friendly interactive RSVP web application designed for a family milestone celebration, with responses syncing to a spreadsheet.",
    status: "Built & deployed",
    problem: "Tracking guest lists, responses, and celebration details over group chats gets messy fast. The invitation needed a single, polished place for guests to find the details and respond.",
    features: [
      "A luxury black-and-gold responsive interface crafted for effortless phone and desktop use.",
      "A zero-backend live database integration connecting directly to Google Sheets via Google Apps Script.",
      "Instant submission confirmation states and clean form validation.",
      "A simple, shareable experience deployed as a single link."
    ],
    highlight: "The front end sends validated guest responses to an Apps Script endpoint, which writes the RSVP data into a Google Sheet for the event host.",
    stack: ["HTML5", "CSS3", "JavaScript", "Google Apps Script", "Google Sheets API"],
    links: [
      { label: "Source code", href: "https://github.com/singheedarsh/Prerna-Birthday" }
    ]
  },
  wellness: {
    index: "03",
    category: "WEB APPS",
    title: "Cyber-Minimalist Wellness & Journaling",
    summary: "A single-file, cross-device journaling and daily wellness dashboard featuring stylus freehand drawing, habit tracking, and mood logging.",
    status: "Completed build",
    problem: "Most journaling apps split habits, moods, reading logs, and sketching across four separate paid apps. This concept brings those everyday reflections together in one portable space.",
    features: [
      "A stylus-friendly HTML5 Canvas freehand drawing pad for quick sketches and handwritten notes.",
      "A daily habit tracker with clear visual completion feedback.",
      "Mood and screen-time logging paired with a personal bookshelf tracker.",
      "A cloud-sync architecture designed inside a portable single-file web app."
    ],
    highlight: "The interface groups small daily check-ins—write, sketch, track, reflect—into one dashboard, with local-first storage and a designed path to cloud sync.",
    stack: ["Single-file HTML / CSS / JS", "Canvas API", "LocalStorage", "Cloud sync architecture"],
    links: []
  }
};

const dialog = document.querySelector("#case-study");
const dialogContent = document.querySelector("#dialog-content");
const dialogIndex = document.querySelector("#dialog-index");
const closeDialogButton = document.querySelector("[data-close-dialog]");
let dialogTrigger = null;

function renderProject(project) {
  const featureItems = project.features.map((feature) => `<li>${feature}</li>`).join("");
  const stackItems = project.stack.map((item) => `<span>${item}</span>`).join("");
  const projectLinks = project.links.length
    ? project.links.map((link) => `<a class="dialog-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label}<span aria-hidden="true">↗</span></a>`).join("")
    : '<span class="dialog-unavailable">No verified live preview or source link is published yet.</span>';

  dialogContent.innerHTML = `
    <span class="dialog-project-category">${project.category}</span>
    <h2 id="case-study-title">${project.title}</h2>
    <p class="dialog-summary">${project.summary}</p>
    <span class="dialog-status"><i></i>${project.status}</span>
    <section class="dialog-section" aria-labelledby="dialog-problem-title">
      <h3 id="dialog-problem-title">The problem</h3>
      <p>${project.problem}</p>
    </section>
    <section class="dialog-section" aria-labelledby="dialog-features-title">
      <h3 id="dialog-features-title">What it does</h3>
      <ul class="dialog-feature-list">${featureItems}</ul>
    </section>
    <section class="dialog-section" aria-labelledby="dialog-highlights-title">
      <h3 id="dialog-highlights-title">How it works</h3>
      <p>${project.highlight}</p>
    </section>
    <section class="dialog-section" aria-labelledby="dialog-stack-title">
      <h3 id="dialog-stack-title">Stack &amp; architecture</h3>
      <div class="dialog-tags">${stackItems}</div>
    </section>
    <div class="dialog-links" aria-label="Project links">${projectLinks}</div>`;
}

document.querySelectorAll("[data-open-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.openProject];
    if (!project || !dialog || !dialogContent) return;

    dialogTrigger = button;
    dialogIndex.textContent = project.index;
    renderProject(project);
    dialog.showModal();
    document.body.classList.add("modal-open");
    closeDialogButton.focus();
  });
});

function closeCaseStudy() {
  document.body.classList.remove("modal-open");
  if (dialogTrigger instanceof HTMLElement) dialogTrigger.focus();
  dialogTrigger = null;
}

closeDialogButton?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", closeCaseStudy);

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card[data-category]");
const hideTimers = new WeakMap();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-selected", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });

    projectCards.forEach((card) => {
      const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
      const pendingTimer = hideTimers.get(card);
      if (pendingTimer) window.clearTimeout(pendingTimer);

      if (shouldShow) {
        card.hidden = false;
        card.removeAttribute("aria-hidden");
        card.inert = false;
        requestAnimationFrame(() => card.classList.remove("is-hiding"));
        return;
      }

      if (card.hidden) return;
      card.classList.add("is-hiding");
      card.setAttribute("aria-hidden", "true");
      card.inert = true;
      hideTimers.set(card, window.setTimeout(() => {
        card.hidden = true;
        card.classList.remove("is-hiding");
      }, 230));
    });
  });
});

const supportsIntersectionObserver = "IntersectionObserver" in window;

if (supportsIntersectionObserver) {
  document.documentElement.classList.add("js-enabled");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));
}

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
    });
  });
}
