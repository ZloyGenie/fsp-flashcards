(function () {
  window.FSP_APP = window.FSP_APP || {};

  function getAllCards() {
    const d = window.FSP_DATA || {};
    const s = window.FSP_APP.storage.getState();
    return [
      ...(d.cardsPhysik || []),
      ...(d.cardsMathe || []),
      ...(d.cardsDeutsch || []),
      ...(s.customCards || [])
    ];
  }

  function applyFilter(cards, filter, storage) {
    if (filter === 'all') return cards;
    if (filter === 'physik' || filter === 'mathe' || filter === 'deutsch') {
      return cards.filter(c => c.subject === filter);
    }
    if (filter === 'physik_notInFS') return cards.filter(c => c.subject === 'physik' && c.notInFS);
    if (filter === 'physik_weak') return cards.filter(c => c.subject === 'physik' && c.weakSpot);
    if (filter === 'notInFS') return cards.filter(c => c.notInFS);
    if (filter === 'weakSpot') return cards.filter(c => c.weakSpot);
    if (filter === 'triggers') return cards.filter(c => c.type === 'trigger');
    if (filter === 'starred') return cards.filter(c => storage.getCardProgress(c.id).starred);
    if (filter === 'due') return cards.filter(c => storage.isCardDue(c.id));
    return cards;
  }

  function init() {
    const appEl = document.getElementById('app-main');
    const storage = window.FSP_APP.storage;
    const renderMath = window.FSP_APP.renderMath;
    const escapeHtml = window.FSP_APP.escapeHtml;
    const stripMathForTextCheck = window.FSP_APP.stripMathForTextCheck;
    const decks = window.FSP_DATA.decks || [];

    let route = { view: 'home', deckId: null, mode: 'flashcards' };
    const examsList = window.FSP_DATA.exams || [];
    const physikExam = examsList.find(e => e.id === 'ph');
    const priorDone = examsList
      .filter(e => e.id !== 'ph')
      .every(e => Date.now() > new Date(e.date).getTime() + 3 * 3600000);
    let activeFilter = (physikExam && priorDone && Date.now() < new Date(physikExam.date).getTime() + 6 * 3600000)
      ? 'physik'
      : 'all';
    let searchQuery = '';
    let activeCleanup = null;

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      storage.updateSettings({ theme });
      const tb = document.getElementById('btn-theme');
      if (tb) tb.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    setTheme(storage.getState().settings.theme || 'dark');

    function updateCountdownHeader() {
      const box = document.getElementById('exam-countdowns');
      if (!box) return;
      const now = Date.now();
      box.innerHTML = (window.FSP_DATA.exams || []).map(ex => {
        const examMs = new Date(ex.date).getTime();
        const diff = examMs - now;
        if (now > examMs + 3 * 3600000) {
          return `<div class="exam-pill is-done" title="${escapeHtml(ex.meta)}">
            <span class="ex-name">${ex.subject}</span>
            <strong>✓ Сдано</strong>
          </div>`;
        }
        if (diff <= 0) {
          return `<div class="exam-pill is-urgent" title="${escapeHtml(ex.meta)}">
            <span class="ex-name">${ex.subject}</span>
            <strong>СЕЙЧАС!</strong>
          </div>`;
        }
        const days = Math.floor(diff / 86400000);
        const hrs = Math.floor((diff % 86400000) / 3600000);
        const label = days === 0 ? `ЗАВТРА 09:30 (через ${hrs}ч)` : `${days}д ${hrs}ч`;
        return `<div class="exam-pill is-urgent" title="${escapeHtml(ex.meta)}">
          <span class="ex-name">${ex.subject}</span>
          <strong>${label}</strong>
        </div>`;
      }).join('');
    }

    function updateHeaderStats() {
      const cards = getAllCards();
      const mastered = cards.filter(c => (storage.getCardProgress(c.id).box || 0) >= 3).length;
      const due = cards.filter(c => storage.isCardDue(c.id)).length;
      const bs = storage.getState().blitzStats;
      const el = document.getElementById('header-stats');
      if (el) {
        el.innerHTML = `
          <span title="Выучено карточек">🧠 ${mastered}/${cards.length}</span>
          <span title="На повторение сейчас">🔄 ${due}</span>
          <span title="Опыт в Блиц-задачах">⚡ ${bs.xp} XP</span>
        `;
      }
    }

    function navigate(nextRoute) {
      if (activeCleanup) { activeCleanup(); activeCleanup = null; }
      route = nextRoute;
      renderView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function getDeckCards(deckId) {
      let all = getAllCards();
      if (deckId && deckId !== '__all__') {
        all = all.filter(c => c.deck === deckId);
      }
      let filtered = applyFilter(all, activeFilter, storage);
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        filtered = filtered.filter(c =>
          (c.front + ' ' + c.back + ' ' + (c.tags || []).join(' ')).toLowerCase().includes(q)
        );
      }
      return filtered;
    }

    // ==================== HOME DASHBOARD ====================
    function renderHome() {
      const allCards = getAllCards();
      const filteredGlobal = getDeckCards('__all__');
      const dueCount = allCards.filter(c => storage.isCardDue(c.id)).length;
      const weakCount = allCards.filter(c => c.weakSpot).length;
      const notFsCount = allCards.filter(c => c.notInFS).length;
      const starCount = allCards.filter(c => storage.getCardProgress(c.id).starred).length;
      const physikNotFsCount = allCards.filter(c => c.subject === 'physik' && c.notInFS).length;
      const physikWeakCount = allCards.filter(c => c.subject === 'physik' && c.weakSpot).length;

      const filters = [
        { id: 'physik', label: '⚛️ Только Physik' },
        { id: 'all', label: `Все предметы (${allCards.length})` },
        { id: 'mathe', label: '📐 Mathe' },
        { id: 'deutsch', label: '🇩🇪 Deutsch' },
        { id: 'notInFS', label: `🔥 Нет в FS (${notFsCount})` },
        { id: 'weakSpot', label: `⚠️ Мои ошибки (${weakCount})` },
        { id: 'triggers', label: '⚡ Триггеры' },
        { id: 'due', label: `🔄 На повтор (${dueCount})` },
        { id: 'starred', label: `★ Избранные (${starCount})` }
      ];

      appEl.innerHTML = `
        <section class="hero-grid">
          <div class="hero-card hero-quizlet">
            <div class="hero-top">
              <span class="badge badge-accent">ТРЕНАЖЁР ФОРМУЛ FSP</span>
              <span class="muted small">Physik: ${allCards.filter(c => c.subject === 'physik').length} карточек</span>
            </div>
            <h1>🎯 Как работать с карточками за 15 минут</h1>
            <div class="quick-steps">
              <div class="qstep"><span class="qstep-num">1</span><span>Прочитай вопрос и вспомни вслух</span></div>
              <div class="qstep"><span class="qstep-num">2</span><span>Нажми «Показать ответ» и сверься</span></div>
              <div class="qstep"><span class="qstep-num">3</span><span>Жми «Ещё путаюсь» или «Знал точно!»</span></div>
            </div>
            <div class="hero-actions">
              <button class="btn btn-primary" id="hq-ph-notfs">🔥 Формулы Physik вне справочника (${physikNotFsCount})</button>
              <button class="btn btn-warn-outline" id="hq-ph-weak">⚠️ Мои ошибки Physik (${physikWeakCount})</button>
              <button class="btn btn-secondary" id="hq-list">📋 Шпаргалка списком (${filteredGlobal.length})</button>
            </div>
          </div>

          <div class="hero-card hero-blitz">
            <div class="hero-top">
              <span class="badge badge-warn">ПРОВЕРКА НА ЗАДАЧАХ</span>
              <span class="muted small">${(window.FSP_APP.blitzGenerators || []).length} генераторов · ${(window.FSP_DATA.triggerSprint || []).length} триггеров · ${(window.FSP_DATA.bugHunt || []).length} багов</span>
            </div>
            <h1>⚡ Быстрая проверка на задачах и багах</h1>
            <p class="muted">Проверь себя перед сном: угадай первый шаг экзаменной задачи за 10 секунд, потренируй перевод СИ/дроби или найди ошибку в чужом решении.</p>
            <div class="hero-actions">
              <button class="btn btn-warn" id="hb-open">⚡ Запустить Блиц и Охоту на баги</button>
            </div>
          </div>
        </section>

        <section class="filter-bar">
          <div class="chip-group">
            ${filters.map(f => `<button class="chip ${activeFilter === f.id ? 'is-active' : ''}" data-flt="${f.id}">${f.label}</button>`).join('')}
          </div>
          <div class="search-wrap">
            <input type="search" class="text-input search-input" id="global-search" value="${escapeHtml(searchQuery)}" placeholder="Поиск формулы, темы, ошибки..." />
          </div>
        </section>

        <section class="decks-grid">
          ${decks.map(deck => {
        const totalInDeck = allCards.filter(c => c.deck === deck.id);
        const activeInDeck = getDeckCards(deck.id);
        if (activeFilter !== 'all' || searchQuery.trim()) {
          if (activeInDeck.length === 0) return '';
        }
        const mastered = totalInDeck.filter(c => (storage.getCardProgress(c.id).box || 0) >= 3).length;
        const pct = totalInDeck.length ? Math.round((mastered / totalInDeck.length) * 100) : 0;
        const notFs = totalInDeck.filter(c => c.notInFS).length;
        const subjCls = `subj-${deck.subject}`;

        return `
              <article class="deck-card ${subjCls}" data-deck="${deck.id}">
                <div class="deck-head">
                  <span class="deck-icon">${deck.icon}</span>
                  <div class="deck-badges">
                    <span class="badge">${activeInDeck.length} карт.</span>
                    ${notFs ? `<span class="badge badge-warn">🔥 Вне FS: ${notFs}</span>` : ''}
                  </div>
                </div>
                <h3>${escapeHtml(deck.title)}</h3>
                <p class="muted small">${escapeHtml(deck.subtitle)}</p>
                <div class="deck-progress">
                  <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                  <div class="deck-foot-row">
                    <span class="small muted">Выучено: ${mastered} из ${totalInDeck.length} (${pct}%)</span>
                    <span class="deck-cta">Открыть →</span>
                  </div>
                </div>
              </article>
            `;
      }).join('')}
        </section>
      `;

      appEl.querySelectorAll('[data-flt]').forEach(b => {
        b.onclick = () => { activeFilter = b.getAttribute('data-flt'); renderHome(); };
      });
      const srch = appEl.querySelector('#global-search');
      srch.oninput = () => {
        searchQuery = srch.value;
        const pos = srch.selectionStart;
        renderHome();
        const el = appEl.querySelector('#global-search');
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      };

      appEl.querySelector('#hq-ph-notfs').onclick = () => {
        activeFilter = 'physik_notInFS';
        navigate({ view: 'deck', deckId: '__all__', mode: 'flashcards' });
      };
      appEl.querySelector('#hq-ph-weak').onclick = () => {
        activeFilter = 'physik_weak';
        navigate({ view: 'deck', deckId: '__all__', mode: 'flashcards' });
      };
      appEl.querySelector('#hq-list').onclick = () => navigate({ view: 'deck', deckId: '__all__', mode: 'list' });
      appEl.querySelector('#hb-open').onclick = () => navigate({ view: 'blitz' });

      appEl.querySelectorAll('[data-deck]').forEach(cardEl => {
        cardEl.onclick = () => navigate({ view: 'deck', deckId: cardEl.getAttribute('data-deck'), mode: 'flashcards' });
      });
    }

    // ==================== DECK & STUDY MODES VIEW ====================
    function renderDeckView() {
      const isAll = route.deckId === '__all__';
      const filterNames = {
        all: 'Все предметы',
        physik: 'Только Physik',
        mathe: 'Только Mathe',
        deutsch: 'Только Deutsch',
        physik_notInFS: 'Physik: формулы вне справочника',
        physik_weak: 'Physik: мои ошибки и ловушки',
        notInFS: 'Формулы вне справочника',
        weakSpot: 'Мои ошибки и ловушки',
        triggers: 'Первые шаги задач',
        due: 'На повтор сейчас',
        starred: 'Избранные'
      };
      const deckMeta = isAll
        ? { id: '__all__', title: filterNames[activeFilter] || 'Подборка карточек', subtitle: 'Сквозная тренировка по выбранному фильтру', icon: '🎯' }
        : decks.find(d => d.id === route.deckId) || { id: route.deckId, title: route.deckId, subtitle: '', icon: '📚' };

      const cards = getDeckCards(route.deckId);
      const allCards = getAllCards();
      const modes = [
        { id: 'flashcards', label: '🃏 Карточки (вопрос → ответ)' },
        { id: 'list', label: '📋 Шпаргалка (все сразу)' },
        { id: 'learn', label: '🧠 Тест с выбором' },
        { id: 'match', label: '🧩 Найди пару' },
        { id: 'test', label: '📝 Экзамен-тест' },
        { id: 'write', label: '✍️ Ввод формулы' }
      ];

      appEl.innerHTML = `
        <div class="deck-top-nav">
          <button class="btn btn-ghost btn-sm" id="dv-back">← Все колоды</button>
          <div class="deck-title-block">
            <span class="deck-icon-sm">${deckMeta.icon}</span>
            <div>
              <h2>${escapeHtml(deckMeta.title)}</h2>
              <p class="muted small">${escapeHtml(deckMeta.subtitle)} · Показано карточек: <strong>${cards.length}</strong></p>
            </div>
          </div>
          ${activeFilter !== 'all' ? `<button class="btn btn-ghost btn-xs" id="dv-reset-flt">Показать все предметы ✕</button>` : ''}
        </div>

        <div class="mode-tabs">
          ${modes.map(m => `<button class="tab-pill ${route.mode === m.id ? 'is-active' : ''}" data-mode="${m.id}">${m.label}</button>`).join('')}
        </div>

        <div id="mode-mount"></div>
      `;

      appEl.querySelector('#dv-back').onclick = () => navigate({ view: 'home' });
      const rf = appEl.querySelector('#dv-reset-flt');
      if (rf) rf.onclick = () => { activeFilter = 'all'; renderDeckView(); };

      appEl.querySelectorAll('[data-mode]').forEach(btn => {
        btn.onclick = () => {
          if (activeCleanup) { activeCleanup(); activeCleanup = null; }
          route.mode = btn.getAttribute('data-mode');
          renderDeckView();
        };
      });

      const mount = appEl.querySelector('#mode-mount');
      const ctx = {
        allCards,
        deckId: route.deckId,
        renderMath,
        escapeHtml,
        stripMathForTextCheck,
        storage,
        onBack: () => navigate({ view: 'home' }),
        onRefreshCounts: updateHeaderStats
      };

      const qm = window.FSP_APP.modesQuizlet;
      if (route.mode === 'flashcards') activeCleanup = qm.mountFlashcards(mount, cards, ctx);
      else if (route.mode === 'learn') activeCleanup = qm.mountLearn(mount, cards, ctx);
      else if (route.mode === 'write') activeCleanup = qm.mountWrite(mount, cards, ctx);
      else if (route.mode === 'match') activeCleanup = qm.mountMatch(mount, cards, ctx);
      else if (route.mode === 'test') activeCleanup = qm.mountTest(mount, cards, ctx);
      else renderListInDeck(mount, cards);
    }

    function renderListInDeck(mount, cards) {
      if (!cards.length) {
        mount.innerHTML = `<div class="mode-card empty-box"><p>Карточек не найдено.</p></div>`;
        return;
      }
      mount.innerHTML = `
        <div class="cards-list">
          ${cards.map(c => {
        const p = storage.getCardProgress(c.id);
        return `
              <div class="list-row">
                <div class="list-col">
                  <div class="list-meta">
                    <span class="box-pill">Box ${p.box || 0}/5</span>
                    ${c.notInFS ? '<span class="badge badge-warn">🔥 НЕ в FS</span>' : ''}
                    ${c.weakSpot ? '<span class="badge badge-danger">🎯 Баг</span>' : ''}
                    <button class="btn-star-inline ${p.starred ? 'is-starred' : ''}" data-lstar="${c.id}">${p.starred ? '★' : '☆'}</button>
                  </div>
                  <div class="list-front">${renderMath(c.front)}</div>
                </div>
                <div class="list-col list-back">
                  ${renderMath(c.back)}
                  ${c.trap ? `<div class="trap-box">⚠️ ${renderMath(c.trap)}</div>` : ''}
                </div>
              </div>
            `;
      }).join('')}
        </div>
      `;
      mount.querySelectorAll('[data-lstar]').forEach(b => {
        b.onclick = () => {
          const st = storage.toggleStar(b.getAttribute('data-lstar'));
          b.textContent = st ? '★' : '☆';
          b.classList.toggle('is-starred', st);
          updateHeaderStats();
        };
      });
    }

    // ==================== BLITZ VIEW ====================
    function renderBlitzView() {
      appEl.innerHTML = `
        <div class="deck-top-nav">
          <button class="btn btn-ghost btn-sm" id="blz-back">← К колодам</button>
          <div class="deck-title-block">
            <span class="deck-icon-sm">⚡</span>
            <div>
              <h2>STEM Блиц-лаборатория FSP</h2>
              <p class="muted small">Точные науки на скорость: 13 генераторов + Триггер-спринт + Охота на баги</p>
            </div>
          </div>
        </div>
        <div id="blitz-mount"></div>
      `;
      appEl.querySelector('#blz-back').onclick = () => navigate({ view: 'home' });

      const mount = appEl.querySelector('#blitz-mount');
      activeCleanup = window.FSP_APP.modesBlitz.mountBlitzLab(mount, {
        renderMath,
        storage,
        blitzGenerators: window.FSP_APP.blitzGenerators,
        checkBlitzAnswer: window.FSP_APP.checkBlitzAnswer,
        formatBlitzNum: window.FSP_APP.formatBlitzNum,
        triggerSprint: window.FSP_DATA.triggerSprint || [],
        bugHunt: window.FSP_DATA.bugHunt || [],
        onRefreshHeader: updateHeaderStats
      });
    }

    function renderView() {
      updateHeaderStats();
      if (route.view === 'home') renderHome();
      else if (route.view === 'deck') renderDeckView();
      else if (route.view === 'blitz') renderBlitzView();
    }

    // ==================== MODALS ====================
    function openModal(title, bodyHtml, onBind) {
      const root = document.getElementById('modal-root');
      root.innerHTML = `
        <div class="modal-backdrop" id="m-bg">
          <div class="modal-box">
            <div class="modal-head">
              <h3>${title}</h3>
              <button class="btn btn-ghost btn-sm" id="m-close">✕</button>
            </div>
            <div class="modal-body">${bodyHtml}</div>
          </div>
        </div>
      `;
      const close = () => { root.innerHTML = ''; };
      root.querySelector('#m-close').onclick = close;
      root.querySelector('#m-bg').onclick = (e) => { if (e.target.id === 'm-bg') close(); };
      if (onBind) onBind(root, close);
    }

    document.getElementById('btn-fs-map').onclick = () => {
      const rows = (window.FSP_DATA.formelsammlungMap || []).map(r => `
        <div class="fs-row">
          <div class="fs-topic">${escapeHtml(r.topic)}</div>
          <div class="fs-yes"><strong>✅ Есть в справочнике:</strong><br>${renderMath(r.inFS)}</div>
          <div class="fs-no"><strong>🔥 Нет (учить наизусть!):</strong><br>${renderMath(r.notInFS)}</div>
        </div>
      `).join('');
      openModal('📖 Карта справочников (Что ЕСТЬ vs чего НЕТ на FSP)', `<div class="fs-list">${rows}</div>`);
    };

    document.getElementById('btn-add-card').onclick = () => {
      const deckOpts = decks.map(d => `<option value="${d.id}">${d.icon} ${escapeHtml(d.title)}</option>`).join('');
      openModal('➕ Добавить свою флешкарточку', `
        <div class="form-stack">
          <label>Колода <select class="text-input" id="ac-deck">${deckOpts}</select></label>
          <label>Вопрос / Триггер (поддерживается $LaTeX$) <textarea class="text-input" id="ac-front" rows="3" placeholder="Например: Формула периода физического маятника $T$"></textarea></label>
          <label>Ответ / Разбор (поддерживается $$LaTeX$$) <textarea class="text-input" id="ac-back" rows="3" placeholder="$$T = 2\\pi\\sqrt{\\frac{I_A}{mgd}}$$"></textarea></label>
          <label>Короткий ответ для режима «Подбор» <input class="text-input" id="ac-mback" placeholder="$T = 2\\pi\\sqrt{I_A/(mgd)}$" /></label>
          <label>Подсказка (необязательно) <input class="text-input" id="ac-hint" /></label>
          <div class="check-group">
            <label class="check-pill"><input type="checkbox" id="ac-notfs" checked /> 🔥 НЕ в FS</label>
            <label class="check-pill"><input type="checkbox" id="ac-weak" /> 🎯 Слабое место</label>
          </div>
          <button class="btn btn-primary" id="ac-save">Сохранить карточку</button>
        </div>
      `, (root, close) => {
        root.querySelector('#ac-save').onclick = () => {
          const deckId = root.querySelector('#ac-deck').value;
          const front = root.querySelector('#ac-front').value.trim();
          const back = root.querySelector('#ac-back').value.trim();
          if (!front || !back) return;
          const deckObj = decks.find(d => d.id === deckId);
          storage.addCustomCard({
            id: 'custom-' + Date.now(),
            deck: deckId,
            subject: deckObj ? deckObj.subject : 'physik',
            type: 'formula',
            notInFS: root.querySelector('#ac-notfs').checked,
            weakSpot: root.querySelector('#ac-weak').checked,
            front,
            back,
            matchFront: front.slice(0, 70),
            matchBack: root.querySelector('#ac-mback').value.trim() || back.slice(0, 70),
            hint: root.querySelector('#ac-hint').value.trim(),
            tags: ['Custom']
          });
          close();
          renderView();
        };
      });
    };

    document.getElementById('btn-stats').onclick = () => {
      const st = storage.getState();
      const cards = getAllCards();
      const boxes = [0, 1, 2, 3, 4, 5].map(b => cards.filter(c => (storage.getCardProgress(c.id).box || 0) === b).length);
      openModal('📊 Статистика и Бэкап прогресса', `
        <div class="form-stack">
          <div class="summary-stats">
            <div class="stat-pill stat-ok"><span>Блиц-задач решено</span><strong>${st.blitzStats.solved}</strong></div>
            <div class="stat-pill stat-acc"><span>Верно в блице</span><strong>${st.blitzStats.correct}</strong></div>
            <div class="stat-pill stat-warn"><span>Лучшее комбо</span><strong>🔥 ${st.blitzStats.bestStreak}</strong></div>
          </div>
          <p class="small muted">Распределение по SRS-коробкам: Box 0 (${boxes[0]}) · Box 1 (${boxes[1]}) · Box 2 (${boxes[2]}) · Box 3 (${boxes[3]}) · Box 4 (${boxes[4]}) · Box 5 (${boxes[5]})</p>
          <div class="summary-actions">
            <button class="btn btn-secondary" id="st-export">⬇ Скачать JSON-бэкап</button>
            <label class="btn btn-secondary">⬆ Импорт JSON <input type="file" id="st-import" accept=".json" hidden /></label>
            <button class="btn btn-warn-outline" id="st-reset">Сбросить прогресс</button>
          </div>
        </div>
      `, (root, close) => {
        root.querySelector('#st-export').onclick = () => {
          const blob = new Blob([storage.exportBackup()], { type: 'application/json' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `fsp-flashcards-backup-${new Date().toISOString().slice(0, 10)}.json`;
          a.click();
        };
        root.querySelector('#st-import').onchange = (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              storage.importBackup(reader.result);
              close();
              renderView();
            } catch (err) {
              alert('Ошибка чтения JSON: ' + err.message);
            }
          };
          reader.readAsText(file);
        };
        root.querySelector('#st-reset').onclick = () => {
          if (confirm('Точно сбросить весь прогресс SRS и блица? (Свои карточки сохранятся.)')) {
            storage.resetProgress();
            close();
            renderView();
          }
        };
      });
    };

    document.getElementById('btn-theme').onclick = () => {
      const cur = storage.getState().settings.theme || 'dark';
      setTheme(cur === 'dark' ? 'light' : 'dark');
    };
    document.getElementById('brand-home').onclick = () => navigate({ view: 'home' });
    document.getElementById('btn-nav-blitz').onclick = () => navigate({ view: 'blitz' });

    updateCountdownHeader();
    setInterval(updateCountdownHeader, 60000);
    renderView();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
