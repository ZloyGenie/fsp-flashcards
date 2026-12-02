(function () {
  window.FSP_DATA = window.FSP_DATA || {};

  // 10-second Trigger Sprint: problem cue -> immediate first step / equation
  window.FSP_DATA.triggerSprint = [
    {
      id: 'tr-01',
      subject: 'physik',
      deck: 'ph-gravitation',
      weakSpot: false,
      prompt: String.raw`Орбита спутника дана с периодом $T$, но **масса планеты $M$ НЕ дана** (даны $g$ и $R$). С какой подстановки начинаешь?`,
      options: [
        String.raw`$GM = gR^2$ (из $mg = G\frac{Mm}{R^2}$)`,
        String.raw`$E_{\text{pot}} = mgh$ на орбите`,
        String.raw`$M = \frac{4}{3}\pi R^3$ без плотности`,
        String.raw`$v = \sqrt{2gh}$`
      ],
      correctIndex: 0,
      explanation: String.raw`На поверхности планеты ($r = R$) вес $mg = G\frac{Mm}{R^2}$, откуда сразу $GM = gR^2$. Подставляешь это прямо в $\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$!`
    },
    {
      id: 'tr-02',
      subject: 'physik',
      deck: 'ph-gravitation',
      weakSpot: false,
      prompt: String.raw`«Стационарный спутник» (` + '`geostationärer Satellit`' + String.raw`), просят найти **высоту $h$**. Какие 2 обязательных шага?`,
      options: [
        String.raw`$T = T_{\text{сутки}}$ и в конце $h = r - R$`,
        String.raw`$T = 365\text{ d}$ и $r = h$`,
        String.raw`$v = 0$ и $E_{\text{pot}} = 0$`,
        String.raw`$F_G = mg$ без $r^2$`
      ],
      correctIndex: 0,
      explanation: String.raw`Стационарный спутник делает оборот за сутки планеты ($T_{\text{Земли}} = 86\,400\text{ s}$). Формулы дают $r$ от центра, поэтому в конце всегда $h = r - R$.`
    },
    {
      id: 'tr-03',
      subject: 'physik',
      deck: 'ph-gravitation',
      weakSpot: false,
      prompt: String.raw`Тело запускают с поверхности планеты $R$ и оно должно улететь в бесконечность ($r_2 \to \infty$). Какая идея?`,
      options: [
        String.raw`EES с $E_{\text{pot}}(r) = -G\frac{Mm}{r}$ и $E_{\text{pot}}(\infty) = 0$`,
        String.raw`Школьный EES с $mgh$`,
        String.raw`3-й закон Кеплера $\frac{T^2}{r^3} = \text{konst}$`,
        String.raw`Импульс $p = mv$`
      ],
      correctIndex: 0,
      explanation: String.raw`При далёком удалении $g$ падает как $1/r^2$, поэтому $mgh$ не работает. Пишем $\frac{1}{2}mv^2 - G\frac{Mm}{R} = 0$.`
    },
    {
      id: 'tr-04',
      subject: 'physik',
      deck: 'ph-rotation',
      weakSpot: false,
      prompt: String.raw`Сплошной цилиндр/шар **катится без проскальзывания** с высоты $h$. Просят скорость $v$ внизу. Самый быстрый путь?`,
      options: [
        String.raw`EES: $mgh = \frac{1}{2}mv^2 + \frac{1}{2}I_S\omega^2$ с $\omega = \frac{v}{r}$`,
        String.raw`Только $mgh = \frac{1}{2}mv^2$`,
        String.raw`Динамика: $F_H = \mu m g \cos\alpha$`,
        String.raw`Закон сохранения импульса $IES$`
      ],
      correctIndex: 0,
      explanation: String.raw`Трение покоя при чистом качении не совершает работы ($W_R = 0$), поэтому работает ` + '`EES`' + String.raw` сразу с двумя видами кинетической энергии!`
    },
    {
      id: 'tr-05',
      subject: 'physik',
      deck: 'ph-rotation',
      weakSpot: false,
      prompt: String.raw`Тело катится по склону $\alpha$, но просят найти **ускорение $a$** или **силу трения покоя $F_H$**. Чем решать?`,
      options: [
        String.raw`Динамика: $mg\sin\alpha - F_H = ma$ и $F_H\cdot r = I_S \frac{a}{r}$`,
        String.raw`Через $EES$ без времени`,
        String.raw`Просто $a = g\sin\alpha$`,
        String.raw`Через $F_H = \mu_G m g \cos\alpha$`
      ],
      correctIndex: 0,
      explanation: String.raw`Из 2-го закона Ньютона для центра масс + закона моментов вокруг $S$ ($M_S = F_H r = I_S \alpha$) и $\alpha = a/r$ сразу находятся $a$ и $F_H$.`
    },
    {
      id: 'tr-06',
      subject: 'physik',
      deck: 'ph-rotation',
      weakSpot: true,
      prompt: String.raw`«Фигурист прижимает руки / поезд едет по свободно вращающемуся диску». Какой закон работает?`,
      options: [
        String.raw`DES: $\sum L_{\text{vor}} = \sum L_{\text{nach}}$ ($M_{\text{außen}} = 0$)`,
        String.raw`EES: $\frac{1}{2}I_1\omega_1^2 = \frac{1}{2}I_2\omega_2^2$`,
        String.raw`Только $F_G = F_{\text{Zp}}$`,
        String.raw`Закон Гука $F = -Dx$`
      ],
      correctIndex: 0,
      explanation: String.raw`При изменении момента инерции внутренними силами (или запуске поезда мотором внутри системы) **механическая энергия НЕ сохраняется**, а сохраняется момент импульса $L$!`
    },
    {
      id: 'tr-07',
      subject: 'physik',
      deck: 'ph-schwingungen',
      weakSpot: true,
      prompt: String.raw`В задаче написано *«Leiten Sie die DGL und $T$ her»* (вывести ` + '`DGL`' + String.raw` и период маятника). Каков первый шаг?`,
      options: [
        String.raw`Выбрать ось от ` + '`ggW`' + String.raw`, записать 2-й закон Ньютона ($m\ddot{x} = F_{\text{ges}}$) со знаком возвращающей силы`,
        String.raw`Сразу написать $T = 2\pi\sqrt{m/D}$`,
        String.raw`Использовать $s = \frac{1}{2}at^2$`,
        String.raw`Подставить $v = 0$ в ` + '`Ansatz`' + String.raw``
      ],
      correctIndex: 0,
      explanation: String.raw`При операторе ` + '`Leiten Sie her`' + String.raw` готовая формула $T$ без вывода даёт 0 баллов. Идём строго: силы и ось → Ньютон/моменты → ` + '`DGL`' + String.raw` → ` + '`Ansatz`' + String.raw` → $\omega$ → $T$.`
    },
    {
      id: 'tr-08',
      subject: 'physik',
      deck: 'ph-energie-impuls',
      weakSpot: true,
      prompt: String.raw`«Пуля попадает в подвешенный деревянный брусок, застревает в нём, и брусок отклоняется на высоту $h$». Что пишем?`,
      options: [
        String.raw`Сцена 1: только ` + '`IES`' + String.raw` ($m_1 v_1 = (m_1+m_2)u$); Сцена 2: ` + '`EES`' + String.raw` с общей массой`,
        String.raw`Сразу ` + '`EES`' + String.raw`: $\frac{1}{2}m_1 v_1^2 = (m_1+m_2)gh$`,
        String.raw`Упругий удар $v_1+u_1 = v_2+u_2$`,
        String.raw`Закон сохранения момента импульса`
      ],
      correctIndex: 0,
      explanation: String.raw`В момент удара энергия сгорает в тепло/разрушение волокон (работает только ` + '`IES`' + String.raw`). После сцепления подъём идёт уже без потерь (` + '`EES`' + String.raw`).`
    },
    {
      id: 'tr-09',
      subject: 'physik',
      deck: 'ph-energie-impuls',
      weakSpot: true,
      prompt: String.raw`В задаче: «Абсолютно упругий удар двух шаров». Как решить быстро без квадратных уравнений?`,
      options: [
        String.raw`Система из ` + '`IES`' + String.raw` ($m_1 v_1 + m_2 v_2 = m_1 u_1 + m_2 u_2$) и линейного $v_1 + u_1 = v_2 + u_2$`,
        String.raw`Только ` + '`EES`' + String.raw` без ` + '`IES`' + String.raw``,
        String.raw`Приравнять скорости после удара $u_1 = u_2$`,
        String.raw`Взять формулу неупругого удара`
      ],
      correctIndex: 0,
      explanation: String.raw`Два линейных уравнения (` + '`IES`' + String.raw` + $v_1+u_1=v_2+u_2$) решаются за 30 секунд без возведения в квадрат! (Только помни про знаки скоростей!)`
    },
    {
      id: 'tr-10',
      subject: 'physik',
      deck: 'ph-dynamik',
      weakSpot: false,
      prompt: String.raw`«Тело проходит верхнюю точку вертикальной петли и не падает». Какое граничное условие для $v_{\min}$?`,
      options: [
        String.raw`$F_N = 0 \implies F_G = F_{\text{Zp}} \implies v_{\min} = \sqrt{gr}$`,
        String.raw`$v_{\min} = 0$ (останавливается наверху)`,
        String.raw`$F_N = F_G \implies v_{\min} = \sqrt{2gr}$`,
        String.raw`$\tan\varphi = v^2/(gr)$`
      ],
      correctIndex: 0,
      explanation: String.raw`Если бы наверху $v = 0$, тело бы упало вертикально вниз. На грани отрыва рельс перестаёт давить ($F_N = 0$), и всю $F_{\text{Zp}}$ даёт тяжесть $mg$.`
    },
    {
      id: 'tr-11',
      subject: 'physik',
      deck: 'ph-fehler',
      weakSpot: false,
      prompt: String.raw`Формула $f = \frac{4\pi^2 l}{T^2}$, даны $\Delta l$ и $\Delta T$. Как быстро найти максимальную относительную погрешность $\frac{\Delta f}{f}$?`,
      options: [
        String.raw`$\frac{\Delta f}{f} = 1\cdot\frac{\Delta l}{l} + 2\cdot\frac{\Delta T}{T}$`,
        String.raw`$\frac{\Delta f}{f} = \frac{\Delta l}{l} - 2\frac{\Delta T}{T}$`,
        String.raw`$\frac{\Delta f}{f} = 4\pi^2\left(\frac{\Delta l}{l} + \frac{\Delta T}{T}\right)$`,
        String.raw`$\Delta f = \Delta l + \Delta T$`
      ],
      correctIndex: 0,
      explanation: String.raw`Константа $4\pi^2$ пропадает, а показатель $-2$ при $T$ берётся по модулю ($+2$).`
    },
    {
      id: 'tr-12',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      weakSpot: false,
      prompt: String.raw`Заряженная частица летит в скрещённых полях $\vec{E} \perp \vec{B}$ **без отклонения**. Какое равенство пишем?`,
      options: [
        String.raw`$F_{\text{el}} = F_L \implies qE = qvB \implies v = \frac{E}{B}$`,
        String.raw`$F_L = F_{\text{Zp}} \implies r = \frac{mv}{qB}$`,
        String.raw`$qU = \frac{1}{2}mv^2$`,
        String.raw`$E = \frac{U}{d}$ без $B$`
      ],
      correctIndex: 0,
      explanation: String.raw`Это принцип фильтра скоростей (` + '`Wien-Filter`' + String.raw`): электрическая сила и сила Лоренца уравновешивают друг друга.`
    },
    {
      id: 'tr-13',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      weakSpot: false,
      prompt: String.raw`Протон или электрон ускорили напряжением $U_b$ и запустили в $\vec{B} \perp \vec{v}$ (` + '`Fadenstrahlrohr`' + String.raw`). Какие 2 уравнения?`,
      options: [
        String.raw`$qU_b = \frac{1}{2}mv^2$ и $qvB = \frac{mv^2}{r}$`,
        String.raw`$qE = qvB$ и $v = E/B$`,
        String.raw`$U = R\cdot I$ и $Q = C\cdot U$`,
        String.raw`$F_C = \frac{q^2}{4\pi\varepsilon_0 r^2}$`
      ],
      correctIndex: 0,
      explanation: String.raw`Из 1-го выражаем $v^2 = \frac{2qU_b}{m}$, из 2-го $v = \frac{qBr}{m}$, приравниваем и получаем $\frac{q}{m} = \frac{2U_b}{B^2 r^2}$.`
    },
    {
      id: 'tr-14',
      subject: 'mathe',
      deck: 'ma-grenzwerte',
      weakSpot: true,
      prompt: String.raw`При подстановке $x \to x_0$ в дробь получилось $\frac{20}{0}$ (` + '`НЕ 0 / 0`' + String.raw`). Что делаешь сразу?`,
      options: [
        String.raw`Это ` + '`Polstelle`' + String.raw` ($x = x_0$); проверяем знаки $\pm 0$, **` + "`l'H`" + String.raw` запрещён!**`,
        String.raw`Применяем правило Лопиталя $f'/g'$`,
        String.raw`Пишем ответ $= 0$`,
        String.raw`Ищем ` + '`hebbare Lücke`' + String.raw``
      ],
      correctIndex: 0,
      explanation: String.raw`Если числитель не стремится к $0$, сократить $(x - x_0)$ нельзя, а Лопиталь НЕПРИМЕНИМ. Это сразу вертикальная асимптота!`
    },
    {
      id: 'tr-15',
      subject: 'mathe',
      deck: 'ma-grenzwerte',
      weakSpot: true,
      prompt: String.raw`При подстановке $x \to \infty$ получилось $0 \cdot \infty$ (например $\lim_{x\to 0^+} x \cdot \ln x$). Каков первый шаг?`,
      options: [
        String.raw`Перевести в дробь $\frac{\ln x}{1/x}$ (получить $[\frac{\infty}{\infty}]$) и применить ` + "`l'H`" + String.raw``,
        String.raw`Написать сразу $= 0$ (раз умножаем на ноль)`,
        String.raw`Написать сразу $= \infty$`,
        String.raw`Дифференцировать произведение по ` + '`Produktregel`' + String.raw``
      ],
      correctIndex: 0,
      explanation: String.raw`$0 \cdot \infty$ — это неопределённость, НЕ ноль! Чтобы применить ` + "`l'H`" + String.raw`, один множитель опускаем в знаменатель.`
    },
    {
      id: 'tr-16',
      subject: 'mathe',
      deck: 'ma-diff',
      weakSpot: true,
      prompt: String.raw`В задаче дано ` + '`Kontrollergebnis`' + String.raw` (например $f'(x) = \dots$), а твоя производная с ним НЕ совпала. Что делаешь?`,
      options: [
        String.raw`СТОП! Ищешь ошибку; если не нашлась — дальше подставляешь **выражение из ` + '`Kontrollergebnis`' + String.raw`**`,
        String.raw`Продолжаешь считать со своей формулой`,
        String.raw`Меняешь знак в условии`,
        String.raw`Пропускаешь весь остаток задачи`
      ],
      correctIndex: 0,
      explanation: String.raw`В FSP ` + '`Kontrollergebnis`' + String.raw` специально дают, чтобы ты не тащил ошибку в следующие 4 пункта. Не совпало — бери контрольную формулу!`
    },
    {
      id: 'tr-17',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      weakSpot: false,
      prompt: String.raw`Интеграл вида $\displaystyle\int \frac{2x + 3}{x^2 + 3x + 5}\,dx$. Какой метод работает за 3 секунды?`,
      options: [
        String.raw`Логарифмическое правило: числитель $= f'(x) \implies \ln|x^2 + 3x + 5| + C$`,
        String.raw`Интегрирование по частям`,
        String.raw`Тригонометрическая замена`,
        String.raw`Объём тела вращения`
      ],
      correctIndex: 0,
      explanation: String.raw`Всегда проверяй, не является ли числитель производной знаменателя: $(x^2 + 3x + 5)' = 2x + 3$!`
    },
    {
      id: 'tr-18',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      weakSpot: false,
      prompt: String.raw`В задаче просят «угол между прямой $g$ и плоскостью $E$». Какая тригонометрическая функция в формуле?`,
      options: [
        String.raw`$\sin\alpha = \frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}|\cdot|\vec{n}|}$`,
        String.raw`$\cos\alpha = \frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}|\cdot|\vec{n}|}$`,
        String.raw`$\tan\alpha = \frac{|\vec{u}\times\vec{n}|}{|\vec{u}\cdot\vec{n}|}$`,
        String.raw`$\sin\alpha = \frac{\vec{u}\cdot\vec{n}}{d}$`
      ],
      correctIndex: 0,
      explanation: String.raw`Между двумя прямыми или двумя плоскостями — ` + '`cos`' + String.raw`, а между **прямой и плоскостью** — **` + '`sin`' + String.raw`** (так как $\vec{n} \perp E$).`
    },
    {
      id: 'tr-19',
      subject: 'mathe',
      deck: 'ma-algebra',
      weakSpot: true,
      prompt: String.raw`Надо доказать, что $(G, \star)$ **является** абелевой группой. Можно ли взять $a = 2,\; b = 3$?`,
      options: [
        String.raw`НЕТ! Доказательство $\forall$ делается **строго в буквах** ($a, b, c \in G$)`,
        String.raw`Да, достаточно проверить на 2–3 числах`,
        String.raw`Да, если взять $0$ и $1$`,
        String.raw`Достаточно проверить только коммутативность`
      ],
      correctIndex: 0,
      explanation: String.raw`Числа могут опровергнуть аксиому (контрпример), но никогда не могут её доказать для всех элементов!`
    },
    {
      id: 'tr-20',
      subject: 'deutsch',
      deck: 'de-fsp',
      weakSpot: true,
      prompt: String.raw`Ты пишешь в Textproduktion: *«Я убеждён в том, что ...»*. Какой правильный предлог?`,
      options: [
        String.raw`*Ich bin **davon** überzeugt, dass ...* (` + '`überzeugt von`' + String.raw`)`,
        String.raw`*Ich bin darüber überzeugt, dass ...*`,
        String.raw`*Ich bin dafür überzeugt, dass ...*`,
        String.raw`*Ich bin daran überzeugt, dass ...*`
      ],
      correctIndex: 0,
      explanation: String.raw`Баг из реального черновика на iPad: управление **überzeugt sein von** + Dativ → **davon**, а не darüber!`
    },
    {
      id: 'tr-21',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      weakSpot: false,
      prompt: String.raw`В задаче: «Конденсатор зарядили до $U_0$, **отключили от батареи**, затем раздвинули пластины в 2 раза». Что остаётся постоянным?`,
      options: [
        String.raw`Заряд $Q = \text{const}$ (а $C$ падает вдвое $\Rightarrow U = Q/C$ растёт вдвое!)`,
        String.raw`Напряжение $U = \text{const}$`,
        String.raw`Ёмкость $C = \text{const}$`,
        String.raw`Энергия $E_{\text{el}} = \text{const}$`
      ],
      correctIndex: 0,
      explanation: String.raw`После отключения от батареи заряду некуда уйти ($Q = \text{const}$). Раз $d \uparrow 2\times \Rightarrow C \downarrow 2\times \Rightarrow U \uparrow 2\times$ и энергия растёт (мы совершили работу по раздвижению!).`
    },
    {
      id: 'tr-22',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      weakSpot: false,
      prompt: String.raw`«Конденсатор разряжается через резистор $R$, через какое время заряд упадёт вдвое?» Какой первый шаг?`,
      options: [
        String.raw`Подставить $Q(t) = \frac{1}{2}Q_0$ в $Q_0 e^{-t/(RC)}$ и прологарифмировать: $t = RC \ln 2$`,
        String.raw`Взять $I = U/R$ и разделить $Q_0/I$`,
        String.raw`Приравнять $t = RC$ (это даёт $37\%$, а не $50\%$)`,
        String.raw`Использовать $Q(t) = Q_0(1 - e^{-t/\tau})$`
      ],
      correctIndex: 0,
      explanation: String.raw`При разрядке убывание идёт как $e^{-t/\tau}$: $\frac{1}{2} = e^{-t/\tau} \implies \ln(2) = \frac{t}{\tau} \implies t_{1/2} = RC\ln 2$.`
    },
    {
      id: 'tr-23',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      weakSpot: true,
      prompt: String.raw`В задаче ` + '`Integralrechnung`' + String.raw`: «График $f(x)$ вращается вокруг оси $x$ на $[a; b]$. Найти объём тела вращения». Формула?`,
      options: [
        String.raw`$V = \pi \int_a^b (f(x))^2\,dx$`,
        String.raw`$V = 2\pi \int_a^b f(x)\,dx$`,
        String.raw`$V = \int_a^b (f(x))^2\,dx$ (без $\pi$)`,
        String.raw`$V = \pi \left(\int_a^b f(x)\,dx\right)^2$`
      ],
      correctIndex: 0,
      explanation: String.raw`Площадь круглого сечения $\pi R^2 = \pi (f(x))^2$ интегрируется от $a$ до $b$. Тема стр. 14–15, которой не было на iPad!`
    },
    {
      id: 'tr-24',
      subject: 'mathe',
      deck: 'ma-diff',
      weakSpot: false,
      prompt: String.raw`«Определите точки пересечения графика с осями и интервалы кривизны (` + '`Krümmung`' + String.raw`)». Какая производная нужна для кривизны?`,
      options: [
        String.raw`Вторая производная $f''(x)$: $> 0 \Rightarrow \text{linksgekrümmt}$, $< 0 \Rightarrow \text{rechtsgekrümmt}$`,
        String.raw`Первая производная $f'(x)$`,
        String.raw`Сама функция $f(x)$`,
        String.raw`Первообразная $F(x)$`
      ],
      correctIndex: 0,
      explanation: String.raw`Кривизну и точки перегиба (` + '`Wendepunkte`' + String.raw`) всегда определяет знак $f''(x)$ и таблица ` + '`VZT`' + String.raw` для $f''$.`
    },
    {
      id: 'tr-25',
      subject: 'physik',
      deck: 'ph-dynamik',
      weakSpot: true,
      prompt: String.raw`Два или три груза соединены нитями через блок. Нужно найти **силу натяжения нити $F_{12}$**. Каков алгоритм?`,
      options: [
        String.raw`1) Найти общее $a$ из системы целиком; 2) «Отрезать» крайнее тело с 1 нитью и записать для него $m_1 a = \dots$`,
        String.raw`Сразу написать $F_{12} = m_1 g$`,
        String.raw`Сложить массы и умножить на $g$`,
        String.raw`Применить $EES$ без трения`
      ],
      correctIndex: 0,
      explanation: String.raw`Сначала ` + '`Gesamtsystem`' + String.raw` (нити $F_{12}, F_{23}$ сокращаются → находим $a$), затем метод отдельных тел (` + '`Freischneiden`' + String.raw`) для крайнего груза!`
    },
    {
      id: 'tr-26',
      subject: 'mathe',
      deck: 'ma-algebra',
      weakSpot: false,
      prompt: String.raw`Отношение $R \subseteq A \times A$ оказалось рефлексивным, антисимметричным и транзитивным (но не симметричным). Какой вывод?`,
      options: [
        String.raw`$R$ — ` + '`Ordnungsrelation`' + String.raw` (отношение порядка, как $\le$ или $\subseteq$)`,
        String.raw`$R$ — ` + '`Äquivalenzrelation`' + String.raw``,
        String.raw`$R$ — обязательно функция`,
        String.raw`Ни то ни другое, так как нет симметрии`
      ],
      correctIndex: 0,
      explanation: String.raw`` + '`Ordnungsrelation`' + String.raw` = ` + '`reflexiv + antisymmetrisch + transitiv`' + String.raw`. Симметрия нужна только для ` + '`Äquivalenzrelation`' + String.raw`.`
    },
    {
      id: 'tr-27',
      subject: 'mathe',
      deck: 'ma-algebra',
      weakSpot: false,
      prompt: String.raw`Для $f_1: \mathbb{R}^+ \to \mathbb{R},\; x \mapsto -|x|$ нужно доказать на FSP, что $f_1$ ` + '`nicht surjektiv`' + String.raw`. Как оформить безупречно?`,
      options: [
        String.raw`Выбрать конкретное $y_0 = 2 \in \mathbb{R}$ и показать: $\forall x \in \mathbb{R}^+:\; f_1(x) = -x < 0$, поэтому $\nexists x \in \mathbb{R}^+:\; f_1(x) = 2$`,
        String.raw`Подставить только $x = 2$: $-|2| = -2 \neq 2$`,
        String.raw`Написать «очевидно из графика»`,
        String.raw`Приравнять $f_1(x_1) = f_1(x_2)$`
      ],
      correctIndex: 0,
      explanation: String.raw`Проверить одно число $x=2$ недостаточно — нужно показать, что НИ ОДИН $x$ из области определения $\mathbb{R}^+$ не может дать выбранное $y_0 = 2 \in \mathbb{R}$.`
    },
    {
      id: 'tr-28',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      weakSpot: true,
      prompt: String.raw`Даны плоскость $E$ (нормаль $\vec{n}$) и точка $P$. Просят найти основание перпендикуляра $F$ (` + '`Lotfußpunkt`' + String.raw`) и зеркальную точку $P'$. Первый шаг?`,
      options: [
        String.raw`Прямая $l: \vec{x} = \vec{p} + t\vec{n}$, пересечь с $E$ (найти $t$), затем $F = P + t\vec{n}$ и $P' = P + 2t\vec{n}$`,
        String.raw`Подставить $P$ в ` + '`HNF`' + String.raw` и сразу получить $F$`,
        String.raw`Взять направляющий вектор $\vec{u} \in E$ и написать $\vec{x} = \vec{p} + t\vec{u}$`,
        String.raw`Найти $\vec{p} \times \vec{n}$`
      ],
      correctIndex: 0,
      explanation: String.raw`Отвес из $P$ идёт строго вдоль нормали $\vec{n}$. Один и тот же параметр $t$ даёт $F$ на плоскости и удвоенный шаг $2t$ до зеркала $P'$.`
    },
    {
      id: 'tr-29',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      weakSpot: true,
      prompt: String.raw`В 3D нужно найти расстояние $d(P; g)$ от точки $P$ до прямой $g(\vec{a}, \vec{u})$ и основание перпендикуляра $F$. Каков стандартный алгоритм?`,
      options: [
        String.raw`1) ` + '`Hilfsebene`' + String.raw` $H: \vec{u}\cdot(\vec{x}-\vec{p})=0$; 2) $F = g\cap H$; 3) $d = |\overrightarrow{PF}|$`,
        String.raw`Правая часть $c$ в уравнении $H$ — это уже и есть $d(P; g)$`,
        String.raw`Поделить точку $P$ на $|\vec{u}|$`,
        String.raw`Посчитать $\cos\varphi = \frac{|\vec{p}\cdot\vec{u}|}{|\vec{p}||\vec{u}|}$`
      ],
      correctIndex: 0,
      explanation: String.raw`Вспомогательная плоскость $H \perp g$ через $P$ нужна только чтобы найти точку прокола $F = g \cap H$; число $c$ в $H$ — НЕ расстояние!`
    },
    {
      id: 'tr-30',
      subject: 'mathe',
      deck: 'ma-algebra',
      weakSpot: false,
      prompt: String.raw`Проверить, является ли $U \subseteq \mathbb{R}^3$ векторным подпространством (` + '`Untervektorraum`' + String.raw`, ` + '`UVR`' + String.raw`). Сколько шагов проверяем?`,
      options: [
        String.raw`Ровно 3: 1) $\vec{0} \in U$ ($U \neq \emptyset$); 2) $\vec{u}+\vec{v}\in U$; 3) $\lambda\vec{u}\in U$`,
        String.raw`Все 8 аксиом векторного пространства заново`,
        String.raw`Только наличие единичного вектора`,
        String.raw`Только ортогональность к $\mathbb{R}^3$`
      ],
      correctIndex: 0,
      explanation: String.raw`Ассоциативность, коммутативность и дистрибутивность наследуются от $V = \mathbb{R}^3$ автоматически — проверяем только непустоту ($\vec{0} \in U$) и две замкнутости.`
    },
    {
      id: 'tr-31',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      weakSpot: false,
      prompt: String.raw`Дифференциальное уравнение $y' = x \cdot (y^2 + 1)$ с начальным условием $y(0) = 1$. Первый шаг?`,
      options: [
        String.raw`Заменить $y' = \frac{dy}{dx}$, разделить переменные $\int \frac{dy}{y^2+1} = \int x\,dx + C$`,
        String.raw`Взять производную обеих частей ещё раз`,
        String.raw`Подставить ` + '`Ansatz`' + String.raw` $A\sin(\omega t)$`,
        String.raw`Проинтегрировать правую часть по $y$`
      ],
      correctIndex: 0,
      explanation: String.raw`Это ` + '`DGL durch Variablentrennung`' + String.raw`: всё с $y$ и $dy$ налево, всё с $x$ и $dx$ направо, константа $+C$ один раз справа.`
    },
    {
      id: 'tr-32',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      weakSpot: false,
      prompt: String.raw`Электрон влетает в однородное магнитное поле $\vec{B}$ под острым углом $\alpha = 30^\circ$ к линиям поля. Какова траектория?`,
      options: [
        String.raw`Винтовая линия / спираль (` + '`Schraubenlinie`' + String.raw`): $v_\parallel = v\cos\alpha$ вперёд, $v_\perp = v\sin\alpha$ крутит по кругу`,
        String.raw`Плоская окружность в плоскости поля`,
        String.raw`Строго прямая линия`,
        String.raw`Парабола, как в конденсаторе`
      ],
      correctIndex: 0,
      explanation: String.raw`Магнитная сила действует только на перпендикулярную компоненту $v_\perp$, а $v_\parallel$ остаётся постоянной — окружность вытягивается в спираль.`
    },
    {
      id: 'tr-33',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      weakSpot: true,
      prompt: String.raw`Конденсатор заряжают от источника $U_0$ через резистор $R$. Дано $U_C(t)$ в момент $t$, просят найти **ток $I(t)$**. Какая формула верна?`,
      options: [
        String.raw`$I(t) = \frac{U_0 - U_C(t)}{R} = \frac{U_0}{R}e^{-t/\tau}$`,
        String.raw`$I(t) = \frac{U_C(t)}{R}$`,
        String.raw`$I(t) = \frac{U_0}{R}(1 - e^{-t/\tau})$`,
        String.raw`$I(t) = C \cdot U_C(t)$`
      ],
      correctIndex: 0,
      explanation: String.raw`Закон Ома для резистора берёт напряжение НА РЕЗИСТОРЕ $U_R = U_0 - U_C(t)$. При зарядке ток падает к нулю как $I_0 e^{-t/\tau}$!`
    },
    {
      id: 'tr-34',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      weakSpot: false,
      prompt: String.raw`Электрон разгоняется из покоя напряжением $U_b$ и влетает $\perp$ в поле $B$ (` + '`Fadenstrahlrohr`' + String.raw`). С какой системы начинаешь вывод $\frac{e}{m_e}$?`,
      options: [
        String.raw`$e U_b = \frac{1}{2}m_e v^2$ и $e v B = \frac{m_e v^2}{r}$`,
        String.raw`$e E = e v B$ и $m = q B r / v$`,
        String.raw`$F = -D x$ и $T = 2\pi\sqrt{m/D}$`,
        String.raw`$U_{\text{ind}} = B l v$ и $I = U/R$`
      ],
      correctIndex: 0,
      explanation: String.raw`Работа поля $W = eU_b$ переходит в кинетическую энергию (разгон), а в $B$-поле сила Лоренца даёт центростремительную. Исключая $v$, получаем $\frac{e}{m_e} = \frac{2U_b}{B^2 r^2}$.`
    }
  ];

  // Bug Hunt FSP: real bugs from SLABYE_MESTA_FSP.md and chats 1-6
  window.FSP_DATA.bugHunt = [
    {
      id: 'bug-01',
      subject: 'physik',
      deck: 'ph-rotation',
      title: 'Физический маятник: ось и Штейнер',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Дано: физический маятник с центром масс $S$, ось подвеса $A$, расстояние $d = \overline{SA}$, момент инерции $I_A$.
Ученик пишет: $$(I_A + m d^2)\,\ddot{\varphi} = -d m g \sin\varphi \implies T = 2\pi\sqrt{\frac{I_A + md^2}{mgd}}$$`,
      question: 'Где здесь критическая физическая ошибка?',
      options: [
        String.raw`В условии уже дано $I_A$ (от оси $A$), нельзя прибавлять $+md^2$ Штейнера повторно!`,
        String.raw`Справа должен стоять $+dmg\sin\varphi$, а не минус`,
        String.raw`В периоде $T$ нужно $2\pi\sqrt{\frac{mgd}{I_A}}$`,
        String.raw`Вместо $\sin\varphi$ должно быть $\cos\varphi$`
      ],
      correctIndex: 0,
      explanation: String.raw`Теорема Штейнера $I_A = I_S + md^2$ переводит момент инерции ОТ центра масс $S$ К оси $A$. Если $I_A$ уже задан в условии, прибавление $+md^2$ удваивает его! Правильно: $I_A \ddot{\varphi} = -dmg\sin\varphi$.`
    },
    {
      id: 'bug-02',
      subject: 'physik',
      deck: 'ph-rotation',
      title: 'Встречное вращение (поезд на диске)',
      savedBE: '2 BE',
      flawedWork: String.raw`Локомотив едет в положительном направлении со скоростью $v_L = +0{,}11\text{ m/s}$ (относительно пола). Диск крутится в обратную сторону: $\omega_S = -0{,}186\text{ s}^{-1}$, $v_{\text{Gleis}} = \omega_S \cdot r = -0{,}084\text{ m/s}$.
Ученик пишет: $$v_{\text{rel}} = 0{,}11 - 0{,}084 = 0{,}026\text{ m/s}$$`,
      question: 'Почему скорость относительно рельсов получилась в 7 раз меньше правильной?',
      options: [
        String.raw`Вычел модули вместо учёта знака: $v_{\text{rel}} = v_L - (-|v_G|) = 0{,}11 + 0{,}084 = 0{,}194\text{ m/s}$`,
        String.raw`Нужно умножать на радиус дважды`,
        String.raw`Относительная скорость равна просто $v_L$`,
        String.raw`Знак $\omega_S$ должен быть положительным`
      ],
      correctIndex: 0,
      explanation: String.raw`Рельсы едут НАВСТРЕЧУ локомотиву ($v_G < 0$), поэтому из-за двойного минуса скорости складываются: $v_{\text{rel}} = v_L - v_G = 0{,}11 - (-0{,}084) = 0{,}194\text{ m/s}$.`
    },
    {
      id: 'bug-03',
      subject: 'physik',
      deck: 'ph-schwingungen',
      title: 'Отрицательное D/m в пружинном маятнике на склоне',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Ось $x$ направлена вверх по склону. В ` + '`ggW`' + String.raw` пружина растянута на $|\Delta x_{\text{ggW}}| = 0{,}050\text{ m}$.
Ученик пишет: $$D\cdot |\Delta x_{\text{ggW}}| + m g \sin\alpha = 0 \implies \frac{D}{m} = -\frac{g\sin\alpha}{|\Delta x_{\text{ggW}}|}$$`,
      question: 'Что пошло не так и как поймать ошибку за 1 секунду?',
      options: [
        String.raw`Смешал модули и знаки проекций: $D/m > 0$ физически, иначе $\omega = \sqrt{D/m}$ не существует!`,
        String.raw`На склоне вместо $\sin\alpha$ нужен $\cos\alpha$`,
        String.raw`Пружина на склоне всегда сжата, а не растянута`,
        String.raw`Масса $m$ не сокращается`
      ],
      correctIndex: 0,
      explanation: String.raw`Обе величины $D > 0$ и $m > 0$, поэтому $\frac{D}{m} > 0$ всегда! В равновесии вверх тянет $+D|\Delta x_{\text{ggW}}|$, вниз $-mg\sin\alpha$, так что $D|\Delta x_{\text{ggW}}| = mg\sin\alpha$.`
    },
    {
      id: 'bug-04',
      subject: 'physik',
      deck: 'ph-schwingungen',
      title: 'Ускорение в гармоническом колебании',
      savedBE: '2 BE',
      flawedWork: String.raw`Для нитяного маятника ($s(t) = l\varphi(t)$) ученик начинает вывод ` + '`DGL`' + String.raw`:
$$s = \frac{1}{2} a t^2 \implies \ddot{\varphi} = \frac{2\varphi}{t^2}$$`,
      question: 'Почему экзаменатор сразу перечеркнёт эту строку?',
      options: [
        String.raw`Формула $s = \frac{1}{2}at^2$ верна ТОЛЬКО при $a = \text{const}$, в колебаниях нужно дифференцировать $s(t) = l\varphi(t) \Rightarrow \ddot{s} = l\ddot{\varphi}$`,
        String.raw`Длина дуги равна $s = l / \varphi$, а не $l\varphi$`,
        String.raw`Нужно использовать угол в градусах, а не в радианах`,
        String.raw`В знаменателе должно быть $t$, а не $t^2$`
      ],
      correctIndex: 0,
      explanation: String.raw`В колебаниях сила и ускорение непрерывно меняются! Производная от $s(t) = l\varphi(t)$ при постоянной длине $l$ даёт просто $\ddot{s}(t) = l\ddot{\varphi}(t)$.`
    },
    {
      id: 'bug-05',
      subject: 'physik',
      deck: 'ph-schwingungen',
      title: 'Путаница с угловой частотой ω',
      savedBE: '1–2 BE',
      flawedWork: String.raw`Выведя ` + '`DGL`' + String.raw` физического маятника $\ddot{\varphi} + \frac{mgd}{I_A}\varphi \approx 0$, ученик пытается найти $\omega$ и пишет:
$$\omega = \frac{\varphi(t)}{t}$$`,
      question: 'В чём ошибка?',
      options: [
        String.raw`$\omega = \frac{\varphi}{t}$ — это равномерное вращение; в ` + '`DGL`' + String.raw` колебаний $\omega^2$ берётся из коэффициента при $\varphi$: $\omega = \sqrt{\frac{mgd}{I_A}}$`,
        String.raw`Нужно $\omega = \dot{\varphi}/t$`,
        String.raw`В колебаниях $\omega$ не связана с $T$`,
        String.raw`$\omega$ зависит от амплитуды`
      ],
      correctIndex: 0,
      explanation: String.raw`Гармоническое колебание — это не равномерное вращение по кругу. Циклическая частота $\omega$ всегда определяется из ` + '`DGL`' + String.raw` вида $\ddot{\varphi} + \omega^2\varphi = 0$.`
    },
    {
      id: 'bug-06',
      subject: 'physik',
      deck: 'ph-energie-impuls',
      title: 'Растяжение уже растянутой пружины',
      savedBE: '2 BE',
      flawedWork: String.raw`Пружину жёсткости $D = 200\text{ N/m}$ дополнительно растягивают от удлинения $s_1 = 0{,}10\text{ m}$ до $s_2 = 0{,}30\text{ m}$.
Ученик считает работу: $$W_{1\to 2} = \frac{1}{2} D (s_2 - s_1)^2 = \frac{1}{2}\cdot 200 \cdot 0{,}20^2 = 4{,}0\text{ J}$$`,
      question: 'Где спрятана ошибка?',
      options: [
        String.raw`Нужна разность квадратов $\frac{1}{2}D(s_2^2 - s_1^2) = 8{,}0\text{ J}$, а не квадрат разности!`,
        String.raw`В формуле нет множителя $\frac{1}{2}$`,
        String.raw`Нужно делить на $200$, а не умножать`,
        String.raw`Работа не зависит от $s_1$`
      ],
      correctIndex: 0,
      explanation: String.raw`Работа равна разности энергий $E(s_2) - E(s_1) = \frac{1}{2}D s_2^2 - \frac{1}{2}D s_1^2 = 100(0{,}09 - 0{,}01) = 8{,}0\text{ J}$ (площадь трапеции, а не маленького треугольника с нуля).`
    },
    {
      id: 'bug-07',
      subject: 'physik',
      deck: 'ph-dynamik',
      title: String.raw`Ошибки СИ и расчёта $E_{\text{kin}}$`,
      savedBE: '1–2 BE',
      flawedWork: String.raw`Масса пули $m = 10\text{ g}$, скорость $v = 400\text{ m/s}$.
Ученик пишет: $$E_{\text{kin}} = \frac{1}{2} \cdot 0{,}001\text{ kg} \cdot 400^2 = 80\text{ J}$$`,
      question: 'Какую классическую ошибку допустил ученик?',
      options: [
        String.raw`Лишний ноль при переводе граммов: $10\text{ g} = 0{,}01\text{ kg}$ (а не $0{,}001\text{ kg}$!), поэтому $E_{\text{kin}} = 800\text{ J}$`,
        String.raw`Забыл перевести $\text{m/s}$ в $\text{km/h}$`,
        String.raw`Скорость $400$ не нужно возводить в квадрат`,
        String.raw`Кинетическая энергия равна $m v^2$ без $\frac{1}{2}$`
      ],
      correctIndex: 0,
      explanation: String.raw`$1\text{ kg} = 1000\text{ g}$, значит $10\text{ g} = \frac{10}{1000}\text{ kg} = 0{,}01\text{ kg}$ (реальный баг из ` + '`SLABYE_MESTA_FSP.md`' + String.raw`).`
    },
    {
      id: 'bug-08',
      subject: 'mathe',
      deck: 'ma-diff',
      title: 'Минус перед квадратом и трёхэтажная дробь',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Дана точка $x_0 = \frac{e}{a}$. Ученик подставляет её в формулу и упрощает:
1) $\frac{4}{e/a} = \frac{4e}{a}$
2) $-\bigl(1 + \ln(ax)\bigr)^2 = -1 + 2\ln(ax) + \ln^2(ax)$`,
      question: 'Какие ДВЕ алгебраические ошибки сделаны здесь подряд?',
      options: [
        String.raw`Дробь перевёрнута наоборот ($\frac{4a}{e}$!) и потерян минус при раскрытии $-(1+\dots)^2 = -1 - 2\ln(ax) - \ln^2(ax)$`,
        String.raw`Только дробь неверная, скобка раскрыта правильно`,
        String.raw`$\frac{4}{e/a} = \frac{4}{ea}$`,
        String.raw`Квадрат даёт плюс, поэтому минус пропадает`
      ],
      correctIndex: 0,
      explanation: String.raw`Обе ошибки пойманы в твоих реальных работах (` + '`SLABYE_MESTA_FSP.md`' + String.raw`): деление на $e/a$ — это умножение на $a/e$, а минус перед квадратом действует на КАЖДОЕ слагаемое внутри скобки.`
    },
    {
      id: 'bug-09',
      subject: 'mathe',
      deck: 'ma-grenzwerte',
      title: 'Незаконный Лопиталь + запись `lim =`',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Вычислить предел при $x \stackrel{>}{\to} 0$:
$$\lim_{x \stackrel{>}{\to} 0} \frac{\ln(ax)}{x^2} = \frac{0}{0}\;\text{l'H}\; \lim = \frac{1/x}{2x} \to 0$$`,
      question: 'Найди главные ошибки этого «решения»!',
      options: [
        String.raw`При $x \to 0^+$ логарифм $\ln(ax) \to -\infty$ (это $\frac{-\infty}{0^+} = -\infty$, ` + "`l'H`" + String.raw` ЗАПРЕЩЁН!), плюс нельзя писать ` + '`lim =`' + String.raw``,
        String.raw`$\ln(0) = 0$, всё правильно, просто опечатка в знаке`,
        String.raw`Производная $\ln(ax)$ равна $\frac{a}{x}$`,
        String.raw`Предел равен $+\infty$`
      ],
      correctIndex: 0,
      explanation: String.raw`Три бага из ` + '`SLABYE_MESTA`' + String.raw` в одной строчке: 1) $\ln(ax) \to -\infty$, а не $0$; 2) $\frac{-\infty}{0^+} = -\infty$ сразу (никакого Лопиталя!); 3) пишем ` + '`= lim ...`' + String.raw`, не ` + '`lim = ...`' + String.raw`.`
    },
    {
      id: 'bug-10',
      subject: 'mathe',
      deck: 'ma-grenzwerte',
      title: String.raw`Ловушка в ` + '`e`' + String.raw`-пределе и $0 \cdot \infty$`,
      savedBE: '2 BE',
      flawedWork: String.raw`1) $\lim_{n\to\infty} \left(1 + \frac{2}{n-3}\right)^{4n} = e^{2 \cdot 4} = e^8$ *(верно)*, но при $(1 + \frac{2}{3n-3})^{4n}$ ученик теряет $3$ и пишет $e^8$.
2) $\lim_{x \to +\infty} x \cdot e^{-x} = \infty \cdot 0 = 0$.`,
      question: 'Что обязательно снимут в обоих пунктах на FSP?',
      options: [
        String.raw`В (1) потерян знаменатель коэффициента при $n$ ($e^{8/3}$!); в (2) $\infty \cdot 0$ — неопределённость, надо переписать как $\frac{x}{e^x}$ и применить ` + "`l'H`" + String.raw``,
        String.raw`$\infty \cdot 0 = 0$ всегда верно без доказательства`,
        String.raw`В (1) ответ равен $1^\infty = 1$`,
        String.raw`В (2) предел равен $+\infty$`
      ],
      correctIndex: 0,
      explanation: String.raw`Оба бага — из твоей реальной проверки 20 ноября: $\infty \cdot 0$ никогда нельзя сразу приравнивать к $0$, а в ` + '`e`' + String.raw`-пределе делитель $3n$ остаётся в знаменателе показателя.`
    },
    {
      id: 'bug-11',
      subject: 'mathe',
      deck: 'ma-diff',
      title: 'Касательная через Hochpunkt и раннее округление',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Дана $f(x) = (x - 2)e^{-x}$. Найти касательную ` + '`Wendetangente`' + String.raw` в $W(4 \mid 2e^{-4})$.
Ученик находит $m = f'(4) \approx -0{,}018$, затем для $t$ подставляет точку $H(3 \mid e^{-3})$: $0{,}050 = -0{,}018 \cdot 3 + t$.`,
      question: 'Какие ДВЕ ошибки поймает проверяющий?',
      options: [
        String.raw`Подставлен $H(3)$ вместо точки касания $W(4)$, плюс раннее округление $e^{-4}$ сбивает $t$ (надо считать точно в $e^{-4}$ до конца!)`,
        String.raw`У ` + '`Wendetangente`' + String.raw` наклон всегда $m = 0$`,
        String.raw`Нельзя использовать отрицательный наклон $m$`,
        String.raw`Точка $W$ не лежит на касательной`
      ],
      correctIndex: 0,
      explanation: String.raw`Касательная касается кривой в $W$, значит и $m = f'(x_W)$, и подстановка точки для $t$ — строго в $W(x_W \mid f(x_W))$! Точные выражения с $e$ сохраняем до самого последнего знака ` + '`≈`' + String.raw`.`
    },
    {
      id: 'bug-12',
      subject: 'mathe',
      deck: 'ma-algebra',
      title: String.raw`Путаница (A2) и (A3) + проверка $a \star e = 0$`,
      savedBE: '2 BE',
      flawedWork: String.raw`Проверить нейтральный элемент для операции $a \star b = a + b + 3$ на $\mathbb{R}$.
Ученик пишет: «$\forall a \in \mathbb{R}\; \exists e \in \mathbb{R}:\; a \star e = 0 \implies a + e + 3 = 0 \implies e = -a - 3$ — нейтральный элемент!»`,
      question: 'Сколько сразу ошибок в этих двух строчках?',
      options: [
        String.raw`Три ошибки: порядок кванторов ($\exists e \forall a$!), справа должно быть $= a$ (а не $= 0$), и $e$ НЕ может зависеть от $a$!`,
        String.raw`Только одна: ответ должен быть $e = +3$`,
        String.raw`Всё верно, нейтральный элемент равен $-a-3$`,
        String.raw`Операция не ассоциативна`
      ],
      correctIndex: 0,
      explanation: String.raw`Нейтральный элемент один на всю группу: $a + e + 3 = a \implies e = -3$ (константа!).`
    },
    {
      id: 'bug-13',
      subject: 'deutsch',
      deck: 'de-fsp',
      title: 'Сборник реальных багов Deutsch с iPad',
      savedBE: '3–4 BE (Ausdruck)',
      flawedWork: String.raw`Фрагмент эссе из черновика на iPad:
*«Ich bin **darüber überzeugt**, dass **durch der Retouren** viele Ressourcen verschwendet werden. Das ist **eine gute Weg**, und **ist** die Durchführung **von diese Projekte sind** sinnvoll?»*`,
      question: 'Сколько грамматических ошибок в этом абзаце и какая правильная версия?',
      options: [
        String.raw`5 ошибок: **davon** überzeugt; durch **die** Retouren; **ein guter** Weg; **von diesen Projekten** (или *dieser Projekte*); убрать второе **sind**`,
        String.raw`2 ошибки: только *darüber* и *eine gute Weg*`,
        String.raw`Ошибок нет, всё звучит академично`,
        String.raw`Надо заменить *dass* на *weil*`
      ],
      correctIndex: 0,
      explanation: String.raw`Все 5 ошибок взяты прямо из твоих ноябрьских черновиков ` + '`Vorbereitung Klausur.pdf`' + String.raw`: перед сдачей работы в TP делай 3-минутный чек ровно по этим 5 пунктам!`
    },
    {
      id: 'bug-14',
      subject: 'physik',
      deck: 'ph-gravitation',
      title: 'Двойная ошибка в расчёте орбиты',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Спутник летит на высоте $h = 400\text{ km}$ над Землёй ($R_E = 6378\text{ km}$).
Ученик подставляет в $\frac{T^2}{r^3} = \frac{4\pi^2}{GM_E}$ значение $r = 400\,000\text{ m}$, а в формуле $E_{\text{pot}}$ пишет $+G\frac{M_E m}{r}$ (с плюсом).`,
      question: 'Какие 2 критических правила темы нарушены?',
      options: [
        String.raw`1) В орбите $r = R_E + h = 6778\text{ km}$ (до центра!); 2) $E_{\text{pot}}(r) = -G\frac{Mm}{r}$ всегда отрицательна`,
        String.raw`Нужно перевести километры в сантиметры`,
        String.raw`В формуле Кеплера стоит $r^2$, а не $r^3$`,
        String.raw`$M_E$ нужно заменить на массу спутника $m$`
      ],
      correctIndex: 0,
      explanation: String.raw`1) Расстояние всегда берётся от центра масс планеты: $r = R_E + h$. 2) При $E_{\text{pot}}(\infty) = 0$ энергия внутри гравитационного поля строго отрицательна.`
    },
    {
      id: 'bug-15',
      subject: 'physik',
      deck: 'ph-rotation',
      title: 'Оформление FSP (г = 9,8, скобки, приближение)',
      savedBE: '1,5–2 BE',
      flawedWork: String.raw`Ученик пишет в ` + '`Aufgabe 1`' + String.raw`:
$$h_1 = \frac{v^2}{g} = \frac{2^2}{9{,}8} = 0{,}407\text{ m}$$`,
      question: 'Какие 4 мелких косяка оформления срежут баллы на FSP?',
      options: [
        String.raw`1) $g = 9{,}81\text{ m/s}^2$ (не $9{,}8$!); 2) нет единиц в дроби; 3) ` + '`=`' + String.raw` вместо ` + '`≈`' + String.raw`; 4) $4/9{,}81 = 0{,}4077 \approx 0{,}41\text{ m}$ (ошибка округления)`,
        String.raw`Всё оформлено идеально для FSP`,
        String.raw`Забыл домножить на массу $m$`,
        String.raw`В полом цилиндре $h_1 = \frac{v^2}{2g}$`
      ],
      correctIndex: 0,
      explanation: String.raw`Эти 0,5–1 BE на каждой задаче складываются в целую оценку по итогу работы. Всегда: $g = 9{,}81$, единицы внутри дроби, ` + '`≈`' + String.raw` и верное округление!`
    },
    {
      id: 'bug-16',
      subject: 'physik',
      deck: 'ph-schwingungen',
      title: 'Минус «из воздуха» + потеря знака в DGL маятника',
      savedBE: '1,5–2 BE',
      flawedWork: String.raw`Вывод ` + '`DGL`' + String.raw` физического маятника:
$$M = d\cdot m g \sin\varphi \implies I_A \ddot{\varphi} = d m g \sin\varphi \implies \ddot{\varphi} + \frac{mgd}{I_A}\varphi = 0$$`,
      question: 'Какие ДВЕ ошибки оформления и логики здесь пойманы?',
      options: [
        String.raw`1) Минус в ` + '`DGL`' + String.raw` появился «из воздуха» (его нужно ставить сразу: $M = -dmg\sin\varphi$); 2) после $\sin\varphi \approx \varphi$ нужно ставить ` + '`≈`' + String.raw`, а не ` + '`=`' + String.raw``,
        String.raw`Всё правильно, знак можно дописать потом`,
        String.raw`Не нужно делить на $I_A$`,
        String.raw`Должно быть $\cos\varphi$ вместо $\sin\varphi$`
      ],
      correctIndex: 0,
      explanation: String.raw`Реальный баг из ` + '`SLABYE_MESTA_FSP.md`' + String.raw`: знак «$-$» обязан появиться сразу в моменте/силе с пояснением ` + '`entgegengesetzt zu φ`' + String.raw`, а после ` + '`Kleinwinkelnäherung`' + String.raw` пишем ` + '`≈`' + String.raw`.`
    },
    {
      id: 'bug-17',
      subject: 'physik',
      deck: 'ph-schwingungen',
      title: 'Подстановка $v = 0$ внутрь DGL и потеря $\\not\\equiv 0$',
      savedBE: '2 BE',
      flawedWork: String.raw`Ученик проверяет ` + '`Ansatz`' + String.raw` $\varphi(t) = A\sin(\omega t + \psi_0)$:
$$-A\omega^2\sin(\omega t + \psi_0) = -\frac{g}{l} A\sin(\omega t + \psi_0) \implies \omega = \sqrt{\frac{g}{l}}$$
А для поиска $A$ и $\psi_0$ он подставляет $v(0) = 0$ прямо в ` + '`DGL`' + String.raw`.`,
      question: 'Что здесь не так по критериям FSP?',
      options: [
        String.raw`Надо перенести в одну часть, вынести $A\sin(\dots) \not\equiv 0$ за скобки; а $v(0) = 0$ подставлять в $\dot{\varphi}(0)$, НЕ в ` + '`DGL`' + String.raw``,
        String.raw`Можно сразу сократить $\sin(\omega t + \psi_0)$ без пояснений`,
        String.raw`Скорость $v(0) = 0$ даёт $\psi_0 = 0$`,
        String.raw`Ускорение при $v = 0$ тоже равно нулю`
      ],
      correctIndex: 0,
      explanation: String.raw`Делить на $\sin(\dots)$ просто так нельзя (в отдельные моменты он равен $0$), нужно вынести за скобку и указать $\not\equiv 0$. Начальные условия задаются в $\varphi(0)$ и $\dot{\varphi}(0)$!`
    },
    {
      id: 'bug-18',
      subject: 'physik',
      deck: 'ph-energie-impuls',
      title: 'Неупругий удар через EES',
      savedBE: '3–4 BE',
      flawedWork: String.raw`Пуля массы $m_1 = 10\text{ g}$ со скоростью $v_1 = 400\text{ m/s}$ попадает в покоящийся брусок $m_2 = 1{,}99\text{ kg}$ на нити и застревает в нём.
Ученик считает высоту подъёма бруска так: $$\frac{1}{2} m_1 v_1^2 = (m_1 + m_2) g h \implies h = 40{,}8\text{ m}$$`,
      question: String.raw`Почему высота получилась космической ($40{,}8\text{ m}$ вместо $\sim 0{,}20\text{ m}$)?`,
      options: [
        String.raw`При неупругом застревании механическая энергия НЕ сохраняется! В момент удара работает только ` + '`IES`' + String.raw` ($u = 2\text{ m/s}$), и лишь потом ` + '`EES`' + String.raw``,
        String.raw`Забыл перевести $10\text{ g}$ в $\text{kg}$`,
        String.raw`Надо учитывать сопротивление воздуха`,
        String.raw`Масса $m_1$ не входит в правую часть`
      ],
      correctIndex: 0,
      explanation: String.raw`Почти $99{,}5\%$ энергии пули ушло в тепло и разрыв дерева! Правильно: $u = \frac{0{,}01\cdot 400}{2{,}00} = 2{,}0\text{ m/s}$, затем $h = \frac{u^2}{2g} = \frac{4}{19{,}62} \approx 0{,}204\text{ m}$.`
    },
    {
      id: 'bug-19',
      subject: 'physik',
      deck: 'ph-energie-impuls',
      title: 'Потеря знака скорости при встречном упругом ударе',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Шар 1 ($m_1 = 2\text{ kg}$) летит вправо со скоростью $5\text{ m/s}$, шар 2 ($m_2 = 1\text{ kg}$) летит **навстречу** со скоростью $4\text{ m/s}$.
Ученик подставляет в ` + '`IES`' + String.raw`: $2\cdot 5 + 1\cdot 4 = 2 u_1 + 1 u_2$.`,
      question: 'Где ошибка в первой же строке?',
      options: [
        String.raw`Импульс — вектор! Навстречу значит $v_2 = -4\text{ m/s}$ (минус!), то есть $p_{\text{vor}} = 2\cdot 5 + 1\cdot (-4) = +6\text{ N}\cdot\text{s}$`,
        String.raw`Надо складывать кинетические энергии, а не импульсы`,
        String.raw`Массы тоже имеют знак минус`,
        String.raw`У второго шара скорость $v_2 = 0$`
      ],
      correctIndex: 0,
      explanation: String.raw`Для $v$ на одной оси направление задаётся знаком $+$ и $-$. Потеря минуса при встречном движении полностью ломает ответ.`
    },
    {
      id: 'bug-20',
      subject: 'mathe',
      deck: 'ma-diff',
      title: 'Объединение интервалов монотонности через ∪',
      savedBE: '1 BE',
      flawedWork: String.raw`Функция $f(x) = \frac{1}{x}$ имеет $D_f = \mathbb{R}\setminus\{0\}$ и $f'(x) = -\frac{1}{x^2} < 0$ при всех $x \neq 0$.
Ученик пишет: *$G_f$ ` + '`streng monoton abnehmend`' + String.raw` in $]-\infty; 0[ \;\cup\; ]0; +\infty[$*.`,
      question: 'Почему преподаватель снимет 0,5–1 BE за значок $\cup$?',
      options: [
        String.raw`Нельзя объединять интервалы монотонности через $\cup$ через точку разрыва $x = 0$: при $x_1 = -1 < x_2 = +1$ будет $f(-1) = -1 < f(1) = +1$! Надо писать словом «und in»`,
        String.raw`Надо писать квадратные скобки $[-\infty; 0]$`,
        String.raw`Функция $1/x$ строго возрастает`,
        String.raw`В нуле есть экстремум`
      ],
      correctIndex: 0,
      explanation: String.raw`На объединённом множестве функция не монотонна (она скачет с $-\infty$ на $+\infty$). В FSP пишем строго раздельно: *«sma in $]-\infty; 0[$ und in $]0; +\infty[$»*!`
    },
    {
      id: 'bug-21',
      subject: 'mathe',
      deck: 'ma-diff',
      title: 'Поиск $D_f$ ПОСЛЕ сокращения дроби',
      savedBE: '1–2 BE',
      flawedWork: String.raw`Дана $f(x) = \frac{x^2 - 4}{x - 2}$.
Ученик сразу раскладывает и сокращает: $f(x) = \frac{(x-2)(x+2)}{x-2} = x + 2 \implies D_f = \mathbb{R}$.`,
      question: 'Какая классическая ошибка FSP сделана на шаге 1?',
      options: [
        String.raw`Область определения $D_f$ ищется СТРОГО ДО любых сокращений: знаменатель $x - 2 \neq 0 \implies D_f = \mathbb{R}\setminus\{2\}$ (в $x=2$ ` + '`hebbare Lücke`' + String.raw`!)`,
        String.raw`Разность квадратов разложена неверно`,
        String.raw`В $x = 2$ вертикальная асимптота`,
        String.raw`Функция не определена при $x = -2$`
      ],
      correctIndex: 0,
      explanation: String.raw`После сокращения меняется сама функция (у неё «залечивается» дырка в $x = 2$). Поэтому всегда сначала пишем $D_f$ по исходной формуле!`
    },
    {
      id: 'bug-22',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      title: 'Площадь через один интеграл при смене знака',
      savedBE: '2–3 BE',
      flawedWork: String.raw`Найти площадь между графиком $f(x) = x^3 - x$ и осью $x$ на $[-1; 1]$.
Ученик считает: $$A = \int_{-1}^{1} (x^3 - x)\,dx = \left[\frac{x^4}{4} - \frac{x^2}{2}\right]_{-1}^{1} = 0$$`,
      question: 'Почему получилось $A = 0$, хотя на $[-1; 1]$ очевидно есть площадь?',
      options: [
        String.raw`В $x = 0$ функция меняет знак! Нужно разбить по нулю на два интеграла с модулем: $A = |\int_{-1}^0 f\,dx| + |\int_0^1 f\,dx| = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$`,
        String.raw`Первообразная от $x^3$ равна $3x^2$`,
        String.raw`Надо считать от $0$ до $1$ без $-1$`,
        String.raw`Площадь нечётной функции всегда $0$`
      ],
      correctIndex: 0,
      explanation: String.raw`На $[-1; 0]$ график выше оси ($+\frac{1}{4}$), на $[0; 1]$ — ниже ($-\frac{1}{4}$). Один общий интеграл (` + '`Flächenbilanz`' + String.raw`) дал $0$, а геометрическая площадь (` + '`Flächeninhalt`' + String.raw`) требует разбиения по нулям!`
    },
    {
      id: 'bug-23',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      title: 'Косинус вместо синуса для угла «прямая–плоскость»',
      savedBE: '1–2 BE',
      flawedWork: String.raw`Найти угол $\alpha$ между прямой $g$ (направляющий $\vec{u}$) и плоскостью $E$ (нормаль $\vec{n}$).
Ученик пишет: $$\cos\alpha = \frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}|\cdot|\vec{n}|}$$`,
      question: 'Что нужно исправить в этой формуле?',
      options: [
        String.raw`Это косинус угла до нормали $\vec{n}$, а до самой плоскости $E$ угол дополнительный ($90^\circ - \varphi$): поэтому $\sin\alpha = \frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}||\vec{n}|}$`,
        String.raw`Убрать модуль в числителе`,
        String.raw`Заменить $\vec{u}\cdot\vec{n}$ на $\vec{u}\times\vec{n}$`,
        String.raw`Формула верна, ничего менять не нужно`
      ],
      correctIndex: 0,
      explanation: String.raw`Вектор $\vec{n}$ перпендикулярен плоскости! Поэтому если $\vec{u} \parallel E$, то $\vec{u} \perp \vec{n} \implies \vec{u}\cdot\vec{n} = 0$, и именно $\sin\alpha = 0 \Rightarrow \alpha = 0^\circ$ даёт верный ответ.`
    },
    {
      id: 'bug-24',
      subject: 'mathe',
      deck: 'ma-algebra',
      title: 'Полная индукция: потеря $\\sum$ и «очевидное» неравенство',
      savedBE: '1,5–2 BE',
      flawedWork: String.raw`Доказать $2^n > n^2$ для $n \ge 5$:
` + '`I.S.`' + String.raw` $n \to n+1$: $2^{n+1} = 2\cdot 2^n > 2n^2 > (n+1)^2$ *(очевидно)* — ч.т.д.`,
      question: 'За что здесь снизят баллы на FSP?',
      options: [
        String.raw`Нельзя объявлять $2n^2 > (n+1)^2$ «очевидным»! Нужно алгебраически показать: $2n^2 - (n+1)^2 = n^2 - 2n - 1 = (n-1)^2 - 2 > 0$ при $n \ge 5$, и в начале ` + '`I.S.`' + String.raw` писать ` + '`z.z.:`' + String.raw``,
        String.raw`База индукции должна быть $n = 1$`,
        String.raw`Нельзя умножать $2 \cdot 2^n$`,
        String.raw`При $n = 5$ имеем $32 < 25$`
      ],
      correctIndex: 0,
      explanation: String.raw`Баг из ` + '`SLABYE_MESTA_FSP.md`' + String.raw`: при $n = 3$ неравенство $2n^2 > (n+1)^2$ вообще неверно ($18 > 16$, а при $n=2$: $8 < 9$), поэтому переход обязан быть доказан алгебраически!`
    },
    {
      id: 'bug-25',
      subject: 'physik',
      deck: 'ph-fehler',
      title: 'Относительная погрешность суммы',
      savedBE: '2 BE',
      flawedWork: String.raw`Дана формула разности длин $L = l_1 - l_2$, где $l_1 = 50{,}0\text{ cm} \pm 0{,}2\text{ cm}$ и $l_2 = 48{,}0\text{ cm} \pm 0{,}2\text{ cm}$.
Ученик считает: $$\frac{\Delta L}{L} = \frac{\Delta l_1}{l_1} + \frac{\Delta l_2}{l_2} = 0{,}4\% + 0{,}42\% = 0{,}82\% \implies \Delta L \approx 0{,}016\text{ cm}$$`,
      question: 'Почему погрешность $L$ получилась нелепо крошечной?',
      options: [
        String.raw`Для суммы и разности складываются АБСОЛЮТНЫЕ погрешности ($\Delta L = \Delta l_1 + \Delta l_2 = 0{,}4\text{ cm}$, то есть $20\%$!), а не относительные`,
        String.raw`Погрешности нужно вычитать: $0{,}2 - 0{,}2 = 0$`,
        String.raw`Надо перевести сантиметры в метры`,
        String.raw`Множитель степени равен 2`
      ],
      correctIndex: 0,
      explanation: String.raw`Относительные погрешности складываются ТОЛЬКО для произведений/частных/степеней! Вычитание близких величин ($50 - 48 = 2$) резко увеличивает относительную погрешность до $20\%$!`
    },
    {
      id: 'bug-26',
      subject: 'mathe',
      deck: 'ma-algebra',
      title: 'Symmetrie в $R_7$: замена $x \\leftrightarrow y$ только с одной стороны',
      savedBE: '2 BE',
      flawedWork: String.raw`Дано $R_7 = \{(x; y) \in \mathbb{N}_0 \times \mathbb{N}_0 \mid x \cdot y = x \cdot x\}$.
Ученик проверяет ` + '`Symmetrie`' + String.raw`:
$$x \cdot y = x \cdot x \implies y \cdot x = x \cdot x \implies x \cdot y = x \cdot x \implies \text{symmetrisch}$$`,
      question: 'Где критическая ошибка при проверке $(y; x) \in R_7$?',
      options: [
        String.raw`Не поменял $x \leftrightarrow y$ справа: для $(y; x) \in R_7$ условие $y \cdot x = y \cdot y$; контрпример $(0; 1) \in R_7$, но $(1; 0) \notin R_7$`,
        String.raw`Нужно было делить на $x$`,
        String.raw`В $\mathbb{N}_0$ нет числа $0$`,
        String.raw`Нужно проверять $x + y = x^2$`
      ],
      correctIndex: 0,
      explanation: String.raw`Условие задаётся слотами ` + '`(ПЕРВОЕ; ВТОРОЕ)`' + String.raw`: $\text{ПЕРВОЕ} \cdot \text{ВТОРОЕ} = \text{ПЕРВОЕ}^2$. Для пары $(y; x)$ справа обязано стоять $y \cdot y$!`
    },
    {
      id: 'bug-27',
      subject: 'mathe',
      deck: 'ma-algebra',
      title: 'Деление на $x$ без проверки $x \\neq 0$ в $\\mathbb{N}_0$',
      savedBE: '2 BE',
      flawedWork: String.raw`Для $R_7 = \{(x; y) \in \mathbb{N}_0 \times \mathbb{N}_0 \mid x \cdot y = x \cdot x\}$ ученик проверяет ` + '`Antisymmetrie`' + String.raw`:
$$x \cdot y = x \cdot x \;\big|\; :x \implies y = x$$
$$y \cdot x = y \cdot y \;\big|\; :y \implies x = y \implies \text{antisymmetrisch}$$`,
      question: 'Почему проверяющий снимет баллы за это «доказательство»?',
      options: [
        String.raw`На $x$ и $y$ нельзя делить, так как $0 \in \mathbb{N}_0$! Нужно приравнять $x^2 = x y = y x = y^2 \Rightarrow x^2 = y^2 \stackrel{x,y\in\mathbb{N}_0}{\Longrightarrow} x = y$`,
        String.raw`Антисимметрия здесь не выполняется`,
        String.raw`На $y$ делить можно, нельзя только на $x$`,
        String.raw`Нужно проверять контрпример $x = 1, y = 2$`
      ],
      correctIndex: 0,
      explanation: String.raw`Деление на переменную без оговорки $x \neq 0$ теряет корень $x = 0$ (и незаконно при $0 \in \mathbb{N}_0$). Без деления $x^2 = y^2$ на $\mathbb{N}_0$ сразу даёт $x = y$ даже для нуля!`
    },
    {
      id: 'bug-28',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      title: 'Несобственный интеграл: $\\int f\\cdot g$ и знак $x^{-n}$',
      savedBE: '3 BE',
      flawedWork: String.raw`Ученик считает $\int_1^\infty \frac{x^2+2}{x^4}\,dx$:
$$= \lim_{b\to\infty}\int_1^b \frac{1}{x^2}\left(1 + \frac{2}{x^2}\right)dx = \lim_{b\to\infty}\left[\frac{3}{x^3}\left(x + \frac{6}{x^3}\right)\right]_1^b = -21$$`,
      question: 'Какие 2 грубые ошибки дали физически невозможный ответ $-21$ для положительной функции?',
      options: [
        String.raw`Нельзя интегрировать произведение по кускам, и $\int x^{-2}\,dx = -\frac{1}{x}$, $\int 2x^{-4}\,dx = -\frac{2}{3x^3}$ (правильный ответ: $\frac{5}{3}$)`,
        String.raw`Нельзя заменять верхний предел на $b \to \infty$`,
        String.raw`Нужно применять правило Лопиталя`,
        String.raw`На $[1; \infty)$ интеграл расходится`
      ],
      correctIndex: 0,
      explanation: String.raw`Разбиваем почленно: $x^{-2} + 2x^{-4} \Rightarrow \lim_{b\to\infty}\left[-\frac{1}{x} - \frac{2}{3x^3}\right]_1^b = 0 - (-1 - \frac{2}{3}) = \frac{5}{3} > 0$.`
    },
    {
      id: 'bug-29',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      title: 'Вынесение $e^t$ за знак $\\int\\dots dt$ при замене',
      savedBE: '2 BE',
      flawedWork: String.raw`Для $\int x e^{x^2}\,dx$ при $t = x^2,\; dx = \frac{dt}{2x}$ ученик пишет:
$$= \int \sqrt{t}\,e^t\,\frac{dt}{2x} = e^t \int \sqrt{t}\,\frac{dt}{2x}$$`,
      question: 'В чём здесь двойной сбой?',
      options: [
        String.raw`Нельзя заменять $x$ на $\sqrt{t}$ (он должен сократиться с $\frac{dt}{2x}$) и строго запрещено выносить $e^t$ за знак интеграла по $dt$`,
        String.raw`Нужно было взять $u = e^{x^2}$ в Partielle Integration`,
        String.raw`Производная от $x^2$ равна $x$, а не $2x$`,
        String.raw`Не хватает модуля $|t|$`
      ],
      correctIndex: 0,
      explanation: String.raw`Переменная интегрирования $t$ не является константой! Правильно: $\int x e^t \frac{dt}{2x} = \frac{1}{2}\int e^t\,dt = \frac{1}{2}e^{x^2} + C$.`
    },
    {
      id: 'bug-30',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      title: 'Формула Кулона в плоском конденсаторе и единицы $E$',
      savedBE: '3 BE',
      flawedWork: String.raw`Для плоского конденсатора ($A = 0{,}04\text{ m}^2,\; d = 0{,}003\text{ m},\; U = 500\text{ V}$) ученик находит $E = \frac{U}{d} \approx 166666{,}7\text{ N}\cdot\text{m}^2\cdot\text{C}$, а заряд ищет так:
$$E = \frac{1}{4\pi\varepsilon_0}\frac{Q}{d^2} \implies Q = E\cdot d^2 \cdot 4\pi\varepsilon_0$$`,
      question: 'Какие ДВЕ грубые ошибки допущены в этом расчёте?',
      options: [
        String.raw`Формула Кулона работает ТОЛЬКО для точечного заряда (нужно $Q = C U = \varepsilon_0\frac{A}{d}U$), и единица поля $\text{N/C} = \text{V/m}$`,
        String.raw`Нужно было делить $U$ на $A$, а не на $d$`,
        String.raw`В формуле Кулона в знаменателе должен быть $d^3$`,
        String.raw`Единица поля $E$ равна $\text{N}\cdot\text{C}$`
      ],
      correctIndex: 0,
      explanation: String.raw`Если в расчёте конденсатора вообще не использовалась площадь пластин $A$, значит применена не та формула! Через $C = \varepsilon_0\frac{A}{d}$ получаем $Q \approx 5{,}9\cdot 10^{-8}\text{ C}$.`
    },
    {
      id: 'bug-31',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      title: String.raw`Вынесение $-Q^2$ в 3D-диполе и потеря куба в $|\vec{r}-\vec{r}_A|^3$`,
      savedBE: '2–3 BE',
      flawedWork: String.raw`Для $Q_A = +Q$ и $Q_B = -Q$ ученик раскрывает суперпозицию:
$$\vec{E}(x;y;z) = \frac{1}{4\pi\varepsilon_0}\left(Q\frac{\vec{r}-\vec{r}_A}{|\vec{r}-\vec{r}_A|^3} + (-Q)\frac{\vec{r}-\vec{r}_B}{|\vec{r}-\vec{r}_B|^3}\right) = \frac{-Q^2}{4\pi\varepsilon_0}\left(\frac{\vec{r}-\vec{r}_A}{\sqrt{(x-\frac{a}{2})^2+y^2+z^2}} + \dots\right)$$`,
      question: 'Какие 2 критические алгебраические ошибки сделаны при переходе?',
      options: [
        String.raw`При вынесении $Q$ остаётся $+Q(\dots - \dots)$, а не $-Q^2(\dots + \dots)$; в знаменателе потеряна 3-я степень $(\dots)^{3/2}$`,
        String.raw`У потенциала в знаменателе должен быть куб, а у поля — первая степень`,
        String.raw`Заряды надо умножать друг на друга: $Q_A \cdot Q_B = -Q^2$`,
        String.raw`В знаменателе не должно быть квадратного корня`
      ],
      correctIndex: 0,
      explanation: String.raw`Оба бага пойманы 27.11: $Q \cdot \vec{a} + (-Q)\cdot \vec{b} = Q(\vec{a} - \vec{b})$, а $|\vec{r}-\vec{r}_A|^3 = \bigl(\sqrt{(x-a/2)^2+y^2+z^2}\bigr)^3 = (\dots)^{3/2}$.`
    },
    {
      id: 'bug-32',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      title: String.raw`Число $c$ в ` + '`Hilfsebene`' + String.raw` $\neq$ расстояние $d(P; g)$`,
      savedBE: '2–3 BE',
      flawedWork: String.raw`Для $P(7\mid 2\mid 2)$ и прямой $g$ с направляющим $\vec{u} = (2;-1;2)^T$ ученик строит вспомогательную плоскость $H$:
$$2x_1 - x_2 + 2x_3 = 2\cdot 7 - 2 + 2\cdot 2 = 16 \implies d(P; g) = 16$$`,
      question: 'Почему $16$ — это вообще не расстояние $d(P; g)$?',
      options: [
        String.raw`$c = 16$ только «привязывает» плоскость $H$ к точке $P$; дальше нужно найти $F = g \cap H$ и длину $|\overrightarrow{PF}|$ (ответ: $3$)`,
        String.raw`Нужно просто поделить $16$ на $|\vec{u}| = 3$`,
        String.raw`Вместо $\vec{u}$ нужно было взять опорную точку $A$`,
        String.raw`Ответ должен быть $-16$`
      ],
      correctIndex: 0,
      explanation: String.raw`Вопрос из практики 28.11: правая часть $c$ уравнения плоскости $H$ не равна расстоянию. Настоящее расстояние появляется только в шаге 3: $d = |\overrightarrow{PF}|$.`
    },
    {
      id: 'bug-33',
      subject: 'mathe',
      deck: 'ma-integral-geo',
      title: String.raw`Забытый $|\vec{n}|$ в ` + '`HNF`' + String.raw` и тупой угол без модуля`,
      savedBE: '2 BE',
      flawedWork: String.raw`Даны $E: 2x_1 - 2x_2 + x_3 = 6$ и $P(5\mid -4\mid 6)$.
1) $d(P; E) = |2\cdot 5 - 2\cdot (-4) + 6 - 6| = 18$
2) $\cos\varphi = \frac{\vec{u}\cdot\vec{v}}{|\vec{u}||\vec{v}|} = -\frac{1}{2} \implies \varphi = 120^\circ$ (угол между прямыми).`,
      question: 'Какие ДВЕ ошибки 3D-геометрии здесь сделаны?',
      options: [
        String.raw`1) Не разделил на $|\vec{n}| = 3$ ($d = 18/3 = 6$); 2) Забыл модуль $|\vec{u}\cdot\vec{v}|$ — угол между прямыми всегда острый ($\le 90^\circ$, тут $60^\circ$)`,
        String.raw`Всё верно, в ` + '`HNF`' + String.raw` на $|\vec{n}|$ не делят`,
        String.raw`Модуль в числителе не нужен для прямых`,
        String.raw`Угол между прямыми всегда $120^\circ$`
      ],
      correctIndex: 0,
      explanation: String.raw`В ` + '`HNF`' + String.raw` всегда делим на длину нормали $|\vec{n}|$, а в углах между прямыми/плоскостями всегда ставим модуль сверху.`
    },
    {
      id: 'bug-34',
      subject: 'deutsch',
      deck: 'de-fsp',
      title: String.raw`Gerundivum и Partizip I с отделяемой приставкой ` + '`um-`' + String.raw``,
      savedBE: '2 BE',
      flawedWork: String.raw`Превратить в ` + '`Linksattribut`' + String.raw` / ` + '`Gerundivum`' + String.raw`: *«Sonnenlicht, das umgewandelt werden muss»* и *«Roboter, der ein Schaltbrett betätigt»*.
Ученик пишет: *«die zu umwandelte Sonnenlicht»* и *«einen Betätigte Roboter»*.`,
      question: 'Какие 3 ошибки допущены в конструкциях с причастиями?',
      options: [
        String.raw`1) Актив и ` + '`Gerundivum`' + String.raw` строятся от **Partizip I** (` + '`betätigend-`, `umzuwandelnd-`' + String.raw`), а не II; 2) ` + '`zu`' + String.raw` внутрь приставки ` + '`um-`' + String.raw`; 3) род ` + '`das`' + String.raw` Sonnenlicht (` + '`umzuwandelndes`' + String.raw`)`,
        String.raw`Причастия пишутся с заглавной буквы`,
        String.raw`В ` + '`Gerundivum`' + String.raw` всегда используется Partizip II`,
        String.raw`Перед приставкой ` + '`um-`' + String.raw` ставится ` + '`zu umwandelnd`' + String.raw``
      ],
      correctIndex: 0,
      explanation: String.raw`Реальный баг из ` + '`Roboter #1–#4`' + String.raw` (27.11): при отделяемой приставке ` + '`zu`' + String.raw` встаёт внутрь (` + '`umzuwandelndes Sonnenlicht`' + String.raw`), а активное причастие — от ` + '`Infinitiv + d`' + String.raw` (` + '`einen ... betätigenden Roboter`' + String.raw`, с маленькой буквы!).`
    },
    {
      id: 'bug-35',
      subject: 'deutsch',
      deck: 'de-fsp',
      title: String.raw`Словообразование в Nominalisierung и артикли (Roboter)`,
      savedBE: '2 BE',
      flawedWork: String.raw`Трансформация в ` + '`Nominalstil`' + String.raw`:
*«weil ein Computerprogramm die Überwachung übernimmt»* → *«wegen **übernimm** der Überwachung»*, *«**für Versorgung** der Menschen»*, *«die nicht zu **beneidende** Ingenieure»*.`,
      question: 'Исправь все 3 грамматические ошибки разом!',
      options: [
        String.raw`1) ` + '`wegen der Übernahme`' + String.raw` (точное сущ., не глагол); 2) ` + '`zur Versorgung`' + String.raw` (нужен артикль); 3) ` + '`die nicht zu beneidenden Ingenieure`' + String.raw` (после ` + '`die`' + String.raw` в Pl. всегда ` + '`-en`' + String.raw`)`,
        String.raw`После ` + '`die`' + String.raw` в множественном числе пишется ` + '`-e`' + String.raw``,
        String.raw`После ` + '`wegen`' + String.raw` глагол ставится в императиве`,
        String.raw`Предлог ` + '`für`' + String.raw` никогда не требует артикля`
      ],
      correctIndex: 0,
      explanation: String.raw`Все три ошибки из ` + '`SLABYE_MESTA_FSP.md`' + String.raw` (27.11): в номинализации проверяй точное существительное, сохраняй артикль (` + '`zur / durch das`' + String.raw`) и окончание ` + '`-en`' + String.raw` после ` + '`die`' + String.raw` во мн.ч.`
    },
    {
      id: 'bug-36',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      title: String.raw`Закон Гаусса: $Q_{\text{innen}} = 0$ и векторы $\vec{E} \cdot d\vec{A}$`,
      savedBE: '2 BE',
      flawedWork: String.raw`Найти поле $E(r)$ внутри заряженной металлической сферы радиуса $R_0$ ($r < R_0$).
Ученик пишет: *$Q > 0$ deshalb $Q_{\text{innen}} = 0$*, а снаружи: *$\vec{E} = \frac{Q}{4\pi\varepsilon_0 r^2}$*.`,
      question: 'За что снизят баллы по оформлению закона Гаусса?',
      options: [
        String.raw`1) Причина $Q_{\text{innen}} = 0$ — не «$Q>0$», а «$r < R_0$, весь заряд на оболочке $R_0$»; 2) нельзя приравнивать вектор $\vec{E}$ к скаляру!`,
        String.raw`Внутри сферы поле равно $E = \frac{Q}{4\pi\varepsilon_0 R_0^2}$`,
        String.raw`Площадь сферы $2\pi r^2$`,
        String.raw`Закон Гаусса не работает для сфер`
      ],
      correctIndex: 0,
      explanation: String.raw`После раскрытия скалярного произведения $\vec{E}\cdot d\vec{A} = E\,dA$ при $\vec{E}\parallel d\vec{A}$ выносится именно модуль $|\vec{E}| = E(r) = \text{const}$ на сфере!`
    },
    {
      id: 'bug-37',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      title: String.raw`RC-цепь: $e$ как заряд электрона и $I = U_C/R$`,
      savedBE: '3 P',
      flawedWork: String.raw`При зарядке конденсатора от $U_0 = 10\text{ V}$ через $R = 25\text{ k}\Omega$ ($\tau = 10\text{ s}$) при $t = 10\text{ s}$ ученик пишет:
$$U_C(10) = 10\left(1 - (1{,}6\cdot 10^{-19})^{-1}\right), \qquad I(10) = \frac{U_C}{R}$$`,
      question: 'Какие ДВЕ грубые ошибки допущены в этом расчёте?',
      options: [
        String.raw`1) $e \approx 2{,}718$ — число Эйлера (не заряд $1{,}6\cdot 10^{-19}$); 2) ток через резистор $I = \frac{U_0 - U_C}{R}$, а не $\frac{U_C}{R}$!`,
        String.raw`1) $\tau = R / C$; 2) нужно $U_C(t) = U_0 e^{-t/\tau}$ при зарядке`,
        String.raw`1) $e = 9{,}1\cdot 10^{-31}$; 2) ток постоянен и равен $I_0$`,
        String.raw`Нужно перевести время в миллисекунды`
      ],
      correctIndex: 0,
      explanation: String.raw`Реальные ошибки 02.12: в $e^{-t/\tau}$ стоит математическое число Эйлера ($U_C(10\text{ s}) = 10(1 - e^{-1}) \approx 6{,}32\text{ V}$), а на резисторе остаётся $U_R = U_0 - U_C \approx 3{,}68\text{ V}$.`
    },
    {
      id: 'bug-38',
      subject: 'physik',
      deck: 'ph-elektro-mag',
      title: String.raw`Netzwerke: лишняя двойка $2 R_{23}$ и не тот резистор для $U_1$`,
      savedBE: '2–3 P',
      flawedWork: String.raw`Вольтметр $U_1$ подключён параллельно к $R_1$, а за ним стоит развилка $R_2 \parallel R_3$. Ученик пишет:
$$U_1 = R_r \cdot I_r, \quad I_r = I_2 = I_3 = I_4 \implies R_r + R_1 + 2R_{23} = \frac{U}{I}$$`,
      question: 'В чём здесь двойная ошибка цепей постоянного тока?',
      options: [
        String.raw`1) Вольтметр $U_1$ меряет $R_1\cdot I$ (строго свой резистор); 2) на развилке ток делится ($I = I_2+I_3$), поэтому $R_{\text{ges}} = R_r + R_1 + R_{23}$ без двойки!`,
        String.raw`Нужно сложить $R_2 + R_3$ вместо обратных сопротивлений`,
        String.raw`Идеальный вольтметр забирает половину тока на себя`,
        String.raw`В последовательной цепи складываются токи, а не сопротивления`
      ],
      correctIndex: 0,
      explanation: String.raw`После замены параллельного участка $R_2 \parallel R_3$ на $R_{23}$ через него течёт один главный ток $I$ — удваивать $R_{23}$ нельзя!`
    }
  ];
})();
