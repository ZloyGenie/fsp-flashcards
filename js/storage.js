(function () {
  window.FSP_APP = window.FSP_APP || {};

  const STORAGE_KEY = 'fsp_flashcards_v1';
  // Leitner intervals tailored to intense 8-day FSP sprint (in ms)
  const SRS_INTERVALS = [
    0,                  // box 0: new / immediate
    10 * 60 * 1000,     // box 1: 10 min
    2 * 3600 * 1000,    // box 2: 2 hours
    12 * 3600 * 1000,   // box 3: 12 hours
    24 * 3600 * 1000,   // box 4: 1 day
    72 * 3600 * 1000    // box 5: 3 days (mastered)
  ];

  function defaultState() {
    return {
      version: 1,
      cards: {},
      matchBest: {},
      blitzStats: {
        solved: 0,
        correct: 0,
        bestStreak: 0,
        xp: 0,
        byCategory: {}
      },
      customCards: [],
      settings: {
        theme: 'dark',
        swapSides: false,
        sound: true
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      return {
        ...def,
        ...parsed,
        blitzStats: { ...def.blitzStats, ...(parsed.blitzStats || {}), byCategory: { ...((parsed.blitzStats && parsed.blitzStats.byCategory) || {}) } },
        settings: { ...def.settings, ...(parsed.settings || {}) },
        cards: parsed.cards || {},
        matchBest: parsed.matchBest || {},
        customCards: Array.isArray(parsed.customCards) ? parsed.customCards : []
      };
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota errors
    }
  }

  function getCardProgress(cardId) {
    return state.cards[cardId] || {
      box: 0,
      dueAt: 0,
      learnStage: 0,
      starred: false,
      knowCount: 0,
      missCount: 0,
      lastSeen: 0
    };
  }

  function recordCardResult(cardId, knewIt, options) {
    const opts = options || {};
    const cur = getCardProgress(cardId);
    const now = Date.now();
    let nextBox = cur.box;
    let nextStage = cur.learnStage;

    if (knewIt) {
      nextBox = Math.min(5, (cur.box || 0) + 1);
      if (opts.learnPromote) {
        nextStage = Math.min(2, (cur.learnStage || 0) + 1);
      }
    } else {
      nextBox = 1;
      if (opts.learnPromote) {
        nextStage = 0;
      }
    }

    state.cards[cardId] = {
      ...cur,
      box: nextBox,
      learnStage: nextStage,
      dueAt: now + SRS_INTERVALS[nextBox],
      knowCount: cur.knowCount + (knewIt ? 1 : 0),
      missCount: cur.missCount + (knewIt ? 0 : 1),
      lastSeen: now
    };
    saveState();
    return state.cards[cardId];
  }

  function toggleStar(cardId) {
    const cur = getCardProgress(cardId);
    state.cards[cardId] = { ...cur, starred: !cur.starred };
    saveState();
    return state.cards[cardId].starred;
  }

  function isCardDue(cardId) {
    const p = state.cards[cardId];
    if (!p || p.box === 0) return true;
    return Date.now() >= (p.dueAt || 0);
  }

  function saveMatchRecord(deckKey, ms) {
    const prev = state.matchBest[deckKey];
    const isRecord = !prev || ms < prev;
    if (isRecord) {
      state.matchBest[deckKey] = ms;
      saveState();
    }
    return { isRecord, bestMs: state.matchBest[deckKey] };
  }

  function recordBlitzResult(categoryId, correct, streak) {
    const bs = state.blitzStats;
    bs.solved += 1;
    if (correct) {
      bs.correct += 1;
      bs.xp += 10 + Math.min(20, streak * 2);
      if (streak > bs.bestStreak) bs.bestStreak = streak;
    }
    if (!bs.byCategory[categoryId]) {
      bs.byCategory[categoryId] = { solved: 0, correct: 0 };
    }
    bs.byCategory[categoryId].solved += 1;
    if (correct) bs.byCategory[categoryId].correct += 1;
    saveState();
  }

  function addCustomCard(card) {
    state.customCards.push(card);
    saveState();
  }

  function updateSettings(patch) {
    state.settings = { ...state.settings, ...patch };
    saveState();
  }

  function exportBackup() {
    return JSON.stringify(state, null, 2);
  }

  function importBackup(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
    const def = defaultState();
    state = {
      ...def,
      ...parsed,
      blitzStats: { ...def.blitzStats, ...(parsed.blitzStats || {}), byCategory: { ...((parsed.blitzStats && parsed.blitzStats.byCategory) || {}) } },
      settings: { ...def.settings, ...(parsed.settings || {}) },
      cards: parsed.cards || {},
      matchBest: parsed.matchBest || {},
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : []
    };
    saveState();
    return state;
  }

  function resetProgress() {
    const keepCustom = state.customCards || [];
    const keepSettings = state.settings || defaultState().settings;
    state = defaultState();
    state.customCards = keepCustom;
    state.settings = keepSettings;
    saveState();
  }

  window.FSP_APP.storage = {
    getState: () => state,
    getCardProgress,
    recordCardResult,
    toggleStar,
    isCardDue,
    saveMatchRecord,
    recordBlitzResult,
    addCustomCard,
    updateSettings,
    exportBackup,
    importBackup,
    resetProgress
  };
})();
