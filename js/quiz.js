// Full-featured Quiz Mode: setup -> running -> results -> review

const QUIZ = {
  phase: "setup",
  questions: [],     // selected questions for this run
  optionOrders: [],  // shuffled option-letter order per question
  answers: [],       // user's chosen letter per question, or null
  flagged: [],       // boolean per question
  current: 0,
  timerEnabled: true,
  secondsPerQuestion: 90, // 1.5 min/question, matches real exam pace
  totalSeconds: 0,
  remainingSeconds: 0,
  timerInterval: null,
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function renderQuiz() {
  QUIZ.phase = "setup";
  $app.innerHTML = "";
  $app.appendChild(clone("tpl-quiz"));
  const container = document.getElementById("quiz-container");
  renderQuizSetup(container);
}

function renderQuizSetup(container) {
  const counts = {};
  for (const d of [1, 2, 3, 4]) {
    counts[d] = APP.questions.filter((q) => q.domain === d).length;
  }
  const total = APP.questions.length;

  container.innerHTML = `
    <div class="quiz-setup">
      <div class="form-group">
        <label>Domains to include</label>
        <div class="checkbox-grid" id="quiz-domain-checks">
          ${[1, 2, 3, 4]
            .map(
              (d) => `
            <label><input type="checkbox" value="${d}" checked> Domain ${d}: ${APP.domainNames[d]} (${counts[d]} questions, ${APP.domainWeights[d]}% of exam)</label>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="form-group">
        <label for="quiz-count">Number of questions (1-${total})</label>
        <input type="number" id="quiz-count" min="1" max="${total}" value="${Math.min(20, total)}">
      </div>

      <div class="form-group">
        <label><input type="checkbox" id="quiz-timer" checked> Enable timer (1.5 min per question, matches real exam pace)</label>
      </div>

      <div class="form-group">
        <label><input type="checkbox" id="quiz-shuffle-options" checked> Shuffle answer order</label>
      </div>

      <button class="btn btn-primary" id="quiz-start-btn">Start Quiz</button>
    </div>
  `;

  document.getElementById("quiz-start-btn").addEventListener("click", () => {
    const checkedDomains = Array.from(
      container.querySelectorAll("#quiz-domain-checks input:checked")
    ).map((cb) => Number(cb.value));

    if (checkedDomains.length === 0) {
      alert("Select at least one domain.");
      return;
    }

    const pool = APP.questions.filter((q) => checkedDomains.includes(q.domain));
    let count = Number(document.getElementById("quiz-count").value) || 10;
    count = Math.max(1, Math.min(count, pool.length));

    const shuffleOptions = document.getElementById("quiz-shuffle-options").checked;
    QUIZ.timerEnabled = document.getElementById("quiz-timer").checked;

    QUIZ.questions = shuffle(pool).slice(0, count);
    QUIZ.optionOrders = QUIZ.questions.map((q) =>
      shuffleOptions ? shuffle(["A", "B", "C", "D"]) : ["A", "B", "C", "D"]
    );
    QUIZ.answers = new Array(QUIZ.questions.length).fill(null);
    QUIZ.flagged = new Array(QUIZ.questions.length).fill(false);
    QUIZ.current = 0;
    QUIZ.totalSeconds = QUIZ.secondsPerQuestion * QUIZ.questions.length;
    QUIZ.remainingSeconds = QUIZ.totalSeconds;
    QUIZ.phase = "running";

    startTimer(container);
    renderQuizRunner(container);
  });
}

function startTimer(container) {
  stopTimer();
  if (!QUIZ.timerEnabled) return;
  QUIZ.timerInterval = setInterval(() => {
    QUIZ.remainingSeconds--;
    updateTimerDisplay();
    if (QUIZ.remainingSeconds <= 0) {
      stopTimer();
      finishQuiz(container);
    }
  }, 1000);
}

function stopTimer() {
  if (QUIZ.timerInterval) {
    clearInterval(QUIZ.timerInterval);
    QUIZ.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const el = document.getElementById("quiz-timer-display");
  if (!el) return;
  el.textContent = formatTime(Math.max(0, QUIZ.remainingSeconds));
  el.classList.toggle("low-time", QUIZ.remainingSeconds <= 60);
}

function renderQuizRunner(container) {
  const idx = QUIZ.current;
  const q = QUIZ.questions[idx];
  const order = QUIZ.optionOrders[idx];
  const selected = QUIZ.answers[idx];
  const total = QUIZ.questions.length;
  const progressPct = Math.round((idx / total) * 100);

  container.innerHTML = `
    <div class="quiz-progress">
      <div>Question ${idx + 1} of ${total}</div>
      <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${progressPct}%"></div></div>
      ${QUIZ.timerEnabled ? `<div class="quiz-timer" id="quiz-timer-display">${formatTime(QUIZ.remainingSeconds)}</div>` : ""}
    </div>
    <div class="question-card">
      <div class="question-header">
        <span class="question-domain-badge">Domain ${q.domain}: ${APP.domainNames[q.domain]}</span>
        <span class="question-id">${q.id}</span>
      </div>
      <p class="question-text">${escapeHtml(q.question)}</p>
      <div class="options-list" id="quiz-options-list"></div>
    </div>
    <div class="quiz-nav">
      <div>
        <button class="btn btn-secondary" id="quiz-prev-btn" ${idx === 0 ? "disabled" : ""}>Previous</button>
        <button class="btn flag-btn ${QUIZ.flagged[idx] ? "flagged" : ""}" id="quiz-flag-btn">${QUIZ.flagged[idx] ? "Flagged ⚑" : "Flag for review"}</button>
      </div>
      <div>
        ${idx < total - 1
          ? `<button class="btn btn-primary" id="quiz-next-btn">Next</button>`
          : `<button class="btn btn-primary" id="quiz-submit-btn">Submit Quiz</button>`}
      </div>
    </div>
  `;

  const optionsList = document.getElementById("quiz-options-list");
  order.forEach((letter) => {
    const row = document.createElement("div");
    row.className = "option-row" + (selected === letter ? " selected" : "");
    row.dataset.letter = letter;
    row.innerHTML = `<span class="opt-letter">${letter}.</span><span class="opt-text">${formatText(q.options[letter])}</span>`;
    row.addEventListener("click", () => {
      QUIZ.answers[idx] = letter;
      optionsList.querySelectorAll(".option-row").forEach((r) => r.classList.remove("selected"));
      row.classList.add("selected");
    });
    optionsList.appendChild(row);
  });

  updateTimerDisplay();

  document.getElementById("quiz-prev-btn").addEventListener("click", () => {
    QUIZ.current--;
    renderQuizRunner(container);
  });

  document.getElementById("quiz-flag-btn").addEventListener("click", () => {
    QUIZ.flagged[idx] = !QUIZ.flagged[idx];
    renderQuizRunner(container);
  });

  const nextBtn = document.getElementById("quiz-next-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      QUIZ.current++;
      renderQuizRunner(container);
    });
  }

  const submitBtn = document.getElementById("quiz-submit-btn");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const unanswered = QUIZ.answers.filter((a) => a === null).length;
      if (unanswered > 0 && !confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) {
        return;
      }
      finishQuiz(container);
    });
  }
}

function finishQuiz(container) {
  stopTimer();
  QUIZ.phase = "results";
  renderQuizResults(container);
}

function renderQuizResults(container) {
  const total = QUIZ.questions.length;
  let correctCount = 0;
  const domainStats = {}; // domain -> {correct, total}

  QUIZ.questions.forEach((q, i) => {
    const isCorrect = QUIZ.answers[i] === q.answer;
    if (isCorrect) correctCount++;
    if (!domainStats[q.domain]) domainStats[q.domain] = { correct: 0, total: 0 };
    domainStats[q.domain].total++;
    if (isCorrect) domainStats[q.domain].correct++;
  });

  const pct = Math.round((correctCount / total) * 100);
  const passed = pct >= 70;

  let html = `
    <div class="results-summary">
      <div class="results-score">${pct}%</div>
      <p>${correctCount} out of ${total} correct</p>
      <p class="${passed ? "results-pass" : "results-fail"}">${passed ? "PASS (≥ 70%)" : "BELOW PASSING SCORE (70%)"}</p>
      <div class="domain-breakdown">
        ${Object.keys(domainStats)
          .sort()
          .map((d) => {
            const s = domainStats[d];
            const dpct = Math.round((s.correct / s.total) * 100);
            return `
              <div class="domain-breakdown-item">
                <strong>Domain ${d}: ${APP.domainNames[d]}</strong>
                <div>${s.correct} / ${s.total} correct (${dpct}%)</div>
                <div class="domain-breakdown-bar"><div class="domain-breakdown-fill" style="width:${dpct}%"></div></div>
              </div>
            `;
          })
          .join("")}
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" id="quiz-retake-btn">New Quiz</button>
        <button class="btn btn-secondary" id="quiz-review-btn">Review Answers</button>
      </div>
    </div>
    <div id="quiz-review-list"></div>
  `;

  container.innerHTML = html;

  document.getElementById("quiz-retake-btn").addEventListener("click", () => {
    renderQuiz();
  });

  document.getElementById("quiz-review-btn").addEventListener("click", () => {
    renderQuizReview(document.getElementById("quiz-review-list"));
  });
}

function renderQuizReview(listEl) {
  listEl.innerHTML = "<h2>Review</h2>";
  QUIZ.questions.forEach((q, i) => {
    const userAnswer = QUIZ.answers[i];
    const order = QUIZ.optionOrders[i];
    const card = document.createElement("div");
    card.className = "question-card";

    let optionsHtml = "";
    order.forEach((letter) => {
      let cls = "option-row";
      if (letter === q.answer) cls += " correct";
      else if (letter === userAnswer) cls += " incorrect";
      optionsHtml += `<div class="${cls}"><span class="opt-letter">${letter}.</span><span class="opt-text">${formatText(q.options[letter])}</span></div>`;
    });

    let distractorsHtml = "";
    Object.keys(q.distractors || {}).forEach((letter) => {
      distractorsHtml += `<p class="distractor-item"><b>${letter}.</b> ${formatText(q.distractors[letter])}</p>`;
    });

    const flagNote = QUIZ.flagged[i] ? ' <span style="color:var(--aws-orange-dark)">⚑ flagged</span>' : "";
    const yourAnswerNote = userAnswer
      ? `Your answer: ${userAnswer}${userAnswer === q.answer ? " (correct)" : " (incorrect)"}`
      : "Your answer: (not answered)";

    card.innerHTML = `
      <div class="question-header">
        <span class="question-domain-badge">Domain ${q.domain}: ${APP.domainNames[q.domain]}</span>
        <span class="question-id">${q.id}${flagNote}</span>
      </div>
      <p class="question-text">${escapeHtml(q.question)}</p>
      <div class="options-list">${optionsHtml}</div>
      <div class="answer-panel">
        <p class="correct-answer-line">${escapeHtml(yourAnswerNote)} — Correct answer: ${q.answer}. ${formatText(q.options[q.answer])}</p>
        <p class="explanation">${formatText(q.explanation)}</p>
        <div class="distractors">${distractorsHtml}</div>
        <p class="keyword-trick">${q.keywordTrick ? "\u{1F511} " + formatText(q.keywordTrick) : ""}</p>
      </div>
    `;
    listEl.appendChild(card);
  });
}
