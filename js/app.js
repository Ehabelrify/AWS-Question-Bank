// Global app state and shared utilities
const APP = {
  questions: [],
  keywords: [],
  comparisons: [],
  domainNames: {
    1: "Cloud Concepts",
    2: "Security and Compliance",
    3: "Cloud Technology and Services",
    4: "Billing, Pricing, and Support",
  },
  domainWeights: {
    1: 24,
    2: 30,
    3: 34,
    4: 12,
  },
};

const $app = document.getElementById("app");

async function loadData() {
  const [questions, keywords, comparisons] = await Promise.all([
    fetch("data/questions.json").then((r) => r.json()),
    fetch("data/keywords.json").then((r) => r.json()),
    fetch("data/comparisons.json").then((r) => r.json()),
  ]);
  APP.questions = questions;
  APP.keywords = keywords;
  APP.comparisons = comparisons;
}

function clone(tplId) {
  return document.getElementById(tplId).content.cloneNode(true);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Escape HTML, then convert markdown **bold** markers to <strong> tags.
function formatText(str) {
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

// Render a single question card. mode: "study" or "quiz".
// onAnswer: optional callback(letter) invoked when the user picks an option (quiz mode).
function renderQuestionCard(q, opts = {}) {
  const frag = clone("tpl-question-card");
  const card = frag.querySelector(".question-card");
  card.dataset.id = q.id;

  card.querySelector(".question-domain-badge").textContent =
    `Domain ${q.domain}: ${APP.domainNames[q.domain]}`;
  card.querySelector(".question-id").textContent = q.id;
  card.querySelector(".question-text").textContent = q.question;

  const optionsList = card.querySelector(".options-list");
  const letters = opts.optionOrder || ["A", "B", "C", "D"];

  letters.forEach((letter) => {
    const row = document.createElement("div");
    row.className = "option-row";
    row.dataset.letter = letter;
    row.innerHTML = `<span class="opt-letter">${letter}.</span><span class="opt-text">${formatText(q.options[letter])}</span>`;
    optionsList.appendChild(row);
  });

  const answerPanel = card.querySelector(".answer-panel");
  const correctLine = card.querySelector(".correct-answer-line");
  const explanation = card.querySelector(".explanation");
  const distractors = card.querySelector(".distractors");
  const keywordTrick = card.querySelector(".keyword-trick");

  correctLine.innerHTML = `Correct answer: ${q.answer}. ${formatText(q.options[q.answer])}`;
  explanation.innerHTML = formatText(q.explanation);

  distractors.innerHTML = "";
  letters.forEach((letter) => {
    if (letter === q.answer) return;
    const reason = q.distractors && q.distractors[letter];
    if (!reason) return;
    const p = document.createElement("p");
    p.className = "distractor-item";
    p.innerHTML = `<b>${letter}.</b> ${formatText(reason)}`;
    distractors.appendChild(p);
  });

  keywordTrick.innerHTML = q.keywordTrick ? `\u{1F511} ${formatText(q.keywordTrick)}` : "";

  function reveal(selectedLetter) {
    if (card.classList.contains("revealed")) return;
    card.classList.add("revealed");
    optionsList.querySelectorAll(".option-row").forEach((row) => {
      const letter = row.dataset.letter;
      if (letter === q.answer) row.classList.add("correct");
      else if (letter === selectedLetter) row.classList.add("incorrect");
    });
    answerPanel.classList.remove("hidden");
  }

  optionsList.querySelectorAll(".option-row").forEach((row) => {
    row.addEventListener("click", () => {
      if (card.classList.contains("revealed")) return;
      const letter = row.dataset.letter;
      row.classList.add("selected");
      reveal(letter);
      if (opts.onAnswer) opts.onAnswer(letter);
    });
  });

  return frag;
}

// ---------- Views ----------

function renderHome() {
  $app.innerHTML = "";
  $app.appendChild(clone("tpl-home"));

  const statCards = document.getElementById("stat-cards");
  const total = APP.questions.length;
  statCards.innerHTML = `
    <div class="stat-card"><div class="stat-value">${total}</div><div class="stat-label">Total Questions</div></div>
    <div class="stat-card"><div class="stat-value">${APP.keywords.length}</div><div class="stat-label">Keyword Tricks</div></div>
    <div class="stat-card"><div class="stat-value">${APP.comparisons.length}</div><div class="stat-label">Comparison Tables</div></div>
    <div class="stat-card"><div class="stat-value">4</div><div class="stat-label">Exam Domains</div></div>
  `;

  const domainCards = document.getElementById("domain-cards");
  domainCards.innerHTML = "";
  for (const domain of [1, 2, 3, 4]) {
    const count = APP.questions.filter((q) => q.domain === domain).length;
    const card = document.createElement("div");
    card.className = "domain-card";
    card.innerHTML = `
      <h3>Domain ${domain}: ${APP.domainNames[domain]}</h3>
      <div class="domain-weight">${APP.domainWeights[domain]}% of exam</div>
      <div class="domain-count">${count} questions available</div>
    `;
    domainCards.appendChild(card);
  }
}

let studyState = { search: "", domains: new Set([1, 2, 3, 4]) };

function renderStudy() {
  $app.innerHTML = "";
  $app.appendChild(clone("tpl-study"));

  const filtersEl = document.getElementById("domain-filters");
  filtersEl.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.className = "domain-filter-btn" + (studyState.domains.size === 4 ? " active" : "");
  allBtn.textContent = "All Domains";
  allBtn.addEventListener("click", () => {
    studyState.domains = new Set([1, 2, 3, 4]);
    renderStudy();
  });
  filtersEl.appendChild(allBtn);

  for (const domain of [1, 2, 3, 4]) {
    const btn = document.createElement("button");
    btn.className = "domain-filter-btn" + (studyState.domains.has(domain) ? " active" : "");
    btn.textContent = `D${domain}: ${APP.domainNames[domain]}`;
    btn.addEventListener("click", () => {
      if (studyState.domains.has(domain) && studyState.domains.size > 1) {
        studyState.domains.delete(domain);
      } else {
        studyState.domains.add(domain);
      }
      renderStudy();
    });
    filtersEl.appendChild(btn);
  }

  const searchInput = document.getElementById("search-input");
  searchInput.value = studyState.search;
  searchInput.addEventListener("input", (e) => {
    studyState.search = e.target.value;
    renderQuestionList();
  });

  renderQuestionList();
}

function renderQuestionList() {
  const list = document.getElementById("question-list");
  const resultCount = document.getElementById("result-count");
  const search = studyState.search.trim().toLowerCase();

  const filtered = APP.questions.filter((q) => {
    if (!studyState.domains.has(q.domain)) return false;
    if (!search) return true;
    const haystack = [
      q.question,
      ...Object.values(q.options),
      q.explanation,
      q.keywordTrick,
      Object.values(q.distractors || {}).join(" "),
    ].join(" ").toLowerCase();
    return haystack.includes(search);
  });

  resultCount.textContent = `${filtered.length} question${filtered.length === 1 ? "" : "s"}`;

  list.innerHTML = "";
  filtered.forEach((q) => {
    list.appendChild(renderQuestionCard(q));
  });
}

function renderCheatsheets() {
  $app.innerHTML = "";
  $app.appendChild(clone("tpl-cheatsheets"));

  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
      document.getElementById(`tab-${btn.dataset.tab}`).classList.remove("hidden");
    });
  });

  const tbody = document.getElementById("keyword-tbody");
  function renderKeywords(filter) {
    const f = (filter || "").trim().toLowerCase();
    tbody.innerHTML = "";
    APP.keywords
      .filter((k) => !f || k.phrase.toLowerCase().includes(f) || k.service.toLowerCase().includes(f))
      .forEach((k) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${escapeHtml(k.phrase)}</td><td>${escapeHtml(k.service)}</td>`;
        tbody.appendChild(tr);
      });
  }
  renderKeywords("");
  document.getElementById("keyword-search").addEventListener("input", (e) => renderKeywords(e.target.value));

  const compList = document.getElementById("comparisons-list");
  APP.comparisons.forEach((table) => {
    const block = document.createElement("div");
    block.className = "comparison-table-block";

    let html = `<h3>${escapeHtml(table.title)}</h3>`;
    if (table.note) html += `<p class="comparison-note">${escapeHtml(table.note)}</p>`;
    html += `<div class="table-scroll"><table><thead><tr>`;
    table.columns.forEach((col) => (html += `<th>${escapeHtml(col)}</th>`));
    html += `</tr></thead><tbody>`;
    table.rows.forEach((row) => {
      html += "<tr>";
      row.forEach((cell) => (html += `<td>${escapeHtml(cell)}</td>`));
      html += "</tr>";
    });
    html += `</tbody></table></div>`;
    block.innerHTML = html;
    compList.appendChild(block);
  });
}

// ---------- Router ----------

const routes = {
  home: renderHome,
  study: renderStudy,
  cheatsheets: renderCheatsheets,
  quiz: () => renderQuiz(), // defined in quiz.js
};

function navigate() {
  const hash = (location.hash || "#home").slice(1);
  const view = routes[hash] ? hash : "home";

  document.querySelectorAll(".main-nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.view === view);
  });

  routes[view]();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", navigate);

loadData().then(() => {
  navigate();
});
