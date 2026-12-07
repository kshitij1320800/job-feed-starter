// Mirrors jobfeed/feed.py (post-fix) so the fresher feed shown here matches
// what the Python backend would produce from the same data/jobs.json.

const CITY_ALIASES = {
  bangalore: "Bengaluru",
  gurgaon: "Gurugram",
  delhi: "New Delhi",
  "navi mumbai": "Mumbai",
};

function titleCase(s) {
  return s
    .toLowerCase()
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function normalizeCity(city) {
  const c = city.trim();
  const key = c.toLowerCase();
  return Object.prototype.hasOwnProperty.call(CITY_ALIASES, key)
    ? CITY_ALIASES[key]
    : titleCase(c);
}

function minYears(experience) {
  const e = experience.toLowerCase();
  if (e.includes("fresher") || e.includes("intern")) return 0;
  const nums = e.match(/\d+/g);
  if (!nums) return null;
  return Math.min(...nums.map(Number));
}

function isFresher(job) {
  const y = minYears(job.experience);
  return y !== null && y <= 1;
}

function dedupe(jobs) {
  const seen = new Set();
  const out = [];
  for (const j of jobs) {
    const k = [
      j.company.trim().toLowerCase(),
      j.title.trim().toLowerCase(),
      j.city.trim().toLowerCase(),
    ].join("||");
    if (!seen.has(k)) {
      seen.add(k);
      out.push(j);
    }
  }
  return out;
}

function fresherFeed(jobs) {
  return dedupe(jobs)
    .filter(isFresher)
    .map((j) => ({ ...j, city: normalizeCity(j.city) }));
}

// ---- UI ----

let ALL_FRESHER_JOBS = [];

function render(jobs) {
  const list = document.getElementById("list");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  list.innerHTML = "";
  count.textContent = `${jobs.length} role${jobs.length === 1 ? "" : "s"}`;
  empty.hidden = jobs.length !== 0;

  for (const j of jobs) {
    const card = document.createElement("li");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <h2>${escapeHtml(j.title)}</h2>
        <span class="badge">${escapeHtml(j.experience)}</span>
      </div>
      <p class="company">${escapeHtml(j.company)} &middot; ${escapeHtml(j.city)}</p>
      <div class="card-bottom">
        <span class="date">Posted ${escapeHtml(j.posted_on)}</span>
        <a href="${escapeAttr(j.url)}" target="_blank" rel="noopener">View &rarr;</a>
      </div>`;
    list.appendChild(card);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}
function escapeAttr(s) {
  return escapeHtml(s);
}

function applyFilters() {
  const city = document.getElementById("city").value;
  const q = document.getElementById("q").value.trim().toLowerCase();

  let jobs = ALL_FRESHER_JOBS;
  if (city) jobs = jobs.filter((j) => j.city === city);
  if (q) jobs = jobs.filter((j) => j.title.toLowerCase().includes(q));

  // newest first
  jobs = [...jobs].sort((a, b) => (a.posted_on < b.posted_on ? 1 : -1));
  render(jobs);
}

function populateCityFilter(jobs) {
  const select = document.getElementById("city");
  const cities = [...new Set(jobs.map((j) => j.city))].sort();
  for (const c of cities) {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    select.appendChild(opt);
  }
}

async function init() {
  try {
    const res = await fetch("jobs.json");
    const raw = await res.json();
    ALL_FRESHER_JOBS = fresherFeed(raw);
    populateCityFilter(ALL_FRESHER_JOBS);
    applyFilters();
  } catch (err) {
    document.getElementById("count").textContent = "Could not load jobs.json";
    console.error(err);
  }

  document.getElementById("city").addEventListener("change", applyFilters);
  document.getElementById("q").addEventListener("input", applyFilters);
}

init();
