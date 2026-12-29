const projectDetails = {
  glcoding: {
    index: "01",
    category: "EDUCATION",
    title: "Gl Coding Class Website",
    summary: "Created a professional website for GL Coding Classes featuring course listings, enrollment options, and responsive design for online coding education.",
    status: "Original portfolio project",
    features: [
      "Course listings for online coding education.",
      "Enrollment options for prospective students.",
      "Responsive design for the website."
    ],
    highlight: "The original portfolio entry describes a professional website centered on coding classes and enrollment.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    links: [
      { label: "Live site", href: "https://singheedarsh.github.io/GLCodingClass/", external: true },
      { label: "Source code", href: "https://github.com/singheedarsh/GLCodingClass", external: true }
    ]
  },
  restaurant: {
    index: "02",
    category: "RESTAURANT",
    title: "A Restaurant Website",
    summary: "Created a professional website for Indian Binger restaurant featuring menu displays and location info with a modern, responsive design.",
    status: "Original portfolio project",
    features: [
      "Menu displays for Indian Binger.",
      "Restaurant location information.",
      "A modern, responsive design."
    ],
    highlight: "The original description focuses on helping visitors browse the menu and find the restaurant.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    links: [
      { label: "Live site", href: "https://singheedarsh.github.io/Indian-Binger/", external: true },
      { label: "Source code", href: "https://github.com/singheedarsh/Indian-Binger", external: true }
    ]
  },
  portfolio: {
    index: "03",
    category: "PERSONAL",
    title: "Portfolio Website",
    summary: "This very website! Built with HTML, CSS, and JavaScript. Features smooth animations and responsive design.",
    status: "Original portfolio project",
    features: [
      "Built with HTML, CSS, and JavaScript.",
      "Smooth animations.",
      "Responsive design."
    ],
    highlight: "The original description calls out this portfolio itself, its web stack, animations, and responsive design.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Live site", href: "https://singheedarsh.github.io/DarshPersonalPortfolio/", external: true },
      { label: "Source code", href: "https://github.com/singheedarsh/DarshPersonalPortfolio", external: true }
    ]
  },
  cricket: {
    index: "04",
    category: "SPORTS",
    title: "Cricket Website",
    summary: "Developed an interactive cricket website featuring live scoreboards, player profiles, match schedules, and responsive scorecards. Includes team pages and recent match highlights",
    status: "Original project · Archived source",
    features: [
      "Live scoreboards and match schedules.",
      "Player profiles and team pages.",
      "Responsive scorecards.",
      "Recent match highlights."
    ],
    highlight: "The original cricket site is preserved in the account's learning-project archive; its source includes pages for rules, players, matches, and a gallery.",
    stack: ["HTML5", "CSS3"],
    links: [
      { label: "Source folder", href: "https://github.com/singheedarsh/all-coding-files/tree/main/HTML-Learning/CricketWebsiteF", external: true }
    ]
  },
  "math-explainer": {
    index: "05",
    category: "AI / EDTECH",
    title: "Math Explainer",
    summary: "Turns a typed or photographed math problem into a narrated, captioned whiteboard lesson through a GitHub Actions workflow.",
    status: "Recent build · workflow-based",
    features: [
      "Accepts a typed problem or a photo that can be transcribed with OCR.",
      "Creates step-by-step lesson content and verifies proposed answers with SymPy.",
      "Renders narrated whiteboard video with captions using Manim, Edge TTS, and FFmpeg.",
      "Runs the heavy rendering workflow in GitHub Actions."
    ],
    highlight: "Rendering requires a configured Gemini secret and a fine-grained GitHub token; the hosted page is the workflow interface.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "Gemini", "SymPy", "Manim", "Edge TTS", "FFmpeg", "GitHub Actions"],
    links: [
      { label: "Open interface", href: "https://singheedarsh.github.io/mathos/", external: true },
      { label: "Source code", href: "https://github.com/singheedarsh/mathos", external: true }
    ]
  },
  airbound: {
    index: "06",
    category: "TRAVEL TOOL",
    title: "Airbound",
    summary: "A Ryanair-only Dublin fare finder that filters return trips by date, weekdays, length, and excluded airports.",
    status: "Prototype · serverless API required",
    features: [
      "Filters returned fares by date window, travel weekdays, trip length, and excluded airports.",
      "Sorts trips by full return fare and shows the returned fare data without invented fallback prices.",
      "Uses a serverless endpoint for live searches, with Netlify and Vercel configurations in the repository."
    ],
    highlight: "The GitHub Pages deployment is static; live fare search needs the serverless endpoint configured on Netlify or Vercel.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Netlify Functions", "Vercel Functions"],
    links: [
      { label: "Source code", href: "https://github.com/singheedarsh/Trips", external: true }
    ]
  }
};

const dialog = document.querySelector("#case-study");
const dialogContent = document.querySelector("#dialog-content");
const dialogIndex = document.querySelector("#dialog-index");
const closeDialogButton = document.querySelector("[data-close-dialog]");
let dialogTrigger = null;

const typewriter = document.querySelector("[data-typewriter]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typewriter && !reducedMotion) {
  const phrases = ["web apps", "study tools", "useful little tools"];
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;

  function typeNextCharacter() {
    const phrase = phrases[phraseIndex];

    if (deleting) {
      characterIndex -= 1;
      typewriter.textContent = phrase.slice(0, characterIndex);
      if (characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    } else {
      characterIndex += 1;
      typewriter.textContent = phrases[phraseIndex].slice(0, characterIndex);
      if (characterIndex === phrases[phraseIndex].length) deleting = true;
    }

    const delay = deleting
      ? characterIndex === phrase.length ? 1500 : 55
      : characterIndex === 0 ? 320 : 85;
    window.setTimeout(typeNextCharacter, delay);
  }

  window.setTimeout(typeNextCharacter, 1800);
}

function renderProject(project) {
  const featureItems = project.features.map((feature) => `<li>${feature}</li>`).join("");
  const stackItems = project.stack.map((item) => `<span>${item}</span>`).join("");
  const projectLinks = project.links.map((link) => {
    const externalAttributes = link.external ? ' target="_blank" rel="noreferrer"' : "";
    return `<a class="dialog-link" href="${link.href}"${externalAttributes}>${link.label}<span aria-hidden="true">↗</span></a>`;
  }).join("");
  const stackContent = project.stack.length
    ? `<div class="dialog-tags">${stackItems}</div>`
    : "<p>The original portfolio entry did not list a technology stack.</p>";

  dialogContent.innerHTML = `
    <span class="dialog-project-category">${project.category}</span>
    <h2 id="case-study-title">${project.title}</h2>
    <p class="dialog-summary">${project.summary}</p>
    <span class="dialog-status"><i></i>${project.status}</span>
    <section class="dialog-section" aria-labelledby="dialog-problem-title">
      <h3 id="dialog-problem-title">Original project description</h3>
      <p>${project.summary}</p>
    </section>
    <section class="dialog-section" aria-labelledby="dialog-features-title">
      <h3 id="dialog-features-title">Project details</h3>
      <ul class="dialog-feature-list">${featureItems}</ul>
    </section>
    <section class="dialog-section" aria-labelledby="dialog-highlights-title">
      <h3 id="dialog-highlights-title">Project note</h3>
      <p>${project.highlight}</p>
    </section>
    <section class="dialog-section" aria-labelledby="dialog-stack-title">
      <h3 id="dialog-stack-title">Stack &amp; architecture</h3>
      ${stackContent}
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
  const heroObject = document.querySelector(".hero-object");

  if (heroObject && !reducedMotion) {
    heroObject.addEventListener("pointermove", (event) => {
      const bounds = heroObject.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      heroObject.style.setProperty("--tilt-x", `${-vertical * 10}deg`);
      heroObject.style.setProperty("--tilt-y", `${horizontal * 10}deg`);
    });

    heroObject.addEventListener("pointerleave", () => {
      heroObject.style.setProperty("--tilt-x", "0deg");
      heroObject.style.setProperty("--tilt-y", "0deg");
    });
  }

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
    });
  });
}
