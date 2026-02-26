// DSP Safari Blitz — Game Engine
// Full game logic: state management, Blitz mode, Who Am I? mode, scoring, timer

const Game = (() => {
  // ─── State ───────────────────────────────────────────────────────
  const state = {
    mode: null,           // 'blitz' or 'whoami'
    teamMode: 'solo',     // 'solo' or 'teams'
    teams: [
      { name: 'Team 1', score: 0 },
      { name: 'Team 2', score: 0 }
    ],
    soloScore: 0,
    currentTeam: 0,       // 0 or 1
    category: null,       // category key or 'all'
    timerDuration: 60,    // seconds (Blitz)
    timeLeft: 60,
    timerInterval: null,
    isPaused: false,

    // Blitz state
    blitzBag: [],
    blitzCurrent: null,
    blitzAnswered: [],    // { statement, animal, wasCorrect, correctAnswer, funFact }
    blitzCount: 0,

    // Who Am I state
    whoamiBag: [],
    whoamiCurrent: null,
    whoamiClueIndex: 0,
    whoamiAnswered: [],   // { animal, cluesUsed, wasCorrect, pointsEarned }
    whoamiRound: 0,
    whoamiTotalRounds: 10,

    // Settings
    settings: {
      timerDuration: 60,
      whoamiRounds: 10,
      teamNames: ['Team 1', 'Team 2']
    }
  };

  // ─── Helpers ─────────────────────────────────────────────────────

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getAnimalsForCategory(cat) {
    if (cat === 'all') {
      return Object.values(animals).flatMap(c => c.animals);
    }
    return animals[cat] ? animals[cat].animals : [];
  }

  // Bag system: shuffle all items, deal from bag; when empty, re-shuffle
  function buildBlitzBag(category) {
    const animalList = getAnimalsForCategory(category);
    const items = [];
    animalList.forEach(animal => {
      animal.statements.forEach(stmt => {
        items.push({ animal: animal.name, ...stmt });
      });
    });
    return shuffle(items);
  }

  function buildWhoAmiBag(category) {
    const animalList = getAnimalsForCategory(category);
    return shuffle(animalList.map(a => ({ name: a.name, clues: a.clues })));
  }

  function drawFromBag(bag, buildFn) {
    if (bag.length === 0) {
      const refilled = buildFn();
      bag.push(...refilled);
    }
    return bag.shift();
  }

  // ─── Screen Management ──────────────────────────────────────────

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(id);
    if (screen) screen.classList.add('active');
  }

  // ─── Timer ──────────────────────────────────────────────────────

  function startTimer(duration, onTick, onEnd) {
    state.timeLeft = duration;
    state.isPaused = false;
    clearInterval(state.timerInterval);
    onTick(state.timeLeft);
    state.timerInterval = setInterval(() => {
      if (state.isPaused) return;
      state.timeLeft--;
      onTick(state.timeLeft);
      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        onEnd();
      }
    }, 1000);
  }

  function stopTimer() {
    clearInterval(state.timerInterval);
  }

  function pauseTimer() {
    state.isPaused = true;
  }

  function resumeTimer() {
    state.isPaused = false;
  }

  // ─── Rendering Helpers ──────────────────────────────────────────

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  function getTimerClass(timeLeft, total) {
    const pct = timeLeft / total;
    if (pct <= 0.2) return 'timer-critical';
    if (pct <= 0.5) return 'timer-warning';
    return 'timer-normal';
  }

  function getCurrentTeamName() {
    if (state.teamMode === 'solo') return 'You';
    return state.teams[state.currentTeam].name;
  }

  function getCurrentScore() {
    if (state.teamMode === 'solo') return state.soloScore;
    return state.teams[state.currentTeam].score;
  }

  function addScore(points) {
    if (state.teamMode === 'solo') {
      state.soloScore += points;
    } else {
      state.teams[state.currentTeam].score += points;
    }
  }

  // ─── Init & Navigation ─────────────────────────────────────────

  function init() {
    loadSettings();
    renderHome();
    bindGlobalEvents();
    showScreen('screen-home');
    registerSW();
  }

  function loadSettings() {
    try {
      const saved = localStorage.getItem('dsp-safari-settings');
      if (saved) {
        Object.assign(state.settings, JSON.parse(saved));
        state.timerDuration = state.settings.timerDuration;
        state.teams[0].name = state.settings.teamNames[0];
        state.teams[1].name = state.settings.teamNames[1];
      }
    } catch (e) { /* ignore */ }
  }

  function saveSettings() {
    try {
      localStorage.setItem('dsp-safari-settings', JSON.stringify(state.settings));
    } catch (e) { /* ignore */ }
  }

  function registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  function bindGlobalEvents() {
    // Home
    document.getElementById('btn-play').addEventListener('click', goToModeSelect);
    document.getElementById('btn-settings').addEventListener('click', goToSettings);

    // Mode select
    document.getElementById('btn-blitz').addEventListener('click', () => selectMode('blitz'));
    document.getElementById('btn-whoami').addEventListener('click', () => selectMode('whoami'));
    document.getElementById('mode-back').addEventListener('click', () => showScreen('screen-home'));

    // Team setup
    document.getElementById('btn-solo').addEventListener('click', () => selectTeamMode('solo'));
    document.getElementById('btn-teams').addEventListener('click', () => selectTeamMode('teams'));
    document.getElementById('team-back').addEventListener('click', () => showScreen('screen-mode'));
    document.getElementById('btn-start-category').addEventListener('click', goToCategory);

    // Category
    document.getElementById('cat-back').addEventListener('click', () => showScreen('screen-teams'));

    // Blitz game
    document.getElementById('btn-true').addEventListener('click', () => answerBlitz(true));
    document.getElementById('btn-false').addEventListener('click', () => answerBlitz(false));

    // Who Am I game
    document.getElementById('btn-next-clue').addEventListener('click', showNextClue);
    document.getElementById('btn-got-it').addEventListener('click', whoamiGotIt);
    document.getElementById('btn-skip-animal').addEventListener('click', whoamiSkip);

    // Fun fact / reveal continue
    document.getElementById('btn-funfact-next').addEventListener('click', blitzNext);
    document.getElementById('btn-reveal-next').addEventListener('click', whoamiNext);

    // Round end
    document.getElementById('btn-play-again').addEventListener('click', goToModeSelect);
    document.getElementById('btn-go-home').addEventListener('click', () => { resetState(); showScreen('screen-home'); });

    // Settings
    document.getElementById('settings-back').addEventListener('click', () => showScreen('screen-home'));
    document.getElementById('btn-save-settings').addEventListener('click', applySettings);
  }

  // ─── Home ───────────────────────────────────────────────────────

  function renderHome() {
    // Home screen is static HTML, nothing to render dynamically
  }

  // ─── Mode Select ────────────────────────────────────────────────

  function goToModeSelect() {
    showScreen('screen-mode');
  }

  function selectMode(mode) {
    state.mode = mode;
    showScreen('screen-teams');
    renderTeamSetup();
  }

  // ─── Team Setup ─────────────────────────────────────────────────

  function renderTeamSetup() {
    const teamInputs = document.getElementById('team-name-inputs');
    const soloBtn = document.getElementById('btn-solo');
    const teamsBtn = document.getElementById('btn-teams');

    // Reset active states
    soloBtn.classList.add('toggle-active');
    teamsBtn.classList.remove('toggle-active');
    teamInputs.classList.add('hidden');
    state.teamMode = 'solo';
  }

  function selectTeamMode(mode) {
    state.teamMode = mode;
    const teamInputs = document.getElementById('team-name-inputs');
    const soloBtn = document.getElementById('btn-solo');
    const teamsBtn = document.getElementById('btn-teams');

    if (mode === 'teams') {
      teamsBtn.classList.add('toggle-active');
      soloBtn.classList.remove('toggle-active');
      teamInputs.classList.remove('hidden');
      document.getElementById('input-team1').value = state.teams[0].name;
      document.getElementById('input-team2').value = state.teams[1].name;
    } else {
      soloBtn.classList.add('toggle-active');
      teamsBtn.classList.remove('toggle-active');
      teamInputs.classList.add('hidden');
    }
  }

  // ─── Category Select ───────────────────────────────────────────

  function goToCategory() {
    // Read team names if in team mode
    if (state.teamMode === 'teams') {
      const t1 = document.getElementById('input-team1').value.trim();
      const t2 = document.getElementById('input-team2').value.trim();
      state.teams[0].name = t1 || 'Team 1';
      state.teams[1].name = t2 || 'Team 2';
    }

    renderCategoryGrid();
    showScreen('screen-category');
  }

  function renderCategoryGrid() {
    const grid = document.getElementById('category-grid');
    grid.innerHTML = '';

    // "All Animals" option
    const allBtn = document.createElement('button');
    allBtn.className = 'category-card';
    allBtn.innerHTML = `<span class="cat-emoji">\ud83c\udf0d</span><span class="cat-name">All Animals</span>`;
    allBtn.addEventListener('click', () => startGame('all'));
    grid.appendChild(allBtn);

    Object.entries(animals).forEach(([key, cat]) => {
      const btn = document.createElement('button');
      btn.className = 'category-card';
      btn.innerHTML = `<span class="cat-emoji">${cat.emoji}</span><span class="cat-name">${cat.name}</span>`;
      btn.addEventListener('click', () => startGame(key));
      grid.appendChild(btn);
    });
  }

  // ─── Start Game ─────────────────────────────────────────────────

  function startGame(category) {
    state.category = category;
    state.soloScore = 0;
    state.teams[0].score = 0;
    state.teams[1].score = 0;
    state.currentTeam = 0;
    state.blitzAnswered = [];
    state.whoamiAnswered = [];
    state.blitzCount = 0;
    state.whoamiRound = 0;
    state.whoamiTotalRounds = state.settings.whoamiRounds;
    state.timerDuration = state.settings.timerDuration;

    if (state.mode === 'blitz') {
      state.blitzBag = buildBlitzBag(category);
      startBlitz();
    } else {
      state.whoamiBag = buildWhoAmiBag(category);
      startWhoAmI();
    }
  }

  // ─── BLITZ MODE ─────────────────────────────────────────────────

  function startBlitz() {
    showScreen('screen-blitz');
    renderBlitzUI();
    showNextBlitzStatement();
    startTimer(
      state.timerDuration,
      (t) => updateBlitzTimer(t),
      () => endBlitz()
    );
  }

  function renderBlitzUI() {
    const el = document.getElementById('blitz-team-label');
    el.textContent = state.teamMode === 'teams'
      ? `${getCurrentTeamName()}'s Turn`
      : '';
    document.getElementById('blitz-score').textContent = '0';
    document.getElementById('blitz-funfact-overlay').classList.add('hidden');
  }

  function showNextBlitzStatement() {
    const item = drawFromBag(state.blitzBag, () => buildBlitzBag(state.category));
    state.blitzCurrent = item;
    document.getElementById('blitz-animal-name').textContent = item.animal;
    document.getElementById('blitz-statement').textContent = item.text;
    document.getElementById('btn-true').disabled = false;
    document.getElementById('btn-false').disabled = false;
  }

  function answerBlitz(answer) {
    if (!state.blitzCurrent) return;
    pauseTimer();
    document.getElementById('btn-true').disabled = true;
    document.getElementById('btn-false').disabled = true;

    const correct = answer === state.blitzCurrent.answer;
    if (correct) {
      addScore(1);
      state.blitzCount++;
    }

    state.blitzAnswered.push({
      animal: state.blitzCurrent.animal,
      statement: state.blitzCurrent.text,
      wasCorrect: correct,
      correctAnswer: state.blitzCurrent.answer,
      funFact: state.blitzCurrent.funFact
    });

    document.getElementById('blitz-score').textContent = getCurrentScore();

    // Show fun fact overlay
    showBlitzFunFact(correct, state.blitzCurrent);
  }

  function showBlitzFunFact(correct, item) {
    const overlay = document.getElementById('blitz-funfact-overlay');
    overlay.classList.remove('hidden');
    document.getElementById('funfact-result').textContent = correct ? 'Correct!' : 'Wrong!';
    document.getElementById('funfact-result').className = correct ? 'result-correct' : 'result-wrong';
    document.getElementById('funfact-answer').textContent = `Answer: ${item.answer ? 'True' : 'False'}`;
    document.getElementById('funfact-text').textContent = item.funFact;
  }

  function blitzNext() {
    document.getElementById('blitz-funfact-overlay').classList.add('hidden');
    resumeTimer();
    showNextBlitzStatement();
  }

  function updateBlitzTimer(t) {
    const el = document.getElementById('blitz-timer');
    el.textContent = formatTime(t);
    el.className = 'timer ' + getTimerClass(t, state.timerDuration);

    // Update progress ring
    const pct = t / state.timerDuration;
    document.getElementById('blitz-timer-bar').style.width = `${pct * 100}%`;
  }

  function endBlitz() {
    stopTimer();
    document.getElementById('blitz-funfact-overlay').classList.add('hidden');

    if (state.teamMode === 'teams' && state.currentTeam === 0) {
      // Switch to team 2
      state.currentTeam = 1;
      showTeamTransition(state.teams[1].name, () => {
        state.blitzBag = buildBlitzBag(state.category);
        startBlitz();
      });
    } else {
      showRoundEnd();
    }
  }

  // ─── WHO AM I? MODE ─────────────────────────────────────────────

  function startWhoAmI() {
    showScreen('screen-whoami');
    renderWhoAmIUI();
    showNextWhoAmIAnimal();
  }

  function renderWhoAmIUI() {
    const el = document.getElementById('whoami-team-label');
    el.textContent = state.teamMode === 'teams'
      ? `${getCurrentTeamName()}'s Turn`
      : '';
    document.getElementById('whoami-score').textContent = '0';
    document.getElementById('whoami-round-num').textContent = `1 / ${state.whoamiTotalRounds}`;
    document.getElementById('whoami-reveal-overlay').classList.add('hidden');
  }

  function showNextWhoAmIAnimal() {
    const animal = drawFromBag(state.whoamiBag, () => buildWhoAmiBag(state.category));
    state.whoamiCurrent = animal;
    state.whoamiClueIndex = 0;
    state.whoamiRound++;

    document.getElementById('whoami-round-num').textContent =
      `${state.whoamiRound} / ${state.whoamiTotalRounds}`;

    // Reset clue display
    const clueList = document.getElementById('whoami-clue-list');
    clueList.innerHTML = '';
    addClueToDisplay(animal.clues[0]);

    // Update points indicator
    updatePointsIndicator();

    // Show/hide buttons
    document.getElementById('btn-next-clue').disabled = false;
    document.getElementById('btn-got-it').disabled = false;
    document.getElementById('btn-skip-animal').disabled = false;
  }

  function addClueToDisplay(clueText) {
    const clueList = document.getElementById('whoami-clue-list');
    const li = document.createElement('li');
    li.className = 'clue-item clue-new';
    li.textContent = clueText;
    clueList.appendChild(li);
    // Trigger animation
    requestAnimationFrame(() => li.classList.remove('clue-new'));
  }

  function showNextClue() {
    if (!state.whoamiCurrent) return;
    state.whoamiClueIndex++;
    if (state.whoamiClueIndex < state.whoamiCurrent.clues.length) {
      addClueToDisplay(state.whoamiCurrent.clues[state.whoamiClueIndex]);
      updatePointsIndicator();

      // Disable "Next Clue" if we've shown all clues
      if (state.whoamiClueIndex >= state.whoamiCurrent.clues.length - 1) {
        document.getElementById('btn-next-clue').disabled = true;
      }
    }
  }

  function updatePointsIndicator() {
    const maxPoints = 5;
    const points = Math.max(1, maxPoints - state.whoamiClueIndex);
    document.getElementById('whoami-points-value').textContent = points;
  }

  function whoamiGotIt() {
    if (!state.whoamiCurrent) return;
    const points = Math.max(1, 5 - state.whoamiClueIndex);
    addScore(points);

    state.whoamiAnswered.push({
      animal: state.whoamiCurrent.name,
      cluesUsed: state.whoamiClueIndex + 1,
      wasCorrect: true,
      pointsEarned: points
    });

    document.getElementById('whoami-score').textContent = getCurrentScore();
    showWhoAmIReveal(true, points);
  }

  function whoamiSkip() {
    if (!state.whoamiCurrent) return;
    state.whoamiAnswered.push({
      animal: state.whoamiCurrent.name,
      cluesUsed: state.whoamiClueIndex + 1,
      wasCorrect: false,
      pointsEarned: 0
    });

    showWhoAmIReveal(false, 0);
  }

  function showWhoAmIReveal(correct, points) {
    const overlay = document.getElementById('whoami-reveal-overlay');
    overlay.classList.remove('hidden');
    document.getElementById('reveal-result').textContent = correct ? `+${points} Points!` : 'Skipped';
    document.getElementById('reveal-result').className = correct ? 'result-correct' : 'result-wrong';
    document.getElementById('reveal-animal-name').textContent = state.whoamiCurrent.name;
  }

  function whoamiNext() {
    document.getElementById('whoami-reveal-overlay').classList.add('hidden');

    // Check if done with rounds
    if (state.whoamiRound >= state.whoamiTotalRounds) {
      if (state.teamMode === 'teams' && state.currentTeam === 0) {
        state.currentTeam = 1;
        state.whoamiRound = 0;
        state.whoamiBag = buildWhoAmiBag(state.category);
        showTeamTransition(state.teams[1].name, () => startWhoAmI());
      } else {
        showRoundEnd();
      }
    } else {
      showNextWhoAmIAnimal();
    }
  }

  // ─── Team Transition ────────────────────────────────────────────

  function showTeamTransition(teamName, callback) {
    const overlay = document.getElementById('team-transition');
    document.getElementById('transition-team-name').textContent = teamName;
    overlay.classList.remove('hidden');

    const readyBtn = document.getElementById('btn-team-ready');
    const handler = () => {
      overlay.classList.add('hidden');
      readyBtn.removeEventListener('click', handler);
      callback();
    };
    readyBtn.addEventListener('click', handler);
  }

  // ─── Round End / Results ────────────────────────────────────────

  function showRoundEnd() {
    stopTimer();
    showScreen('screen-results');

    const container = document.getElementById('results-content');
    container.innerHTML = '';

    if (state.teamMode === 'teams') {
      const winner = state.teams[0].score > state.teams[1].score
        ? state.teams[0].name
        : state.teams[1].score > state.teams[0].score
          ? state.teams[1].name
          : "It's a tie!";

      container.innerHTML = `
        <div class="results-winner">${state.teams[0].score === state.teams[1].score ? "It's a Tie!" : `${winner} Wins!`}</div>
        <div class="results-scores">
          <div class="results-team">
            <span class="results-team-name">${state.teams[0].name}</span>
            <span class="results-team-score">${state.teams[0].score}</span>
          </div>
          <div class="results-vs">vs</div>
          <div class="results-team">
            <span class="results-team-name">${state.teams[1].name}</span>
            <span class="results-team-score">${state.teams[1].score}</span>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="results-winner">Your Score</div>
        <div class="results-solo-score">${state.soloScore}</div>
      `;
    }

    // Answer review
    const review = document.createElement('div');
    review.className = 'results-review';

    if (state.mode === 'blitz') {
      review.innerHTML = '<h3>Answer Review</h3>' +
        state.blitzAnswered.map(a => `
          <div class="review-item ${a.wasCorrect ? 'review-correct' : 'review-wrong'}">
            <div class="review-header">
              <span class="review-animal">${a.animal}</span>
              <span class="review-badge">${a.wasCorrect ? '\u2713' : '\u2717'}</span>
            </div>
            <div class="review-statement">"${a.statement}"</div>
            <div class="review-answer">Answer: ${a.correctAnswer ? 'True' : 'False'}</div>
          </div>
        `).join('');
    } else {
      review.innerHTML = '<h3>Answer Review</h3>' +
        state.whoamiAnswered.map(a => `
          <div class="review-item ${a.wasCorrect ? 'review-correct' : 'review-wrong'}">
            <div class="review-header">
              <span class="review-animal">${a.animal}</span>
              <span class="review-badge">${a.wasCorrect ? `+${a.pointsEarned}` : 'Skipped'}</span>
            </div>
            <div class="review-clues">Clues used: ${a.cluesUsed} / 5</div>
          </div>
        `).join('');
    }

    container.appendChild(review);
  }

  // ─── Settings ───────────────────────────────────────────────────

  function goToSettings() {
    document.getElementById('setting-timer').value = state.settings.timerDuration;
    document.getElementById('setting-rounds').value = state.settings.whoamiRounds;
    document.getElementById('setting-team1').value = state.settings.teamNames[0];
    document.getElementById('setting-team2').value = state.settings.teamNames[1];
    document.getElementById('timer-value-display').textContent = `${state.settings.timerDuration}s`;
    document.getElementById('rounds-value-display').textContent = state.settings.whoamiRounds;
    showScreen('screen-settings');
  }

  function applySettings() {
    state.settings.timerDuration = parseInt(document.getElementById('setting-timer').value) || 60;
    state.settings.whoamiRounds = parseInt(document.getElementById('setting-rounds').value) || 10;
    state.settings.teamNames[0] = document.getElementById('setting-team1').value.trim() || 'Team 1';
    state.settings.teamNames[1] = document.getElementById('setting-team2').value.trim() || 'Team 2';

    state.timerDuration = state.settings.timerDuration;
    state.teams[0].name = state.settings.teamNames[0];
    state.teams[1].name = state.settings.teamNames[1];

    saveSettings();
    showScreen('screen-home');
  }

  function resetState() {
    state.mode = null;
    state.soloScore = 0;
    state.teams[0].score = 0;
    state.teams[1].score = 0;
    state.currentTeam = 0;
    state.blitzAnswered = [];
    state.whoamiAnswered = [];
    stopTimer();
  }

  // ─── Public API ─────────────────────────────────────────────────

  return { init };
})();

// Boot
document.addEventListener('DOMContentLoaded', Game.init);
