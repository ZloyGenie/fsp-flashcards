(function () {
  window.FSP_DATA = window.FSP_DATA || {};

  window.FSP_DATA.exams = [
    { id: 'de', subject: 'Deutsch', date: '2026-12-01T09:30:00+01:00', meta: 'LV + TP (135 мин) · пауза 20 мин · HV (45 мин) · Hörsaal' },
    { id: 'ma', subject: 'Mathematik', date: '2026-12-02T09:30:00+01:00', meta: '180 мин · 120 BE (порог ≥ 48 BE) · Merkhilfe · Hörsaal' },
    { id: 'ph', subject: 'Physik', date: '2026-12-03T09:30:00+01:00', meta: '180 мин · 66 P (порог ≥ 33 P) · Formelsammlung · Hörsaal' }
  ];

  window.FSP_DATA.decks = [
    { id: 'ph-fehler', subject: 'physik', title: 'I. Fehlerrechnung', subtitle: 'Größtfehler, Gauß, относительные погрешности (0% в FS!)', icon: '📏', order: 1 },
    { id: 'ph-kinematik', subject: 'physik', title: 'II. Kinematik', subtitle: 'Косой бросок, векторная окружность, вращение с α ≠ 0', icon: '🚀', order: 2 },
    { id: 'ph-dynamik', subject: 'physik', title: 'III. Dynamik', subtitle: 'Наклонная плоскость, карусель, петля, метод отдельных тел', icon: '⚙️', order: 3 },
    { id: 'ph-schwingungen', subject: 'physik', title: 'IV. Schwingungen', subtitle: 'DGL, Ansatz, пружинный/нитяной маятники, максимумы', icon: '〰️', order: 4 },
    { id: 'ph-energie-impuls', subject: 'physik', title: 'V–VI. Energie & Stöße', subtitle: 'EES с трением, пружина s₁→s₂, упругий и неупругий удары', icon: '💥', order: 5 },
    { id: 'ph-gravitation', subject: 'physik', title: 'VII. Gravitation & Kepler', subtitle: 'Кеплер I–III, GM = gR², r = R + h, E_pot(r), v₁ и v₂', icon: '🪐', order: 6 },
    { id: 'ph-rotation', subject: 'physik', title: 'VIII. Rotation & Drehimpuls', subtitle: 'Моменты инерции I_S, Штейнер, качение, физический маятник, DES', icon: '🎡', order: 7 },
    { id: 'ph-elektro-mag', subject: 'physik', title: 'IX–X. Elektrostatik & Magnetismus', subtitle: 'Поле, потенциал, Гаусс, конденсатор, Кирхгоф, RC, Лоренц, Fadenstrahlrohr', icon: '⚡', order: 8 },
    { id: 'ma-algebra', subject: 'mathe', title: 'Algebra, Logik & Induktion', subtitle: 'Группы (A1–A4), кванторы, полная индукция и матрицы', icon: '🔢', order: 9 },
    { id: 'ma-grenzwerte', subject: 'mathe', title: 'Folgen, Grenzwerte & Stetigkeit', subtitle: 'e-пределы, Лопиталь (и где он запрещён!), Polstelle, Stetigkeit', icon: '♾️', order: 10 },
    { id: 'ma-diff', subject: 'mathe', title: 'Differentialrechnung & KD', subtitle: 'Правила, 8 шагов Kurvendiskussion, VZT, Wendetangente, Nahtstelle, Newton', icon: '📈', order: 11 },
    { id: 'ma-integral-geo', subject: 'mathe', title: 'Integral & Analytische Geometrie', subtitle: 'Первообразные, объём вращения, прямые/плоскости, расстояния и углы', icon: '📐', order: 12 },
    { id: 'de-fsp', subject: 'deutsch', title: 'Deutsch FSP (TP, HV, LV)', subtitle: 'Грамматические баги, структура TP, Nominalisierung, Gerundivum, FVG', icon: '🇩🇪', order: 13 },
    { id: 'de-trans', subject: 'deutsch', title: 'Deutsch: Transformationen Drill', subtitle: 'Nominalisierung, Linksattribut, Gerundivum, Passiv ↔ Aktiv (10 задач Roboter + правила)', icon: '🔄', order: 14 }
  ];

  window.FSP_DATA.formelsammlungMap = [
    {
      topic: 'I. Fehlerrechnung',
      inFS: 'Ничего! Раздел полностью отсутствует в Formelsammlung.',
      notInFS: String.raw`Größtfehler $\Delta f = \sum |\frac{\partial f}{\partial x_i}|\Delta x_i$, Гаусс $\sqrt{\sum (\dots)^2}$, отн. погрешность $\frac{\Delta f}{|f|} = \sum |p_i|\frac{\Delta x_i}{|x_i|}$.`
    },
    {
      topic: 'II. Kinematik',
      inFS: String.raw`Стр. 3–4: только 1D $v(t), a(t)$ и $s = \frac{1}{2}at^2 + v_0 t$. Стр. 10–11: только $\omega = \text{const}$ и $a_{\text{Zp}} = \frac{v^2}{r} = \omega^2 r$.`,
      notInFS: String.raw`Косой бросок $x(t), y(t), t_{\text{steig}}, h_{\max}, x_{\max}$, векторная окружность $\vec{a} = -\omega^2\vec{r}$, равноускоренное вращение ($\alpha \neq 0$, $a_t = \alpha r$).`
    },
    {
      topic: 'III. Dynamik',
      inFS: String.raw`Стр. 1–2, 4–5: $F_G = mg$, $F_H = -Dx$, $F_R = \mu F_N$, $F = ma$, $F_{\text{Zp}} = m\frac{v^2}{r}$.`,
      notInFS: String.raw`Разложение на склоне ($m g \sin\alpha$, $m g \cos\alpha$), конический маятник $\tan\varphi = \frac{v^2}{gr}$, верх мёртвой петли $v_{\min} = \sqrt{gr}$, метод отдельных тел.`
    },
    {
      topic: 'IV. Schwingungen',
      inFS: String.raw`Стр. 12: ровно ОДНА формула $F_x(t) = -D \cdot x(t)$.`,
      notInFS: String.raw`DGL $\ddot{y} + \omega^2 y = 0$, Ansatz $y(t) = A\sin(\omega t + \varphi_0)$, $\dot{y}, \ddot{y}$, $T = 2\pi\sqrt{m/D}$, $T = 2\pi\sqrt{l/g}$, $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$, $E_{\text{ges}}$.`
    },
    {
      topic: 'V–VI. Arbeit, Energie & Stöße',
      inFS: String.raw`Стр. 6–8: $W = F s \cos\alpha$, $E_{\text{kin}}, E_{\text{pot}}, E_{\text{Spann}}$, идеальный EES без трения, $\vec{p} = m\vec{v}$, $\sum \vec{p} = \text{konst}$.`,
      notInFS: String.raw`Реальный EES с трением $E_{\text{vor}} = E_{\text{nach}} + W_R$, работа растяжения пружины $W_{1\to 2} = \frac{1}{2}D(s_2^2 - s_1^2)$, формулы упругого/неупругого удара и $v_1+u_1=v_2+u_2$.`
    },
    {
      topic: 'VII. Gravitation & Kepler',
      inFS: String.raw`Стр. 5: $F_G = G\frac{m_1 m_2}{r^2}$; стр. 27: константа $G = 6{,}67408\cdot 10^{-11}$ и $g = 9{,}81$.`,
      notInFS: String.raw`Законы Кеплера I–III, вывод $\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$, связка $GM = gR^2$, $E_{\text{pot}}(r) = -G\frac{Mm}{r}$, $W_{r_1\to r_2}$, $v_1, v_2 = \sqrt{2}\,v_1$, $E_{\text{ges}}(r) = -\frac{1}{2}G\frac{Mm}{r}$.`
    },
    {
      topic: 'VIII. Rotation & Drehimpuls',
      inFS: String.raw`Стр. 3: $M = l\cdot F$; стр. 24 (Technische Mechanik): Штейнер $I = I_S + m d^2$.`,
      notInFS: String.raw`Все моменты инерции тел ($mr^2, \frac{1}{2}mr^2, \frac{2}{5}mr^2, \frac{2}{3}mr^2, \frac{1}{12}ml^2$), $M = I\alpha$, $E_{\text{rot}} = \frac{1}{2}I_S\omega^2$, $L = I\omega$, DES, Rollbedingung, физ. маятник.`
    },
    {
      topic: 'IX–X. Elektrostatik, E-Dynamik & Magnetismus',
      inFS: String.raw`Стр. 15–21: $I, R = \rho\frac{l}{A}$, цепи $R$, Кулон, $E, U, \varphi$, плоский конденсатор, $F_L = qvB\sin\alpha$, катушка $B = \mu_0\mu_r\frac{NI}{l}$, индукция.`,
      notInFS: String.raw`Суперпозиция $\vec{E}$, цилиндр./сферич. конденсатор (Гаусс), ДУ и формулы RC-цепи ($\tau = RC$), фильтр скоростей $v = E/B$, радиус $r = \frac{mv}{|q|B}$, Fadenstrahlrohr $e/m_e = \frac{2U_b}{B^2 r^2}$.`
    },
    {
      topic: 'Mathematik (Merkhilfe)',
      inFS: String.raw`На экзамене выдают ` + '`Merkhilfe Mathematik`' + String.raw` (базовые производные, правила дифференцирования, простые первообразные, базовые векторы).`,
      notInFS: String.raw`Аксиомы групп/тел (A1–A4), кванторы, этапы индукции, пределы Лопиталя и $e$-пределы, алгоритм Kurvendiskussion (VZT, Polstelle), Nahtstelle, Newton, объём вращения $\pi\int f^2 dx$.`
    }
  ];
})();
