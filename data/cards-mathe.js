(function () {
  window.FSP_DATA = window.FSP_DATA || {};

  window.FSP_DATA.cardsMathe = [
    // ================= ALGEBRA & INDUKTION =================
    {
      id: 'ma-alg-01',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`4 аксиомы группы $(G, \star)$ + условие абелевой группы (` + '`abelsche Gruppe`' + String.raw`)`,
      back: String.raw`- **(A0) Abgeschlossenheit:** $\forall a, b \in G:\; a \star b \in G$
- **(A1) Assoziativgesetz:** $\forall a, b, c \in G:\; (a \star b) \star c = a \star (b \star c)$
- **(A2) Neutrales Element:** $\exists e \in G \;\forall a \in G:\; a \star e = e \star a = a$
- **(A3) Inverses Element:** $\forall a \in G \;\exists a^{-1} \in G:\; a \star a^{-1} = a^{-1} \star a = e$
- **(A4) Kommutativgesetz (для абелевой):** $\forall a, b \in G:\; a \star b = b \star a$.`,
      matchFront: String.raw`Аксиомы абелевой группы`,
      matchBack: String.raw`Abgeschlossenheit + Assoz. + Neutral + Invers + Komm.`,
      hint: String.raw`Всегда явно проверяй принадлежность множеству ($\in G$)!`,
      tags: ['Algebra']
    },
    {
      id: 'ma-alg-02',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Баг из SLABYE_MESTA: порядок кванторов для нейтрального элемента vs обратного элемента`,
      back: String.raw`- **Нейтральный (ОДИН на всех!):** $\exists e \in G \;\forall a \in G:\; a \star e = a$ (и $e$ не имеет права зависеть от $a$!).
- **Обратный (КАЖДОМУ СВОЙ!):** $\forall a \in G \;\exists a^{-1} \in G:\; a \star a^{-1} = e$.
*Описка FSP:* писать $a \star e = a$, а НЕ $= 0$!`,
      matchFront: String.raw`Кванторы: нейтральный vs обратный`,
      matchBack: String.raw`Нейтральный: $\exists e\forall a$; обратный: $\forall a\exists a^{-1}$`,
      hint: String.raw`Один $e$ для всех $a$; для каждого $a$ свой $a^{-1}$.`,
      tags: ['Algebra', 'WeakSpot']
    },
    {
      id: 'ma-alg-03',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Полная индукция (` + '`Vollständige Induktion`' + String.raw`): 3 частых косяка в оформлении и неравенствах`,
      back: String.raw`1. Всегда писать три блока: ` + '`I.A.`' + String.raw` (база), ` + '`I.V.`' + String.raw` (предположение с $\sum$), ` + '`I.S.`' + String.raw` ($n \to n+1$, в начале написать ` + '`z.z.:`' + String.raw`).
2. **Неравенства ($2^n > n^2$):** нельзя объявлять $2n^2 > (n+1)^2$ «очевидным»! Доказывай в 2 строки: $2n^2 > n^2 + 2n + 1 \iff (n-1)^2 > 2$ (при $n \ge 5$).
3. **Матрицы ($B^n$):** умножение $B^{n+1} = B^n \cdot B$ по правилам матричного умножения (строка $\times$ столбец).`,
      matchFront: String.raw`Индукция $2n^2 > (n+1)^2$ при $n \ge 5$`,
      matchBack: String.raw`Доказать $(n-1)^2 > 2$, не объявлять очевидным`,
      hint: String.raw`Переноси всё влево и выделяй полный квадрат.`,
      tags: ['Induktion', 'WeakSpot']
    },
    {
      id: 'ma-alg-04',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Что нужно учитывать при доказательстве для всех (` + '`∀`' + String.raw`) и исключённых элементов в теле $(K, +, \cdot)$?`,
      back: String.raw`1. Доказывать **только в буквах**, никогда на числовых примерах (число годится только как контрпример!).
2. Помнить ` + '`0 ∈ ℕ₀`' + String.raw` vs ` + '`ℕ = {1, 2, ...}`' + String.raw`.
3. Для обратного по умножению в теле $(K\setminus\{0\}, \cdot)$: проверить, что $a^{-1} \in K\setminus\{0\}$ и не совпадает с исключённым элементом (например, для $(x \star y = x + y - xy)$ запрещён $1$, а не $0$!).`,
      matchFront: String.raw`Доказательство аксиом через числа vs буквы`,
      matchBack: String.raw`Только в буквах; числа — только для контрпримера`,
      hint: String.raw`Одно число никогда не доказывает $\forall a$.`,
      tags: ['Algebra', 'WeakSpot']
    },

    // ================= GRENZWERTE & STETIGKEIT =================
    {
      id: 'ma-gr-01',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Эталонный ` + '`e`' + String.raw`-предел: $\lim_{n\to\infty}\left(1 + \frac{a}{bn+c}\right)^{dn+k}$`,
      back: String.raw`Используем $\lim_{u\to\infty}\left(1 + \frac{a}{u}\right)^u = e^a$.
$$\lim_{n\to\infty}\left(1 + \frac{a}{bn+c}\right)^{\frac{bn+c}{1}\cdot\frac{dn+k}{bn+c}} = e^{a \cdot \lim_{n\to\infty}\frac{dn+k}{bn+c}} = e^{\frac{a\cdot d}{b}}$$`,
      matchFront: String.raw`$e$-предел $\lim (1 + \frac{a}{bn+c})^{dn+k}$`,
      matchBack: String.raw`$e^{a \cdot \frac{d}{b}}$ (не терять знаменатель!)`,
      hint: String.raw`Баг из SLABYE_MESTA: не теряй знаменатель $(bn+c)$ в показателе степени!`,
      tags: ['Grenzwerte', 'WeakSpot']
    },
    {
      id: 'ma-gr-02',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Когда правило Лопиталя (` + "`l'H`" + String.raw`) **РАЗРЕШЕНО**, а когда **СТРОГО ЗАПРЕЩЕНО**?`,
      back: String.raw`- **Разрешено ТОЛЬКО** при $\left[\frac{0}{0}\right]$ или $\left[\frac{\infty}{\infty}\right]$ (обязательно подписывай над ` + '`=`' + String.raw`!).
- **Сначала перевести в дробь:** $\infty \cdot 0$ (это неопределённость, НЕ ноль!), $\infty - \infty$, $1^\infty$.
- **ЗАПРЕЩЕНО:** при $\frac{\text{НЕ } 0}{0}$ (например $\frac{20}{0}$ — это сразу ` + '`Polstelle`' + String.raw`, асимптота $\pm\infty$)!
- **Оформление:** пиши $= \lim \dots$, НЕ пиши ` + '`lim = ...`' + String.raw` или ` + '`= ∞/∞`' + String.raw` в цепочке!`,
      matchFront: String.raw`Когда l'Hospital СТРОГО ЗАПРЕЩЁН?`,
      matchBack: String.raw`При $\frac{\text{НЕ }0}{0}$ (это сразу Polstelle!)`,
      hint: String.raw`$\infty \cdot 0$ — не 0, а неопределённость! Переводи в дробь.`,
      tags: ['Grenzwerte', 'WeakSpot', 'Trap']
    },
    {
      id: 'ma-gr-03',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как отличить ` + '`Polstelle`' + String.raw` от ` + '`hebbare Definitionslücke`' + String.raw` (устранимого разрыва)?`,
      back: String.raw`Пусть $x_0 \notin D_f$ (знаменатель $= 0$):
- Если после разложения $(x - x_0)$ **сокращается** и односторонние пределы равны **конечному** числу $c \in \mathbb{R}$ → **` + '`hebbare Lücke`' + String.raw`** («дырка» $L(x_0 \mid c)$).
- Если числитель при $x_0$ не равен $0$ (или остаётся $\frac{\text{не }0}{0}$) и предел $\pm\infty$ → **` + '`Polstelle`' + String.raw`** (вертикальная асимптота $x = x_0$).`,
      matchFront: String.raw`Polstelle vs hebbare Lücke`,
      matchBack: String.raw`Предел $\pm\infty$ → Polstelle; конечный $c \in \mathbb{R}$ → Lücke`,
      hint: String.raw`Проверяй, сокращается ли $(x - x_0)$ или нет.`,
      tags: ['Grenzwerte']
    },
    {
      id: 'ma-gr-04',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Критерий непрерывности (` + '`Stetigkeit`' + String.raw`) функции $f(x)$ в точке $x_0$ и поведение $\ln(ax)$ при $x \to 0^+$`,
      back: String.raw`- **Непрерывность (` + '`Stetigkeit`' + String.raw`):** обязательно выписывать тройное равенство:
  $$\lim_{x \stackrel{<}{\to} x_0} f(x) = \lim_{x \stackrel{>}{\to} x_0} f(x) = f(x_0) \in \mathbb{R}$$
- **Логарифмы (частый баг):** $\lim_{x \stackrel{>}{\to} 0} \ln(ax) = -\infty$ ($a > 0$), а $\ln(1) = 0$.`,
      matchFront: String.raw`Тройное равенство Stetigkeit в $x_0$`,
      matchBack: String.raw`$\lim^- f(x) = \lim^+ f(x) = f(x_0)$`,
      hint: String.raw`Оба односторонних предела существуют, равны друг другу и значению функции.`,
      tags: ['Grenzwerte', 'WeakSpot']
    },

    // ================= DIFFERENTIALRECHNUNG & KD =================
    {
      id: 'ma-dif-01',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Правила дифференцирования: ` + '`Produktregel`' + String.raw`, ` + '`Quotientenregel`' + String.raw`, ` + '`Kettenregel`' + String.raw` + пример $\ln(ax)$`,
      back: String.raw`- $(u\cdot v)' = u'v + uv'$
- $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$
- $\bigl(g(h(x))\bigr)' = g'(h(x))\cdot \mathbf{h'(x)}$
- Пример: $\bigl(\ln(ax)\bigr)' = \dfrac{1}{ax}\cdot a = \dfrac{1}{x}$; $\quad \bigl(a^x\bigr)' = a^x \ln a$.`,
      matchFront: String.raw`Производная $\ln(ax)$ по Kettenregel`,
      matchBack: String.raw`$\frac{1}{ax}\cdot a = \frac{1}{x}$`,
      hint: String.raw`Не забывай умножать на внутреннюю производную $h'(x)$!`,
      tags: ['Differentialrechnung']
    },
    {
      id: 'ma-dif-02',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: true,
      front: String.raw`8-шаговый конвейер ` + '`Kurvendiskussion`' + String.raw` на FSP (в точном порядке + где теряют баллы)`,
      back: String.raw`1. **$D_f$** (строго ДО сокращений!).
2. **` + '`N.S.`' + String.raw`** ($f(x) = 0$, проверь $x \in D_f$, пиши «da $e^{-x} > 0\;\forall x$»).
3. **` + '`Symmetrie`' + String.raw`** ($f(-x) = \pm f(x)$ только при симметричном $D_f$).
4. **` + '`Grenzwerte & Asymptoten`' + String.raw`** (подпиши ` + '`waagrechte: y = ...`' + String.raw`, ` + '`senkrechte: x = ...`' + String.raw`).
5. **` + '`Monotonie & Extrema`' + String.raw`** ($f' = 0$ + ` + '`VZT`' + String.raw`; не объединяй через $\cup$ через разрыв!).
6. **` + '`Krümmung & Wendepunkte`' + String.raw`** ($f'' = 0$ + ` + '`VZT`' + String.raw`: ` + '`links-/rechtsgekrümmt`' + String.raw`).
7. **` + '`Tangente`' + String.raw`** в точке касания $P(x_0 \mid f(x_0))$.
8. **` + '`Graph`' + String.raw`**.`,
      matchFront: String.raw`Запрет при записи интервалов монотонности`,
      matchBack: String.raw`Нельзя объединять через $\cup$ через точку разрыва!`,
      hint: String.raw`Пиши «smz in $]-\infty;0[$ und in $]0;\infty[$».`,
      tags: ['Differentialrechnung', 'WeakSpot']
    },
    {
      id: 'ma-dif-03',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Выпуклость (` + '`Krümmung`' + String.raw`): какой знак $f''(x)$ даёт ` + '`linksgekrümmt`' + String.raw`, а какой ` + '`rechtsgekrümmt`' + String.raw`?`,
      back: String.raw`- $f''(x) > 0 \implies$ **` + '`linksgekrümmt`' + String.raw`** ($\cup$, улыбка — едешь по графику и поворачиваешь налево).
- $f''(x) < 0 \implies$ **` + '`rechtsgekrümmt`' + String.raw`** ($\cap$, холм — поворачиваешь направо).
- Смена знака $f''$ в $x_0 \implies$ ` + '`Wendepunkt`' + String.raw` $W$ (а если ещё $f'(x_0) = 0 \implies$ ` + '`Terrassenpunkt`' + String.raw`).`,
      matchFront: String.raw`$f''(x) > 0$ vs $f''(x) < 0$`,
      matchBack: String.raw`$> 0$: linksgekrümmt ($\cup$); $< 0$: rechtsgekrümmt ($\cap$)`,
      hint: String.raw`В минимуме (ямка $\cup$) вторая производная положительна → linksgekrümmt.`,
      tags: ['Differentialrechnung', 'WeakSpot']
    },
    {
      id: 'ma-dif-04',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Уравнение касательной (` + '`Tangente`' + String.raw` / ` + '`Wendetangente`' + String.raw`) в точке $x_0$ и частая ловушка с параметром`,
      back: String.raw`$$y = f'(x_0)(x - x_0) + f(x_0) \quad \Longleftrightarrow \quad m = f'(x_0),\;\; t = f(x_0) - m x_0$$
**Ловушка:** подставляй **точку касания** $(x_0 \mid f(x_0))$ (например $W$), а не $H$! И не округляй $e^{-4}$ раньше времени — до последнего пиши точно ($6e^{-4}$)!`,
      matchFront: String.raw`Уравнение касательной в $x_0$`,
      matchBack: String.raw`$y = f'(x_0)(x - x_0) + f(x_0)$`,
      hint: String.raw`Наклон = $f'(x_0)$, точка на кривой = $(x_0 \mid f(x_0))$.`,
      tags: ['Differentialrechnung', 'WeakSpot']
    },
    {
      id: 'ma-dif-05',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Проверка дифференцируемости кусочной функции на шве (` + '`Nahtstelle`' + String.raw` $x_N$)`,
      back: String.raw`1. **Сначала проверяем ` + '`Stetigkeit`' + String.raw`:** $\lim^- g(x) = \lim^+ g(x) = g(x_N)$. *(Если нет — сразу не дифференцируема!)*
2. **Затем пределы производных** $\lim_{x \stackrel{<}{\to} x_N} g_2'(x) \stackrel{?}{=} \lim_{x \stackrel{>}{\to} x_N} g_1'(x)$. Если конечны и равны → дифференцируема (` + '`kein Knick`' + String.raw`).`,
      matchFront: String.raw`Дифференцируемость на Nahtstelle $x_N$`,
      matchBack: String.raw`Stetigkeit в $x_N$, затем $\lim^- g'(x) = \lim^+ g'(x)$`,
      hint: String.raw`Без непрерывности о производной на шве даже не говорим.`,
      tags: ['Differentialrechnung']
    },
    {
      id: 'ma-dif-06',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Метод Ньютона (` + '`Newton-Verfahren`' + String.raw`) для приближённого решения $f(x) = 0$`,
      back: String.raw`$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$
(Повторяем шаги от стартового $x_0$ до нужной точности; нужно, чтобы $f'(x_n) \neq 0$.)`,
      matchFront: String.raw`Формула Newton-Verfahren`,
      matchBack: String.raw`$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$`,
      hint: String.raw`Минус отношение функции к её производной.`,
      tags: ['Differentialrechnung']
    },

    // ================= INTEGRAL & ANALYTISCHE GEOMETRIE =================
    {
      id: 'ma-int-01',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Ключевые первообразные (` + '`Stammfunktionen`' + String.raw`) и линейная подстановка $F(ax + b)$`,
      back: String.raw`- $\int x^n\,dx = \frac{x^{n+1}}{n+1}$ ($n \neq -1$), в т.ч. $\int \frac{1}{x^2}\,dx = -\frac{1}{x}$
- $\int \frac{1}{x}\,dx = \ln|x|$
- $\int e^{ax+b}\,dx = \frac{1}{a} e^{ax+b}$
- **Линейная подстановка:** $\int f(ax+b)\,dx = \mathbf{\frac{1}{a}} F(ax+b) + C$.`,
      matchFront: String.raw`$\int f(ax+b)\,dx$ (линейная замена)`,
      matchBack: String.raw`$\frac{1}{a} F(ax+b) + C$`,
      hint: String.raw`При интегрировании на $a$ ДЕЛИМ, а не умножаем.`,
      tags: ['Integralrechnung']
    },
    {
      id: 'ma-int-02',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Интегрирование по частям (` + '`partielle Integration`' + String.raw`) и логарифмическое правило $\int \frac{f'(x)}{f(x)}dx$`,
      back: String.raw`- **Partielle Integration** (обратная ` + '`Produktregel`' + String.raw`):
  $$\int u'(x)\cdot v(x)\,dx = \bigl[u(x)\cdot v(x)\bigr] - \int u(x)\cdot v'(x)\,dx$$
  *(При $\int x^n e^x dx$ бери $v = x^n$, при $\int x^n \ln x\,dx$ бери $v = \ln x$!)*
- **Логарифмическое правило:**
  $$\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C$$`,
      matchFront: String.raw`$\int \frac{f'(x)}{f(x)}\,dx$`,
      matchBack: String.raw`$\ln|f(x)| + C$`,
      hint: String.raw`Если в числителе (с точностью до константы) стоит производная знаменателя — это сразу $\ln$!`,
      tags: ['Integralrechnung']
    },
    {
      id: 'ma-int-03',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Площадь между двумя графиками $f(x)$ и $g(x)$ и объём тела вращения (` + '`Rotationskörper`' + String.raw`) вокруг оси $x$`,
      back: String.raw`- **Площадь между $f$ и $g$:** сначала найди точки пересечения $f(x) = g(x)$, чтобы разбить на интервалы без смены знака:
  $$A = \sum \left|\int_{x_i}^{x_{i+1}} (f(x) - g(x))\,dx\right|$$
- **Объём тела вращения вокруг $x$-оси (стр. 14–15 ` + '`Integralrechnung`' + String.raw`):**
  $$V = \pi \int_a^b \bigl(f(x)\bigr)^2\,dx$$`,
      matchFront: String.raw`Объём тела вращения вокруг оси $x$`,
      matchBack: String.raw`$V = \pi \int_a^b (f(x))^2\,dx$`,
      hint: String.raw`НЕ забывай $\pi$ перед интегралом и квадрат $(f(x))^2$!`,
      trap: String.raw`Внимание: если площадь пересекает ось $x$ (или $f$ и $g$ пересекаются), нельзя брать один общий интеграл без модуля — положительная и отрицательная части взаимно уничтожатся!`,
      tags: ['Integralrechnung', 'WeakSpot']
    },
    {
      id: 'ma-geo-01',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: false,
      weakSpot: true,
      front: String.raw`Скалярное произведение (` + '`Skalarprodukt`' + String.raw`), ортогональность и угол между двумя векторами / прямыми`,
      back: String.raw`$$\vec{a} \cdot \vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\vec{a}|\cdot|\vec{b}|\cdot\cos\varphi$$
- **Ортогональность ($\vec{a} \perp \vec{b}$):** $\vec{a}\cdot\vec{b} = 0$.
- **Угол между прямыми** (направляющие $\vec{u}, \vec{v}$):
  $$\cos\varphi = \frac{|\vec{u}\cdot\vec{v}|}{|\vec{u}|\cdot|\vec{v}|} \quad (0^\circ \le \varphi \le 90^\circ)$$`,
      matchFront: String.raw`Угол между прямыми ($\vec{u}, \vec{v}$)`,
      matchBack: String.raw`$\cos\varphi = \frac{|\vec{u}\cdot\vec{v}|}{|\vec{u}||\vec{v}|}$`,
      hint: String.raw`Модуль в числителе гарантирует острый угол $\le 90^\circ$.`,
      tags: ['Geometrie']
    },
    {
      id: 'ma-geo-02',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Векторное произведение (` + '`Kreuzprodukt`' + String.raw` $\vec{a}\times\vec{b}$) и 3 его главных применения в 3D`,
      back: String.raw`$$\vec{a}\times\vec{b} = \begin{pmatrix}a_2 b_3 - a_3 b_2 \\ a_3 b_1 - a_1 b_3 \\ a_1 b_2 - a_2 b_1\end{pmatrix}$$
1. Находит **нормаль $\vec{n}$** плоскости по двум направляющим $\vec{u}, \vec{v}$.
2. Площадь параллелограмма: $A_{\text{Par}} = |\vec{a}\times\vec{b}|$; треугольника: $A_\Delta = \frac{1}{2}|\vec{a}\times\vec{b}|$.
3. Объём параллелепипеда (` + '`Spatprodukt`' + String.raw`): $V = |(\vec{a}\times\vec{b})\cdot\vec{c}|$.`,
      matchFront: String.raw`Площадь треугольника $\Delta ABC$ через векторы`,
      matchBack: String.raw`$\frac{1}{2}|\overrightarrow{AB} \times \overrightarrow{AC}|$`,
      hint: String.raw`Сначала найди нормальный вектор, затем половину его длины.`,
      tags: ['Geometrie']
    },
    {
      id: 'ma-geo-03',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Уравнения плоскости, угол «прямая–плоскость» (` + '`sin`' + String.raw`!) и расстояние от точки до плоскости (` + '`HNF`' + String.raw`)`,
      back: String.raw`- **Координатная форма (` + '`Koordinatenform`' + String.raw`):** $n_1 x_1 + n_2 x_2 + n_3 x_3 = d$ (где $\vec{n}$ — нормаль).
- **Угол прямая ($\vec{u}$) — плоскость ($\vec{n}$):** **$\sin\alpha$**, а не $\cos$!
  $$\sin\alpha = \frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}|\cdot|\vec{n}|}$$
- **Расстояние от точки $P$ до плоскости $E$ (` + '`HNF`' + String.raw`):**
  $$d(P; E) = \frac{|n_1 p_1 + n_2 p_2 + n_3 p_3 - d|}{|\vec{n}|}$$`,
      matchFront: String.raw`Угол между прямой ($\vec{u}$) и плоскостью ($\vec{n}$)`,
      matchBack: String.raw`$\sin\alpha = \frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}||\vec{n}|}$ (именно SIN!)`,
      hint: String.raw`Нормаль перпендикулярна плоскости, поэтому $90^\circ - \varphi$ меняет $\cos$ на $\sin$.`,
      tags: ['Geometrie', 'Trap']
    },
    {
      id: 'ma-alg-05',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Свойства поля/тела (` + '`Körper`' + String.raw` $(K, +, \cdot)$): сколько аксиом нужно проверить?`,
      back: String.raw`1. $(K, +)$ — абелева группа с нейтральным элементом $0$.
2. $(K\setminus\{0\}, \cdot)$ — абелева группа с нейтральным элементом $1$.
3. **Дистрибутивность (` + '`Distributivgesetz`' + String.raw`):** $a\cdot(b+c) = a\cdot b + a\cdot c$.`,
      matchFront: String.raw`Определение тела (Körper) $(K, +, \cdot)$`,
      matchBack: String.raw`$(K,+)$ и $(K\setminus\{0\},\cdot)$ абел. группы + дистрибутивность`,
      hint: String.raw`Важно проверять закрытость $(K\setminus\{0\})$!`,
      tags: ['Algebra']
    },
    {
      id: 'ma-alg-06',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Матрицы и СЛАУ (` + '`LGS & Gauß-Algorithmus`' + String.raw`): когда система имеет 0, 1 или $\infty$ решений?`,
      back: String.raw`Приводим расширенную матрицу $(A \mid \vec{b})$ к ступенчатому виду:
- Есть строка $(0\;\;0\;\;0 \mid c)$ с $c \neq 0$ → **нет решений** ($L = \emptyset$).
- Ранг $r = n$ (числу переменных) → **ровно 1 решение**.
- Ранг $r < n$ (есть строка $(0\;\;0\;\;0 \mid 0)$) → **$\infty$ решений** (вводим $n - r$ параметров $t, s \in \mathbb{R}$).`,
      matchFront: String.raw`СЛАУ: строка $(0\;0\;0 \mid 5)$ vs $(0\;0\;0 \mid 0)$`,
      matchBack: String.raw`$(0\mid 5) \Rightarrow L=\emptyset$; $(0\mid 0) \Rightarrow \infty$ решений`,
      hint: String.raw`Противоречие $0 = 5$ означает пустое множество решений.`,
      tags: ['Algebra', 'LGS']
    },
    {
      id: 'ma-alg-07',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Определитель $2\times 2$ и обратная матрица $A^{-1}$ (критерий обратимости)`,
      back: String.raw`Матрица $A$ обратима $\iff \det(A) \neq 0$:
$$A = \begin{pmatrix}a & b \\ c & d\end{pmatrix} \implies \det A = ad - bc, \qquad A^{-1} = \frac{1}{ad - bc}\begin{pmatrix}d & -b \\ -c & a\end{pmatrix}$$`,
      matchFront: String.raw`Обратная матрица $2\times 2$`,
      matchBack: String.raw`$\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ ($\det A \neq 0$)`,
      hint: String.raw`Главную диагональ меняем местами, побочной меняем знаки.`,
      tags: ['Algebra', 'Matrizen']
    },
    {
      id: 'ma-gr-05',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Критерий сходимости последовательности (` + '`Monotoniekriterium`' + String.raw`) для рекурсивных $a_{n+1} = f(a_n)$`,
      back: String.raw`1. Показать **ограниченность** (` + '`Beschränktheit`' + String.raw`, часто по индукции: $a_n \le M$ или $a_n \ge m$).
2. Показать **монотонность** ($a_{n+1} - a_n \ge 0$ или $\le 0$).
3. Любая монотонная и ограниченная последовательность **сходится** к $g \in \mathbb{R}$, и тогда $g = f(g)$!`,
      matchFront: String.raw`Рекурсивная последовательность $a_{n+1} = f(a_n)$`,
      matchBack: String.raw`Монотонность + ограниченность $\Rightarrow g = f(g)$`,
      hint: String.raw`Не забудь проверить, какой из корней $g = f(g)$ подходит по знаку/границам!`,
      tags: ['Folgen']
    },
    {
      id: 'ma-gr-06',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Иерархия роста при $x \to +\infty$ (что побеждает в дробях?)`,
      back: String.raw`$$\ln x \;\ll\; x^p \; (p > 0) \;\ll\; a^x \; (a > 1) \;\ll\; x! \;\ll\; x^x$$
Поэтому $\lim_{x\to\infty}\frac{\ln x}{x^2} = 0$, $\lim_{x\to\infty}\frac{x^{100}}{e^x} = 0$ (на FSP обосновывай через Лопиталя!).`,
      matchFront: String.raw`Иерархия роста: $\ln x$, $x^p$, $e^x$`,
      matchBack: String.raw`$\ln x \ll x^p \ll e^x$ при $x \to +\infty$`,
      hint: String.raw`Экспонента $e^x$ перебивает любую степень $x^p$.`,
      tags: ['Grenzwerte']
    },
    {
      id: 'ma-gr-07',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Ловушка при вынесении из-под корня в пределе при $x \to -\infty$: $\sqrt{x^2 + 3x}$`,
      back: String.raw`$$\sqrt{x^2} = |x| = \begin{cases} +x, & x \to +\infty \\ \mathbf{-x}, & x \to -\infty \end{cases}$$
При $x \to -\infty$ выноси из корня **$-x$**, а не $+x$!`,
      matchFront: String.raw`Вынесение $\sqrt{x^2}$ при $x \to -\infty$`,
      matchBack: String.raw`$\sqrt{x^2} = |x| = -x$ (минус!)`,
      hint: String.raw`Корень всегда неотрицательный, а $x < 0$, значит $|x| = -x > 0$.`,
      tags: ['Grenzwerte', 'Trap']
    },
    {
      id: 'ma-dif-07',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Наклонная асимптота (` + '`schräge Asymptote`' + String.raw` $y = mx + t$) рациональной функции`,
      back: String.raw`Если степень числителя ровно на $1$ больше степени знаменателя: делаем **деление многочленов** (` + '`Polynomdivision`' + String.raw`):
$$f(x) = mx + t + \frac{R(x)}{Q(x)}, \quad \lim_{x\to\pm\infty}\frac{R(x)}{Q(x)} = 0 \implies \text{Asymptote: } y = mx + t$$`,
      matchFront: String.raw`Как найти schräge Asymptote?`,
      matchBack: String.raw`Polynomdivision (если ст. числ. = ст. знам. + 1)`,
      hint: String.raw`Остаток дроби стремится к нулю на $\pm\infty$.`,
      tags: ['Differentialrechnung']
    },
    {
      id: 'ma-dif-08',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Правило смены знаков для ` + '`Hochpunkt`' + String.raw`, ` + '`Tiefpunkt`' + String.raw` и ` + '`Terrassenpunkt`' + String.raw` в ` + '`VZT`' + String.raw` для $f'(x)$`,
      back: String.raw`- $f'(x_0) = 0$ и знак $f'$ меняется:
  - **$+\to -$:** ` + '`Hochpunkt`' + String.raw` ($H$)
  - **$-\to +$:** ` + '`Tiefpunkt`' + String.raw` ($T$)
  - **$+\to +$ или $-\to -$:** ` + '`Terrassenpunkt`' + String.raw` (точка перегиба с горизонтальной касательной!).`,
      matchFront: String.raw`Смена знака $f'$: $+\to +$ или $-\to -$`,
      matchBack: String.raw`Terrassenpunkt (горизонтальный перегиб)`,
      hint: String.raw`В ` + '`VZT`' + String.raw` обязательно ставь пунктир на границах $D_f$!`,
      tags: ['Differentialrechnung']
    },
    {
      id: 'ma-dif-09',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как доказать существование ровно одного корня на $[a; b]$ (` + '`Zwischenwertsatz`' + String.raw` + монотонность)?`,
      back: String.raw`1. $f$ **непрерывна** на $[a; b]$.
2. На концах разные знаки: $f(a) \cdot f(b) < 0$ → по теореме о промежуточном значении (` + '`ZWS`' + String.raw`) есть хотя бы 1 корень.
3. Если $f$ **строго монотонна** ($f' > 0$ или $f' < 0$ на $]a; b[$) → корень **единственный**.`,
      matchFront: String.raw`Доказать наличие корня на $[a;b]$ (ZWS)`,
      matchBack: String.raw`Непрерывность + $f(a)\cdot f(b) < 0$ (+ монотонность для единств.)`,
      hint: String.raw`Три условия: Stetigkeit, смена знака, строгая монотонность.`,
      tags: ['Differentialrechnung']
    },
    {
      id: 'ma-int-04',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Несобственный интеграл (` + '`uneigentliches Integral`' + String.raw`) на бесконечном интервале $[a; +\infty[$`,
      back: String.raw`Записывается строго через **предел**:
$$\int_a^{+\infty} f(x)\,dx := \lim_{b \to +\infty} \int_a^b f(x)\,dx = \lim_{b\to+\infty}\bigl[F(b) - F(a)\bigr]$$
Если предел конечен → интеграл сходится (` + '`konvergent`' + String.raw`); иначе расходится (` + '`divergent`' + String.raw`).`,
      matchFront: String.raw`Запись несобственного интеграла до $+\infty$`,
      matchBack: String.raw`$\lim_{b\to+\infty} \int_a^b f(x)\,dx$`,
      hint: String.raw`На FSP нельзя подставлять $\infty$ прямо в квадратные скобки без ` + '`lim`' + String.raw`!`,
      tags: ['Integralrechnung']
    },
    {
      id: 'ma-int-05',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Связь между $f(x)$ и интегральной функцией $I_a(x) = \int_a^x f(t)\,dt$ (` + '`Integralfunktion`' + String.raw`)`,
      back: String.raw`1. $I_a(a) = 0$ (всегда имеет нуль в точке $a$).
2. $I_a'(x) = f(x)$ и $I_a''(x) = f'(x)$!
   - Нули $f(x)$ (со сменой знака) = **экстремумы** $I_a(x)$.
   - Экстремумы $f(x)$ = **точки перегиба** $I_a(x)$.`,
      matchFront: String.raw`Производная функции $I_a(x) = \int_a^x f(t)\,dt$`,
      matchBack: String.raw`$I_a'(x) = f(x)$ и $I_a(a) = 0$`,
      hint: String.raw`Основная теорема анализа (Hauptsatz).`,
      tags: ['Integralrechnung']
    },
    {
      id: 'ma-geo-04',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Взаимное расположение двух прямых $g, h$ в $\mathbb{R}^3$: 4 случая и быстрый алгоритм проверки`,
      back: String.raw`1. Проверь **коллинеарность** направляющих векторов ($\vec{u} = k\cdot\vec{v}$?):
   - **ДА:** подставь опорную точку $g$ в $h$: лежит → **` + '`identisch`' + String.raw`**; не лежит → **` + '`echt parallel`' + String.raw`**.
   - **НЕТ:** приравняй $g(r) = h(s)$ (система 3 уравнений, 2 неизвестных): есть решение → **` + '`schneiden sich`' + String.raw`**; нет → **` + '`windschief`' + String.raw`** (скрещиваются).`,
      matchFront: String.raw`Прямые в 3D: неколлинеарны и система несовместна`,
      matchBack: String.raw`windschief (скрещиваются)`,
      hint: String.raw`Сначала проверяй векторы на кратность $\vec{u} = k\vec{v}$.`,
      tags: ['Geometrie']
    },
    {
      id: 'ma-geo-05',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Расстояние между скрещивающимися прямыми (` + '`windschiefe Geraden`' + String.raw` $g(\vec{p}, \vec{u})$ и $h(\vec{q}, \vec{v})$)`,
      back: String.raw`Нормаль, перпендикулярная обеим прямым: $\vec{n} = \vec{u} \times \vec{v}$.
$$d(g; h) = \frac{|(\vec{q} - \vec{p})\cdot \vec{n}|}{|\vec{n}|} = \frac{|(\vec{q} - \vec{p})\cdot (\vec{u}\times\vec{v})|}{|\vec{u}\times\vec{v}|}$$`,
      matchFront: String.raw`Расстояние между скрещивающимися прямыми`,
      matchBack: String.raw`$\frac{|(\vec{q}-\vec{p})\cdot(\vec{u}\times\vec{v})|}{|\vec{u}\times\vec{v}|}$`,
      hint: String.raw`Проекция вектора $\vec{q}-\vec{p}$ на общую нормаль $\vec{u}\times\vec{v}$.`,
      tags: ['Geometrie']
    },
    {
      id: 'ma-geo-06',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как найти точку пересечения прямой $g: \vec{x} = \vec{p} + t\vec{u}$ и плоскости $E: n_1 x_1 + n_2 x_2 + n_3 x_3 = d$ (` + '`Durchstoßpunkt`' + String.raw`)?`,
      back: String.raw`1. Подставить координаты $x_1(t), x_2(t), x_3(t)$ прямой прямо в уравнение плоскости $E$.
2. Решить линейное уравнение относительно $t$.
3. Подставить найденное $t$ обратно в $g$, чтобы получить координаты точки $S$!`,
      matchFront: String.raw`Durchstoßpunkt (прямая $\cap$ плоскость)`,
      matchBack: String.raw`Подставить $\vec{x}(t)$ прямой в $E$, найти $t$, затем $\vec{x}(t)$`,
      hint: String.raw`Занимает 3 строчки, если плоскость дана в ` + '`Koordinatenform`' + String.raw`.`,
      tags: ['Geometrie', 'Trigger']
    },
    {
      id: 'ma-geo-07',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Семейство плоскостей (` + '`Ebenenschar`' + String.raw` $E_a$): как найти общую прямую пересечения (` + '`Trägergerade`' + String.raw`) или точку, общую для всех $a$?`,
      back: String.raw`Сгруппируй уравнение $E_a$ по параметру $a$:
$$(\text{выражение}_1) + a \cdot (\text{выражение}_2) = 0$$
Чтобы равенство выполнялось при **любом** $a \in \mathbb{R}$, оба выражения должны быть равны $0$: решаем систему из 2 плоскостей $\implies$ получаем общую прямую!`,
      matchFront: String.raw`Общая прямая для Ebenenschar $E_a$`,
      matchBack: String.raw`Вынести $a$ и приравнять оба выражения к $0$`,
      hint: String.raw`$A + a\cdot B = 0 \;\forall a \iff A = 0 \wedge B = 0$.`,
      tags: ['Geometrie']
    },
    {
      id: 'ma-rel-01',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`4 свойства отношения $R \subseteq A \times A$ (точные определения с кванторами)`,
      back: String.raw`- **reflexiv:** $\forall x \in A:\; (x; x) \in R$
- **symmetrisch:** $\forall x, y \in A:\; (x; y) \in R \Rightarrow (y; x) \in R$
- **antisymmetrisch:** $\forall x, y \in A:\; (x; y) \in R \wedge (y; x) \in R \Rightarrow x = y$
- **transitiv:** $\forall x, y, z \in A:\; (x; y) \in R \wedge (y; z) \in R \Rightarrow (x; z) \in R$`,
      matchFront: String.raw`4 свойства отношения $R \subseteq A\times A$`,
      matchBack: String.raw`reflexiv, symmetrisch, antisymmetrisch, transitiv`,
      hint: String.raw`В антисимметрии из $(x;y)\in R$ и $(y;x)\in R$ следует $x=y$.`,
      tags: ['Relationen']
    },
    {
      id: 'ma-rel-02',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Чем отличается ` + '`Äquivalenzrelation`' + String.raw` от ` + '`Ordnungsrelation`' + String.raw`, и почему ` + '`antisymmetrisch ≠ nicht symmetrisch`' + String.raw`?`,
      back: String.raw`- **Äquivalenzrelation:** ` + '`reflexiv + symmetrisch + transitiv`' + String.raw` (разбивает $A$ на классы эквивалентности $[a]$).
- **Ordnungsrelation:** ` + '`reflexiv + antisymmetrisch + transitiv`' + String.raw` (порядок, как $\le$).
- **Ловушка:** равенство ` + '`=`' + String.raw` одновременно и симметрично, и антисимметрично; бывают отношения без обоих свойств.`,
      matchFront: String.raw`Äquivalenz- vs Ordnungsrelation`,
      matchBack: String.raw`Äquiv.: sym; Ordnung: antisym (оба + ref + trans)`,
      hint: String.raw`Оба требуют рефлексивности и транзитивности, различаются только симметрия/антисимметрия.`,
      tags: ['Relationen']
    },
    {
      id: 'ma-rel-03',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Свойства функции $f: A \to B$: ` + '`injektiv`' + String.raw`, ` + '`surjektiv`' + String.raw`, ` + '`bijektiv`' + String.raw` (формулы + тест прямой)`,
      back: String.raw`- **injektiv:** $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$ *(горизонтальная прямая пересекает график $\le 1$ раза)*.
- **surjektiv:** $f(A) = B$, т.е. $\forall y \in B\;\exists x \in A:\; f(x) = y$ *(пересекает $\ge 1$ раза для всех $y \in B$)*.
- **bijektiv:** ` + '`injektiv ∧ surjektiv`' + String.raw` ($\iff$ существует $f^{-1}: B \to A$).`,
      matchFront: String.raw`injektiv / surjektiv / bijektiv`,
      matchBack: String.raw`inj: $\le 1$ прообраз; surj: $\ge 1$; bij: ровно $1$`,
      hint: String.raw`Смена области $A$ или $B$ меняет ответ при той же формуле $f(x)$!`,
      tags: ['Relationen', 'Funktionen']
    },
    {
      id: 'ma-rel-04',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как на FSP доказывать «ДА» и опровергать «НЕТ» для $\forall$, ` + '`injektiv`' + String.raw` и ` + '`surjektiv`' + String.raw`?`,
      back: String.raw`- **«ДА» ($\forall$):** доказывать **ТОЛЬКО в буквах** (никогда на числах!).
- **«НЕТ» ($\forall$):** достаточно **1 конкретного контрпримера** строго из заданного множества $A$ (или $B$ для ` + '`surjektiv`' + String.raw`).
- Для ` + '`nicht surjektiv`' + String.raw`: указать $y_0 \in B$ и показать, что $\nexists x \in A: f(x) = y_0$.`,
      matchFront: String.raw`Доказать vs опровергнуть свойство с $\forall$`,
      matchBack: String.raw`ДА: только в буквах; НЕТ: 1 контрпример из множества`,
      hint: String.raw`Не забудь проверять $0 \in \mathbb{N}_0$, но $0 \notin \mathbb{N}$ и $\mathbb{R}^+ = (0; \infty)$!`,
      tags: ['Relationen', 'Trigger']
    },
    {
      id: 'ma-rel-05',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Баг FSP при проверке ` + '`Symmetrie / Antisymmetrie`' + String.raw`: как правильно подставить пару $(y; x) \in R$?`,
      back: String.raw`Менять $x \leftrightarrow y$ **во всей формуле целиком** (и слева, и справа!), думая о паре как о слотах ` + '`(ПЕРВОЕ; ВТОРОЕ)`' + String.raw`:
- Для $x \cdot y = x \cdot x$:
  - $(x; y) \in R \iff x \cdot y = x \cdot x$
  - $(y; x) \in R \iff y \cdot x = \mathbf{y \cdot y}$ *(НЕ $y\cdot x = x\cdot x$!)*`,
      matchFront: String.raw`Проверка $(y; x) \in R$ (слоты пары)`,
      matchBack: String.raw`Менять $x \leftrightarrow y$ во ВСЕЙ формуле, слева и справа`,
      hint: String.raw`Думай о формуле как о «ПЕРВОЕ · ВТОРОЕ = ПЕРВОЕ · ПЕРВОЕ».`,
      tags: ['Relationen', 'Trap']
    },
    {
      id: 'ma-rel-06',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Баг FSP: ученик видит $x \cdot y = x^2$ на $\mathbb{N}_0$ и сокращает на $x$ (` + '`| : x`' + String.raw`) $\Rightarrow y = x$. В чём провал?`,
      back: String.raw`На переменную $x$ **НЕЛЬЗЯ делить**, если $0$ входит в множество ($0 \in \mathbb{N}_0$)!
- Правильно перенести и вынести за скобки:
  $$x \cdot y = x^2 \iff x(y - x) = 0 \iff x = 0 \;\vee\; y = x$$
  Так для $x = 0$ подходят **все** $y \in \mathbb{N}_0$ (значит это и не функция)!`,
      matchFront: String.raw`Запрет деления $| : x$ при $x \cdot y = x^2$`,
      matchBack: String.raw`Вынести за скобки: $x(y-x)=0 \Leftrightarrow x=0 \lor y=x$`,
      hint: String.raw`Проверяй $0 \in \mathbb{N}_0$ и сравнивай $x^2 = y^2$ без деления!`,
      tags: ['Relationen', 'Trap']
    },
    {
      id: 'ma-int-06',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Формула ` + '`Partielle Integration`' + String.raw` и железное правило выбора $u(x)$`,
      back: String.raw`$$\int u(x)\cdot v'(x)\,dx = u(x)\cdot v(x) - \int u'(x)\cdot v(x)\,dx$$
- Если есть **$\ln x$** → **ВСЕГДА $u(x) = \ln x$** (даже в $\int 1\cdot \ln x\,dx$).
- Если $\ln x$ нет → **$u(x) =$ полином** ($x, x^2$), а $v'(x) = e^{kx}, \sin(kx), \cos(kx)$.`,
      matchFront: String.raw`Partielle Integration: выбор $u(x)$`,
      matchBack: String.raw`Сначала $\ln x$, иначе полином ($u v - \int u' v\,dx$)`,
      hint: String.raw`Во второй интеграл подставляй $v$, а не $v'$, и умножай $u'\cdot v$!`,
      tags: ['Integral']
    },
    {
      id: 'ma-int-07',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Метод решения ДУ 1-го порядка разделением переменных (` + '`DGL durch Variablentrennung`' + String.raw`)`,
      back: String.raw`Для $y' = f(x)\cdot g(y)$ при $g(y) \neq 0$:
$$\frac{dy}{dx} = f(x)\cdot g(y) \implies \int \frac{1}{g(y)}\,dy = \int f(x)\,dx + C$$
Затем вырази $y(x)$ и найди $C$ из начального условия $y(x_0) = y_0$.`,
      matchFront: String.raw`DGL durch Variablentrennung`,
      matchBack: String.raw`$\int \frac{dy}{g(y)} = \int f(x)\,dx + C$`,
      hint: String.raw`Замени $y'$ на $\frac{dy}{dx}$ и разнеси $y$ налево, $x$ направо.`,
      tags: ['Integral', 'DGL']
    },
    {
      id: 'ma-int-08',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Баг FSP: $\int x^{-n}\,dx$ (отрицательная степень в знаменателе $\frac{1}{x^n}$) и запрет $\int f\cdot g$`,
      back: String.raw`1. **Никогда** не интегрируй произведение по множителям ($\int f\cdot g \neq F\cdot G$): разбивай дробь почленно ($\frac{x^2+2}{x^4} = x^{-2} + 2x^{-4}$).
2. При интегрировании $x^{-n}$ показатель растёт на $+1$ → степень в знаменателе **уменьшается** и выходит **минус**:
$$\int x^{-2}\,dx = -\frac{1}{x} + C, \qquad \int 2x^{-4}\,dx = -\frac{2}{3x^3} + C$$`,
      matchFront: String.raw`Первообразная $x^{-2}$ и $2x^{-4}$`,
      matchBack: String.raw`$-\frac{1}{x}$ и $-\frac{2}{3x^3}$ (степень падает + минус)`,
      hint: String.raw`Помни: $-4 + 1 = -3$, не $-5$ и не $+3$!`,
      tags: ['Integral', 'Trap']
    },
    {
      id: 'ma-int-09',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Баг FSP в ` + '`Substitution`' + String.raw`: почему нельзя выносить $e^t$ за знак интеграла $\int \dots\,dt$ и заменять $x$ на $\sqrt{t}$ в $\int x e^{x^2}\,dx$?`,
      back: String.raw`- За знак $\int \dots\,dt$ можно выносить **ТОЛЬКО константы**, но никогда переменную $t$ или $e^t$!
- Оставь $x$ перед $e^t$, чтобы он **сократился** с $\frac{dt}{2x}$:
$$\int x e^{x^2}\,dx = \int x e^t \frac{dt}{2x} = \frac{1}{2}\int e^t\,dt = \frac{1}{2}e^{x^2} + C$$`,
      matchFront: String.raw`Запрет в Substitution ($\int \dots\,dt$)`,
      matchBack: String.raw`Не выносить $e^t$ за $\int$; дать $x$ сократиться с $dx$`,
      hint: String.raw`Интеграл по $dt$ «видит» $e^t$ как переменную функцию, а не число.`,
      tags: ['Integral', 'Trap']
    },
    {
      id: 'ma-geo-08',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Как найти основание перпендикуляра (` + '`Lotfußpunkt`' + String.raw` $F$) и зеркальную точку (` + '`Spiegelpunkt`' + String.raw` $P'$) относительно плоскости $E$ (с нормалью $\vec{n}$)?`,
      back: String.raw`1. Строим перпендикулярную прямую из $P$ вдоль $\vec{n}$: $l: \vec{x} = \vec{p} + t\cdot\vec{n}$.
2. Подставляем $l$ в уравнение $E$ и находим параметр $t$.
3. Получаем:
   $$F = P + t\vec{n}, \qquad P' = P + 2t\vec{n}$$
*(Проверка: $|\overrightarrow{PF}| = d(P; E)$ и $F$ — середина $PP'$.)*`,
      matchFront: String.raw`Lotfußpunkt $F$ и Spiegelpunkt $P'$ от $E$`,
      matchBack: String.raw`$l: \vec{p}+t\vec{n} \cap E \Rightarrow F=P+t\vec{n},\; P'=P+2t\vec{n}$`,
      hint: String.raw`До зеркала $P'$ нужно пройти такой же шаг $t\vec{n}$ дважды.`,
      tags: ['Geometrie', 'Geo2', 'WeakSpot']
    },
    {
      id: 'ma-geo-09',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Расстояние $d(P; g)$ от точки $P$ до прямой $g(\vec{a}, \vec{u})$ через ` + '`Hilfsebene`' + String.raw` $H$ (и частый миф про число $c$!)`,
      back: String.raw`1. Строим $H \perp g$ через $P$: $\vec{u}\cdot(\vec{x} - \vec{p}) = 0 \iff u_1 x_1 + u_2 x_2 + u_3 x_3 = c$.
2. **Внимание:** число $c$ в правой части — это **НЕ расстояние**, а просто привязка плоскости к $P$!
3. Ищем $F = g \cap H$, и только затем **$d(P; g) = |\overrightarrow{PF}|$**.
*(Быстрый тест без $F$: $d(P; g) = \dfrac{|\overrightarrow{PA}\times\vec{u}|}{|\vec{u}|}$.)*`,
      matchFront: String.raw`Расстояние $d(P; g)$ через Hilfsebene $H$`,
      matchBack: String.raw`$H: \vec{u}\cdot(\vec{x}-\vec{p})=0,\; F=g\cap H,\; d=|\overrightarrow{PF}|$`,
      hint: String.raw`Число $c$ в $H$ никогда не равно расстоянию!`,
      trap: String.raw`Вопрос с урока 28.11: не путай правую часть $c$ плоскости $H$ с расстоянием $d$!`,
      tags: ['Geometrie', 'Geo2', 'WeakSpot']
    },
    {
      id: 'ma-geo-10',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как найти расстояние между параллельными плоскостями $E_1 \parallel E_2$ или между параллельной прямой и плоскостью $g \parallel E$?`,
      back: String.raw`1. Убедись в параллельности: $\vec{n}_2 = k\vec{n}_1$ (для $E_1\parallel E_2$) или $\vec{u}\cdot\vec{n} = 0$ (для $g\parallel E$).
2. Возьми **любую одну точку** $P \in E_2$ (или опорную точку $A \in g$) и подставь в ` + '`HNF`' + String.raw` плоскости $E_1$:
   $$d(E_1; E_2) = d(P; E_1), \qquad d(g; E) = d(A; E)$$`,
      matchFront: String.raw`Расстояние $E_1 \parallel E_2$ и $g \parallel E$`,
      matchBack: String.raw`Взять любую точку $P$ с 1-го объекта и подставить в HNF 2-го`,
      hint: String.raw`Если $E_1 \parallel E_2$, то все точки $E_2$ равноудалены от $E_1$.`,
      tags: ['Geometrie', 'Geo2']
    },
    {
      id: 'ma-geo-11',
      deck: 'ma-integral-geo',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Перевод плоскости ` + '`PF → NF → KF`' + String.raw` и угол между двумя плоскостями $E_1 \leftrightarrow E_2$`,
      back: String.raw`- ` + '`PF → NF → KF`' + String.raw`: $\vec{n} = \vec{u} \times \vec{v}$, затем $c = \vec{n}\cdot\vec{p} \implies n_1 x_1 + n_2 x_2 + n_3 x_3 = c$.
- **Угол $E_1 \leftrightarrow E_2$** (через нормали $\vec{n}_1, \vec{n}_2$):
  $$\cos\varphi = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1|\cdot|\vec{n}_2|} \quad (0^\circ \le \varphi \le 90^\circ)$$`,
      matchFront: String.raw`Угол между плоскостями $E_1 \leftrightarrow E_2$`,
      matchBack: String.raw`$\cos\varphi = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|}$`,
      hint: String.raw`Косинус — для пары однотипных объектов (` + '`g↔g`' + String.raw` и ` + '`E↔E`' + String.raw`), синус — для ` + '`g↔E`' + String.raw`!`,
      tags: ['Geometrie', 'Geo2']
    },
    {
      id: 'ma-alg-08',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`3 коротких шага проверки подпространства (` + '`Untervektorraum`' + String.raw` $U \subseteq V$) и критерий линейной независимости`,
      back: String.raw`- **` + '`UVR`' + String.raw` (3 шага, без 8 аксиом!):**
  1. $U \neq \emptyset$ (достаточно проверить $\vec{0} \in U$);
  2. $\vec{u}, \vec{v} \in U \implies \vec{u} + \vec{v} \in U$;
  3. $\lambda \in \mathbb{R}, \vec{u} \in U \implies \lambda\vec{u} \in U$.
- **Линейная независимость (` + '`linear unabhängig`' + String.raw`):** $\lambda_1\vec{v}_1 + \dots + \lambda_k\vec{v}_k = \vec{0}$ имеет **только нулевое решение** $\lambda_1 = \dots = \lambda_k = 0$.`,
      matchFront: String.raw`3 шага проверки Untervektorraum (UVR)`,
      matchBack: String.raw`$\vec{0}\in U$ + замкнутость по $+$ и по $\lambda\vec{u}$`,
      hint: String.raw`Если $\vec{0} \notin U$, сразу стоп — это не ` + '`UVR`' + String.raw`!`,
      tags: ['Algebra', 'Vektorräume']
    },
    {
      id: 'ma-alg-09',
      deck: 'ma-algebra',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Логика и комбинаторика: законы де Моргана, контрапозиция (` + '`Kontraposition`' + String.raw`), ` + '`Potenzmenge`' + String.raw` и правило Паскаля`,
      back: String.raw`- **Де Морган:** $\neg(A \wedge B) \Leftrightarrow (\neg A \vee \neg B)$, $\;\neg(A \vee B) \Leftrightarrow (\neg A \wedge \neg B)$.
- **Контрапозиция:** $(A \Rightarrow B) \;\Longleftrightarrow\; (\neg B \Rightarrow \neg A)$ *(не путать с $B \Rightarrow A$!)*.
- **Мощность ` + '`Potenzmenge`' + String.raw`:** $|\mathcal{P}(A)| = 2^{|A|}$ (включает $\emptyset$ и само $A$).
- **Паскаль (для индукции):** $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$.`,
      matchFront: String.raw`Контрапозиция $A \Rightarrow B$ и $|\mathcal{P}(A)|$`,
      matchBack: String.raw`$\neg B \Rightarrow \neg A$ и $2^n$ элементов`,
      hint: String.raw`В контрапозиции меняются местами и ставятся оба отрицания.`,
      tags: ['Logik', 'Mengen']
    },
    {
      id: 'ma-gr-08',
      deck: 'ma-grenzwerte',
      subject: 'mathe',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Сумма бесконечной геометрической прогрессии (` + '`geometrische Reihe`' + String.raw`) при $|q| < 1$ (с $k = 0$ и с $k = 1$)`,
      back: String.raw`$$\sum_{k=0}^{\infty} q^k = \frac{1}{1 - q}, \qquad \sum_{k=1}^{\infty} q^k = \frac{q}{1 - q} \qquad (|q| < 1)$$
При $|q| \ge 1$ ряд расходится (` + '`divergent`' + String.raw`).`,
      matchFront: String.raw`Сумма геометрического ряда $\sum_{k=0}^\infty q^k$`,
      matchBack: String.raw`$\frac{1}{1-q}$ (с $k=1$: $\frac{q}{1-q}$) при $|q|<1$`,
      hint: String.raw`Всегда проверяй индекс начала суммирования: $k=0$ или $k=1$!`,
      tags: ['Folgen', 'Reihen']
    },
    {
      id: 'ma-dif-10',
      deck: 'ma-diff',
      subject: 'mathe',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Обратная функция $f^{-1}$, производная $\arctan x$, теорема Ролля и ` + '`Mittelwertsatz`' + String.raw` (` + '`MWS`' + String.raw`)`,
      back: String.raw`- **$f^{-1}$:** существует, если $f$ строго монотонна (` + '`bijektiv`' + String.raw` на $W_f$). Меняем $x \leftrightarrow y$; **$D_{f^{-1}} = W_f$**, **$W_{f^{-1}} = D_f$**.
- $(\arctan x)' = \dfrac{1}{1+x^2} \;\Longleftrightarrow\; \int \dfrac{1}{1+x^2}\,dx = \arctan x + C$.
- **Ролль:** $f(a)=f(b) \implies \exists \xi \in (a;b):\; f'(\xi) = 0$.
- **` + '`MWS`' + String.raw` Лагранжа:** $\exists \xi \in (a;b):\; f'(\xi) = \dfrac{f(b)-f(a)}{b-a}$.`,
      matchFront: String.raw`Mittelwertsatz (MWS) и $(\arctan x)'$`,
      matchBack: String.raw`$f'(\xi) = \frac{f(b)-f(a)}{b-a}$ и $\frac{1}{1+x^2}$`,
      hint: String.raw`Условия Ролля и MWS: непрерывна на $[a;b]$, дифференцируема на $(a;b)$.`,
      tags: ['Differentialrechnung']
    }
  ];
})();
