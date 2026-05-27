const DATA_URL = "./data/stub.json";

function formatPace(minPerMi) {
  const min = Math.floor(minPerMi);
  const sec = Math.round((minPerMi - min) * 60);
  return `${min}:${String(sec).padStart(2, "0")} /mi`;
}

function renderOverview(data) {
  const el = document.getElementById("overview");
  const { meta, trainingPlan } = data;
  const currentWeek = trainingPlan[trainingPlan.length - 2] ?? trainingPlan[0];
  el.innerHTML = `
    <div class="grid">
      <article class="card">
        <h2>Race goal</h2>
        <div class="stat-row"><span>Event</span><span>${meta.goalRace}</span></div>
        <div class="stat-row"><span>Date</span><span>${meta.raceDate}</span></div>
        <div class="stat-row"><span>Athlete</span><span>${meta.athlete}</span></div>
      </article>
      <article class="card">
        <h2>This week (plan)</h2>
        <div class="stat-row"><span>Week</span><span>${currentWeek.week}</span></div>
        <div class="stat-row"><span>Focus</span><span>${currentWeek.focus}</span></div>
        <div class="stat-row"><span>Target mileage</span><span>${currentWeek.mileage} mi</span></div>
        <div class="stat-row"><span>Long run</span><span>${currentWeek.longRun}</span></div>
      </article>
    </div>
  `;
}

function renderPlan(data) {
  const el = document.getElementById("plan");
  const rows = data.trainingPlan
    .map(
      (w) => `
      <tr>
        <td>${w.week}</td>
        <td>${w.focus}</td>
        <td>${w.mileage} mi</td>
        <td>${w.longRun}</td>
      </tr>`
    )
    .join("");
  el.innerHTML = `
    <article class="card">
      <h2>Marathon training schedule</h2>
      <table>
        <thead>
          <tr><th>Week</th><th>Focus</th><th>Mileage</th><th>Long run</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </article>
  `;
}

function renderRuns(data) {
  const el = document.getElementById("runs");
  const cards = data.runs
    .map(
      (r) => `
      <article class="card">
        <h3>${r.date} · ${r.type}</h3>
        <div class="stat-row"><span>Distance</span><span>${r.distanceMi} mi</span></div>
        <div class="stat-row"><span>Duration</span><span>${r.durationMin} min</span></div>
        <div class="stat-row"><span>Pace</span><span>${formatPace(r.avgPaceMinPerMi)}</span></div>
        <div class="stat-row"><span>RPE</span><span>${r.rpe}/10</span></div>
        <p style="margin:0.75rem 0 0;color:var(--muted);font-size:0.9rem">${r.notes}</p>
      </article>`
    )
    .join("");
  el.innerHTML = `<div class="grid">${cards}</div>`;
}

function renderMeals(data) {
  const el = document.getElementById("meals");
  const cards = data.meals
    .map(
      (m) => `
      <article class="card">
        <h3>${m.date} · ${m.meal}</h3>
        <p style="margin:0 0 0.5rem">${m.items.join(", ")}</p>
        <div>${m.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="stat-row" style="margin-top:0.75rem"><span>Calories (est.)</span><span>${m.calories}</span></div>
      </article>`
    )
    .join("");
  el.innerHTML = `<div class="grid">${cards}</div>`;
}

function renderInsights(data) {
  const el = document.getElementById("insights");
  const mealById = Object.fromEntries(data.meals.map((m) => [m.id, m]));
  const runById = Object.fromEntries(data.runs.map((r) => [r.id, r]));
  const cards = data.insights
    .map((ins) => {
      const run = runById[ins.runId];
      const meals = ins.linkedMealIds.map((id) => mealById[id]).filter(Boolean);
      const impactClass =
        ins.impact === "positive" ? "impact-positive" : "impact-moderate";
      return `
      <article class="card">
        <h3>Run: ${run?.date ?? ins.runId}</h3>
        <p class="${impactClass}" style="margin:0 0 0.5rem;font-weight:600">${ins.summary}</p>
        <p style="margin:0;font-size:0.85rem;color:var(--muted)">Linked meals: ${meals.map((m) => `${m.date} ${m.meal}`).join(" · ") || "—"}</p>
      </article>`;
    })
    .join("");
  el.innerHTML = `
    <p style="color:var(--muted);font-size:0.9rem;margin:0 0 1rem">
      Correlations are illustrative (stub rules). A future version could score meals against pace and RPE from logged data.
    </p>
    <div class="grid">${cards}</div>
  `;
}

function setupTabs() {
  const buttons = document.querySelectorAll("nav.tabs button");
  const panels = document.querySelectorAll(".panel");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.panel;
      buttons.forEach((b) => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
      panels.forEach((p) => p.classList.toggle("active", p.id === target));
    });
  });
}

async function init() {
  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error("Failed to load stub data");
  const data = await res.json();
  renderOverview(data);
  renderPlan(data);
  renderRuns(data);
  renderMeals(data);
  renderInsights(data);
  setupTabs();
}

init().catch((err) => {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<p style="color:#f87171;padding:2rem">Could not load data. Serve over HTTP (see README): ${err.message}</p>`
  );
});
