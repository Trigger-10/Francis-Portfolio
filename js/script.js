// script.js: runs on every page. Each feature first checks that its
// element exists, so nothing breaks on a page that doesn't have it.

const data = window.PORTFOLIO || {};
document.documentElement.classList.add("js"); // CSS uses this for the scroll animation

// Stops project text from being read as HTML (safety)
function esc(text) {
  return String(text ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

/* ---------- FEATURE 1: mobile menu toggle ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
if (burger && nav) {
  function setMenu(open) {
  nav.classList.toggle("open", open);

  const icon = burger.querySelector("span");
  if (icon) {
    icon.textContent = open ? "✕" : "☰";
  }

  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
}

/* ---------- FEATURE 2: contact form validation ---------- */
const form = document.getElementById("contactForm");
if (form) {
  const status = document.getElementById("formStatus");
  if (!status) return;

  // Returns an error message, or "" if the value is fine
  function getError(input) {
    const value = input.value.trim();
    if (input.name === "name") return value.length < 2 ? "Please enter your name (at least 2 characters)." : "";
    if (input.name === "email") {
      if (!value) return "Please enter your email address.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Please enter a valid email, like name@example.com.";
    }
    if (value.length < 10) return "Please write a message of at least 10 characters.";
if (value.length > 1000) return "Your message must not exceed 1000 characters.";
return "";
  }

  function showError(input) {
    const message = getError(input);
    document.getElementById(input.id + "-err").textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return message === "";
  }

  const fields = [...form.querySelectorAll("input, textarea")];
  fields.forEach(f => {
  f.addEventListener("blur", () => showError(f));
  f.addEventListener("input", () => {
    if (f.getAttribute("aria-invalid") === "true") {
      showError(f);
    }
  });
});

  form.addEventListener("submit", e => {
    e.preventDefault();
    const results = fields.map(showError);           // check every field
    if (results.includes(false)) {
      status.textContent = "Please fix the highlighted fields.";
      fields.find(f => f.getAttribute("aria-invalid") === "true").focus();
      return;
    }
    // Valid: open the visitor's email app with the message filled in
    const subject = "Portfolio message from " + form.name.value.trim();
    const body = form.message.value.trim() + "\n\nFrom: " + form.name.value.trim() + " (" + form.email.value.trim() + ")";
    window.location.href = "mailto:" + (data.email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Thanks! Your email app should open with your message ready to send. If it doesn't, email me directly using the button above.";
  });
}

/* ---------- Projects page: draw cards from data.js + category filter ---------- */
const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
if (grid && filters) {
  const projects = data.projects || [];
  const categories = [...new Set(projects.map(p => p.category).filter(Boolean))];
  let current = "All";

  function draw() {
    // Filter buttons only appear when there are 2+ categories
    filters.hidden = categories.length < 2;
    filters.innerHTML = ["All", ...categories].map(c =>
      `<button type="button" class="chip${c === current ? " on" : ""}" aria-pressed="${c === current}" data-category="${esc(c)}">${esc(c)}</button>`).join("");
    filters.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { current = b.dataset.category; draw(); }));

    const shown = projects.filter(p => current === "All" || p.category === current);
    grid.innerHTML = shown.map(p => `
      <article class="card proj">
        <div class="thumb">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.alt || p.title + " screenshot")}" loading="lazy">` : ""}</div>
        <div class="pb">
          <small>${esc(p.category)}</small>
          <h2>${esc(p.title)}</h2>
          <p>${esc(p.description)}</p>
          <ul class="tags">${(p.tags || []).map(t => `<li class="tag">${esc(t)}</li>`).join("")}</ul>
          <div class="acts">
            ${p.live ? `<a class="btn pri" href="${esc(p.live)}" target="_blank" rel="noopener">Live site ↗</a>` : ""}
            ${p.code ? `<a class="btn" href="${esc(p.code)}" target="_blank" rel="noopener">Code</a>` : ""}
          </div>
        </div>
      </article>`).join("") || "<p>No projects in this category yet.</p>";
  }
  draw();
}

/* ---------- Scroll fade-in (just a visual extra) ---------- */
const reveals = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) en.target.classList.add("in"); }), { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add("in"));
}
