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

  function mountBlitzLab(container, ctx) {
    const { renderMath, storage, blitzGenerators, checkBlitzAnswer, formatBlitzNum, triggerSprint, bugHunt, onRefreshHeader } = ctx;

    let subTab = 'generator'; // 'generator' | 'triggers' | 'bughunt'
    let selectedCats = new Set(blitzGenerators.map(g => g.id));
    let sprintMode = 'endless'; // 'endless' | '120' | '300'
    let cleanupTimer = null;

    function stopTimers() {
      if (cleanupTimer) { clearInterval(cleanupTimer); cleanupTimer = null; }
    }

    function renderTabsHeader() {
      return `
        <div class="blitz-tabs">
          <button class="tab-pill ${subTab === 'generator' ? 'is-active' : ''}" data-btab="generator">⚡ Блиц-генератор (13 тем)</button>
          <button class="tab-pill ${subTab === 'triggers' ? 'is-active' : ''}" data-btab="triggers">🎯 Триггер-спринт (10 сек)</button>
          <button class="tab-pill ${subTab === 'bughunt' ? 'is-active' : ''}" data-btab="bughunt">🐛 Охота на баги FSP (${bugHunt.length})</button>
        </div>
      `;
    }

    function bindTabsHeader() {
      container.querySelectorAll('[data-btab]').forEach(btn => {
        btn.onclick = () => {
          stopTimers();
          subTab = btn.getAttribute('data-btab');
          renderRoot();
        };
      });
    }

    // ==================== 1. PROCEDURAL STEM BLITZ GENERATOR ====================
    function renderGenerator() {
      let running = false;
      let timeLeft = 0;
      let streak = 0;
      let sessionSolved = 0;
      let sessionCorrect = 0;
      let currentTask = null;
      let checked = false;
      let resultObj = null;
      let hintOpen = false;
      let selectedChoice = -1;

      function nextTask() {
        const active = blitzGenerators.filter(g => selectedCats.has(g.id));
        const pool = active.length ? active : blitzGenerators;
        const gen = pool[Math.floor(Math.random() * pool.length)];
        currentTask = gen.generate();
        checked = false;
        resultObj = null;
        hintOpen = false;
        selectedChoice = -1;
      }

      function finishSprint() {
        stopTimers();
        running = false;
        const acc = sessionSolved ? Math.round((sessionCorrect / sessionSolved) * 100) : 0;
        container.innerHTML = `
          ${renderTabsHeader()}
          <div class="mode-card summary-card">
            <div class="summary-emoji">⚡</div>
            <h2>Блиц-спринт завершён!</h2>
            <div class="summary-stats">
              <div class="stat-pill stat-ok"><span>Верно</span><strong>${sessionCorrect} / ${sessionSolved}</strong></div>
              <div class="stat-pill stat-acc"><span>Точность</span><strong>${acc}%</strong></div>
              <div class="stat-pill stat-warn"><span>Лучшее комбо</span><strong>🔥 ${storage.getState().blitzStats.bestStreak}</strong></div>
            </div>
            <div class="summary-actions">
              <button class="btn btn-primary" id="bl-restart">Ещё спринт</button>
              <button class="btn btn-ghost" id="bl-back-setup">Выбрать темы</button>
            </div>
          </div>
        `;
        bindTabsHeader();
        container.querySelector('#bl-restart').onclick = startRun;
        container.querySelector('#bl-back-setup').onclick = () => renderSetup();
      }

      function startRun() {
        stopTimers();
        running = true;
        streak = 0;
        sessionSolved = 0;
        sessionCorrect = 0;
        nextTask();
        if (sprintMode !== 'endless') {
          timeLeft = Number(sprintMode);
          cleanupTimer = setInterval(() => {
            timeLeft -= 1;
            const el = container.querySelector('#bl-timer');
            if (el) el.textContent = `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}`;
            if (timeLeft <= 0) finishSprint();
          }, 1000);
        }
        renderPlay();
      }

      function renderSetup() {
        stopTimers();
        running = false;
        const bs = storage.getState().blitzStats;
        container.innerHTML = `
          ${renderTabsHeader()}
          <div class="mode-card setup-card">
            <div class="blitz-setup-head">
              <div>
                <h2>⚡ Тренажёр блиц-задач для точных наук</h2>
                <p class="muted">Бесконечные параметрические микро-задачи на счёт, СИ, знаки, формулы и производные/интегралы.</p>
              </div>
              <div class="blitz-mini-stats">
                <span>Решено: <strong>${bs.solved}</strong></span>
                <span>Рекорд серии: <strong>🔥 ${bs.bestStreak}</strong></span>
                <span>XP: <strong>${bs.xp}</strong></span>
              </div>
            </div>

            <div class="setup-row">
              <label>Быстрые пресеты:</label>
              <div class="chip-group">
                <button class="chip" id="pr-all">Все 13 тем</button>
                <button class="chip" id="pr-phys">Только Physik</button>
                <button class="chip" id="pr-math">Только Mathe</button>
                <button class="chip" id="pr-weak">🎯 Убийца моих багов</button>
              </div>
            </div>

            <div class="setup-row">
              <label>Режим таймера:</label>
              <div class="chip-group">
                <button class="chip ${sprintMode === 'endless' ? 'is-active' : ''}" data-sm="endless">♾️ Без таймера</button>
                <button class="chip ${sprintMode === '120' ? 'is-active' : ''}" data-sm="120">⏱ Спринт 2 мин</button>
                <button class="chip ${sprintMode === '300' ? 'is-active' : ''}" data-sm="300">🔥 Спринт 5 мин</button>
              </div>
            </div>

            <div class="blitz-cat-grid">
              ${blitzGenerators.map(g => `
                <label class="cat-check ${selectedCats.has(g.id) ? 'is-on' : ''}">
                  <input type="checkbox" data-cat="${g.id}" ${selectedCats.has(g.id) ? 'checked' : ''} />
                  <div class="cat-check-body">
                    <div class="cat-title">${g.title}</div>
                    <div class="cat-meta">${g.subject === 'physik' ? '⚛️ Physik' : '📐 Mathe'} ${g.weakSpot ? '· 🎯 Баг' : ''}</div>
                  </div>
                </label>
              `).join('')}
            </div>

            <div class="setup-actions">
              <button class="btn btn-primary btn-lg" id="bl-go" ${selectedCats.size === 0 ? 'disabled' : ''}>⚡ Погнали (${selectedCats.size} тем)</button>
            </div>
          </div>
        `;
        bindTabsHeader();

        container.querySelector('#pr-all').onclick = () => { selectedCats = new Set(blitzGenerators.map(g => g.id)); renderSetup(); };
        container.querySelector('#pr-phys').onclick = () => { selectedCats = new Set(blitzGenerators.filter(g => g.subject === 'physik').map(g => g.id)); renderSetup(); };
        container.querySelector('#pr-math').onclick = () => { selectedCats = new Set(blitzGenerators.filter(g => g.subject === 'mathe').map(g => g.id)); renderSetup(); };
        container.querySelector('#pr-weak').onclick = () => { selectedCats = new Set(blitzGenerators.filter(g => g.weakSpot).map(g => g.id)); renderSetup(); };

        container.querySelectorAll('[data-sm]').forEach(b => {
          b.onclick = () => { sprintMode = b.getAttribute('data-sm'); renderSetup(); };
        });
        container.querySelectorAll('[data-cat]').forEach(cb => {
          cb.onchange = () => {
            const id = cb.getAttribute('data-cat');
            if (cb.checked) selectedCats.add(id);
            else selectedCats.delete(id);
            renderSetup();
          };
        });
        container.querySelector('#bl-go').onclick = startRun;
      }

      function renderPlay() {
        const genMeta = blitzGenerators.find(g => g.id === currentTask.category) || {};
        container.innerHTML = `
          ${renderTabsHeader()}
          <div class="mode-toolbar">
            <div class="match-hud">
              <span class="combo-pill">🔥 Серия: <strong>${streak}</strong></span>
              <span>Верно: <strong class="txt-ok">${sessionCorrect}/${sessionSolved}</strong></span>
              ${sprintMode !== 'endless' ? `<span>⏱ <strong id="bl-timer">${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}</strong></span>` : ''}
            </div>
            <button class="btn btn-ghost btn-sm" id="bl-stop">⚙ Темы / Стоп</button>
          </div>

          <div class="mode-card question-card">
            <div class="badges-row">
              <span class="badge badge-accent">${genMeta.title || currentTask.category}</span>
              ${genMeta.weakSpot ? '<span class="badge badge-danger">🎯 Баг FSP</span>' : ''}
            </div>

            <div class="question-prompt">${renderMath(currentTask.prompt)}</div>

            ${currentTask.kind === 'choice' ? `
              <div class="options-grid">
                ${currentTask.options.map((opt, i) => {
                  let cls = 'option-btn';
                  if (checked) {
                    if (i === currentTask.correctIndex) cls += ' is-correct';
                    else if (i === selectedChoice) cls += ' is-wrong';
                  }
                  return `<button class="${cls}" data-bopt="${i}" ${checked ? 'disabled' : ''}>
                    <span class="opt-num">${i + 1}</span>
                    <div class="opt-text">${renderMath(opt)}</div>
                  </button>`;
                }).join('')}
              </div>
            ` : `
              ${!checked ? `
                <div class="blitz-num-wrap">
                  <div class="blitz-input-row">
                    <input type="text" inputmode="decimal" class="text-input blitz-num-input" id="bl-num-inp" placeholder="Введи число (например: -0,41 или 2.5)..." autofocus />
                    ${currentTask.unit ? `<span class="unit-chip">${renderMath('$' + currentTask.unit + '$')}</span>` : ''}
                    <button class="btn btn-primary" id="bl-submit">Ответить</button>
                  </div>
                  <div class="keypad-row">
                    <button class="btn btn-ghost btn-xs" data-kp="-">−</button>
                    <button class="btn btn-ghost btn-xs" data-kp=",">,</button>
                    <button class="btn btn-ghost btn-xs" data-kp="e-">×10⁻</button>
                    <button class="btn btn-ghost btn-xs" data-kp="pi">π</button>
                    <button class="btn btn-ghost btn-xs" id="bl-hint-btn">${hintOpen ? 'Скрыть подсказку' : '💡 Подсказка'}</button>
                  </div>
                  ${hintOpen ? `<div class="hint-text">${renderMath(currentTask.hint)}</div>` : ''}
                </div>
              ` : ''}
            `}

            ${checked ? `
              <div class="feedback-box ${resultObj.ok ? 'is-ok' : 'is-err'}">
                <div class="fb-title">
                  ${resultObj.ok
                    ? `✓ Точно в цель! ${streak >= 3 ? `Комбо ×${streak}!` : ''}`
                    : `✕ Мимо${currentTask.kind === 'numeric' ? ` — правильный ответ: ${formatBlitzNum(currentTask.answer, 3)}` : ''}`}
                </div>
                <div class="fb-body">${renderMath(currentTask.solution)}</div>
                <div class="fb-actions">
                  <button class="btn btn-primary" id="bl-next">Следующая задача → (Enter)</button>
                </div>
              </div>
            ` : ''}
          </div>
        `;
        bindTabsHeader();

        container.querySelector('#bl-stop').onclick = () => {
          if (sprintMode !== 'endless' && sessionSolved > 0) finishSprint();
          else renderSetup();
        };

        if (!checked) {
          if (currentTask.kind === 'choice') {
            container.querySelectorAll('[data-bopt]').forEach(b => {
              b.onclick = () => {
                selectedChoice = Number(b.getAttribute('data-bopt'));
                resultObj = checkBlitzAnswer(currentTask, selectedChoice);
                checked = true;
                sessionSolved += 1;
                if (resultObj.ok) { sessionCorrect += 1; streak += 1; }
                else streak = 0;
                storage.recordBlitzResult(currentTask.category, resultObj.ok, streak);
                onRefreshHeader();
                renderPlay();
              };
            });
          } else {
            const inp = container.querySelector('#bl-num-inp');
            inp.focus();
            const submitNum = () => {
              const res = checkBlitzAnswer(currentTask, inp.value);
              if (res.reason) {
                inp.classList.add('is-shake');
                setTimeout(() => inp.classList.remove('is-shake'), 350);
                return;
              }
              resultObj = res;
              checked = true;
              sessionSolved += 1;
              if (res.ok) { sessionCorrect += 1; streak += 1; }
              else streak = 0;
              storage.recordBlitzResult(currentTask.category, res.ok, streak);
              onRefreshHeader();
              renderPlay();
            };
            container.querySelector('#bl-submit').onclick = submitNum;
            inp.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') { e.preventDefault(); submitNum(); }
            });
            container.querySelectorAll('[data-kp]').forEach(k => {
              k.onclick = () => {
                const tok = k.getAttribute('data-kp');
                if (tok === '-') inp.value = inp.value.startsWith('-') ? inp.value.slice(1) : '-' + inp.value;
                else inp.value += tok;
                inp.focus();
              };
            });
            container.querySelector('#bl-hint-btn').onclick = () => { hintOpen = !hintOpen; renderPlay(); };
          }
        } else {
          const nxt = container.querySelector('#bl-next');
          nxt.onclick = () => { nextTask(); renderPlay(); };
          nxt.focus();
        }
      }

      renderSetup();
    }

    // ==================== 2. 10-SECOND TRIGGER SPRINT ====================
    function renderTriggers() {
      let queue = shuffle(triggerSprint);
      let idx = 0;
      let okCount = 0;
      let checked = false;
      let chosen = -1;
      let msLeft = 10000;
      let optsOrder = [];

      function prepareItem() {
        checked = false;
        chosen = -1;
        msLeft = 10000;
        const item = queue[idx];
        if (!item) return;
        optsOrder = shuffle(item.options.map((t, i) => ({ text: t, isRight: i === item.correctIndex })));
        stopTimers();
        cleanupTimer = setInterval(() => {
          msLeft -= 100;
          const bar = container.querySelector('#tr-time-fill');
          const lbl = container.querySelector('#tr-time-lbl');
          if (bar) bar.style.width = `${Math.max(0, (msLeft / 10000) * 100)}%`;
          if (lbl) lbl.textContent = (Math.max(0, msLeft) / 1000).toFixed(1) + 'с';
          if (msLeft <= 0 && !checked) {
            stopTimers();
            checked = true;
            chosen = -1;
            storage.recordBlitzResult('trigger-sprint', false, 0);
            onRefreshHeader();
            renderItem();
          }
        }, 100);
      }

      function renderItem() {
        if (idx >= queue.length) {
          stopTimers();
          const pct = Math.round((okCount / queue.length) * 100);
          container.innerHTML = `
            ${renderTabsHeader()}
            <div class="mode-card summary-card">
              <div class="summary-emoji">🎯</div>
              <h2>Триггер-спринт пройден!</h2>
              <div class="summary-stats">
                <div class="stat-pill stat-ok"><span>Мгновенных попаданий</span><strong>${okCount} / ${queue.length}</strong></div>
                <div class="stat-pill stat-acc"><span>Точность</span><strong>${pct}%</strong></div>
              </div>
              <div class="summary-actions">
                <button class="btn btn-primary" id="tr-again">Повторить спринт</button>
              </div>
            </div>
          `;
          bindTabsHeader();
          container.querySelector('#tr-again').onclick = () => { queue = shuffle(triggerSprint); idx = 0; okCount = 0; prepareItem(); renderItem(); };
          return;
        }

        const item = queue[idx];
        const isCorrect = chosen !== -1 && optsOrder[chosen]?.isRight;

        container.innerHTML = `
          ${renderTabsHeader()}
          <div class="mode-toolbar">
            <div class="progress-wrap">
              <div class="progress-meta">
                <span>Триггер <strong>${idx + 1}</strong> из ${queue.length}</span>
                <span>⏱ <strong id="tr-time-lbl">${(msLeft / 1000).toFixed(1)}с</strong> · Верно: <strong class="txt-ok">${okCount}</strong></span>
              </div>
              <div class="progress-bar timer-bar"><div class="progress-fill ${msLeft < 3500 ? 'is-danger' : ''}" id="tr-time-fill" style="width:${(msLeft / 10000) * 100}%"></div></div>
            </div>
          </div>

          <div class="mode-card question-card">
            <div class="badges-row">
              <span class="badge badge-accent">⚡ Триггер → Первый шаг</span>
              ${item.weakSpot ? '<span class="badge badge-danger">🎯 Слабое место</span>' : ''}
            </div>
            <div class="question-prompt">${renderMath(item.prompt)}</div>

            <div class="options-grid">
              ${optsOrder.map((o, i) => {
                let cls = 'option-btn';
                if (checked) {
                  if (o.isRight) cls += ' is-correct';
                  else if (i === chosen) cls += ' is-wrong';
                }
                return `<button class="${cls}" data-topt="${i}" ${checked ? 'disabled' : ''}>
                  <span class="opt-num">${i + 1}</span>
                  <div class="opt-text">${renderMath(o.text)}</div>
                </button>`;
              }).join('')}
            </div>

            ${checked ? `
              <div class="feedback-box ${isCorrect ? 'is-ok' : 'is-err'}">
                <div class="fb-title">${isCorrect ? '✓ Отличный рефлекс FSP!' : chosen === -1 ? '⏱ Время вышло!' : '✕ Не этот путь!'}</div>
                <div class="fb-body">${renderMath(item.explanation)}</div>
                <div class="fb-actions">
                  <button class="btn btn-primary" id="tr-next">Следующий триггер →</button>
                </div>
              </div>
            ` : ''}
          </div>
        `;
        bindTabsHeader();

        if (!checked) {
          container.querySelectorAll('[data-topt]').forEach(b => {
            b.onclick = () => {
              stopTimers();
              chosen = Number(b.getAttribute('data-topt'));
              checked = true;
              const ok = !!optsOrder[chosen].isRight;
              if (ok) okCount += 1;
              storage.recordBlitzResult('trigger-sprint', ok, ok ? 1 : 0);
              onRefreshHeader();
              renderItem();
            };
          });
        } else {
          const nxt = container.querySelector('#tr-next');
          nxt.onclick = () => { idx += 1; prepareItem(); renderItem(); };
          nxt.focus();
        }
      }

      prepareItem();
      renderItem();
    }

    // ==================== 3. BUG HUNT FSP ====================
    function renderBugHunt() {
      let queue = shuffle(bugHunt);
      let idx = 0;
      let okCount = 0;
      let checked = false;
      let chosen = -1;
      let optsOrder = [];

      function prepareBug() {
        checked = false;
        chosen = -1;
        const b = queue[idx];
        if (!b) return;
        optsOrder = shuffle(b.options.map((t, i) => ({ text: t, isRight: i === b.correctIndex })));
      }

      function renderBug() {
        if (idx >= queue.length) {
          const pct = Math.round((okCount / queue.length) * 100);
          container.innerHTML = `
            ${renderTabsHeader()}
            <div class="mode-card summary-card">
              <div class="summary-emoji">🛡️</div>
              <h2>Охота на баги завершена!</h2>
              <p class="muted">Все задачи взяты из твоих реальных ошибок (` + '`SLABYE_MESTA_FSP.md`' + ` и чатов 1–6).</p>
              <div class="summary-stats">
                <div class="stat-pill stat-ok"><span>Поймано багов</span><strong>${okCount} / ${queue.length}</strong></div>
                <div class="stat-pill stat-acc"><span>Зоркость</span><strong>${pct}%</strong></div>
              </div>
              <div class="summary-actions">
                <button class="btn btn-primary" id="bh-again">Пройти снова</button>
              </div>
            </div>
          `;
          bindTabsHeader();
          container.querySelector('#bh-again').onclick = () => { queue = shuffle(bugHunt); idx = 0; okCount = 0; prepareBug(); renderBug(); };
          return;
        }

        const item = queue[idx];
        const isCorrect = chosen !== -1 && optsOrder[chosen]?.isRight;

        container.innerHTML = `
          ${renderTabsHeader()}
          <div class="mode-toolbar">
            <div class="progress-wrap">
              <div class="progress-meta">
                <span>Баг <strong>${idx + 1}</strong> из ${queue.length}: <strong>${item.title}</strong></span>
                <span>Спасает: <strong class="txt-ok">${item.savedBE}</strong> · Поймано: <strong>${okCount}</strong></span>
              </div>
              <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((idx / queue.length) * 100)}%"></div></div>
            </div>
          </div>

          <div class="mode-card question-card">
            <div class="badges-row">
              <span class="badge badge-danger">🐛 Найди ошибку экзаменатора</span>
              <span class="badge badge-warn">Цена: ${item.savedBE}</span>
            </div>

            <div class="flawed-box">${renderMath(item.flawedWork)}</div>
            <div class="question-prompt">${renderMath(item.question)}</div>

            <div class="options-grid">
              ${optsOrder.map((o, i) => {
                let cls = 'option-btn';
                if (checked) {
                  if (o.isRight) cls += ' is-correct';
                  else if (i === chosen) cls += ' is-wrong';
                }
                return `<button class="${cls}" data-bhopt="${i}" ${checked ? 'disabled' : ''}>
                  <span class="opt-num">${i + 1}</span>
                  <div class="opt-text">${renderMath(o.text)}</div>
                </button>`;
              }).join('')}
            </div>

            ${checked ? `
              <div class="feedback-box ${isCorrect ? 'is-ok' : 'is-err'}">
                <div class="fb-title">${isCorrect ? '✓ Баг обезврежен!' : '✕ Осторожно — на этом теряются баллы!'}</div>
                <div class="fb-body">${renderMath(item.explanation)}</div>
                <div class="fb-actions">
                  <button class="btn btn-primary" id="bh-next">Следующий баг →</button>
                </div>
              </div>
            ` : ''}
          </div>
        `;
        bindTabsHeader();

        if (!checked) {
          container.querySelectorAll('[data-bhopt]').forEach(b => {
            b.onclick = () => {
              chosen = Number(b.getAttribute('data-bhopt'));
              checked = true;
              const ok = !!optsOrder[chosen].isRight;
              if (ok) okCount += 1;
              storage.recordBlitzResult('bug-hunt', ok, ok ? 1 : 0);
              onRefreshHeader();
              renderBug();
            };
          });
        } else {
          const nxt = container.querySelector('#bh-next');
          nxt.onclick = () => { idx += 1; prepareBug(); renderBug(); };
          nxt.focus();
        }
      }

      prepareBug();
      renderBug();
    }

    function renderRoot() {
      stopTimers();
      if (subTab === 'generator') renderGenerator();
      else if (subTab === 'triggers') renderTriggers();
      else renderBugHunt();
    }

    renderRoot();
    return () => stopTimers();
  }

  window.FSP_APP.modesBlitz = { mountBlitzLab };
})();
