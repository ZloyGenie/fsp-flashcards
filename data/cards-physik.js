(function () {
  window.FSP_DATA = window.FSP_DATA || {};

  window.FSP_DATA.cardsPhysik = [
    // ================= I. FEHLERRECHNUNG =================
    {
      id: 'ph-feh-01',
      deck: 'ph-fehler',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Максимальная абсолютная погрешность косвенного измерения $f(x_1, x_2, \dots)$ (**Größtfehler**)`,
      back: String.raw`$$\Delta f = \left|\frac{\partial f}{\partial x_1}\right|\Delta x_1 + \left|\frac{\partial f}{\partial x_2}\right|\Delta x_2 + \dots$$
Все частные производные берутся **по модулю**, чтобы ошибки складывались в худшую сторону.`,
      matchFront: String.raw`Größtfehler $\Delta f$`,
      matchBack: String.raw`$\sum \left|\frac{\partial f}{\partial x_i}\right|\Delta x_i$`,
      hint: String.raw`Сумма модулей частных производных, умноженных на $\Delta x_i$.`,
      tags: ['Fehlerrechnung']
    },
    {
      id: 'ph-feh-02',
      deck: 'ph-fehler',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Случайная погрешность (**Gauß'sche Fehlerfortpflanzung**) для $f(x_1, x_2, \dots)$`,
      back: String.raw`$$\Delta f = \sqrt{\left(\frac{\partial f}{\partial x_1}\Delta x_1\right)^2 + \left(\frac{\partial f}{\partial x_2}\Delta x_2\right)^2 + \dots}$$`,
      matchFront: String.raw`Gauß'sche Fehlerfortpflanzung`,
      matchBack: String.raw`$\sqrt{\sum \left(\frac{\partial f}{\partial x_i}\Delta x_i\right)^2}$`,
      hint: String.raw`Корень из суммы квадратов.`,
      tags: ['Fehlerrechnung']
    },
    {
      id: 'ph-feh-03',
      deck: 'ph-fehler',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Относительная максимальная погрешность произведения/степени $f = c \cdot a^p \cdot b^q$`,
      back: String.raw`$$\frac{\Delta f}{|f|} = |p|\frac{\Delta a}{|a|} + |q|\frac{\Delta b}{|b|}$$
Константа $c$ без погрешности пропадает! Отрицательные степени (деление, например $b^{-2}$) дают $+2\frac{\Delta b}{|b|}$.`,
      matchFront: String.raw`Относительная погрешность $c\cdot a^p \cdot b^q$`,
      matchBack: String.raw`$|p|\frac{\Delta a}{|a|} + |q|\frac{\Delta b}{|b|}$`,
      hint: String.raw`Показатели степеней по модулю выносятся вперёд.`,
      trap: String.raw`Для суммы/разности $f = a \pm b$ складываются АБСОЛЮТНЫЕ погрешности $\Delta a + \Delta b$, а не относительные!`,
      tags: ['Fehlerrechnung']
    },
    {
      id: 'ph-feh-04',
      deck: 'ph-fehler',
      subject: 'physik',
      type: 'trap',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Ловушка FSP: как округлять погрешность $\Delta f$ и итоговый результат $f \pm \Delta f$?`,
      back: String.raw`1. Погрешность $\Delta f$ округляют до **1–2 значащих цифр** (обычно 1, или 2 если первая цифра ` + '`1`' + String.raw` или ` + '`2`' + String.raw`, **округляя вверх** при сомнении).
2. Значение $f$ округляют до **того же десятичного разряда**, что и $\Delta f$ (например: $g = (9{,}8 \pm 0{,}2)\text{ m/s}^2$).`,
      matchFront: String.raw`Округление ответа $f \pm \Delta f$`,
      matchBack: String.raw`$\Delta f$ до 1–2 зн. цифр; $f$ до разряда $\Delta f$`,
      hint: String.raw`Нельзя писать $9{,}8123 \pm 0{,}2$.`,
      tags: ['Fehlerrechnung', 'Оформление']
    },

    // ================= II. KINEMATIK =================
    {
      id: 'ph-kin-01',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Уравнения координат и скоростей при косом броске (**schräger Wurf**) под углом $\alpha$`,
      back: String.raw`$$x(t) = (v_0\cos\alpha)\,t, \qquad y(t) = y_0 + (v_0\sin\alpha)\,t - \frac{1}{2}gt^2$$
$$v_x(t) = v_0\cos\alpha, \qquad v_y(t) = v_0\sin\alpha - gt$$`,
      matchFront: String.raw`Координаты $x(t), y(t)$ (schräger Wurf)`,
      matchBack: String.raw`$x = v_0\cos\alpha\cdot t,\; y = y_0 + v_0\sin\alpha\cdot t - \frac{1}{2}gt^2$`,
      hint: String.raw`По $x$ равномерно, по $y$ равноускоренно с $-g$.`,
      tags: ['Kinematik']
    },
    {
      id: 'ph-kin-02',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Время подъёма $t_{\text{steig}}$, макс. высота $h_{\max}$ и дальность $x_{\max}$ ($y_0 = 0$) при косом броске`,
      back: String.raw`- В вершине $v_y = 0$: $$t_{\text{steig}} = \frac{v_0\sin\alpha}{g}, \qquad h_{\max} = y_0 + \frac{(v_0\sin\alpha)^2}{2g}$$
- Дальность при старте и финише на одном уровне ($y = 0$):
  $$x_{\max} = \frac{v_0^2 \sin(2\alpha)}{g} \quad (\text{максимум при }\alpha = 45^\circ)$$`,
      matchFront: String.raw`Дальность косого броска ($y_0=0$)`,
      matchBack: String.raw`$x_{\max} = \frac{v_0^2\sin(2\alpha)}{g}$`,
      hint: String.raw`Максимум дальности при $45^\circ$.`,
      trap: String.raw`Формула $x_{\max}$ работает ТОЛЬКО если старт и падение на одной высоте ($y_{\text{end}} = y_0$). Если со скалы — решай квадратное $y(t) = 0$!`,
      tags: ['Kinematik']
    },
    {
      id: 'ph-kin-03',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Векторная запись движения по окружности ($\vec{r}(t)$ и $\vec{a}(t)$)`,
      back: String.raw`$$\vec{r}(t) = R\begin{pmatrix}\cos(\omega t)\\\sin(\omega t)\end{pmatrix}, \qquad \vec{a}(t) = \ddot{\vec{r}}(t) = -\omega^2 \vec{r}(t)$$
Минус означает, что центростремительное ускорение всегда направлено **к центру** (против $\vec{r}$).`,
      matchFront: String.raw`Вектор $\vec{a}(t)$ при $\omega = \text{const}$`,
      matchBack: String.raw`$\vec{a}(t) = -\omega^2\vec{r}(t)$`,
      hint: String.raw`Две производные от косинуса и синуса возвращают $-\omega^2\vec{r}$.`,
      tags: ['Kinematik']
    },
    {
      id: 'ph-kin-04',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Равноускоренное вращение ($\alpha = \dot{\omega} = \text{const}$): 4 главные формулы`,
      back: String.raw`$$\varphi(t) = \varphi_0 + \omega_0 t + \frac{1}{2}\alpha t^2, \qquad \omega(t) = \omega_0 + \alpha t$$
$$\omega^2 - \omega_0^2 = 2\alpha\Delta\varphi, \qquad a_t = \alpha \cdot r$$
Число оборотов: $N = \dfrac{\Delta\varphi}{2\pi}$.`,
      matchFront: String.raw`Равноускоренное вращение ($\alpha = \text{const}$)`,
      matchBack: String.raw`$\varphi = \varphi_0 + \omega_0 t + \frac{1}{2}\alpha t^2,\; a_t = \alpha r$`,
      hint: String.raw`Полный аналог $s = s_0 + v_0 t + \frac{1}{2}at^2$.`,
      tags: ['Kinematik', 'Rotation']
    },
    {
      id: 'ph-kin-05',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Триггер: «Встреча / обгон двух тел, причём второе стартовало с задержкой $\Delta t$»`,
      back: String.raw`Пишем координаты от **одного общего времени $t$** ($t = 0$ — старт первого):
$$x_1(t) = v_1 t, \qquad x_2(t) = \frac{1}{2}a_2(t - \Delta t)^2 \;\; (t \ge \Delta t)$$
Условие встречи/обгона: $x_1(t_E) = x_2(t_E)$.`,
      matchFront: String.raw`Триггер: старт с задержкой $\Delta t$`,
      matchBack: String.raw`Подставлять $(t - \Delta t)$ во второе уравнение`,
      hint: String.raw`Второе тело было в пути меньше времени!`,
      tags: ['Kinematik', 'Trigger']
    },

    // ================= III. DYNAMIK =================
    {
      id: 'ph-dyn-01',
      deck: 'ph-dynamik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Наклонная плоскость (угол $\alpha$): скатывающая сила $F_\parallel$, нормальная $F_N$ и ускорение вниз с трением $\mu$`,
      back: String.raw`$$F_{G\parallel} = m g \sin\alpha, \qquad F_N = F_{G\perp} = m g \cos\alpha$$
При соскальзывании вниз (без других сил):
$$F_R = \mu F_N = \mu m g \cos\alpha \implies a = g(\sin\alpha - \mu\cos\alpha)$$`,
      matchFront: String.raw`Склон: $F_{G\parallel}$ и $F_N$`,
      matchBack: String.raw`$F_{G\parallel} = mg\sin\alpha,\; F_N = mg\cos\alpha$`,
      hint: String.raw`Проверка за 1 сек при $\alpha = 0^\circ$: скатывание = 0 ($\sin 0^\circ$), опора = $mg$ ($\cos 0^\circ$).`,
      trap: String.raw`Баг из SLABYE_MESTA: не путай $\sin\alpha$ и $\cos\alpha$ и не забывай $\cos\varepsilon$ в $F_R = \mu m g \cos\varepsilon$!`,
      tags: ['Dynamik', 'WeakSpot']
    },
    {
      id: 'ph-dyn-02',
      deck: 'ph-dynamik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Конический маятник / цепочная карусель / наклонный вираж: связь угла отклонения $\varphi$, скорости $v$ и радиуса $r$`,
      back: String.raw`Векторный треугольник сил: $\vec{F}_{\text{Zp}} = \vec{F}_G + \vec{F}_{\text{Zug}}$ (не сумма длин!).
$$F_{\text{Zp}} = F_G \tan\varphi \implies \frac{m v^2}{r} = m g \tan\varphi \implies \boxed{\tan\varphi = \frac{v^2}{g r}}$$
Сила натяжения: $F_{\text{Zug}} = \dfrac{mg}{\cos\varphi}$.`,
      matchFront: String.raw`Карусель / вираж: $\tan\varphi$`,
      matchBack: String.raw`$\tan\varphi = \frac{v^2}{gr},\; F_{\text{Zug}} = \frac{mg}{\cos\varphi}$`,
      hint: String.raw`Прямоугольный треугольник из $\vec{F}_G$ (вниз) и $\vec{F}_{\text{Zug}}$ (вдоль цепи).`,
      trap: String.raw`В карусели с поперечиной радиуса $r_0$ и длиной цепи $l$: истинный радиус орбиты $r = r_0 + l\sin\varphi$, а не просто $l\sin\varphi$!`,
      tags: ['Dynamik', 'Kreisbewegung', 'WeakSpot']
    },
    {
      id: 'ph-dyn-03',
      deck: 'ph-dynamik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Критическая (минимальная) скорость $v_{\min}$ в верхней точке вертикальной мёртвой петли`,
      back: String.raw`В верхней точке вниз действуют и $F_G$, и реакция опоры $F_N$:
$$F_G + F_N = \frac{mv^2}{r}$$
На грани отрыва $F_N = 0$:
$$mg = \frac{m v_{\min}^2}{r} \implies \boxed{v_{\min} = \sqrt{g r}}$$`,
      matchFront: String.raw`Верхняя точка мёртвой петли ($v_{\min}$)`,
      matchBack: String.raw`$v_{\min} = \sqrt{g r}$ ($F_N = 0$)`,
      hint: String.raw`В верхней точке оба вектора ($F_G$ и $F_N$) смотрят вниз, к центру петли.`,
      tags: ['Dynamik', 'Kreisbewegung']
    },
    {
      id: 'ph-dyn-04',
      deck: 'ph-dynamik',
      subject: 'physik',
      type: 'trap',
      notInFS: false,
      weakSpot: true,
      front: String.raw`Правило метода отдельных тел (**Freischneiden**) для 2–3 тел, связанных нитями через блоки`,
      back: String.raw`1. Выбери **единую ` + '`Pos. Richtung`' + String.raw`** вдоль движения всей связки через блок.
2. Мысленно «отрежь ножницами» одно тело (лучше крайнее — к нему идёт 1 нить): слева пиши $m_i a$, справа — внешние силы и натяжение $F_{12}$ со знаком по оси.
3. Само натяжение $F_{12} > 0$, знак ` + '`+`/`-`' + String.raw` ставится **снаружи** перед буквой.
4. **Самопроверка:** при сложении всех уравнений внутренние $F_{12}, F_{23}$ обязаны сократиться!`,
      matchFront: String.raw`Самопроверка метода Freischneiden`,
      matchBack: String.raw`При сложении уравнений $F_{12}, F_{23}$ сокращаются`,
      hint: String.raw`Натяжение одной нити действует в разные стороны на два тела.`,
      tags: ['Dynamik', 'WeakSpot']
    },
    {
      id: 'ph-dyn-05',
      deck: 'ph-dynamik',
      subject: 'physik',
      type: 'concept',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Ящик на полу с силой тяги $F_{\text{Zug}} = 20\text{ N}$, если максимальное трение покоя $F_{R,\max} = 49\text{ N}$. Чему равна сила трения $F_R$?`,
      back: String.raw`**$F_R = 20\text{ N}$** (а не $49\text{ N}$!).
Порог срыва $F_{R,\max} = \mu_H F_N = 49\text{ N}$ не превзойдён ($20 < 49$), поэтому ящик покоится и трение покоя ровно компенсирует тягу.`,
      matchFront: String.raw`Трение покоя при $F_{\text{Zug}} < F_{R,\max}$`,
      matchBack: String.raw`$F_R = F_{\text{Zug}}$ (ровно сколько тянут)`,
      hint: String.raw`Ящик сам по себе не поедет назад!`,
      tags: ['Dynamik', 'Trap']
    },

    // ================= IV. SCHWINGUNGEN =================
    {
      id: 'ph-sch-01',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Базовое дифференциальное уравнение (` + '`DGL`' + String.raw`) гармонических колебаний`,
      back: String.raw`$$\ddot{y}(t) + \omega^2 y(t) = 0 \quad \Longleftrightarrow \quad \ddot{y}(t) = -\omega^2 y(t)$$
**Физический смысл:** ускорение прямо пропорционально смещению и всегда направлено **против** него (к положению равновесия).`,
      matchFront: String.raw`DGL гармонических колебаний`,
      matchBack: String.raw`$\ddot{y}(t) + \omega^2 y(t) = 0$`,
      hint: String.raw`Коэффициент перед $y(t)$ при перенесении влево равен $+\omega^2$.`,
      trap: String.raw`Никогда не применяй формулы $s = \frac{1}{2}at^2$ в колебаниях — ускорение всё время меняется!`,
      tags: ['Schwingungen', 'WeakSpot']
    },
    {
      id: 'ph-sch-02',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Общий ` + '`Ansatz`' + String.raw` гармонического колебания $y(t)$ и его две производные`,
      back: String.raw`$$y(t) = A\sin(\omega t + \varphi_0)$$
$$\dot{y}(t) = A\omega\cos(\omega t + \varphi_0)$$
$$\ddot{y}(t) = -A\omega^2\sin(\omega t + \varphi_0) = -\omega^2 y(t)$$`,
      matchFront: String.raw`Ansatz $y(t)$ и $\ddot{y}(t)$`,
      matchBack: String.raw`$y = A\sin(\omega t+\varphi_0),\; \ddot{y} = -A\omega^2\sin(\omega t+\varphi_0)$`,
      hint: String.raw`При каждом дифференцировании по ` + '`Kettenregel`' + String.raw` вылезает множитель $\omega$.`,
      tags: ['Schwingungen']
    },
    {
      id: 'ph-sch-03',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'derivation',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Как правильно оформить подстановку ` + '`Ansatz`' + String.raw` в ` + '`DGL`' + String.raw` на FSP, чтобы не потерять баллы?`,
      back: String.raw`1. Подставить $\varphi(t)$ и $\ddot{\varphi}(t)$ в **оба** слагаемых ` + '`DGL`' + String.raw`.
2. Вынести $A\sin(\omega t + \varphi_0)$ за скобки:
   $$A\sin(\omega t + \varphi_0)\cdot\left(-\omega^2 + \frac{D}{m}\right) = 0$$
3. **Обязательно дописать:** так как $A\sin(\omega t + \varphi_0) \not\equiv 0$ (не тождественный нуль), скобка равна $0 \implies \omega = \sqrt{\frac{D}{m}}$.`,
      matchFront: String.raw`Оформление подстановки Ansatz в DGL`,
      matchBack: String.raw`Вынести $A\sin(\dots) \not\equiv 0$ и приравнять скобку к $0$`,
      hint: String.raw`Не подставляй $v = 0$ внутрь ` + '`DGL`' + String.raw`!`,
      tags: ['Schwingungen', 'WeakSpot']
    },
    {
      id: 'ph-sch-04',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Частота $\omega$ и период $T$ для **пружинного** и **нитяного** маятников`,
      back: String.raw`- **Пружинный** (горизонтальный, вертикальный и на гладком склоне):
  $$\omega = \sqrt{\frac{D}{m}}, \qquad T = 2\pi\sqrt{\frac{m}{D}}$$
- **Нитяной** (` + '`Kleinwinkelnäherung`' + String.raw`: $\sin\varphi \approx \varphi$ в радианах):
  $$\ddot{\varphi} \approx -\frac{g}{l}\varphi, \qquad \omega = \sqrt{\frac{g}{l}}, \qquad T = 2\pi\sqrt{\frac{l}{g}}$$`,
      matchFront: String.raw`Период $T$ пружинного и нитяного маятников`,
      matchBack: String.raw`$2\pi\sqrt{m/D}$ и $2\pi\sqrt{l/g}$`,
      hint: String.raw`Период НЕ зависит от амплитуды $A$ (и в нитяном — от массы $m$).`,
      tags: ['Schwingungen']
    },
    {
      id: 'ph-sch-05',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Максимумы скорости $v_{\max}$, ускорения $a_{\max}$ и полная энергия $E_{\text{ges}}$ колебания`,
      back: String.raw`$$v_{\max} = \omega A \quad (\text{в } y = 0\text{, ggW}), \qquad a_{\max} = \omega^2 A \quad (\text{при } y = \pm A)$$
$$E_{\text{ges}} = \frac{1}{2}m v^2 + \frac{1}{2}D y^2 = \frac{1}{2}D A^2 = \frac{1}{2}m v_{\max}^2$$`,
      matchFront: String.raw`Максимумы $v_{\max}, a_{\max}$ и $E_{\text{ges}}$`,
      matchBack: String.raw`$v_{\max} = \omega A,\; a_{\max} = \omega^2 A,\; E_{\text{ges}} = \frac{1}{2}DA^2$`,
      hint: String.raw`Скорость максимальна в центре, ускорение — на краях.`,
      tags: ['Schwingungen']
    },
    {
      id: 'ph-sch-06',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Начальные условия: старт из максимума $y(0) = A,\; \dot{y}(0) = 0$ vs старт из ` + '`ggW`' + String.raw` вверх $y(0) = 0,\; \dot{y}(0) > 0$`,
      back: String.raw`- Старт из максимума ($y(0) = A,\; \dot{y}(0) = 0$): $\varphi_0 = \frac{\pi}{2} \implies y(t) = A\cos(\omega t)$.
- Старт из ` + '`ggW`' + String.raw` в сторону $+$ ($y(0) = 0,\; \dot{y}(0) > 0$): $\varphi_0 = 0 \implies y(t) = A\sin(\omega t)$.`,
      matchFront: String.raw`Старт из максимума $y(0)=A, v(0)=0$`,
      matchBack: String.raw`$\varphi_0 = \frac{\pi}{2} \implies y(t) = A\cos(\omega t)$`,
      hint: String.raw`$\sin(\omega t + \frac{\pi}{2}) = \cos(\omega t)$.`,
      tags: ['Schwingungen']
    },
    {
      id: 'ph-sch-07',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Ловушка: в колебаниях получили $D/m = -\frac{g\sin\alpha}{|\Delta x_{\text{ggW}}|}$. В чём ошибка и какой физический чек срабатывает?`,
      back: String.raw`Смешаны модули и проекции! $D > 0$, $m > 0$, $|\Delta x_{\text{ggW}}| > 0 \implies \frac{D}{m}$ **обязано быть положительным** (иначе $\omega = \sqrt{D/m}$ не существует).
Правильно: в ` + '`ggW`' + String.raw` вдоль склона $D|\Delta x_{\text{ggW}}| = m g \sin\alpha \implies \frac{D}{m} = +\frac{g\sin\alpha}{|\Delta x_{\text{ggW}}|}$.`,
      matchFront: String.raw`Контроль знака $D/m$ в пружинном маятнике`,
      matchBack: String.raw`$D/m > 0$ всегда (иначе $\sqrt{D/m}$ мнимое)`,
      hint: String.raw`Не путай проекцию $\Delta x$ и её модуль $|\Delta x|$.`,
      tags: ['Schwingungen', 'WeakSpot']
    },

    // ================= V-VI. ARBEIT, ENERGIE & STÖSSE =================
    {
      id: 'ph-en-01',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Реальный закон сохранения энергии (` + '`EES`' + String.raw`) с трением (на горизонтали и на склоне $\varepsilon$)`,
      back: String.raw`$$E_{\text{mech, vor}} = E_{\text{mech, nach}} + W_R$$
- На горизонтали: $W_R = \mu m g s$.
- На склоне с углом $\varepsilon$: $W_R = \mu m g \cos\varepsilon \cdot s$.`,
      matchFront: String.raw`EES с трением (на склоне $\varepsilon$)`,
      matchBack: String.raw`$E_{\text{vor}} = E_{\text{nach}} + \mu m g \cos\varepsilon \cdot s$`,
      hint: String.raw`Трение $W_R > 0$ «съедает» энергию с правой стороны.`,
      tags: ['Energie']
    },
    {
      id: 'ph-en-02',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Работа при растяжении пружины от $s_1$ до $s_2$ (ловушка!)`,
      back: String.raw`$$W_{1 \to 2} = E_{\text{elast}}(s_2) - E_{\text{elast}}(s_1) = \frac{1}{2}D(s_2^2 - s_1^2)$$
**Внимание:** $\neq \frac{1}{2}D(s_2 - s_1)^2$!`,
      matchFront: String.raw`Работа растяжения пружины от $s_1$ до $s_2$`,
      matchBack: String.raw`$\frac{1}{2}D(s_2^2 - s_1^2)$ (разность квадратов!)`,
      hint: String.raw`Разность энергий в точках $s_2$ и $s_1$, а не квадрат разности.`,
      tags: ['Energie', 'Trap']
    },
    {
      id: 'ph-en-03',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'concept',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Когда механическая работа силы равна нулю ($W = 0$), хотя сила $\vec{F} \neq \vec{0}$?`,
      back: String.raw`Когда сила **перпендикулярна** перемещению ($\alpha = 90^\circ \implies \cos 90^\circ = 0$):
1. Центростремительная сила $\vec{F}_{\text{Zp}} \perp \vec{v}$ при движении по окружности.
2. Несут груз горизонтально ($F_G$ вертикальна, $\Delta\vec{r}$ горизонтально).`,
      matchFront: String.raw`Когда $W = 0$ при $F \neq 0$ и $\Delta r \neq 0$?`,
      matchBack: String.raw`$\vec{F} \perp \Delta\vec{r}$ ($\alpha = 90^\circ,\; \cos 90^\circ = 0$)`,
      hint: String.raw`$W = F\cdot\Delta r\cdot\cos\alpha$.`,
      tags: ['Energie']
    },
    {
      id: 'ph-en-04',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Полностью неупругий удар (` + '`vollkommen unelastisch`' + String.raw`): скорость $u$ и потеря кинетической энергии $\Delta E_{\text{kin}}$`,
      back: String.raw`$$u = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$$
$$\Delta E_{\text{kin}} = -\frac{1}{2}\frac{m_1 m_2}{m_1 + m_2}(v_1 - v_2)^2$$
(Часть энергии обязательно сгорает в тепло и деформацию!)`,
      matchFront: String.raw`Неупругий удар: скорость $u$`,
      matchBack: String.raw`$u = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$ (знаки $v_i$!)`,
      hint: String.raw`Скорости $v_1, v_2$ — векторные проекции со знаком $+$ или $-$.`,
      trap: String.raw`Баг из SLABYE_MESTA: пуля застревает в бруске и он взлетает — 2 сцены! Удар: ТОЛЬКО IES (без EES!). Подъём после: EES с общей массой $(m_1+m_2)$.`,
      tags: ['Impuls', 'WeakSpot']
    },
    {
      id: 'ph-en-05',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Абсолютно упругий удар (` + '`elastischer Stoß`' + String.raw`): главное линейное уравнение-выручалка и готовые формулы $u_1, u_2$`,
      back: String.raw`- **Связка к ` + '`IES`' + String.raw`** (получается из системы ` + '`IES + EES`' + String.raw`, решается без квадратов!):
  $$v_1 + u_1 = v_2 + u_2$$
- **Готовые формулы:**
  $$u_1 = \frac{(m_1 - m_2)v_1 + 2m_2 v_2}{m_1 + m_2}, \qquad u_2 = \frac{2m_1 v_1 + (m_2 - m_1)v_2}{m_1 + m_2}$$`,
      matchFront: String.raw`Упругий удар: линейная связка скоростей`,
      matchBack: String.raw`$v_1 + u_1 = v_2 + u_2$ (+ IES)`,
      hint: String.raw`Скорости до + после для 1-го равны скорости до + после для 2-го.`,
      trap: String.raw`При встречном ударе у второго тела $v_2 < 0$! Отрицательный знак обязателен.`,
      tags: ['Impuls', 'WeakSpot']
    },

    // ================= VII. GRAVITATION & KEPLER =================
    {
      id: 'ph-gr-01',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Триггер: «Спутник/планета движется по круговой орбите...» — какое стартовое равенство?`,
      back: String.raw`**Идея 1:** в космосе удерживает на круге только гравитация:
$$F_G = F_{\text{Zp}}$$
- Если дано/ищем **период $T$** или **массу $M$**: $G\frac{Mm}{r^2} = m\frac{4\pi^2}{T^2}r$.
- Если дана/ищем **скорость $v$**: $G\frac{Mm}{r^2} = m\frac{v^2}{r}$.`,
      matchFront: String.raw`Триггер: тело крутится по орбите`,
      matchBack: String.raw`$F_G = F_{\text{Zp}}$`,
      hint: String.raw`Приравниваем Ньютона к центростремительной силе.`,
      tags: ['Gravitation', 'Trigger']
    },
    {
      id: 'ph-gr-02',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Триггер: «Орбита, но масса планеты $M$ НЕ дана (даны $g$ и радиус $R$)»`,
      back: String.raw`На поверхности ($r = R$) вес $mg$ — это и есть гравитация:
$$m g = G\frac{M m}{R^2} \implies \boxed{G M = g R^2}$$
Заменяешь произведение $GM$ на $g R^2$ — масса $M$ вообще не нужна!`,
      matchFront: String.raw`Триггер: орбита без массы планеты $M$`,
      matchBack: String.raw`$GM = g R^2$`,
      hint: String.raw`Приравняй $mg$ и закон тяготения на поверхности $R$.`,
      tags: ['Gravitation', 'Trigger']
    },
    {
      id: 'ph-gr-03',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Триггер: «Стационарный спутник (` + '`geostationärer Satellit`' + String.raw`) на высоте $h$»`,
      back: String.raw`1. Период равен суткам планеты: $T_{\text{Sat}} = T_{\text{сутки}}$ (Земля: $24\text{ h} = 86\,400\text{ s}$).
2. Из $F_G = F_{\text{Zp}}$ находим **радиус от центра** $r$.
3. В самом конце обязательно вычитаем радиус планеты:
   $$h = r - R$$`,
      matchFront: String.raw`Триггер: стационарный спутник, найти $h$`,
      matchBack: String.raw`$T = T_{\text{сутки}}$, затем $h = r - R$`,
      hint: String.raw`Главный капкан: $r$ в формулах — от ЦЕНТРА, а $h$ — от поверхности!`,
      tags: ['Gravitation', 'Trigger', 'Trap']
    },
    {
      id: 'ph-gr-04',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'derivation',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Три закона Кеплера и вывод 3-го закона ($\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$)`,
      back: String.raw`1. **1-й:** орбиты — эллипсы, Солнце в одном из фокусов (` + '`Perihel`' + String.raw` ближе, ` + '`Aphel`' + String.raw` дальше).
2. **2-й:** радиус-вектор заметает равные площади за равное время (в ` + '`Perihel`' + String.raw` быстрее, следствие $L = \text{konst}$).
3. **3-й (вывод):** $G\frac{Mm}{r^2} = m\frac{4\pi^2}{T^2}r \implies \dfrac{T^2}{r^3} = \dfrac{4\pi^2}{GM} = \text{konst}$ (для одного $M$).`,
      matchFront: String.raw`3-й закон Кеплера с константой`,
      matchBack: String.raw`$\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$`,
      hint: String.raw`Масса спутника $m$ сокращается!`,
      tags: ['Gravitation', 'Derivation']
    },
    {
      id: 'ph-gr-05',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Гравитационная потенциальная энергия $E_{\text{pot}}(r)$ (почему со знаком минус?) и работа подъёма $W_{r_1 \to r_2}$`,
      back: String.raw`За ноль принята бесконечность ($E_{\text{pot}}(\infty) = 0$), на поверхности тело в «гравитационной яме»:
$$E_{\text{pot}}(r) = -G\frac{M m}{r}$$
$$W_{r_1 \to r_2} = \int_{r_1}^{r_2} G\frac{Mm}{r^2}\,dr = G M m \left[-\frac{1}{r}\right]_{r_1}^{r_2} = G M m \left(\frac{1}{r_1} - \frac{1}{r_2}\right)$$`,
      matchFront: String.raw`$E_{\text{pot}}(r)$ и работа подъёма $W_{r_1\to r_2}$`,
      matchBack: String.raw`$-G\frac{Mm}{r}$ и $GMm\left(\frac{1}{r_1}-\frac{1}{r_2}\right)$`,
      hint: String.raw`$\int r^{-2}dr = -r^{-1} = -\frac{1}{r}$. При подъёме $r_2 > r_1 \implies W > 0$.`,
      tags: ['Gravitation']
    },
    {
      id: 'ph-gr-06',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`1-я и 2-я космические скорости ($v_1, v_2$ / ` + '`Fluchtgeschwindigkeit`' + String.raw`) и полная энергия орбиты $E_{\text{ges}}(r)$`,
      back: String.raw`- **1-я (круговая у поверхности $R$):** из $G\frac{Mm}{R^2} = m\frac{v_1^2}{R} \implies v_1 = \sqrt{\frac{GM}{R}} = \sqrt{gR}$ ($\approx 7{,}9\text{ km/s}$).
- **2-я (улететь на $\infty$, $v_\infty = 0$):** из ` + '`EES`' + String.raw` $\frac{1}{2}mv_2^2 - G\frac{Mm}{R} = 0 \implies v_2 = \sqrt{\frac{2GM}{R}} = \sqrt{2}\,v_1$ ($\approx 11{,}2\text{ km/s}$).
- **Полная энергия круговой орбиты:** $E_{\text{ges}}(r) = E_{\text{kin}} + E_{\text{pot}} = \frac{1}{2}G\frac{Mm}{r} - G\frac{Mm}{r} = -\frac{1}{2}G\frac{Mm}{r}$.`,
      matchFront: String.raw`1-я и 2-я космические скорости`,
      matchBack: String.raw`$v_1 = \sqrt{GM/R},\; v_2 = \sqrt{2}\,v_1$`,
      hint: String.raw`На орбите $E_{\text{ges}} = -\frac{1}{2}E_{\text{pot}} < 0$ (связанное состояние).`,
      tags: ['Gravitation']
    },

    // ================= VIII. ROTATION & DREHIMPULS =================
    {
      id: 'ph-rot-01',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Основной закон вращения (2-й закон Ньютона для вращения), работа и мощность вращения`,
      back: String.raw`$$M = r F \sin\varphi = I \cdot \alpha = I \cdot \ddot{\varphi}$$
$$W_{\text{rot}} = M \cdot \Delta\varphi, \qquad P_{\text{rot}} = M \cdot \omega$$
*(В FS есть только $M = l\cdot F$ на стр. 3, а $M = I\alpha$ — НЕТ!)*`,
      matchFront: String.raw`Основной закон вращения и $W_{\text{rot}}$`,
      matchBack: String.raw`$M = I\alpha = I\ddot{\varphi},\; W_{\text{rot}} = M\Delta\varphi$`,
      hint: String.raw`Аналог $F = ma$ и $W = F\Delta s$.`,
      tags: ['Rotation']
    },
    {
      id: 'ph-rot-02',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Условие чистого качения (` + '`Rollbedingung`' + String.raw`) и полная кинетическая энергия катящегося тела`,
      back: String.raw`$$s = r\varphi, \qquad v = r\omega, \qquad a = r\alpha$$
$$E_{\text{kin, ges}} = E_{\text{trans}} + E_{\text{rot}} = \frac{1}{2}m v^2 + \frac{1}{2} I_S \omega^2$$
**Почему здесь работает ` + '`EES`' + String.raw`?** Точка касания с опорой мгновенно покоится ($v_{\text{Kontakt}} = 0$), поэтому трение покоя работы не совершает ($W_R = 0$)!`,
      matchFront: String.raw`Rollbedingung и $E_{\text{kin, ges}}$`,
      matchBack: String.raw`$v = r\omega,\; E_{\text{kin}} = \frac{1}{2}mv^2 + \frac{1}{2}I_S\omega^2$`,
      hint: String.raw`На FSP обязательно пиши индекс $S$ у $I_S$!`,
      tags: ['Rotation']
    },
    {
      id: 'ph-rot-03',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Моменты инерции $I_S$ стандартных тел: точечная масса, полый цилиндр (тонкий и толстый), сплошной цилиндр / диск`,
      back: String.raw`- Точечная масса: $I = m r^2$
- Тонкостенный полый цилиндр (` + '`dünnwandiger Hohlzylinder`' + String.raw`): $I_S = m r^2$
- Толстостенный полый цилиндр: $I_S = \frac{1}{2} m (r_1^2 + r_2^2)$
- Сплошной цилиндр / диск (` + '`Vollzylinder / Scheibe`' + String.raw`): $I_S = \frac{1}{2} m r^2$`,
      matchFront: String.raw`$I_S$ сплошного vs полого цилиндра`,
      matchBack: String.raw`Сплошной: $\frac{1}{2}mr^2$; Полый тонкий: $mr^2$`,
      hint: String.raw`Чем ближе масса к краю, тем больше коэффициент!`,
      tags: ['Rotation']
    },
    {
      id: 'ph-rot-04',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Моменты инерции $I_S$ для шара (` + '`Vollkugel`' + String.raw`), полой сферы (` + '`Hohlkugel`' + String.raw`) и тонкого стержня (середина и конец)`,
      back: String.raw`- Сплошной шар (` + '`Vollkugel`' + String.raw`): $I_S = \frac{2}{5} m r^2$
- Полая сфера (` + '`Hohlkugel`' + String.raw`): $I_S = \frac{2}{3} m r^2$
- Тонкий стержень через центр: $I_S = \frac{1}{12} m l^2$
- Стержень через конец (Штейнер $d = \frac{l}{2}$): $I_{\text{Ende}} = \frac{1}{3} m l^2$`,
      matchFront: String.raw`$I_S$ шара, сферы и стержня (центр/конец)`,
      matchBack: String.raw`Шар $\frac{2}{5}mr^2$, сфера $\frac{2}{3}mr^2$, стержень $\frac{1}{12}ml^2$ ($\frac{1}{3}ml^2$)`,
      hint: String.raw`Шар $\frac{2}{5}$ самый быстрый на скатывании ($0{,}4 < 0{,}5 < 1$).`,
      tags: ['Rotation']
    },
    {
      id: 'ph-rot-05',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'trap',
      notInFS: false,
      weakSpot: true,
      front: String.raw`Теорема Штейнера ($I_A = I_S + m d^2$, стр. 24 FS): главная ловушка в задачах на физический маятник`,
      back: String.raw`Штейнер применяется **ТОЛЬКО** при переносе оси от центра масс $S$ к параллельной оси $A$ на расстоянии $d = \overline{SA}$.
**Если в условии уже дано $I_A$ относительно оси подвеса $A$ — прибавлять $+md^2$ НЕЛЬЗЯ!**`,
      matchFront: String.raw`Когда НЕЛЬЗЯ прибавлять $+md^2$ Штейнера?`,
      matchBack: String.raw`Когда в условии уже дано $I_A$ от оси подвеса $A$`,
      hint: String.raw`Всегда читай индекс у момента инерции: $I_S$ или $I_A$!`,
      tags: ['Rotation', 'WeakSpot', 'Trap']
    },
    {
      id: 'ph-rot-06',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'derivation',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Вывод ` + '`DGL`' + String.raw` и периода $T$ физического маятника (` + '`physikalisches Pendel`' + String.raw`, ось $A$, $d = \overline{SA}$)`,
      back: String.raw`1. Возвращающий момент направлен **против** $\varphi$: $M_A = -d \cdot m g \sin\varphi(t)$.
2. $I_A \ddot{\varphi}(t) = -d m g \sin\varphi(t) \implies \ddot{\varphi} + \frac{m g d}{I_A}\sin\varphi = 0$.
3. ` + '`Kleinwinkelnäherung`' + String.raw` ($\sin\varphi \approx \varphi$): $\ddot{\varphi} + \frac{m g d}{I_A}\varphi \approx 0$.
4. Отсюда $\omega = \sqrt{\frac{m g d}{I_A}} \implies \boxed{T = 2\pi\sqrt{\frac{I_A}{m g d}}}$.`,
      matchFront: String.raw`Период физического маятника $T$`,
      matchBack: String.raw`$T = 2\pi\sqrt{\frac{I_A}{mgd}}$`,
      hint: String.raw`Не путай циклическую частоту $\omega = \sqrt{\frac{mgd}{I_A}}$ с $\omega = \frac{\varphi}{t}$!`,
      trap: String.raw`Баг из SLABYE_MESTA: не теряй знак «$-$» в $M_A$, пиши ` + '`≈`' + String.raw` после $\sin\varphi \approx \varphi$, не пиши $I_A + md^2$ если дано $I_A$!`,
      tags: ['Rotation', 'Derivation', 'WeakSpot']
    },
    {
      id: 'ph-rot-07',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Момент импульса (` + '`Drehimpuls`' + String.raw`) и закон сохранения момента импульса (` + '`DES`' + String.raw`)`,
      back: String.raw`$$L_{\text{Punkt}} = m r v \sin\gamma, \qquad L = I \cdot \omega \quad ([L] = \text{kg}\cdot\text{m}^2/\text{s})$$
Если $M_{\text{außen}} = 0$:
$$\sum L_{i,\text{ vor}} = \sum L_{i,\text{ nach}} \iff I_1\omega_1 = I_2\omega_2$$`,
      matchFront: String.raw`Момент импульса $L$ и закон сохранения DES`,
      matchBack: String.raw`$L = I\omega,\; I_1\omega_1 = I_2\omega_2$ ($L_{\text{Punkt}} = mrv$)`,
      hint: String.raw`Для поезда на диске: начальный $L = 0 \implies mrv + I_S\omega_S = 0$.`,
      trap: String.raw`Баг из задачи про поезд на диске: если диск крутится в противоположную сторону ($\omega_G < 0 \Rightarrow v_G < 0$), скорость относительно рельсов $v_{\text{rel}} = v_L - v_G = v_L + |v_G|$ (складываются!).`,
      tags: ['Rotation', 'WeakSpot']
    },

    // ================= IX-X. ELEKTROSTATIK, E-DYNAMIK & MAGNETISMUS =================
    {
      id: 'ph-el-01',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Векторная суперпозиция электрического поля $\vec{E}$ от нескольких точечных зарядов $Q_i$ в точке $P$`,
      back: String.raw`В справочнике дана только скалярная величина. Для 2D/3D-суперпозиции обязательно векторно:
$$\vec{E}_{\text{ges}}(P) = \sum_i \vec{E}_i = \sum_i \frac{1}{4\pi\varepsilon_0} \frac{Q_i}{|\vec{r}_i|^3}\,\vec{r}_i$$
где $\vec{r}_i = \vec{r}_P - \vec{r}_{Q_i}$ (вектор ОТ заряда $Q_i$ К точке $P$).`,
      matchFront: String.raw`Векторная суперпозиция поля $\vec{E}_i$`,
      matchBack: String.raw`$\frac{1}{4\pi\varepsilon_0}\frac{Q_i}{|\vec{r}_i|^3}\vec{r}_i$ (в знаменателе куб!)`,
      hint: String.raw`Единичный вектор $\vec{r}/|\vec{r}|$ даёт в знаменателе $|\vec{r}|^2 \cdot |\vec{r}| = |\vec{r}|^3$.`,
      tags: ['Elektrostatik']
    },
    {
      id: 'ph-el-02',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Электрический потенциал $\varphi(r)$, напряжение $U_{12}$ и работа перемещения заряда $q$`,
      back: String.raw`Для точечного заряда ($\varphi(\infty) = 0$):
$$\varphi(r) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r} \quad (\text{скаляр, складываем со знаками } Q!)$$
$$U_{12} = \varphi_1 - \varphi_2, \qquad W_{1\to 2} = q \cdot (\varphi_2 - \varphi_1) = -q\cdot U_{12}$$`,
      matchFront: String.raw`Потенциал $\varphi(r)$ точечного заряда`,
      matchBack: String.raw`$\varphi(r) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r}$ (скаляр!)`,
      hint: String.raw`В отличие от $\vec{E}$, потенциал — скаляр со степенью $1/r$ (не $1/r^2$!).`,
      tags: ['Elektrostatik']
    },
    {
      id: 'ph-el-03',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Теорема Гаусса (` + '`Gaußscher Satz`' + String.raw`) и применение для сферы / цилиндра (коаксиального кабеля)`,
      back: String.raw`$$\Phi_E = \oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{innen}}}{\varepsilon_0\varepsilon_r}$$
- Сфера ($r > R$): $E \cdot 4\pi r^2 = \frac{Q}{\varepsilon_0} \implies E(r) = \frac{Q}{4\pi\varepsilon_0 r^2}$.
- Длинный цилиндр / кабель ($r_1 < r < r_2$): $E \cdot 2\pi r l = \frac{Q}{\varepsilon_0} \implies E(r) = \frac{Q}{2\pi\varepsilon_0 l r}$.`,
      matchFront: String.raw`Закон Гаусса для сферы и цилиндра`,
      matchBack: String.raw`$\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{innen}}}{\varepsilon_0}$`,
      hint: String.raw`Для цилиндра площадь боковой поверхности $2\pi r l$.`,
      tags: ['Elektrostatik', 'Gauss']
    },
    {
      id: 'ph-el-04',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Соединение конденсаторов ($C_{\text{ges}}$ параллельно и последовательно) и энергия заряженного конденсатора`,
      back: String.raw`- **Параллельно** ($U = \text{const}$): $C_{\text{ges}} = C_1 + C_2 + \dots$
- **Последовательно** ($Q = \text{const}$): $\dfrac{1}{C_{\text{ges}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots$
- **Энергия:** $E_{\text{el}} = \frac{1}{2} C U^2 = \frac{1}{2} Q U = \frac{Q^2}{2C}$.`,
      matchFront: String.raw`Конденсаторы: последовательно vs параллельно`,
      matchBack: String.raw`Паралл.: $\sum C_i$; послед.: $\sum \frac{1}{C_i} = \frac{1}{C_{\text{ges}}}$`,
      hint: String.raw`Наоборот относительно резисторов $R$!`,
      tags: ['Elektrostatik']
    },
    {
      id: 'ph-el-05',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Зарядка и разрядка RC-цепи: ` + '`DGL`' + String.raw`, постоянная времени $\tau$ и экспонента`,
      back: String.raw`Постоянная времени: $\tau = R \cdot C$ (в секундах!).
- **Разрядка** (по правилу контура $U_C + U_R = 0 \implies \frac{Q}{C} + R\dot{Q} = 0$):
  $$Q(t) = Q_0 e^{-t/\tau}, \qquad U_C(t) = U_0 e^{-t/\tau}, \qquad I(t) = I_0 e^{-t/\tau}$$
- **Зарядка** от источника $U_0$:
  $$U_C(t) = U_0\left(1 - e^{-t/\tau}\right), \qquad I(t) = \frac{U_0}{R} e^{-t/\tau}$$`,
      matchFront: String.raw`RC-цепь: $\tau$ и зарядка/разрядка $U_C(t)$`,
      matchBack: String.raw`$\tau = RC$; разряд $U_0 e^{-t/\tau}$, заряд $U_0(1-e^{-t/\tau})$`,
      hint: String.raw`Через $t = \tau$ величина при разрядке падает до $1/e \approx 37\%$.`,
      tags: ['Elektrodynamik']
    },
    {
      id: 'ph-el-06',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Движение заряда $q$ в однородном магнитном поле ($\vec{v} \perp \vec{B}$): радиус орбиты $r$, период $T$ и ` + '`Fadenstrahlrohr`' + String.raw``,
      back: String.raw`Сила Лоренца работает как центростремительная ($F_L = F_{\text{Zp}}$):
$$|q| v B = \frac{m v^2}{r} \implies \boxed{r = \frac{m v}{|q| B}}, \qquad T = \frac{2\pi m}{|q| B}\;\text{ (не зависит от } v\text{!)}$$
**Fadenstrahlrohr** (ускорение напряжением $U_b \implies \frac{1}{2}m_e v^2 = e U_b$):
$$\frac{e}{m_e} = \frac{2 U_b}{B^2 r^2}$$`,
      matchFront: String.raw`Радиус в B-поле и формула Fadenstrahlrohr`,
      matchBack: String.raw`$r = \frac{mv}{|q|B},\; \frac{e}{m_e} = \frac{2U_b}{B^2 r^2}$`,
      hint: String.raw`Связывай $F_L = F_{\text{Zp}}$ и разгон $e U_b = \frac{1}{2}m_e v^2$.`,
      tags: ['Magnetismus']
    },
    {
      id: 'ph-el-07',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Фильтр скоростей (` + '`Geschwindigkeitsfilter`' + String.raw` / ` + '`Wien-Filter`' + String.raw`) и масс-спектрометр`,
      back: String.raw`В скрещённых полях $\vec{E} \perp \vec{B}$ частица летит прямо, когда электрическая сила компенсирует силу Лоренца ($F_{\text{el}} = F_L$):
$$q E = q v B \implies \boxed{v = \frac{E}{B}}\;\text{ (не зависит ни от } q\text{, ни от } m\text{!)}$$
После фильтра во втором магнитном поле $B_2$ частицы разделяются по радиусу $r = \frac{m v}{|q| B_2} \propto m$ (масс-спектрометр).`,
      matchFront: String.raw`Фильтр скоростей ($F_{\text{el}} = F_L$)`,
      matchBack: String.raw`$v = \frac{E}{B}$ (не зависит от $q$ и $m$)`,
      hint: String.raw`Заряд $q$ сокращается!`,
      tags: ['Magnetismus']
    },
    {
      id: 'ph-el-08',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'concept',
      notInFS: false,
      weakSpot: true,
      front: String.raw`Правила силовых линий электрического поля (` + '`Feldlinienbilder`' + String.raw`, ДЗ Aufgabe 5): что показывает густота и касание линий?`,
      back: String.raw`1. Выходят из $+$, входят в $-$, **никогда не пересекаются** (иначе в точке 2 разных направления $\vec{E}$).
2. **Плотность линий** пропорциональна $|Q|$ (если от $Q_1$ выходит в 2 раза больше линий, чем входит в $Q_2$, то $|Q_1| = 2|Q_2|$).
3. Если заряды равны по модулю и одного знака ($Q_2 = Q_3$), между ними есть **точка нулевого поля** ($\vec{E} = \vec{0}$), линии симметричны.`,
      matchFront: String.raw`Плотность и пересечение силовых линий E`,
      matchBack: String.raw`Густота $\propto |Q|$, линии никогда не пересекаются`,
      hint: String.raw`Сверь знаки и число линий для $Q_1, Q_2, Q_3$.`,
      tags: ['Elektrostatik', 'WeakSpot']
    },
    {
      id: 'ph-feh-05',
      deck: 'ph-fehler',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как найти абсолютную погрешность суммы/разности $f = a + b$ или $f = a - b$ (` + '`Größtfehler`' + String.raw` и по Гауссу)?`,
      back: String.raw`- **Größtfehler:** $\Delta f = \Delta a + \Delta b$ (абсолютные погрешности ВСЕГДА складываются, даже для разности $a - b$!).
- **По Гауссу:** $\Delta f = \sqrt{(\Delta a)^2 + (\Delta b)^2}$.
*(Никогда не складывай относительные погрешности при сложении/вычитании!)*`,
      matchFront: String.raw`Погрешность разности $f = a - b$`,
      matchBack: String.raw`$\Delta f = \Delta a + \Delta b$ (всегда складываются!)`,
      hint: String.raw`Даже при вычитании ошибки могут пойти в разные стороны.`,
      tags: ['Fehlerrechnung']
    },
    {
      id: 'ph-feh-06',
      deck: 'ph-fehler',
      subject: 'physik',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Статистическая обработка $n$ повторных измерений: среднее $\bar{x}$, стандартное отклонение $s$ и ошибка среднего $\Delta\bar{x}$`,
      back: String.raw`$$\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i, \qquad s = \sqrt{\frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2}, \qquad \Delta\bar{x} = \frac{s}{\sqrt{n}}$$`,
      matchFront: String.raw`Погрешность среднего из $n$ измерений`,
      matchBack: String.raw`$\Delta\bar{x} = \frac{s}{\sqrt{n}}$`,
      hint: String.raw`Стандартное отклонение делится на $\sqrt{n}$.`,
      tags: ['Fehlerrechnung']
    },
    {
      id: 'ph-kin-06',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Горизонтальный бросок (` + '`waagerechter Wurf`' + String.raw`) с высоты $h$ со скоростью $v_0$: время падения, дальность и траектория $y(x)$`,
      back: String.raw`$$x(t) = v_0 t, \qquad y(t) = h - \frac{1}{2}gt^2$$
- Время полёта: $t_{\text{fall}} = \sqrt{\frac{2h}{g}}$, дальность: $x_{\max} = v_0\sqrt{\frac{2h}{g}}$.
- Уравнение параболы: $y(x) = h - \frac{g}{2v_0^2}x^2$.`,
      matchFront: String.raw`Горизонтальный бросок с высоты $h$: $t_{\text{fall}}$`,
      matchBack: String.raw`$t_{\text{fall}} = \sqrt{\frac{2h}{g}},\; x_{\max} = v_0 t_{\text{fall}}$`,
      hint: String.raw`По вертикали это просто свободное падение с $v_{y0} = 0$.`,
      tags: ['Kinematik']
    },
    {
      id: 'ph-kin-07',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'concept',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Как из графика $v(t)$ получить ускорение $a(t)$ и пройденный путь $\Delta x$?`,
      back: String.raw`- **Ускорение $a(t)$:** наклон касательной (производная) $a(t) = \dot{v}(t)$.
- **Перемещение $\Delta x$:** **площадь под графиком** $v(t)$ (с учётом знака!) $\Delta x = \int_{t_1}^{t_2} v(t)\,dt$.`,
      matchFront: String.raw`График $v(t)$: как найти $\Delta x$ и $a(t)$?`,
      matchBack: String.raw`$\Delta x$ = площадь; $a(t)$ = наклон касательной`,
      hint: String.raw`Интеграл vs производная.`,
      tags: ['Kinematik']
    },
    {
      id: 'ph-dyn-06',
      deck: 'ph-dynamik',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Машина едет по ровному горизонтальному повороту радиуса $r$ с коэффициентом трения покоя $\mu_H$. Максимальная скорость $v_{\max}$?`,
      back: String.raw`Центростремительную силу обеспечивает трение покоя ($F_{\text{Zp}} \le F_{H,\max}$):
$$\frac{m v^2}{r} \le \mu_H m g \implies \boxed{v_{\max} = \sqrt{\mu_H g r}}$$`,
      matchFront: String.raw`Поворот на ровной дороге: $v_{\max}$`,
      matchBack: String.raw`$v_{\max} = \sqrt{\mu_H g r}$`,
      hint: String.raw`Приравниваем $F_{\text{Zp}}$ и $\mu_H mg$.`,
      tags: ['Dynamik', 'Kreisbewegung']
    },
    {
      id: 'ph-dyn-07',
      deck: 'ph-dynamik',
      subject: 'physik',
      type: 'concept',
      notInFS: false,
      weakSpot: true,
      front: String.raw`Почему на крутящейся цепочной карусели сиденье отклоняется наружу и поднимается вверх? (Физическое объяснение на FSP)`,
      back: String.raw`Никакой «центробежной силы, толкающей наружу» в инерциальной системе нет!
По инерции тело хочет лететь **по касательной (по прямой)**. Чтобы повернуть его по кругу, нужна результирующая сила $\vec{F}_{\text{Zp}}$ к центру — её создаёт **горизонтальная проекция** наклонённой цепи $\vec{F}_{\text{Zug}}$ (при вертикальном равновесии $F_{\text{Zug}}\cos\varphi = F_G$).`,
      matchFront: String.raw`Что создаёт $F_{\text{Zp}}$ на цепочной карусели?`,
      matchBack: String.raw`Векторная сумма $\vec{F}_G + \vec{F}_{\text{Zug}}$ (гориз. проекция цепи)`,
      hint: String.raw`В инерциальной системе нет центробежной силы!`,
      tags: ['Dynamik', 'WeakSpot']
    },
    {
      id: 'ph-sch-08',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Пружинный маятник на гладком склоне с углом $\alpha$: растяжение в равновесии $|\Delta x_{\text{ggW}}|$ и период $T$`,
      back: String.raw`В равновесии (` + '`ggW`' + String.raw`): $D|\Delta x_{\text{ggW}}| = m g \sin\alpha \implies \frac{D}{m} = \frac{g\sin\alpha}{|\Delta x_{\text{ggW}}|}$.
Постоянная скатывающая сила $m g \sin\alpha$ смещает только точку равновесия, но **НЕ влияет на период**:
$$T = 2\pi\sqrt{\frac{m}{D}} = 2\pi\sqrt{\frac{|\Delta x_{\text{ggW}}|}{g\sin\alpha}}$$`,
      matchFront: String.raw`Период пружины на склоне через $|\Delta x_{\text{ggW}}|$`,
      matchBack: String.raw`$T = 2\pi\sqrt{\frac{|\Delta x_{\text{ggW}}|}{g\sin\alpha}}$`,
      hint: String.raw`Сверь $T \approx 0{,}77\text{ s}$ из задачи ` + '`Federpendel am Hang`' + String.raw`!`,
      tags: ['Schwingungen', 'WeakSpot']
    },
    {
      id: 'ph-sch-09',
      deck: 'ph-schwingungen',
      subject: 'physik',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Последовательное и параллельное соединение двух пружин жёсткости $D_1$ и $D_2$: формулы $D_{\text{ges}}$`,
      back: String.raw`- **Параллельно** (одинаковое удлинение $x$): $D_{\text{ges}} = D_1 + D_2$ (жёстче).
- **Последовательно** (одинаковая сила $F$): $\dfrac{1}{D_{\text{ges}}} = \dfrac{1}{D_1} + \dfrac{1}{D_2}$ (мягче).`,
      matchFront: String.raw`Соединение пружин $D_1, D_2$`,
      matchBack: String.raw`Паралл.: $D_1+D_2$; послед.: $\frac{1}{D_1}+\frac{1}{D_2} = \frac{1}{D_{\text{ges}}}$`,
      hint: String.raw`Точно так же, как у конденсаторов $C$!`,
      tags: ['Schwingungen']
    },
    {
      id: 'ph-en-06',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Импульс силы (` + '`Kraftstoß`' + String.raw`) при переменной силе $F(t)$ на графике`,
      back: String.raw`$$\Delta \vec{p} = \int_{t_0}^{t_1} \vec{F}(t)\,dt$$
На графике $F(t)$ это **площадь под кривой** на интервале $[t_0; t_1]$. При $F = \text{const}$: $\Delta p = F \cdot \Delta t$.`,
      matchFront: String.raw`Геометрический смысл Kraftstoß на графике $F(t)$`,
      matchBack: String.raw`Площадь под графиком $F(t)$ равна $\Delta p$`,
      hint: String.raw`Единица импульса $1\text{ N}\cdot\text{s} = 1\text{ kg}\cdot\text{m/s}$.`,
      tags: ['Impuls']
    },
    {
      id: 'ph-en-07',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Частный случай абсолютно упругого удара: $m_1 = m_2$ (два одинаковых бильярдных шара)`,
      back: String.raw`Из формул упругого удара при $m_1 = m_2$:
$$u_1 = v_2, \qquad u_2 = v_1$$
Тела просто **обмениваются скоростями** (если 2-й покоился, 1-й останавливается, 2-й летит со скоростью $v_1$).`,
      matchFront: String.raw`Упругий удар одинаковых масс $m_1 = m_2$`,
      matchBack: String.raw`Обмен скоростями: $u_1 = v_2,\; u_2 = v_1$`,
      hint: String.raw`Проверь в $u_1 = \frac{(m_1-m_2)v_1 + 2m_2 v_2}{m_1+m_2}$.`,
      tags: ['Impuls']
    },
    {
      id: 'ph-gr-07',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Ускорение свободного падения $g(h)$ на высоте $h$ над поверхностью планеты радиуса $R$ (где $g_0$ — на поверхности)`,
      back: String.raw`$$g(h) = \frac{G M}{(R + h)^2} = g_0 \cdot \left(\frac{R}{R + h}\right)^2$$
На высоте $h = R$ (то есть $r = 2R$) тяжесть падает в **4 раза**, а не в 2!`,
      matchFront: String.raw`Зависимость $g(h)$ от высоты над планетой`,
      matchBack: String.raw`$g(h) = g_0\left(\frac{R}{R+h}\right)^2$`,
      hint: String.raw`Обратно пропорционально квадрату расстояния от центра.`,
      tags: ['Gravitation']
    },
    {
      id: 'ph-gr-08',
      deck: 'ph-gravitation',
      subject: 'physik',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как по ` + '`Potentialdiagramm`' + String.raw` ($E_{\text{ges}}$ и $E_{\text{pot}}(r)$) определить $E_{\text{kin}}$ и, улетит ли тело на бесконечность?`,
      back: String.raw`- $E_{\text{kin}}(r) = E_{\text{ges}} - E_{\text{pot}}(r)$ (вертикальное расстояние от кривой до горизонтали $E_{\text{ges}}$).
- Если $E_{\text{ges}} < 0$ — тело **связано** (максимальное удаление там, где $E_{\text{ges}} = E_{\text{pot}}(r_{\max})$).
- Если $E_{\text{ges}} \ge 0$ — тело **улетает** на $\infty$ навсегда.`,
      matchFront: String.raw`Условие улёта на $\infty$ по $E_{\text{ges}}$`,
      matchBack: String.raw`$E_{\text{ges}} \ge 0$ (при $E_{\text{pot}}(\infty) = 0$)`,
      hint: String.raw`При $E_{\text{ges}} < 0$ тело сидит в гравитационной яме.`,
      tags: ['Gravitation']
    },
    {
      id: 'ph-rot-08',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Ускорение центра масс $a$ и сила трения покоя $F_H$ для тела с $I_S = k \cdot m r^2$, скатывающегося по склону $\alpha$`,
      back: String.raw`Из $mg\sin\alpha - F_H = ma$ и $F_H r = k m r^2 \frac{a}{r} \implies F_H = k m a$:
$$a = \frac{g\sin\alpha}{1 + k}, \qquad v_{\text{низ}} = \sqrt{\frac{2gh}{1 + k}}$$
- Сплошной шар ($k = \frac{2}{5}$): $a = \frac{5}{7}g\sin\alpha$ (самый быстрый!).
- Сплошной цилиндр ($k = \frac{1}{2}$): $a = \frac{2}{3}g\sin\alpha$.
- Полый цилиндр ($k = 1$): $a = \frac{1}{2}g\sin\alpha$.`,
      matchFront: String.raw`Кто быстрее скатится со склона (шар, диск, кольцо)?`,
      matchBack: String.raw`Шар ($k=\frac{2}{5}$) > диск ($\frac{1}{2}$) > кольцо ($1$)`,
      hint: String.raw`Чем меньше $k = I_S/(mr^2)$, тем меньше энергии уходит во вращение.`,
      tags: ['Rotation']
    },
    {
      id: 'ph-rot-09',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Составное тело (например, стержень + диск на конце): как правильно найти общий момент инерции $I_{\text{ges}}$ относительно оси $A$?`,
      back: String.raw`Сначала перенести момент инерции **каждой** части к **одной и той же оси $A$** по Штейнеру, и только потом складывать:
$$I_{\text{ges}, A} = \sum_i \left(I_{S,i} + m_i d_i^2\right)$$`,
      matchFront: String.raw`Момент инерции составного тела относительно оси $A$`,
      matchBack: String.raw`Перенести каждую часть к $A$ по Штейнеру, затем сложить`,
      hint: String.raw`Нельзя складывать $I_S$ вокруг разных центров без переноса!`,
      tags: ['Rotation']
    },
    {
      id: 'ph-rot-10',
      deck: 'ph-rotation',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Задача ` + '`Jo-Jo / Maxwellsches Rad`' + String.raw` (колесо разматывается вниз на нити с радиусом оси $r$): уравнения движения`,
      back: String.raw`Вниз: $m g - F_S = m a$; вращение: $F_S \cdot r = I_S \cdot \alpha$ при $\alpha = \frac{a}{r}$ (и через ` + '`EES`' + String.raw`: $mgh = \frac{1}{2}mv^2 + \frac{1}{2}I_S\omega^2$).`,
      matchFront: String.raw`Maxwellsches Rad / Jo-Jo: связь $F_S$ и $\alpha$`,
      matchBack: String.raw`$mg - F_S = ma,\; F_S r = I_S \frac{a}{r}$`,
      hint: String.raw`Момент создаёт натяжение нити $F_S$ на радиусе $r$.`,
      tags: ['Rotation', 'Trigger']
    },
    {
      id: 'ph-el-09',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Плоский конденсатор: напряжённость $E$, ёмкость $C$ (с диэлектриком $\varepsilon_r$) и сила притяжения пластин`,
      back: String.raw`$$E = \frac{U}{d} = \frac{\sigma}{\varepsilon_0\varepsilon_r}, \qquad C = \varepsilon_0 \varepsilon_r \frac{A}{d}$$
**Ловушка отключения от батареи:**
- **Подключён к батарее:** $U = \text{const}$ (меняется $Q = C U$).
- **Отключён от батареи:** $Q = \text{const}$ (меняется $U = Q/C$).`,
      matchFront: String.raw`Конденсатор отключён vs подключён к батарее`,
      matchBack: String.raw`Отключён: $Q = \text{const}$; подключён: $U = \text{const}$`,
      hint: String.raw`Всегда проверяй сначала, отсоединили ли источник напряжения!`,
      tags: ['Elektrostatik', 'Trap']
    },
    {
      id: 'ph-el-10',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Ёмкость цилиндрического (коаксиального кабеля, $r_1 < r_2$) и сферического конденсаторов (вывод через Гаусса!)`,
      back: String.raw`- **Цилиндрический** (длина $l$): $E(r) = \frac{Q}{2\pi\varepsilon_0\varepsilon_r l r} \implies U = \int_{r_1}^{r_2} E\,dr = \frac{Q}{2\pi\varepsilon_0\varepsilon_r l}\ln\left(\frac{r_2}{r_1}\right) \implies$
  $$C_{\text{Zyl}} = \frac{2\pi\varepsilon_0\varepsilon_r l}{\ln(r_2/r_1)}$$
- **Сферический:** $C_{\text{Kugel}} = 4\pi\varepsilon_0\varepsilon_r \frac{r_1 r_2}{r_2 - r_1}$.`,
      matchFront: String.raw`Ёмкость коаксиального кабеля $C_{\text{Zyl}}$`,
      matchBack: String.raw`$\frac{2\pi\varepsilon_0\varepsilon_r l}{\ln(r_2/r_1)}$`,
      hint: String.raw`Интеграл от $1/r$ даёт $\ln(r_2/r_1)$ — тема «мёртвой зоны» стр. 3 ` + '`Seite 33-35`' + String.raw`!`,
      tags: ['Elektrostatik', 'Gauss']
    },
    {
      id: 'ph-el-11',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Правила Кирхгофа (` + '`Kirchhoffsche Regeln`' + String.raw`) и удельное сопротивление провода $R$`,
      back: String.raw`1. **Узлы (` + '`Knotenregel`' + String.raw`):** $\sum I_{\text{zu}} = \sum I_{\text{ab}}$ (сохранение заряда).
2. **Контуры (` + '`Maschenregel`' + String.raw`):** $\sum U_i = 0$ по любому замкнутому контуру.
3. **Проводник:** $R = \rho \cdot \frac{l}{A}$, $\quad I = n \cdot q \cdot v_D \cdot A$.`,
      matchFront: String.raw`Правила Кирхгофа (узлы и контуры)`,
      matchBack: String.raw`$\sum I_{\text{zu}} = \sum I_{\text{ab}}$ и $\sum U_i = 0$`,
      hint: String.raw`При обходе контура учитывай направление тока на каждом резисторе.`,
      tags: ['Elektrodynamik']
    },
    {
      id: 'ph-el-12',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Сила Ампера на проводник с током, сила Лоренца и магнитное поле длинной катушки (соленоида)`,
      back: String.raw`- Проводник с током: $F = I \cdot l \cdot B \cdot \sin\alpha$
- Заряд в поле: $F_L = |q| \cdot v \cdot B \cdot \sin\alpha$ (правило 3 пальцев правой/левой руки!)
- Соленоид: $B = \mu_0 \mu_r \frac{N \cdot I}{l}$ (или $H = \frac{N\cdot I}{l}$).`,
      matchFront: String.raw`Магнитная индукция внутри катушки $B$`,
      matchBack: String.raw`$B = \mu_0 \mu_r \frac{N\cdot I}{l}$`,
      hint: String.raw`Для положительных зарядов: правая рука (большой по $v$, указ. по $B$, средний по $F_L$); для $e^-$ — противоположно (левая рука)!`,
      tags: ['Magnetismus']
    },
    {
      id: 'ph-el-13',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Магнитный поток $\Phi$, закон индукции Фарадея (` + '`Induktionsgesetz`' + String.raw`) и правило Ленца`,
      back: String.raw`$$\Phi = \vec{B}\cdot\vec{A} = B A \cos\alpha, \qquad U_{\text{ind}} = -N\frac{d\Phi}{dt} = -N(\dot{B}A + B\dot{A})$$
**Правило Ленца (знак минус):** индукционный ток всегда создаёт магнитное поле, которое **препятствует изменению** потока, вызвавшему его.`,
      matchFront: String.raw`Закон индукции и правило Ленца`,
      matchBack: String.raw`$U_{\text{ind}} = -N\frac{d\Phi}{dt}$`,
      hint: String.raw`Индукция возникает от изменения $B$, площади $A$ или угла.`,
      tags: ['Magnetismus']
    },
    {
      id: 'ph-el-14',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Отклонение электрона в плоском конденсаторе (` + '`Braunsche Röhre`' + String.raw`): как находится вертикальное смещение $\Delta y$?`,
      back: String.raw`Полный аналог горизонтального броска, где вместо $g$ стоит $a_y = \frac{e E}{m_e} = \frac{e U_A}{m_e d}$:
$$t = \frac{l}{v_x}, \qquad \Delta y = \frac{1}{2} a_y t^2 = \frac{e U_A l^2}{2 m_e d v_x^2}$$`,
      matchFront: String.raw`Отклонение заряда в плоском конденсаторе`,
      matchBack: String.raw`Парабола с $a_y = \frac{q E}{m}$ и $t = \frac{l}{v_x}$`,
      hint: String.raw`По горизонтали $v_x = \text{const}$, по вертикали равноускоренно.`,
      tags: ['Elektrostatik', 'Trigger']
    },
    {
      id: 'ph-el-15',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Опыт Бухерера (` + '`Versuch von Bucherer`' + String.raw`, релятивистская масса электрона): ключевая идея`,
      back: String.raw`Фильтр скоростей отбирает $v = \frac{E}{B}$, далее в $B$-поле измеряют радиус $r = \frac{m(v)\cdot v}{e B}$ и доказывают рост релятивистской массы:
$$m(v) = \frac{m_0}{\sqrt{1 - \frac{v^2}{c^2}}}$$`,
      matchFront: String.raw`Опыт Бухерера: зависимость $m(v)$`,
      matchBack: String.raw`$m(v) = \frac{m_0}{\sqrt{1 - v^2/c^2}}$`,
      hint: String.raw`Релятивистский фактор $\gamma = 1/\sqrt{1 - v^2/c^2}$.`,
      tags: ['Magnetismus']
    },
    {
      id: 'ph-el-16',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как ведёт себя электростатическое поле и потенциал внутри и на поверхности проводящей металлической сферы (` + '`Influenz / Metallkugel`' + String.raw`)?`,
      back: String.raw`1. **Внутри** проводника в электростатическом равновесии: $\vec{E}_{\text{innen}} = \vec{0}$ (иначе свободные заряды бы двигались!).
2. Весь избыточный заряд сидит на **внешней поверхности**.
3. **Потенциал** во всём объёме проводника **постоянен** и равен потенциалу поверхности $\varphi_{\text{innen}} = \varphi(R) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{R}$.`,
      matchFront: String.raw`Поле $\vec{E}$ и потенциал $\varphi$ внутри металла`,
      matchBack: String.raw`$\vec{E}_{\text{innen}} = \vec{0}$, $\varphi = \text{const} = \varphi(R)$`,
      hint: String.raw`Не путай $\vec{E} = 0$ с $\varphi = 0$! Потенциал внутри НЕ ноль!`,
      tags: ['Elektrostatik', 'Trap']
    },
    {
      id: 'ph-el-17',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Плотности заряда ($\lambda, \sigma, \rho$) и почему у 1 пластины $E = \frac{\sigma}{2\varepsilon_0}$, а внутри конденсатора $E = \frac{\sigma}{\varepsilon_0}$?`,
      back: String.raw`- **Плотности:** 1D провод $\lambda = \frac{Q}{l}$; 2D пластина $\sigma = \frac{Q}{A}$; 3D шар $\rho = \frac{Q}{V}$.
- Одна пластина даёт $E_1 = \frac{\sigma}{2\varepsilon_0}$ в обе стороны. Между пластинами $+Q$ и $-Q$ поля смотрят **в одну сторону** и складываются:
  $$E = \frac{\sigma}{2\varepsilon_0} + \frac{\sigma}{2\varepsilon_0} = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}$$
  *(А снаружи пластин они взаимно гасятся: $E_{\text{außen}} = 0$.)*`,
      matchFront: String.raw`Плотности заряда $\lambda, \sigma, \rho$ и $E$ конденсатора`,
      matchBack: String.raw`$\lambda=Q/l,\; \sigma=Q/A,\; \rho=Q/V$; $E_{\text{Kond}} = \sigma/\varepsilon_0$`,
      hint: String.raw`Две пластины в одну сторону удваивают поле одной пластины (двойка в знаменателе пропадает).`,
      tags: ['Elektrostatik', 'Gauss']
    },
    {
      id: 'ph-el-18',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Раздвижение пластин конденсатора ($d_1 \to d_2 = 2d_1$): как меняются $C, U, Q, E, W$ при подключённой vs отключённой батарее?`,
      back: String.raw`В обоих случаях геометрически **ёмкость падает**: $C_2 = \frac{1}{2}C_1$. Далее:
- **Подключён ($U = \text{const}$):** $E = \frac{U}{d} \downarrow$ ($\frac{1}{2}E_1$), $Q = C U \downarrow$ ($\frac{1}{2}Q_1$), $W = \frac{1}{2}CU^2 \downarrow$ ($\frac{1}{2}W_1$).
- **Отключён ($Q = \text{const}$):** $U = \frac{Q}{C} \uparrow$ ($2U_1$), **$E = \frac{U}{d} = \text{const}$ (НЕ меняется!)**, $W = \frac{Q^2}{2C} \uparrow$ ($2W_1$, за счёт твоей мех. работы).`,
      matchFront: String.raw`Раздвижение пластин: $U=\text{const}$ vs $Q=\text{const}$`,
      matchBack: String.raw`При $U=\text{const}$: $E\downarrow, Q\downarrow$; при $Q=\text{const}$: $E=\text{const}, U\uparrow$`,
      hint: String.raw`В формуле энергии выбирай $\frac{1}{2}CU^2$ при $U=\text{const}$ и $\frac{Q^2}{2C}$ при $Q=\text{const}$!`,
      trap: String.raw`Постоянное поле $E = \sigma/\varepsilon_0$ при отключённой батарее — частый вопрос FSP!`,
      tags: ['Elektrostatik', 'WeakSpot']
    },
    {
      id: 'ph-el-19',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trap',
      notInFS: false,
      weakSpot: true,
      front: String.raw`Единицы поля $E$, электронвольт $1\text{ eV}$ и почему формула Кулона $E = \frac{1}{4\pi\varepsilon_0}\frac{Q}{d^2}$ ЗАПРЕЩЕНА для плоского конденсатора?`,
      back: String.raw`1. Формула Кулона $\frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}$ работает **ТОЛЬКО для точечного заряда**! Для плоского конденсатора берём $C = \varepsilon_0\varepsilon_r\frac{A}{d}$ и $Q = CU$ (или $E = \frac{\sigma}{\varepsilon_0}$).
2. **Единицы $E$:** строго **$1\text{ V/m} = 1\text{ N/C}$** (не $\text{N}\cdot\text{m}^2\cdot\text{C}$!).
3. **Энергия:** $1\text{ eV} = 1{,}602\cdot 10^{-19}\text{ J}$.`,
      matchFront: String.raw`Запрет Кулона в конденсаторе и единицы $E$`,
      matchBack: String.raw`Кулон — только для точки! $[E] = \text{V/m} = \text{N/C}$`,
      hint: String.raw`Если забыл применить площадь $A$ конденсатора — верный знак, что взял не ту формулу!`,
      trap: String.raw`Реальный баг 27.11: подставил $Q/(4\pi\varepsilon_0 d^2)$ вместо $C = \varepsilon_0 A/d$ и получил $10^{-11}$ вместо $5{,}9\cdot 10^{-8}\text{ C}$.`,
      tags: ['Elektrostatik', 'WeakSpot']
    },
    {
      id: 'ph-el-20',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Правило 3 пальцев (` + '`Drei-Finger-Regel`' + String.raw`), знаки ` + '`⊗`' + String.raw` / ` + '`⊙`' + String.raw` и почему сила Лоренца $F_L$ НЕ совершает работы`,
      back: String.raw`- **Плюсы ($+$) и ток $I$:** **ПРАВАЯ рука** (` + '`Rechte-Hand-Regel`' + String.raw`); **электроны ($e^-$):** **ЛЕВАЯ рука** (большой = $\vec{v}$, указ. = $\vec{B}$, средний = $\vec{F}_L$).
- **` + '`⊗`' + String.raw`** — вектор уходит **ОТ нас** в лист; **` + '`⊙`' + String.raw`** — **НА нас** из листа.
- **Почему $W_L = 0$?** $\vec{F}_L \perp \vec{v}$ всегда $\implies$ модуль скорости $v = \text{const}$ не меняется, частица только поворачивает по кругу.`,
      matchFront: String.raw`Правая vs левая рука для $F_L$ и знак $\otimes$`,
      matchBack: String.raw`$+$ / $I$: правая; $e^-$: левая; $\otimes$ = от нас в экран`,
      hint: String.raw`Крест ` + '`⊗`' + String.raw` — оперение улетающей стрелы; точка ` + '`⊙`' + String.raw` — остриё в нас.`,
      tags: ['Magnetismus']
    },
    {
      id: 'ph-el-21',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`3 угла влёта заряда в $\vec{B}$-поле и формула массы иона в масс-спектрометре`,
      back: String.raw`- **$\alpha = 90^\circ$ ($\vec{v} \perp \vec{B}$):** окружность (` + '`Kreisbahn`' + String.raw`) с $r = \frac{mv}{|q|B}$.
- **$\alpha = 0^\circ$ ($\vec{v} \parallel \vec{B}$):** $\sin 0^\circ = 0 \implies F_L = 0 \implies$ **прямая** с $v = \text{const}$.
- **Острый угол $\alpha$:** $v_\parallel = v\cos\alpha$, $v_\perp = v\sin\alpha \implies$ **спираль (` + '`Schraubenlinie`' + String.raw`)**.
- **Масс-спектрометр** (после фильтра $v = E/B_1$ в $B_2$):
  $$m = \frac{|q|\cdot B_2 \cdot r}{v}$$`,
      matchFront: String.raw`Влёт в $\vec{B}$ под острым углом $\alpha$`,
      matchBack: String.raw`Спираль (Schraubenlinie); масса в МС: $m = \frac{|q|B_2 r}{v}$`,
      hint: String.raw`Измеряют радиус полуокружности $r$ в $B_2$ и находят $m$.`,
      tags: ['Magnetismus']
    },
    {
      id: 'ph-el-22',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Эффект Холла ($U_H$), индукция в движущемся стержне ($U_{\text{ind}}$), самоиндукция катушки и электрическая мощность`,
      back: String.raw`- **Эффект Холла** ($qE = qvB$ по ширине $d$): $U_H = v \cdot B \cdot d$.
- **Стержень длины $l$ со скоростью $v \perp B$:** $U_{\text{ind}} = B \cdot l \cdot v$.
- **Самоиндукция ($L$):** $U_{\text{ind}} = -L\dot{I}(t)$, энергия $W_{\text{mag}} = \frac{1}{2}L I^2$.
- **Мощность (есть в FS):** $P = U \cdot I = I^2 R = \frac{U^2}{R}$.`,
      matchFront: String.raw`Эффект Холла $U_H$ и индукция в стержне`,
      matchBack: String.raw`$U_H = v B d$ и $U_{\text{ind}} = B l v$`,
      hint: String.raw`При движении стержня площадь контура меняется как $\dot{A} = l\cdot v$.`,
      tags: ['Magnetismus', 'Elektrodynamik']
    },
    {
      id: 'ph-el-23',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Критические переводы СИ и константы в электродинамике (` + '`mT, µF, kΩ, eV, u`' + String.raw`)`,
      back: String.raw`- $1\text{ mT} = 10^{-3}\text{ T}$
- $1\;\mu\text{F} = 10^{-6}\text{ F}$
- $1\text{ k}\Omega = 10^{3}\;\Omega$
- $1\text{ eV} = 1{,}602\cdot 10^{-19}\text{ J}$ (перевод из вольт разгона: $E_{\text{kin}} = e U_b$)
- $1\text{ u} = 1{,}6605\cdot 10^{-27}\text{ kg}$ (для определения химического элемента в масс-спектрометре!)`,
      matchFront: String.raw`СИ: $\text{mT}, \mu\text{F}, \text{u}$ в масс-спектрометре`,
      matchBack: String.raw`$10^{-3}\text{ T},\; 10^{-6}\text{ F},\; 1\text{ u}=1{,}6605\cdot 10^{-27}\text{ kg}$`,
      hint: String.raw`В ` + '`RC`' + String.raw`-цепи: $\text{k}\Omega \cdot \mu\text{F} = 10^3\cdot 10^{-6}\text{ s} = 1\text{ ms}$!`,
      tags: ['Elektrodynamik', 'SI', 'WeakSpot']
    },
    {
      id: 'ph-kin-08',
      deck: 'ph-kinematik',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Полное ускорение $a_{\text{ges}}$ при неравномерном движении по окружности ($\alpha \neq 0$)`,
      back: String.raw`Так как тангенциальное $a_t = \alpha r$ (по касательной) и радиальное $a_r = \omega^2 r = \frac{v^2}{r}$ (к центру) перпендикулярны ($a_t \perp a_r$):
$$a_{\text{ges}} = \sqrt{a_t^2 + a_r^2}$$`,
      matchFront: String.raw`Полное ускорение при $\alpha \neq 0$ ($a_t \perp a_r$)`,
      matchBack: String.raw`$a_{\text{ges}} = \sqrt{a_t^2 + a_r^2}$`,
      hint: String.raw`Векторы ускорений складываются по Пифагору.`,
      tags: ['Kinematik']
    },
    {
      id: 'ph-en-08',
      deck: 'ph-energie-impuls',
      subject: 'physik',
      type: 'trap',
      notInFS: false,
      weakSpot: false,
      front: String.raw`Упругий отскок мяча от стенки ($+v \to -v$): чему равно $|\Delta p|$? Плюс формулы мощности $P$ и КПД $\eta$`,
      back: String.raw`- **Отскок от стены:** вектор импульса меняет направление, поэтому изменение **удвоенное**, а НЕ нуль:
  $$|\Delta p| = |m(-v) - m v| = 2 m v$$
- **Мощность:** $P = \frac{\Delta W}{\Delta t} = \vec{F}\cdot\vec{v}$.
- **КПД (` + '`Wirkungsgrad`' + String.raw`):** $\eta = \frac{E_{\text{nutz}}}{E_{\text{zu}}} = \frac{P_{\text{ab}}}{P_{\text{zu}}} \le 1$.`,
      matchFront: String.raw`Изменение импульса при упругом отскоке от стены`,
      matchBack: String.raw`$|\Delta p| = 2 m v$ (не $0$!)`,
      hint: String.raw`Скорость после удара имеет знак минус!`,
      tags: ['Impuls', 'Energie', 'Trap']
    },
    {
      id: 'ph-el-24',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как связаны **работа электрического поля** $W_{\text{el}}$ и скорость частицы $v$ после разгона напряжением $U_b$? (Откуда берётся $e \cdot U_b = \frac{1}{2} m_e v^2$?)`,
      back: String.raw`Работа силы всегда равна изменению энергии ($W = \Delta E$). В ускоряющей пушке поле совершает работу $W_{\text{el}} = |q| \cdot U_b$, которая из покоя целиком переходит в кинетическую энергию:
$$|q| \cdot U_b = \frac{1}{2} m v^2 \implies v = \sqrt{\frac{2 |q| U_b}{m}}$$
*(Полный электрический близнец падения с высоты $mgh = \frac{1}{2}mv^2$!)*`,
      matchFront: String.raw`Разгон заряда напряжением $U_b$: работа $\to E_{\text{kin}}$`,
      matchBack: String.raw`$|q| U_b = \frac{1}{2} m v^2 \implies v = \sqrt{\frac{2|q|U_b}{m}}$`,
      hint: String.raw`Из определения напряжения в FS: $U = W / q \implies W = q U$.`,
      tags: ['Magnetismus', 'Fadenstrahlrohr']
    },
    {
      id: 'ph-el-25',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Зарядка ` + '`RC`' + String.raw`-цепи от батареи $U_0$: почему ток равен $I(t) = \frac{U_0 - U_C}{R} = I_0 e^{-t/\tau}$ (а **НЕ** $\frac{U_C}{R}$!), и чему равно время полузарядки $t_{50\%}$?`,
      back: String.raw`Батарея $U_0$ делится между конденсатором и резистором ($U_0 = U_C + U_R$). Закон Ома для резистора берёт остаток напряжения **$U_R = U_0 - U_C$**:
$$I(t) = \frac{U_R}{R} = \frac{U_0 - U_C(t)}{R} = I_0 e^{-t/\tau} \quad \left(I_0 = \frac{U_0}{R}\right)$$
- Когда конденсатор зарядится ($U_C \to U_0$), на резисторе $U_R \to 0$ и ток падает в ноль!
- **Время полузарядки ($U_C = \frac{1}{2}U_0$):** $e^{-t/\tau} = 0{,}5 \implies \mathbf{t_{50\%} = \tau \cdot \ln 2 \approx 0{,}693\,\tau}$.`,
      matchFront: String.raw`Ток при зарядке RC-цепи и время $t_{50\%}$`,
      matchBack: String.raw`$I(t) = \frac{U_0 - U_C}{R} = I_0 e^{-t/\tau},\; t_{50\%} = \tau\ln 2$`,
      hint: String.raw`На резисторе падает $U_R = U_0 - U_C$, а не $U_C$!`,
      trap: String.raw`Твой баг 02.12: поделил $U_C$ на $R$ вместо $U_R = U_0 - U_C$!`,
      tags: ['Elektrodynamik', 'WeakSpot']
    },
    {
      id: 'ph-el-26',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Какая буква $e$ стоит в формулах ` + '`RC`' + String.raw`-цепи $U_C(t) = U_0(1 - e^{-t/\tau})$ и как за 1 секунду проверить адекватность ответа?`,
      back: String.raw`В показательной функции $e^{-t/\tau}$ стоит **математическое число Эйлера $e \approx 2{,}71828$** (кнопка ` + '`e^x`' + String.raw` на калькуляторе!), а **НЕ** элементарный заряд электрона $1{,}602\cdot 10^{-19}\text{ C}$!
$$t = \tau \implies e^{-1} \approx 0{,}368 \implies U_C(\tau) \approx 0{,}632\,U_0 \text{ (при зарядке)}$$
- **Контроль смысла:** при зарядке от батареи $U_0$ напряжение $U_C$ обязано лежать строго между $0$ и $U_0$.`,
      matchFront: String.raw`Буква $e$ в экспоненте RC-цепи $e^{-t/\tau}$`,
      matchBack: String.raw`Число Эйлера $e \approx 2{,}718$ (НЕ $1{,}6\cdot 10^{-19}\text{ C}$!)`,
      hint: String.raw`Это та же самая экспонента $e^x$, что и в математике!`,
      trap: String.raw`Твой баг 02.12: подставил $(1{,}6\cdot 10^{-19})^{-1}$ вместо $e^{-1} \approx 0{,}368$.`,
      tags: ['Elektrodynamik', 'WeakSpot']
    },
    {
      id: 'ph-el-27',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trap',
      notInFS: false,
      weakSpot: true,
      front: String.raw`Смешанная цепь резисторов (` + '`Netzwerke`' + String.raw`) с вольтметром: как правильно свернуть параллельный участок $R_2 \parallel R_3$ и найти главный ток $I$?`,
      back: String.raw`1. **Идеальный вольтметр** ток на себя не берёт ($I_V = 0$) — он показывает $U_k = R_k \cdot I$ строго на том элементе, к которому подключён параллельно.
2. **На развилке $R_2 \parallel R_3$** главный ток **делится** ($I = I_2 + I_3$), а не удваивается!
3. Сворачиваем ветку в один резистор $R_{23} = \left(\frac{1}{R_2} + \frac{1}{R_3}\right)^{-1}$ и складываем последовательно **БЕЗ двойки**:
$$R_{\text{ges}} = R_1 + R_{23}, \qquad I = \frac{U_0}{R_{\text{ges}}}$$`,
      matchFront: String.raw`Смешанная цепь: $R_1$ последовательно с $R_2 \parallel R_3$`,
      matchBack: String.raw`$R_{\text{ges}} = R_1 + \left(\frac{1}{R_2}+\frac{1}{R_3}\right)^{-1}$ (без $2\cdot R_{23}$!)`,
      hint: String.raw`После замены $R_2 \parallel R_3 \to R_{23}$ через $R_{23}$ течёт один общий ток $I$.`,
      trap: String.raw`Твой баг 02.12: написал $I_1 = I_2 = I_3$, из-за чего вылезло лишнее $2 R_{23}$, и привязал $U_1$ не к тому резистору.`,
      tags: ['Elektrodynamik', 'WeakSpot']
    },
    {
      id: 'ph-el-28',
      deck: 'ph-elektro-mag',
      subject: 'physik',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Пошаговый рецепт задачи **«Фильтр скоростей + Масс-спектрометр»**: как за 4 шага определить химический элемент иона?`,
      back: String.raw`1. **В фильтре ($\vec{E} \perp \vec{B}_1$, летят прямо):** $qE = qvB_1 \implies v = \dfrac{E}{B_1}$.
2. **В камере $B_2$ (полукруг радиуса $r$):** $|q|vB_2 = \frac{mv^2}{r} \implies m = \dfrac{|q|\cdot B_2 \cdot r}{v}$.
3. **Перевод массы из $\text{kg}$ в атомные единицы $\text{u}$:**
$$A = \frac{m}{1{,}6605\cdot 10^{-27}\text{ kg}}$$
4. По массовому числу $A$ называем элемент (например, $A \approx 20 \implies {}^{20}\text{Ne}$). *(Внимание: если на чертеже дан диаметр $d$ до детектора, то $r = d/2$!)*`,
      matchFront: String.raw`4 шага масс-спектрометра до элемента`,
      matchBack: String.raw`$v = E/B_1 \to m = \frac{|q|B_2 r}{v} \to A = m / \text{u}$`,
      hint: String.raw`Проверь в условии: однократно ионизирован ($q = +e$) или двукратно ($q = +2e$)!`,
      tags: ['Magnetismus', 'Trigger']
    }
  ];
})();
