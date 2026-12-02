(function () {
  window.FSP_APP = window.FSP_APP || {};

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatMs(ms) {
    return (ms / 1000).toFixed(1).replace('.', ',') + ' с';
  }

  function cardBadgesHtml(card) {
    const badges = [];
    if (card.notInFS) badges.push('<span class="badge badge-warn">🔥 Учить наизусть (нет в FS)</span>');
    if (card.weakSpot) badges.push('<span class="badge badge-danger">⚠️ Ловушка / моя ошибка</span>');
    if (card.type === 'trigger') badges.push('<span class="badge badge-accent">⚡ Первый шаг задачи</span>');
    if (card.type === 'derivation') badges.push('<span class="badge badge-info">📐 Вывод формулы</span>');
    return badges.join('');
  }

  // ==================== 1. FLASHCARDS MODE ====================
  function mountFlashcards(container, cards, ctx) {
    const { renderMath, storage, onBack, onRefreshCounts } = ctx;
    let queue = cards.slice();
    let idx = 0;
    let flipped = false;
    let hintShown = false;
    let stillLearning = [];
    let known = [];
    let swapSides = storage.getState().settings.swapSides;
    let touchStartX = 0;

    function getPromptText(c) {
      return swapSides ? (c.matchBack || c.back) : c.front;
    }
    function getAnswerText(c) {
      return swapSides ? c.front : c.back;
    }

    function renderDone() {
      const pct = queue.length ? Math.round((known.length / queue.length) * 100) : 100;
      container.innerHTML = `
        <div class="mode-card summary-card">
          <div class="summary-emoji">${pct >= 80 ? '🏆' : '💪'}</div>
          <h2>Раунд карточек завершён!</h2>
          <p class="muted">Пройдено карточек: <strong>${queue.length}</strong></p>
          <div class="summary-stats">
            <div class="stat-pill stat-ok"><span>Знаю</span><strong>${known.length}</strong></div>
            <div class="stat-pill stat-warn"><span>Учу ещё</span><strong>${stillLearning.length}</strong></div>
            <div class="stat-pill stat-acc"><span>Точность</span><strong>${pct}%</strong></div>
          </div>
          <div class="summary-actions">
            ${stillLearning.length ? `<button class="btn btn-primary" id="fc-repeat-missed">Повторить «Учу ещё» (${stillLearning.length})</button>` : ''}
            <button class="btn btn-secondary" id="fc-restart">Пройти все заново</button>
            <button class="btn btn-ghost" id="fc-exit">К колоде</button>
          </div>
        </div>
      `;
      const rep = container.querySelector('#fc-repeat-missed');
      if (rep) rep.onclick = () => {
        queue = stillLearning.slice();
        idx = 0; flipped = false; hintShown = false; stillLearning = []; known = [];
        render();
      };
      container.querySelector('#fc-restart').onclick = () => {
        queue = cards.slice();
        idx = 0; flipped = false; hintShown = false; stillLearning = []; known = [];
        render();
      };
      container.querySelector('#fc-exit').onclick = onBack;
    }

    function markAndNext(knew) {
      if (!queue[idx]) return;
      const card = queue[idx];
      storage.recordCardResult(card.id, knew);
      if (knew) known.push(card);
      else stillLearning.push(card);
      onRefreshCounts();
      idx += 1;
      flipped = false;
      hintShown = false;
      render();
    }

    function renderControls() {
      const ctrlWrap = container.querySelector('#fc-controls-wrap');
      if (!ctrlWrap) return;
      if (!flipped) {
        ctrlWrap.innerHTML = `
          <div class="fc-controls">
            <button class="btn btn-ghost" id="fc-prev" ${idx === 0 ? 'disabled' : ''}>← Назад</button>
            <button class="btn btn-primary btn-lg" id="fc-flip-btn">👀 Показать ответ <kbd>Пробел</kbd></button>
            <button class="btn btn-ghost" id="fc-next">Пропустить →</button>
          </div>
        `;
        ctrlWrap.querySelector('#fc-flip-btn').onclick = toggleFlip;
      } else {
        ctrlWrap.innerHTML = `
          <div class="fc-judge-prompt">Вспомнил сам без подсказки?</div>
          <div class="fc-controls">
            <button class="btn btn-ghost" id="fc-prev" ${idx === 0 ? 'disabled' : ''}>← Назад</button>
            <div class="fc-judge">
              <button class="btn btn-warn-outline btn-lg" id="fc-learning">🔁 Ещё путаюсь (повторить в конце) <kbd>1</kbd></button>
              <button class="btn btn-ok btn-lg" id="fc-know">✅ Знал точно! <kbd>2</kbd></button>
            </div>
            <button class="btn btn-ghost" id="fc-next">Пропустить →</button>
          </div>
        `;
        ctrlWrap.querySelector('#fc-learning').onclick = () => markAndNext(false);
        ctrlWrap.querySelector('#fc-know').onclick = () => markAndNext(true);
      }
      ctrlWrap.querySelector('#fc-prev').onclick = () => {
        if (idx > 0) { idx -= 1; flipped = false; hintShown = false; render(); }
      };
      ctrlWrap.querySelector('#fc-next').onclick = () => {
        idx += 1; flipped = false; hintShown = false; render();
      };
    }

    function toggleFlip() {
      flipped = !flipped;
      const fcEl = container.querySelector('#fc-card');
      if (fcEl) fcEl.classList.toggle('is-flipped', flipped);
      renderControls();
    }

    function render() {
      if (!queue.length) {
        container.innerHTML = `<div class="mode-card empty-box"><p>В текущей выборке нет карточек.</p><button class="btn btn-primary" id="fc-back-empty">Назад</button></div>`;
        container.querySelector('#fc-back-empty').onclick = onBack;
        return;
      }
      if (idx >= queue.length) {
        renderDone();
        return;
      }
      const card = queue[idx];
      const prog = storage.getCardProgress(card.id);
      const pct = Math.round(((idx) / queue.length) * 100);
      const deckObj = (window.FSP_DATA && window.FSP_DATA.decks || []).find(d => d.id === card.deck);
      const deckLabel = deckObj ? `${deckObj.icon} ${deckObj.title}` : '';

      container.innerHTML = `
        <div class="mode-toolbar">
          <div class="progress-wrap">
            <div class="progress-meta">
              <span>Карточка <strong>${idx + 1}</strong> из ${queue.length}</span>
              <span>Знаю: <strong class="txt-ok">${known.length}</strong> · Повторить: <strong class="txt-warn">${stillLearning.length}</strong></span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="toolbar-btns">
            <button class="btn btn-ghost btn-sm" id="fc-shuffle" title="Перемешать (S)">🔀 Перемешать</button>
            <button class="btn btn-ghost btn-sm ${swapSides ? 'is-active' : ''}" id="fc-swap" title="Поменять стороны">⇄ Наоборот</button>
            <button class="btn btn-ghost btn-sm ${prog.starred ? 'is-starred' : ''}" id="fc-star" title="В избранное (F)">${prog.starred ? '★ В избранном' : '☆ В избранное'}</button>
          </div>
        </div>

        <div class="flashcard-stage">
          <div class="flashcard ${flipped ? 'is-flipped' : ''}" id="fc-card" tabindex="0">
            <div class="flashcard-face flashcard-front">
              <div class="card-top-row">
                <div class="badges-row">${deckLabel ? `<span class="card-deck-tag">${deckLabel}</span>` : ''}${cardBadgesHtml(card)}</div>
                <span class="side-label">${swapSides ? 'ФОРМУЛА / ОТВЕТ' : 'ВОПРОС'}</span>
              </div>
              <div class="card-body">${renderMath(getPromptText(card))}</div>
              ${card.hint ? `<div class="hint-area ${hintShown ? 'is-open' : ''}">
                <button class="btn btn-ghost btn-xs" id="fc-hint-btn">${hintShown ? 'Скрыть подсказку' : '💡 Подсказка (H)'}</button>
                ${hintShown ? `<div class="hint-text">${renderMath(card.hint)}</div>` : ''}
              </div>` : ''}
              <div class="card-footer-hint">Нажми на карточку или <kbd>Пробел</kbd>, чтобы увидеть ответ</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div class="card-top-row">
                <div class="badges-row">${deckLabel ? `<span class="card-deck-tag">${deckLabel}</span>` : ''}${cardBadgesHtml(card)}</div>
                <span class="side-label">${swapSides ? 'ВОПРОС' : 'ОТВЕТ И СМЫСЛ'}</span>
              </div>
              <div class="card-body">${renderMath(getAnswerText(card))}</div>
              ${card.trap ? `<div class="trap-box">⚠️ <strong>Ловушка FSP:</strong> ${renderMath(card.trap)}</div>` : ''}
              <div class="card-footer-hint">Нажми на карточку, чтобы вернуться к вопросу</div>
            </div>
          </div>
        </div>

        <div id="fc-controls-wrap"></div>
      `;

      renderControls();

      const fcEl = container.querySelector('#fc-card');
      fcEl.addEventListener('click', (e) => {
        if (e.target.closest('#fc-hint-btn')) return;
        toggleFlip();
      });
      fcEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      fcEl.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (dx > 65) markAndNext(true);
        else if (dx < -65) markAndNext(false);
      }, { passive: true });

      const hintBtn = container.querySelector('#fc-hint-btn');
      if (hintBtn) {
        hintBtn.onclick = (e) => {
          e.stopPropagation();
          hintShown = !hintShown;
          render();
        };
      }
      container.querySelector('#fc-shuffle').onclick = () => {
        queue = shuffle(queue); idx = 0; flipped = false; hintShown = false; known = []; stillLearning = [];
        render();
      };
      container.querySelector('#fc-swap').onclick = () => {
        swapSides = !swapSides;
        storage.updateSettings({ swapSides });
        flipped = false;
        render();
      };
      container.querySelector('#fc-star').onclick = () => {
        storage.toggleStar(card.id);
        onRefreshCounts();
        render();
      };
    }

    function onKey(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (idx >= queue.length) return;
      if (e.code === 'Space') {
        e.preventDefault();
        toggleFlip();
      }
      else if (e.key === '1' || e.key === 'ArrowDown') { e.preventDefault(); markAndNext(false); }
      else if (e.key === '2' || e.key === 'ArrowUp') { e.preventDefault(); markAndNext(true); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); idx += 1; flipped = false; hintShown = false; render(); }
      else if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); idx -= 1; flipped = false; hintShown = false; render(); }
      else if (e.key.toLowerCase() === 'h') { hintShown = !hintShown; render(); }
      else if (e.key.toLowerCase() === 's') { queue = shuffle(queue); idx = 0; flipped = false; render(); }
      else if (e.key.toLowerCase() === 'f') { storage.toggleStar(queue[idx].id); onRefreshCounts(); render(); }
    }

    document.addEventListener('keydown', onKey);
    render();
    return () => document.removeEventListener('keydown', onKey);
  }

  // ==================== 2. LEARN MODE (ADAPTIVE QUIZLET) ====================
  function mountLearn(container, cards, ctx) {
    const { allCards, renderMath, storage, stripMathForTextCheck, onBack, onRefreshCounts } = ctx;
    if (cards.length < 2) {
      container.innerHTML = `<div class="mode-card empty-box"><p>Для режима «Заучивание» нужно минимум 2 карточки в выборке.</p><button class="btn btn-primary" id="lr-back">Назад</button></div>`;
      container.querySelector('#lr-back').onclick = onBack;
      return () => {};
    }

    const ROUND_SIZE = Math.min(7, cards.length);
    // Prioritize cards with lower box / not mastered yet
    const sorted = cards.slice().sort((a, b) => (storage.getCardProgress(a.id).box || 0) - (storage.getCardProgress(b.id).box || 0));
    let roundQueue = sorted.slice(0, ROUND_SIZE);
    let roundNum = 1;
    let qIdx = 0;
    let stageMap = {}; // id -> 0 (MC) | 1 (recall/write) | 2 (mastered)
    cards.forEach(c => { stageMap[c.id] = Math.min(1, storage.getCardProgress(c.id).learnStage || 0); });
    let roundMistakes = [];
    let answered = false;
    let wasCorrect = false;
    let currentOptions = [];
    let selectedOpt = -1;

    function buildDistractors(card) {
      const sameSubj = allCards.filter(c => c.id !== card.id && c.subject === card.subject);
      const pool = sameSubj.length >= 3 ? sameSubj : allCards.filter(c => c.id !== card.id);
      const distractors = shuffle(pool).slice(0, 3);
      const opts = [
        { text: card.matchBack || card.back, ok: true },
        ...distractors.map(d => ({ text: d.matchBack || d.back, ok: false }))
      ];
      return shuffle(opts);
    }

    function prepareQuestion() {
      answered = false;
      wasCorrect = false;
      selectedOpt = -1;
      const card = roundQueue[qIdx];
      if (card && (stageMap[card.id] || 0) === 0) {
        currentOptions = buildDistractors(card);
      }
    }

    function renderRoundSummary() {
      const masteredCount = cards.filter(c => (stageMap[c.id] || 0) >= 2).length;
      const remaining = cards.filter(c => (stageMap[c.id] || 0) < 2);
      container.innerHTML = `
        <div class="mode-card summary-card">
          <div class="summary-emoji">🎯</div>
          <h2>Раунд ${roundNum} завершён!</h2>
          <p class="muted">Выучено в этой сессии: <strong>${masteredCount} из ${cards.length}</strong></p>
          <div class="summary-stats">
            <div class="stat-pill stat-ok"><span>Выучено</span><strong>${masteredCount}</strong></div>
            <div class="stat-pill stat-warn"><span>Осталось</span><strong>${remaining.length}</strong></div>
          </div>
          <div class="summary-actions">
            ${remaining.length ? `<button class="btn btn-primary" id="lr-next-round">Следующий раунд (${Math.min(ROUND_SIZE, remaining.length)})</button>` : ''}
            <button class="btn btn-secondary" id="lr-restart-all">Начать заново</button>
            <button class="btn btn-ghost" id="lr-exit">К колоде</button>
          </div>
        </div>
      `;
      const nr = container.querySelector('#lr-next-round');
      if (nr) nr.onclick = () => {
        roundNum += 1;
        const prioritized = shuffle(roundMistakes).concat(
          remaining.filter(c => !roundMistakes.some(m => m.id === c.id))
        );
        roundQueue = prioritized.slice(0, ROUND_SIZE);
        roundMistakes = [];
        qIdx = 0;
        prepareQuestion();
        render();
      };
      container.querySelector('#lr-restart-all').onclick = () => {
        cards.forEach(c => { stageMap[c.id] = 0; });
        roundNum = 1; roundMistakes = []; roundQueue = shuffle(cards).slice(0, ROUND_SIZE); qIdx = 0;
        prepareQuestion();
        render();
      };
      container.querySelector('#lr-exit').onclick = onBack;
    }

    function render() {
      if (qIdx >= roundQueue.length) {
        renderRoundSummary();
        return;
      }
      const card = roundQueue[qIdx];
      const stage = stageMap[card.id] || 0;
      const pct = Math.round((qIdx / roundQueue.length) * 100);

      if (stage === 0) {
        // Stage 1: Multiple Choice
        container.innerHTML = `
          <div class="mode-toolbar">
            <div class="progress-wrap">
              <div class="progress-meta">
                <span>Раунд ${roundNum} · Вопрос <strong>${qIdx + 1}</strong> из ${roundQueue.length}</span>
                <span class="stage-pill">Этап 1/2: Выбор ответа</span>
              </div>
              <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>

          <div class="mode-card question-card">
            <div class="badges-row">${cardBadgesHtml(card)}</div>
            <div class="question-prompt">${renderMath(card.front)}</div>
            <div class="options-grid">
              ${currentOptions.map((opt, i) => {
                let cls = 'option-btn';
                if (answered) {
                  if (opt.ok) cls += ' is-correct';
                  else if (i === selectedOpt) cls += ' is-wrong';
                }
                return `<button class="${cls}" data-opt="${i}" ${answered ? 'disabled' : ''}>
                  <span class="opt-num">${i + 1}</span>
                  <div class="opt-text">${renderMath(opt.text)}</div>
                </button>`;
              }).join('')}
            </div>

            ${answered ? `
              <div class="feedback-box ${wasCorrect ? 'is-ok' : 'is-err'}">
                <div class="fb-title">${wasCorrect ? '✓ Верно! Карточка переходит на этап активного припоминания.' : '✕ Запомни правильный ответ:'}</div>
                <div class="fb-body">${renderMath(card.back)}</div>
                ${card.trap ? `<div class="trap-box">⚠️ ${renderMath(card.trap)}</div>` : ''}
                <div class="fb-actions">
                  <button class="btn btn-primary" id="lr-continue">Дальше (Enter)</button>
                </div>
              </div>
            ` : ''}
          </div>
        `;

        container.querySelectorAll('[data-opt]').forEach(btn => {
          btn.onclick = () => {
            if (answered) return;
            selectedOpt = Number(btn.getAttribute('data-opt'));
            answered = true;
            wasCorrect = !!currentOptions[selectedOpt].ok;
            storage.recordCardResult(card.id, wasCorrect, { learnPromote: true });
            if (wasCorrect) {
              stageMap[card.id] = 1;
            } else {
              stageMap[card.id] = 0;
              if (!roundMistakes.some(m => m.id === card.id)) roundMistakes.push(card);
            }
            onRefreshCounts();
            render();
          };
        });
      } else {
        // Stage 2: Active Recall / Self-check or short input
        container.innerHTML = `
          <div class="mode-toolbar">
            <div class="progress-wrap">
              <div class="progress-meta">
                <span>Раунд ${roundNum} · Вопрос <strong>${qIdx + 1}</strong> из ${roundQueue.length}</span>
                <span class="stage-pill stage-2">Этап 2/2: Активное припоминание</span>
              </div>
              <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>

          <div class="mode-card question-card">
            <div class="badges-row">${cardBadgesHtml(card)}</div>
            <div class="question-prompt">${renderMath(card.front)}</div>
            <p class="muted small">Вспомни формулу/шаг в голове или запиши на листке — затем открой эталон и честно оцени себя.</p>

            ${!answered ? `
              <div class="recall-input-row">
                <input type="text" class="text-input" id="lr-write-inp" placeholder="Необязательно: впиши краткий ответ для самопроверки..." />
                <button class="btn btn-primary" id="lr-reveal">Показать ответ</button>
              </div>
            ` : `
              <div class="feedback-box is-neutral">
                <div class="fb-title">Эталон FSP:</div>
                <div class="fb-body">${renderMath(card.back)}</div>
                ${card.trap ? `<div class="trap-box">⚠️ ${renderMath(card.trap)}</div>` : ''}
                <div class="fb-actions">
                  <button class="btn btn-warn-outline" id="lr-miss">✕ Ошибся / не вспомнил</button>
                  <button class="btn btn-ok" id="lr-got-it">✓ Вспомнил точно!</button>
                </div>
              </div>
            `}
          </div>
        `;

        if (!answered) {
          const rev = container.querySelector('#lr-reveal');
          const inp = container.querySelector('#lr-write-inp');
          rev.onclick = () => {
            answered = true;
            render();
          };
          if (inp) {
            inp.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') { e.preventDefault(); answered = true; render(); }
            });
          }
        } else {
          container.querySelector('#lr-miss').onclick = () => {
            stageMap[card.id] = 0;
            storage.recordCardResult(card.id, false, { learnPromote: true });
            if (!roundMistakes.some(m => m.id === card.id)) roundMistakes.push(card);
            onRefreshCounts();
            qIdx += 1;
            prepareQuestion();
            render();
          };
          container.querySelector('#lr-got-it').onclick = () => {
            stageMap[card.id] = 2;
            storage.recordCardResult(card.id, true, { learnPromote: true });
            onRefreshCounts();
            qIdx += 1;
            prepareQuestion();
            render();
          };
        }
      }

      const contBtn = container.querySelector('#lr-continue');
      if (contBtn) {
        contBtn.onclick = () => {
          qIdx += 1;
          prepareQuestion();
          render();
        };
      }
    }

    function onKey(e) {
      if (e.target.tagName === 'INPUT') return;
      if (qIdx >= roundQueue.length) return;
      const card = roundQueue[qIdx];
      if ((stageMap[card.id] || 0) === 0) {
        if (!answered && ['1', '2', '3', '4'].includes(e.key)) {
          const btn = container.querySelector(`[data-opt="${Number(e.key) - 1}"]`);
          if (btn) btn.click();
        } else if (answered && e.key === 'Enter') {
          const c = container.querySelector('#lr-continue');
          if (c) c.click();
        }
      }
    }

    document.addEventListener('keydown', onKey);
    prepareQuestion();
    render();
    return () => document.removeEventListener('keydown', onKey);
  }

  // ==================== 3. WRITE MODE ====================
  function mountWrite(container, cards, ctx) {
    const { renderMath, storage, stripMathForTextCheck, onBack, onRefreshCounts } = ctx;
    let queue = shuffle(cards);
    let idx = 0;
    let missed = [];
    let correctCount = 0;
    let checked = false;
    let isOk = false;
    let userText = '';

    function checkMatch(userStr, card) {
      const u = stripMathForTextCheck(userStr);
      if (!u) return false;
      const target = stripMathForTextCheck(card.matchBack || card.back);
      if (target === u) return true;
      // Token overlap for formula/rule phrases
      const words = target.split(/[\s,;()]+/).filter(w => w.length >= 2);
      if (!words.length) return false;
      const hits = words.filter(w => u.includes(w)).length;
      return hits / words.length >= 0.7;
    }

    function renderSummary() {
      const pct = queue.length ? Math.round((correctCount / queue.length) * 100) : 100;
      container.innerHTML = `
        <div class="mode-card summary-card">
          <div class="summary-emoji">✍️</div>
          <h2>Режим «Письмо» завершён!</h2>
          <div class="summary-stats">
            <div class="stat-pill stat-ok"><span>Верно</span><strong>${correctCount}</strong></div>
            <div class="stat-pill stat-warn"><span>Ошибки</span><strong>${missed.length}</strong></div>
            <div class="stat-pill stat-acc"><span>Результат</span><strong>${pct}%</strong></div>
          </div>
          <div class="summary-actions">
            ${missed.length ? `<button class="btn btn-primary" id="wr-retry">Повторить ошибки (${missed.length})</button>` : ''}
            <button class="btn btn-secondary" id="wr-restart">Пройти заново</button>
            <button class="btn btn-ghost" id="wr-exit">К колоде</button>
          </div>
        </div>
      `;
      const r = container.querySelector('#wr-retry');
      if (r) r.onclick = () => {
        queue = shuffle(missed); idx = 0; missed = []; correctCount = 0; checked = false;
        render();
      };
      container.querySelector('#wr-restart').onclick = () => {
        queue = shuffle(cards); idx = 0; missed = []; correctCount = 0; checked = false;
        render();
      };
      container.querySelector('#wr-exit').onclick = onBack;
    }

    function render() {
      if (!queue.length) {
        container.innerHTML = `<div class="mode-card empty-box"><p>Нет карточек.</p><button class="btn btn-primary" id="wr-b">Назад</button></div>`;
        container.querySelector('#wr-b').onclick = onBack;
        return;
      }
      if (idx >= queue.length) { renderSummary(); return; }
      const card = queue[idx];
      const pct = Math.round((idx / queue.length) * 100);

      container.innerHTML = `
        <div class="mode-toolbar">
          <div class="progress-wrap">
            <div class="progress-meta">
              <span>Письмо · <strong>${idx + 1}</strong> из ${queue.length}</span>
              <span>Верно: <strong class="txt-ok">${correctCount}</strong></span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="mode-card question-card">
          <div class="badges-row">${cardBadgesHtml(card)}</div>
          <div class="question-prompt">${renderMath(card.front)}</div>

          ${!checked ? `
            <div class="write-form">
              <input type="text" class="text-input" id="wr-input" placeholder="Введи формулу / ответ (или нажми «Сверить с эталоном»)..." autofocus />
              <div class="write-actions">
                <button class="btn btn-ghost" id="wr-idk">Не знаю / Показать ответ</button>
                <button class="btn btn-primary" id="wr-check">Проверить (Enter)</button>
              </div>
            </div>
          ` : `
            <div class="feedback-box ${isOk ? 'is-ok' : 'is-err'}">
              <div class="fb-title">${isOk ? '✓ Засчитано!' : '✕ Сравни свой ответ с эталоном:'}</div>
              ${userText ? `<div class="user-answer-line">Твой ответ: <code>${ctx.escapeHtml(userText)}</code></div>` : ''}
              <div class="fb-body">${renderMath(card.back)}</div>
              ${card.trap ? `<div class="trap-box">⚠️ ${renderMath(card.trap)}</div>` : ''}
              <div class="fb-actions">
                ${!isOk ? `<button class="btn btn-ghost btn-sm" id="wr-override">Переопределить: я был прав</button>` : ''}
                <button class="btn btn-primary" id="wr-next">Дальше →</button>
              </div>
            </div>
          `}
        </div>
      `;

      if (!checked) {
        const inp = container.querySelector('#wr-input');
        inp.focus();
        const submit = (forceFail) => {
          userText = forceFail ? '' : inp.value;
          isOk = !forceFail && checkMatch(userText, card);
          checked = true;
          if (isOk) {
            correctCount += 1;
            storage.recordCardResult(card.id, true);
          } else {
            missed.push(card);
            storage.recordCardResult(card.id, false);
          }
          onRefreshCounts();
          render();
        };
        container.querySelector('#wr-check').onclick = () => submit(false);
        container.querySelector('#wr-idk').onclick = () => submit(true);
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); submit(false); }
        });
      } else {
        const ov = container.querySelector('#wr-override');
        if (ov) {
          ov.onclick = () => {
            if (!isOk) {
              isOk = true;
              correctCount += 1;
              missed = missed.filter(m => m.id !== card.id);
              storage.recordCardResult(card.id, true);
              onRefreshCounts();
            }
            idx += 1; checked = false; userText = '';
            render();
          };
        }
        container.querySelector('#wr-next').onclick = () => {
          idx += 1; checked = false; userText = '';
          render();
        };
      }
    }

    render();
    return () => {};
  }

  // ==================== 4. MATCH MODE (6 PAIRS / 12 TILES) ====================
  function mountMatch(container, cards, ctx) {
    const { renderMath, storage, deckId, onBack } = ctx;
    if (cards.length < 4) {
      container.innerHTML = `<div class="mode-card empty-box"><p>Для игры «Подбор» нужно минимум 4 карточки в колоде.</p><button class="btn btn-primary" id="mt-b">Назад</button></div>`;
      container.querySelector('#mt-b').onclick = onBack;
      return () => {};
    }

    let tiles = [];
    let selected = [];
    let matchedCount = 0;
    let totalPairs = 0;
    let penaltyMs = 0;
    let startTime = 0;
    let timerId = null;
    let locked = false;

    function startRound() {
      if (timerId) clearInterval(timerId);
      const chosen = shuffle(cards).slice(0, Math.min(6, cards.length));
      totalPairs = chosen.length;
      matchedCount = 0;
      penaltyMs = 0;
      selected = [];
      locked = false;

      const rawTiles = [];
      chosen.forEach((c, idx) => {
        rawTiles.push({ uid: `f-${idx}`, pairId: c.id, side: 'front', text: c.matchFront || c.front });
        rawTiles.push({ uid: `b-${idx}`, pairId: c.id, side: 'back', text: c.matchBack || c.back });
      });
      tiles = shuffle(rawTiles);
      startTime = performance.now();
      render();
      timerId = setInterval(() => {
        const el = container.querySelector('#mt-timer');
        if (el) el.textContent = formatMs(performance.now() - startTime + penaltyMs);
      }, 100);
    }

    function renderFinished(finalMs) {
      if (timerId) { clearInterval(timerId); timerId = null; }
      const rec = storage.saveMatchRecord(deckId, finalMs);
      container.innerHTML = `
        <div class="mode-card summary-card">
          <div class="summary-emoji">${rec.isRecord ? '⚡' : '✅'}</div>
          <h2>${rec.isRecord ? 'Новый рекорд!' : 'Поле очищено!'}</h2>
          <div class="summary-stats">
            <div class="stat-pill stat-acc"><span>Твоё время</span><strong>${formatMs(finalMs)}</strong></div>
            <div class="stat-pill stat-ok"><span>Лучшее время</span><strong>${formatMs(rec.bestMs)}</strong></div>
            ${penaltyMs ? `<div class="stat-pill stat-warn"><span>Штраф за ошибки</span><strong>+${formatMs(penaltyMs)}</strong></div>` : ''}
          </div>
          <div class="summary-actions">
            <button class="btn btn-primary" id="mt-again">Играть ещё раз</button>
            <button class="btn btn-ghost" id="mt-exit">К колоде</button>
          </div>
        </div>
      `;
      container.querySelector('#mt-again').onclick = startRound;
      container.querySelector('#mt-exit').onclick = onBack;
    }

    function render() {
      const best = storage.getState().matchBest[deckId];
      container.innerHTML = `
        <div class="mode-toolbar">
          <div class="match-hud">
            <span>⏱ Время: <strong id="mt-timer">${formatMs(performance.now() - startTime + penaltyMs)}</strong></span>
            <span>Пары: <strong>${matchedCount}/${totalPairs}</strong></span>
            ${best ? `<span>🏆 Рекорд: <strong>${formatMs(best)}</strong></span>` : ''}
          </div>
          <button class="btn btn-ghost btn-sm" id="mt-restart">🔄 Новые пары</button>
        </div>

        <div class="match-grid">
          ${tiles.map(t => `
            <button class="match-tile ${t.matched ? 'is-matched' : ''} ${selected.some(s => s.uid === t.uid) ? 'is-selected' : ''} ${t.side === 'back' ? 'tile-back' : 'tile-front'}"
                    data-uid="${t.uid}" ${t.matched ? 'disabled' : ''}>
              <div class="tile-inner">${renderMath(t.text)}</div>
            </button>
          `).join('')}
        </div>
      `;

      container.querySelector('#mt-restart').onclick = startRound;
      container.querySelectorAll('.match-tile').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          const uid = btn.getAttribute('data-uid');
          const tile = tiles.find(t => t.uid === uid);
          if (!tile || tile.matched) return;
          if (selected.some(s => s.uid === uid)) {
            selected = [];
            render();
            return;
          }
          selected.push(tile);
          if (selected.length === 1) {
            render();
            return;
          }
          // Check pair
          const [a, b] = selected;
          if (a.pairId === b.pairId && a.side !== b.side) {
            a.matched = true;
            b.matched = true;
            matchedCount += 1;
            selected = [];
            if (matchedCount >= totalPairs) {
              renderFinished(performance.now() - startTime + penaltyMs);
            } else {
              render();
            }
          } else {
            locked = true;
            penaltyMs += 1000;
            render();
            container.querySelectorAll('.match-tile.is-selected').forEach(el => el.classList.add('is-wrong'));
            setTimeout(() => {
              selected = [];
              locked = false;
              render();
            }, 420);
          }
        };
      });
    }

    startRound();
    return () => { if (timerId) clearInterval(timerId); };
  }

  // ==================== 5. TEST MODE ====================
  function mountTest(container, cards, ctx) {
    const { allCards, renderMath, storage, stripMathForTextCheck, onBack, onRefreshCounts } = ctx;
    if (cards.length < 3) {
      container.innerHTML = `<div class="mode-card empty-box"><p>Для теста нужно минимум 3 карточки.</p><button class="btn btn-primary" id="ts-b">Назад</button></div>`;
      container.querySelector('#ts-b').onclick = onBack;
      return () => {};
    }

    let config = {
      count: Math.min(10, cards.length),
      includeTF: true,
      includeMC: true,
      includeWritten: false
    };
    let questions = [];
    let answers = {};
    let phase = 'setup'; // 'setup' | 'taking' | 'graded'

    function buildTest(sourceCards) {
      const chosen = shuffle(sourceCards).slice(0, Math.min(config.count, sourceCards.length));
      const enabledTypes = [];
      if (config.includeMC) enabledTypes.push('mc');
      if (config.includeTF) enabledTypes.push('tf');
      if (config.includeWritten) enabledTypes.push('wr');
      if (!enabledTypes.length) enabledTypes.push('mc');

      questions = chosen.map((c, idx) => {
        const qType = enabledTypes[idx % enabledTypes.length];
        const sameSubj = allCards.filter(x => x.id !== c.id && x.subject === c.subject);
        const pool = sameSubj.length >= 3 ? sameSubj : allCards.filter(x => x.id !== c.id);

        if (qType === 'tf') {
          const isTrue = Math.random() >= 0.45;
          const shownAns = isTrue ? (c.matchBack || c.back) : (shuffle(pool)[0]?.matchBack || c.back);
          return {
            id: `q-${idx}`,
            card: c,
            type: 'tf',
            shownAns,
            correctBool: isTrue || shownAns === (c.matchBack || c.back)
          };
        }
        if (qType === 'wr') {
          return { id: `q-${idx}`, card: c, type: 'wr' };
        }
        const dist = shuffle(pool).slice(0, 3);
        const opts = shuffle([
          { text: c.matchBack || c.back, ok: true },
          ...dist.map(d => ({ text: d.matchBack || d.back, ok: false }))
        ]);
        return { id: `q-${idx}`, card: c, type: 'mc', options: opts };
      });
      answers = {};
      phase = 'taking';
      render();
    }

    function renderSetup() {
      container.innerHTML = `
        <div class="mode-card setup-card">
          <h2>📝 Настройка теста FSP</h2>
          <p class="muted">Доступно карточек в текущей выборке: <strong>${cards.length}</strong></p>

          <div class="setup-row">
            <label>Количество вопросов</label>
            <div class="chip-group">
              ${[5, 10, 15, 20].filter(n => n <= cards.length).concat(cards.length > 20 || ![5, 10, 15, 20].includes(cards.length) ? [cards.length] : []).map(n => `
                <button class="chip ${config.count === n ? 'is-active' : ''}" data-cnt="${n}">${n === cards.length ? `Все (${n})` : n}</button>
              `).join('')}
            </div>
          </div>

          <div class="setup-row">
            <label>Типы заданий</label>
            <div class="check-group">
              <label class="check-pill"><input type="checkbox" id="t-mc" ${config.includeMC ? 'checked' : ''} /> Выбор из 4</label>
              <label class="check-pill"><input type="checkbox" id="t-tf" ${config.includeTF ? 'checked' : ''} /> Верно / Неверно</label>
              <label class="check-pill"><input type="checkbox" id="t-wr" ${config.includeWritten ? 'checked' : ''} /> Письменный ответ</label>
            </div>
          </div>

          <div class="setup-actions">
            <button class="btn btn-primary btn-lg" id="t-start">Начать тест</button>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-cnt]').forEach(b => {
        b.onclick = () => { config.count = Number(b.getAttribute('data-cnt')); renderSetup(); };
      });
      container.querySelector('#t-start').onclick = () => {
        config.includeMC = container.querySelector('#t-mc').checked;
        config.includeTF = container.querySelector('#t-tf').checked;
        config.includeWritten = container.querySelector('#t-wr').checked;
        buildTest(cards);
      };
    }

    function gradeQuestion(q) {
      const val = answers[q.id];
      if (q.type === 'mc') return val !== undefined && q.options[Number(val)]?.ok === true;
      if (q.type === 'tf') return val !== undefined && String(val) === String(q.correctBool);
      if (q.type === 'wr') {
        const u = stripMathForTextCheck(val || '');
        const t = stripMathForTextCheck(q.card.matchBack || q.card.back);
        if (!u) return false;
        const words = t.split(/[\s,;()]+/).filter(w => w.length >= 2);
        return u === t || (words.length > 0 && words.filter(w => u.includes(w)).length / words.length >= 0.7);
      }
      return false;
    }

    function renderTest() {
      const isGraded = phase === 'graded';
      let score = 0;
      const missedCards = [];
      if (isGraded) {
        questions.forEach(q => {
          const ok = gradeQuestion(q);
          if (ok) score += 1;
          else missedCards.push(q.card);
        });
      }
      const pct = isGraded ? Math.round((score / questions.length) * 100) : 0;

      container.innerHTML = `
        ${isGraded ? `
          <div class="mode-card summary-card test-banner">
            <div class="summary-emoji">${pct >= 80 ? '🎓' : pct >= 50 ? '📊' : '⚠️'}</div>
            <h2>Результат теста: ${pct}% (${score} / ${questions.length})</h2>
            <p class="muted">${pct >= 80 ? 'Отлично — уверенный уровень FSP!' : pct >= 50 ? 'Порог сдачи (50%) пройден, но ошибки нужно добить.' : 'Ниже порога 50% — обязательно перепройди ошибки!'}</p>
            <div class="summary-actions">
              ${missedCards.length ? `<button class="btn btn-primary" id="ts-retry-err">Перепройти ошибки (${missedCards.length})</button>` : ''}
              <button class="btn btn-secondary" id="ts-new">Новый тест</button>
              <button class="btn btn-ghost" id="ts-exit">К колоде</button>
            </div>
          </div>
        ` : ''}

        <div class="test-list">
          ${questions.map((q, i) => {
            const ok = isGraded ? gradeQuestion(q) : null;
            return `
              <div class="mode-card test-item ${isGraded ? (ok ? 'item-ok' : 'item-err') : ''}">
                <div class="test-q-head">
                  <span class="q-num">Вопрос ${i + 1} из ${questions.length}</span>
                  <div class="badges-row">${cardBadgesHtml(q.card)}</div>
                </div>
                <div class="question-prompt">${renderMath(q.card.front)}</div>

                ${q.type === 'mc' ? `
                  <div class="options-grid">
                    ${q.options.map((o, oi) => {
                      let cls = 'option-btn';
                      if (!isGraded && String(answers[q.id]) === String(oi)) cls += ' is-selected';
                      if (isGraded) {
                        if (o.ok) cls += ' is-correct';
                        else if (String(answers[q.id]) === String(oi)) cls += ' is-wrong';
                      }
                      return `<button class="${cls}" data-qid="${q.id}" data-val="${oi}" ${isGraded ? 'disabled' : ''}>
                        <span class="opt-num">${oi + 1}</span>
                        <div class="opt-text">${renderMath(o.text)}</div>
                      </button>`;
                    }).join('')}
                  </div>
                ` : q.type === 'tf' ? `
                  <div class="tf-pair-box">${renderMath(q.shownAns)}</div>
                  <div class="tf-btns">
                    ${[true, false].map(b => {
                      let cls = 'btn btn-secondary tf-btn';
                      if (!isGraded && answers[q.id] === b) cls += ' is-selected';
                      if (isGraded) {
                        if (b === q.correctBool) cls += ' is-correct';
                        else if (answers[q.id] === b) cls += ' is-wrong';
                      }
                      return `<button class="${cls}" data-qid="${q.id}" data-tf="${b}" ${isGraded ? 'disabled' : ''}>${b ? '✓ Верно' : '✕ Неверно'}</button>`;
                    }).join('')}
                  </div>
                ` : `
                  <input type="text" class="text-input" data-wr="${q.id}" value="${ctx.escapeHtml(answers[q.id] || '')}" placeholder="Введи ответ..." ${isGraded ? 'disabled' : ''} />
                `}

                ${isGraded && !ok ? `
                  <div class="feedback-box is-err compact">
                    <div class="fb-title">Правильный ответ:</div>
                    <div class="fb-body">${renderMath(q.card.back)}</div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${!isGraded ? `
          <div class="test-submit-bar">
            <button class="btn btn-primary btn-lg" id="ts-submit">Проверить тест (${questions.length} вопросов)</button>
          </div>
        ` : ''}
      `;

      if (!isGraded) {
        container.querySelectorAll('[data-val]').forEach(b => {
          b.onclick = () => { answers[b.getAttribute('data-qid')] = Number(b.getAttribute('data-val')); renderTest(); };
        });
        container.querySelectorAll('[data-tf]').forEach(b => {
          b.onclick = () => { answers[b.getAttribute('data-qid')] = b.getAttribute('data-tf') === 'true'; renderTest(); };
        });
        container.querySelectorAll('[data-wr]').forEach(inp => {
          inp.oninput = () => { answers[inp.getAttribute('data-wr')] = inp.value; };
        });
        container.querySelector('#ts-submit').onclick = () => {
          questions.forEach(q => storage.recordCardResult(q.card.id, gradeQuestion(q)));
          onRefreshCounts();
          phase = 'graded';
          renderTest();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
      } else {
        const r = container.querySelector('#ts-retry-err');
        if (r) r.onclick = () => buildTest(missedCards);
        container.querySelector('#ts-new').onclick = () => { phase = 'setup'; renderSetup(); };
        container.querySelector('#ts-exit').onclick = onBack;
      }
    }

    function render() {
      if (phase === 'setup') renderSetup();
      else renderTest();
    }

    render();
    return () => {};
  }

  window.FSP_APP.modesQuizlet = {
    mountFlashcards,
    mountLearn,
    mountWrite,
    mountMatch,
    mountTest
  };
})();
