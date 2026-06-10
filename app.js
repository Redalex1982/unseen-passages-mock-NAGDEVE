const state = {
  passages: [],
  questions: [],
  current: 0,
  answers: {},
  review: {},
  submitted: false,
  timerId: null,
  remaining: 120 * 60
};

const $ = (selector) => document.querySelector(selector);

function flattenQuestions(passages) {
  return passages.flatMap((passage) =>
    passage.questions.map((question, index) => ({
      ...question,
      passageId: passage.id,
      passageTitle: passage.title,
      section: passage.section,
      localNumber: index + 1
    }))
  );
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const rest = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

function selectPassages() {
  const mode = $("#modeSelect").value;
  return mode === "all" ? [...MOCK_PASSAGES] : MOCK_PASSAGES.filter((p) => p.section === mode);
}

function startMock() {
  state.passages = selectPassages();
  state.questions = flattenQuestions(state.passages);
  state.current = 0;
  state.answers = {};
  state.review = {};
  state.submitted = false;

  const minutes = Number($("#timeSelect").value);
  state.remaining = minutes * 60;
  clearInterval(state.timerId);
  $("#timerText").textContent = minutes ? formatTime(state.remaining) : "Untimed";
  if (minutes) {
    state.timerId = setInterval(() => {
      state.remaining -= 1;
      $("#timerText").textContent = formatTime(Math.max(0, state.remaining));
      if (state.remaining <= 0) submitMock();
    }, 1000);
  }

  renderAll();
}

function resetMock() {
  clearInterval(state.timerId);
  state.passages = [];
  state.questions = [];
  state.current = 0;
  state.answers = {};
  state.review = {};
  state.submitted = false;
  $("#timerText").textContent = "120:00";
  renderAll();
}

function submitMock() {
  if (!state.questions.length) return;
  state.submitted = true;
  clearInterval(state.timerId);
  renderAll();
}

function currentQuestion() {
  return state.questions[state.current];
}

function currentPassage() {
  const question = currentQuestion();
  return state.passages.find((passage) => passage.id === question.passageId);
}

function renderAll() {
  renderPassageList();
  renderPassage();
  renderQuestion();
  renderGrid();
  renderScore();
}

function renderPassageList() {
  const list = $("#passageList");
  if (!state.passages.length) {
    list.innerHTML = "<p class=\"muted\">Start a mock to load passages.</p>";
    return;
  }

  list.innerHTML = state.passages
    .map((passage) => {
      const firstIndex = state.questions.findIndex((q) => q.passageId === passage.id);
      const active = currentQuestion()?.passageId === passage.id ? " active" : "";
      return `<button class="passage-tab${active}" type="button" data-index="${firstIndex}">
        ${passage.section}<br><strong>${passage.title}</strong>
      </button>`;
    })
    .join("");

  list.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.current = Number(button.dataset.index);
      renderAll();
    });
  });
}

function renderPassage() {
  if (!state.questions.length) {
    $("#sectionBadge").textContent = "No mock loaded";
    $("#questionRange").textContent = "0 questions";
    $("#passageTitle").textContent = "Start a mock test";
    $("#passageMeta").textContent = "Choose a mode and timer, then press Start.";
    $("#passageText").innerHTML = "";
    return;
  }

  const passage = currentPassage();
  const passageQuestions = state.questions.filter((q) => q.passageId === passage.id);
  const first = state.questions.findIndex((q) => q.passageId === passage.id) + 1;
  const last = first + passageQuestions.length - 1;

  $("#sectionBadge").textContent = passage.section;
  $("#questionRange").textContent = `Questions ${first}-${last}`;
  $("#passageTitle").textContent = passage.title;
  $("#passageMeta").textContent = `${passage.difficulty} / ${passage.sourceNote}`;
  $("#passageText").innerHTML = passage.passage.map((para) => `<p>${para}</p>`).join("");
}

function renderQuestion() {
  if (!state.questions.length) {
    $("#questionCounter").textContent = "Question 0";
    $("#questionText").textContent = "No question loaded.";
    $("#options").innerHTML = "";
    $("#explanation").textContent = "";
    return;
  }

  const question = currentQuestion();
  $("#questionCounter").textContent = `Question ${state.current + 1} of ${state.questions.length}`;
  $("#questionText").textContent = question.q;
  $("#options").innerHTML = question.options
    .map((option, index) => {
      const selected = state.answers[state.current] === index ? " selected" : "";
      const result = state.submitted
        ? index === question.answer
          ? " correct"
          : selected
            ? " wrong"
            : ""
        : "";
      return `<button class="option${selected}${result}" type="button" data-option="${index}">${String.fromCharCode(65 + index)}. ${option}</button>`;
    })
    .join("");

  $("#options").querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.submitted) return;
      state.answers[state.current] = Number(button.dataset.option);
      renderAll();
    });
  });

  $("#explanation").textContent = state.submitted ? question.explanation : "";
}

function renderGrid() {
  const grid = $("#questionGrid");
  if (!state.questions.length) {
    grid.innerHTML = "";
    return;
  }

  grid.innerHTML = state.questions
    .map((_, index) => {
      const classes = [
        "grid-btn",
        index === state.current ? "current" : "",
        state.answers[index] !== undefined ? "answered" : "",
        state.review[index] ? "review" : ""
      ]
        .filter(Boolean)
        .join(" ");
      return `<button class="${classes}" type="button" data-index="${index}">${index + 1}</button>`;
    })
    .join("");

  grid.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.current = Number(button.dataset.index);
      renderAll();
    });
  });
}

function calculateScore() {
  let correct = 0;
  let wrong = 0;
  state.questions.forEach((question, index) => {
    if (state.answers[index] === undefined) return;
    if (state.answers[index] === question.answer) correct += 1;
    else wrong += 1;
  });
  return {
    correct,
    wrong,
    attempted: correct + wrong,
    score: correct - wrong * 0.25
  };
}

function renderScore() {
  const result = calculateScore();
  const total = state.questions.length;
  const accuracy = result.attempted ? Math.round((result.correct / result.attempted) * 100) : 0;
  $("#scoreText").textContent = `Score: ${result.score.toFixed(2)}`;
  $("#attemptText").textContent = `Attempted: ${result.attempted} / ${total}`;
  $("#accuracyText").textContent = `Accuracy: ${accuracy}%`;
}

function wireEvents() {
  $("#startBtn").addEventListener("click", startMock);
  $("#submitBtn").addEventListener("click", submitMock);
  $("#resetBtn").addEventListener("click", resetMock);
  $("#prevQuestion").addEventListener("click", () => {
    if (!state.questions.length) return;
    state.current = Math.max(0, state.current - 1);
    renderAll();
  });
  $("#nextQuestion").addEventListener("click", () => {
    if (!state.questions.length) return;
    state.current = Math.min(state.questions.length - 1, state.current + 1);
    renderAll();
  });
  $("#clearAnswer").addEventListener("click", () => {
    if (state.submitted) return;
    delete state.answers[state.current];
    renderAll();
  });
  $("#markReview").addEventListener("click", () => {
    state.review[state.current] = !state.review[state.current];
    renderAll();
  });
}

wireEvents();
resetMock();
