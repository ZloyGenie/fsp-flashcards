(function () {
  window.FSP_APP = window.FSP_APP || {};

  const G = 9.81;
  const G_CONST = 6.674e-11;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[randInt(0, arr.length - 1)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fmt(num, dec = 2) {
    const n = Number(num);
    if (!Number.isFinite(n)) return '0';
    const rounded = Number(n.toFixed(dec));
    return String(rounded).replace('.', '{,}');
  }

  function makeChoiceTask(base) {
    // base: { category, subject, prompt, hint, options: [{text, ok}], solution }
    const indexed = base.options.map((o, idx) => ({ ...o, origIdx: idx }));
    const shuffled = shuffle(indexed);
    const correctIndex = shuffled.findIndex(o => o.ok);
    return {
      kind: 'choice',
      category: base.category,
      subject: base.subject,
      prompt: base.prompt,
      hint: base.hint,
      options: shuffled.map(o => o.text),
      correctIndex,
      solution: base.solution
    };
  }

  const generators = [
    // 1. SI units
    {
      id: 'si-units',
      title: 'Перевод единиц СИ',
      subject: 'physik',
      badge: 'СИ / Баг-киллер',
      weakSpot: true,
      generate() {
        const variants = [
          () => {
            const g = pick([5, 10, 12, 25, 40, 75, 150, 250]);
            return {
              prompt: String.raw`Переведи массу $m = ${g}\text{ g}$ в **$\text{kg}$** (вспомни баг: $10\text{ g} = 0{,}01\text{ kg}$!).`,
              answer: g / 1000,
              unit: String.raw`\text{kg}`,
              absTol: 1e-5,
              hint: String.raw`Дели на $1000$ ($10^3$), сдвигай запятую на 3 знака влево.`,
              solution: String.raw`$$${g}\text{ g} = \frac{${g}}{1000}\text{ kg} = ${fmt(g / 1000, 4)}\text{ kg}$$`
            };
          },
          () => {
            const kmh = pick([18, 36, 54, 72, 90, 108, 126, 144]);
            return {
              prompt: String.raw`Переведи скорость $v = ${kmh}\text{ km/h}$ в **$\text{m/s}$**.`,
              answer: kmh / 3.6,
              unit: String.raw`\text{m/s}`,
              absTol: 0.05,
              hint: String.raw`Дели на $3{,}6$.`,
              solution: String.raw`$$v = \frac{${kmh}}{3{,}6}\text{ m/s} = ${fmt(kmh / 3.6, 1)}\text{ m/s}$$`
            };
          },
          () => {
            const cm = pick([4, 5, 8, 12, 15, 25, 45]);
            return {
              prompt: String.raw`Переведи длину $\Delta x = ${cm}\text{ cm}$ в **$\text{m}$**.`,
              answer: cm / 100,
              unit: String.raw`\text{m}`,
              absTol: 1e-4,
              hint: String.raw`$1\text{ m} = 100\text{ cm}$.`,
              solution: String.raw`$$${cm}\text{ cm} = ${fmt(cm / 100, 2)}\text{ m}$$`
            };
          },
          () => {
            const cm2 = pick([5, 10, 20, 40, 50, 120]);
            return {
              prompt: String.raw`Переведи площадь $A = ${cm2}\text{ cm}^2$ в **$\text{m}^2$** (осторожно со степенью!).`,
              answer: cm2 * 1e-4,
              unit: String.raw`\text{m}^2`,
              absTol: 1e-7,
              relTol: 0.01,
              hint: String.raw`$1\text{ cm}^2 = (10^{-2}\text{ m})^2 = 10^{-4}\text{ m}^2$. Можно писать как ` + '`0.002`' + String.raw` или ` + '`2e-3`' + String.raw`.`,
              solution: String.raw`$$${cm2}\text{ cm}^2 = ${cm2}\cdot 10^{-4}\text{ m}^2 = ${(cm2 * 1e-4).toExponential(2)}\text{ m}^2$$`
            };
          },
          () => {
            const mJ = pick([250, 450, 650, 800, 1250]);
            return {
              prompt: String.raw`Переведи энергию $E = ${mJ}\text{ mJ}$ в **$\text{J}$**.`,
              answer: mJ / 1000,
              unit: String.raw`\text{J}`,
              absTol: 1e-4,
              hint: String.raw`Приставка ` + '`m`' + String.raw` (milli) = $10^{-3}$.`,
              solution: String.raw`$$${mJ}\text{ mJ} = ${fmt(mJ / 1000, 3)}\text{ J}$$`
            };
          },
          () => {
            const h = pick([2, 3, 4, 6]);
            const m = pick([10, 20, 30, 45]);
            const ans = h * 3600 + m * 60;
            return {
              prompt: String.raw`Переведи время $t = ${h}\text{ h } ${m}\text{ min}$ в **секунды ($\text{s}$)**.`,
              answer: ans,
              unit: String.raw`\text{s}`,
              absTol: 1,
              hint: String.raw`$1\text{ h} = 3600\text{ s}$, $1\text{ min} = 60\text{ s}$.`,
              solution: String.raw`$$t = ${h}\cdot 3600 + ${m}\cdot 60 = ${ans}\text{ s}$$`
            };
          }
        ];
        const v = pick(variants)();
        return { kind: 'numeric', category: 'si-units', subject: 'physik', ...v };
      }
    },

    // 2. Algebra traps (3-floor fractions, signs, squares)
    {
      id: 'algebra-traps',
      title: 'Ловушки алгебры (дроби, знаки, скобки)',
      subject: 'mathe',
      badge: 'Mathe + Physik',
      weakSpot: true,
      generate() {
        const mode = randInt(1, 3);
        if (mode === 1) {
          const a = pick([2, 3, 4, 5, 6]);
          const b = pick([2, 3, 5]);
          return makeChoiceTask({
            category: 'algebra-traps',
            subject: 'mathe',
            prompt: String.raw`Упрости трёхэтажную дробь: $$\frac{${a}}{e / ${b}}$$`,
            hint: String.raw`Деление на $\frac{e}{${b}}$ — это умножение на $\frac{${b}}{e}$.`,
            options: [
              { text: String.raw`$\frac{${a * b}}{e}$`, ok: true },
              { text: String.raw`$\frac{${a}e}{${b}}$`, ok: false },
              { text: String.raw`$\frac{${a}}{${b}e}$`, ok: false },
              { text: String.raw`$\frac{${b}}{${a}e}$`, ok: false }
            ],
            solution: String.raw`$$\frac{${a}}{e/${b}} = ${a} \cdot \frac{${b}}{e} = \frac{${a * b}}{e}$$`
          });
        }
        if (mode === 2) {
          const k = pick([1, 2, 3]);
          return makeChoiceTask({
            category: 'algebra-traps',
            subject: 'mathe',
            prompt: String.raw`Упрости выражение с «этажом» и квадратом: $$\frac{1}{(1 / a)^2} \cdot \left(-(${k} + \ln x)^2\right)$$`,
            hint: String.raw`$\frac{1}{(1/a)^2} = a^2$, а минус перед квадратом действует на все 3 слагаемых!`,
            options: [
              { text: String.raw`$a^2\left(-${k * k} - ${2 * k}\ln x - \ln^2 x\right)$`, ok: true },
              { text: String.raw`$a\left(-${k * k} + ${2 * k}\ln x + \ln^2 x\right)$`, ok: false },
              { text: String.raw`$a^2\left(-${k * k} + ${2 * k}\ln x + \ln^2 x\right)$`, ok: false },
              { text: String.raw`$\frac{1}{a^2}\left(-${k * k} - ${2 * k}\ln x - \ln^2 x\right)$`, ok: false }
            ],
            solution: String.raw`$\frac{1}{(1/a)^2} = a^2$, и $-\left(${k} + \ln x\right)^2 = -(${k * k} + ${2 * k}\ln x + \ln^2 x) = -${k * k} - ${2 * k}\ln x - \ln^2 x$.`
          });
        }
        // mode 3: arithmetic sign check
        const x = randInt(15, 35);
        const y = x + randInt(12, 35);
        const ans = x - y;
        return {
          kind: 'numeric',
          category: 'algebra-traps',
          subject: 'mathe',
          prompt: String.raw`Быстрый счёт со знаком (по мотивам бага ` + '`27 - 57 = 30`' + String.raw`): вычисли $${x} - ${y}$`,
          answer: ans,
          unit: '',
          absTol: 0.001,
          hint: String.raw`Вычитаемое больше уменьшаемого — знак строго минус!`,
          solution: String.raw`$$${x} - ${y} = -(${y} - ${x}) = ${ans}$$`
        };
      }
    },

    // 3. Incline dynamics
    {
      id: 'incline-dyn',
      title: 'Наклонная плоскость (sin vs cos, трение)',
      subject: 'physik',
      badge: 'Dynamik',
      weakSpot: true,
      generate() {
        const m = pick([2, 4, 5, 8, 10]);
        const alpha = pick([20, 25, 30, 35, 40]);
        const rad = alpha * Math.PI / 180;
        const type = randInt(1, 3);
        if (type === 1) {
          const ans = m * G * Math.sin(rad);
          return {
            kind: 'numeric',
            category: 'incline-dyn',
            subject: 'physik',
            prompt: String.raw`Тело массы $m = ${m}\text{ kg}$ на склоне с углом $\alpha = ${alpha}^\circ$ ($g = 9{,}81\text{ m/s}^2$). Найди **скатывающую силу $F_{G\parallel}$** в $\text{N}$!`,
            answer: ans,
            unit: String.raw`\text{N}`,
            hint: String.raw`Тест при $\alpha = 0^\circ$: скатывания нет $\implies \sin\alpha$.`,
            solution: String.raw`$$F_{G\parallel} = m g \sin\alpha = ${m}\cdot 9{,}81 \cdot \sin(${alpha}^\circ) \approx ${fmt(ans, 2)}\text{ N}$$`
          };
        }
        if (type === 2) {
          const ans = m * G * Math.cos(rad);
          return {
            kind: 'numeric',
            category: 'incline-dyn',
            subject: 'physik',
            prompt: String.raw`Тело массы $m = ${m}\text{ kg}$ на склоне с углом $\alpha = ${alpha}^\circ$ ($g = 9{,}81\text{ m/s}^2$). Найди **нормальную силу $F_N$** в $\text{N}$!`,
            answer: ans,
            unit: String.raw`\text{N}`,
            hint: String.raw`При $\alpha = 0^\circ$ опора $F_N = mg \implies \cos\alpha$.`,
            solution: String.raw`$$F_N = m g \cos\alpha = ${m}\cdot 9{,}81 \cdot \cos(${alpha}^\circ) \approx ${fmt(ans, 2)}\text{ N}$$`
          };
        }
        const mu = pick([0.1, 0.15, 0.2]);
        const a = G * (Math.sin(rad) - mu * Math.cos(rad));
        return {
          kind: 'numeric',
          category: 'incline-dyn',
          subject: 'physik',
          prompt: String.raw`Тело соскальзывает вниз по склону $\alpha = ${alpha}^\circ$ с коэффициентом трения $\mu = ${fmt(mu, 2)}$ ($g = 9{,}81\text{ m/s}^2$). Найди ускорение $a$ в $\text{m/s}^2$!`,
          answer: a,
          unit: String.raw`\text{m/s}^2`,
          hint: String.raw`$a = g(\sin\alpha - \mu\cos\alpha)$ (масса сокращается!).`,
          solution: String.raw`$$a = g(\sin\alpha - \mu\cos\alpha) = 9{,}81(\sin ${alpha}^\circ - ${fmt(mu, 2)}\cos ${alpha}^\circ) \approx ${fmt(a, 2)}\text{ m/s}^2$$`
        };
      }
    },

    // 4. Rotation inertia & Steiner
    {
      id: 'rotation-inertia',
      title: 'Моменты инерции и Штейнер',
      subject: 'physik',
      badge: 'Rotation',
      weakSpot: true,
      generate() {
        const m = pick([2, 3, 4, 5, 6]);
        const r = pick([0.2, 0.3, 0.4, 0.5]);
        const bodies = [
          { name: 'сплошной цилиндр (диск)', k: 0.5, kTex: String.raw`\frac{1}{2}` },
          { name: 'тонкостенный полый цилиндр', k: 1, kTex: '' },
          { name: 'сплошной шар (`Vollkugel`)', k: 0.4, kTex: String.raw`\frac{2}{5}` },
          { name: 'полая сфера (`Hohlkugel`)', k: 2 / 3, kTex: String.raw`\frac{2}{3}` }
        ];
        const b = pick(bodies);
        const withSteiner = randInt(0, 1) === 1;
        if (!withSteiner) {
          const ans = b.k * m * r * r;
          return {
            kind: 'numeric',
            category: 'rotation-inertia',
            subject: 'physik',
            prompt: String.raw`Найди момент инерции $I_S$ (в $\text{kg}\cdot\text{m}^2$): **${b.name}** массой $m = ${m}\text{ kg}$ и радиусом $r = ${fmt(r, 1)}\text{ m}$ (ось через центр масс $S$).`,
            answer: ans,
            unit: String.raw`\text{kg}\cdot\text{m}^2`,
            absTol: 0.005,
            hint: String.raw`Вспомни коэффициент $k$ перед $mr^2$ для этого тела!`,
            solution: String.raw`$$I_S = ${b.kTex} m r^2 = ${b.kTex ? b.kTex + '\\cdot' : ''}${m}\cdot (${fmt(r, 1)})^2 = ${fmt(ans, 3)}\text{ kg}\cdot\text{m}^2$$`
          };
        }
        const d = pick([0.5, 0.6, 1.0]);
        const Is = b.k * m * r * r;
        const Ia = Is + m * d * d;
        return {
          kind: 'numeric',
          category: 'rotation-inertia',
          subject: 'physik',
          prompt: String.raw`**Теорема Штейнера:** ${b.name} ($m = ${m}\text{ kg}$, $r = ${fmt(r, 1)}\text{ m}$) вращается вокруг параллельной оси $A$ на расстоянии $d = ${fmt(d, 1)}\text{ m}$ от $S$. Найди $I_A$ в $\text{kg}\cdot\text{m}^2$.`,
          answer: Ia,
          unit: String.raw`\text{kg}\cdot\text{m}^2`,
          absTol: 0.01,
          hint: String.raw`$I_A = I_S + m d^2$.`,
          solution: String.raw`$$I_S = ${fmt(Is, 3)}, \quad I_A = I_S + m d^2 = ${fmt(Is, 3)} + ${m}\cdot (${fmt(d, 1)})^2 = ${fmt(Ia, 3)}\text{ kg}\cdot\text{m}^2$$`
        };
      }
    },

    // 5. Rolling EES
    {
      id: 'rolling-ees',
      title: 'Качение без проскальзывания (EES)',
      subject: 'physik',
      badge: 'Rotation',
      weakSpot: false,
      generate() {
        const bodies = [
          { name: 'сплошной цилиндр ($I_S = \\frac{1}{2}mr^2$)', k: 0.5 },
          { name: 'тонкостенный полый цилиндр ($I_S = mr^2$)', k: 1.0 },
          { name: 'сплошной шар ($I_S = \\frac{2}{5}mr^2$)', k: 0.4 }
        ];
        const b = pick(bodies);
        const v = pick([2.0, 3.0, 4.0, 5.0]);
        const h = ((1 + b.k) * v * v) / (2 * G);
        return {
          kind: 'numeric',
          category: 'rolling-ees',
          subject: 'physik',
          prompt: String.raw`По горизонтали со скоростью $v = ${fmt(v, 1)}\text{ m/s}$ без проскальзывания катится **${b.name}**, а затем закатывается на склон. На какую максимальную высоту $h$ (в $\text{m}$) он поднимется? ($g = 9{,}81\text{ m/s}^2$)`,
          answer: h,
          unit: String.raw`\text{m}`,
          hint: String.raw`$mgh = \frac{1}{2}mv^2 + \frac{1}{2}I_S\left(\frac{v}{r}\right)^2 = \frac{1+k}{2}mv^2$.`,
          solution: String.raw`$$h = \frac{(1 + ${fmt(b.k, 1)})\cdot v^2}{2 g} = \frac{${fmt(1 + b.k, 1)} \cdot ${v * v}}{2\cdot 9{,}81} \approx ${fmt(h, 2)}\text{ m}$$`
        };
      }
    },

    // 6. Schwingungen
    {
      id: 'schwingungen',
      title: 'Колебания: DGL, ω, T, v_max, a_max',
      subject: 'physik',
      badge: 'Schwingungen',
      weakSpot: false,
      generate() {
        const mode = randInt(1, 3);
        if (mode === 1) {
          const w = pick([2, 3, 4, 5, 6, 8, 10]);
          const w2 = w * w;
          const T = (2 * Math.PI) / w;
          return {
            kind: 'numeric',
            category: 'schwingungen',
            subject: 'physik',
            prompt: String.raw`Дано дифференциальное уравнение колебания: $$\ddot{y}(t) + ${w2}\,y(t) = 0$$ Вычисли **период колебаний $T$** в секундах!`,
            answer: T,
            unit: String.raw`\text{s}`,
            hint: String.raw`Сравни с $\ddot{y} + \omega^2 y = 0 \implies \omega = \sqrt{${w2}} = ${w}\text{ s}^{-1}$, затем $T = \frac{2\pi}{\omega}$.`,
            solution: String.raw`$$\omega^2 = ${w2} \implies \omega = ${w}\text{ s}^{-1} \implies T = \frac{2\pi}{${w}} \approx ${fmt(T, 2)}\text{ s}$$`
          };
        }
        if (mode === 2) {
          const m = pick([0.5, 1.0, 2.0, 4.0]);
          const D = pick([50, 100, 200, 320]);
          const T = 2 * Math.PI * Math.sqrt(m / D);
          return {
            kind: 'numeric',
            category: 'schwingungen',
            subject: 'physik',
            prompt: String.raw`Пружинный маятник: $m = ${fmt(m, 1)}\text{ kg}$, жёсткость $D = ${D}\text{ N/m}$. Найди период $T$ в $\text{s}$!`,
            answer: T,
            unit: String.raw`\text{s}`,
            hint: String.raw`$T = 2\pi\sqrt{m / D}$.`,
            solution: String.raw`$$T = 2\pi\sqrt{\frac{${fmt(m, 1)}}{${D}}} \approx ${fmt(T, 2)}\text{ s}$$`
          };
        }
        const A_cm = pick([4, 5, 8, 10]);
        const A = A_cm / 100;
        const w = pick([5, 8, 10, 12]);
        const askAcc = randInt(0, 1) === 1;
        const ans = askAcc ? w * w * A : w * A;
        return {
          kind: 'numeric',
          category: 'schwingungen',
          subject: 'physik',
          prompt: String.raw`Гармоническое колебание с $\omega = ${w}\text{ s}^{-1}$ и амплитудой $A = ${A_cm}\text{ cm}$ (не забудь СИ!). Найди **${askAcc ? 'максимальное ускорение $a_{\\max}$ (в $\\text{m/s}^2$)' : 'максимальную скорость $v_{\\max}$ (в $\\text{m/s}$)'}**!`,
          answer: ans,
          unit: askAcc ? String.raw`\text{m/s}^2` : String.raw`\text{m/s}`,
          absTol: 0.02,
          hint: askAcc ? String.raw`$a_{\max} = \omega^2 A$, $A = ${fmt(A, 2)}\text{ m}$.` : String.raw`$v_{\max} = \omega A$, $A = ${fmt(A, 2)}\text{ m}$.`,
          solution: askAcc
            ? String.raw`$$a_{\max} = \omega^2 A = ${w}^2 \cdot ${fmt(A, 2)} = ${fmt(ans, 2)}\text{ m/s}^2$$`
            : String.raw`$$v_{\max} = \omega A = ${w} \cdot ${fmt(A, 2)} = ${fmt(ans, 2)}\text{ m/s}$$`
        };
      }
    },

    // 7. Collisions (sign traps!)
    {
      id: 'collisions',
      title: 'Удары (знаки скоростей, IES + упругий)',
      subject: 'physik',
      badge: 'Impuls & Stöße',
      weakSpot: true,
      generate() {
        const m1 = pick([2, 3, 4]);
        const m2 = pick([1, 2, 3]);
        const v1 = pick([4, 6, 8]);
        const headOn = randInt(0, 1) === 1;
        const v2 = headOn ? -pick([2, 3, 4]) : 0;
        const isElastic = randInt(0, 1) === 1;

        if (!isElastic) {
          const u = (m1 * v1 + m2 * v2) / (m1 + m2);
          return {
            kind: 'numeric',
            category: 'collisions',
            subject: 'physik',
            prompt: String.raw`**Полностью неупругий удар:** тело $m_1 = ${m1}\text{ kg}$ ($v_1 = +${v1}\text{ m/s}$) сталкивается с телом $m_2 = ${m2}\text{ kg}$ (${headOn ? `летит **навстречу** со скоростью $|v_2| = ${Math.abs(v2)}\\text{ m/s}$` : 'покоится, $v_2 = 0$'}). Найди проекцию общей скорости $u$ в $\text{m/s}$!`,
            answer: u,
            unit: String.raw`\text{m/s}`,
            absTol: 0.03,
            hint: String.raw`При встречном движении $v_2 < 0$! $u = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$.`,
            solution: String.raw`$$u = \frac{${m1}\cdot(${v1}) + ${m2}\cdot(${v2})}{${m1} + ${m2}} = ${fmt(u, 2)}\text{ m/s}$$`
          };
        }
        const u2 = (2 * m1 * v1 + (m2 - m1) * v2) / (m1 + m2);
        return {
          kind: 'numeric',
          category: 'collisions',
          subject: 'physik',
          prompt: String.raw`**Абсолютно упругий удар:** $m_1 = ${m1}\text{ kg}$ ($v_1 = +${v1}\text{ m/s}$), $m_2 = ${m2}\text{ kg}$ (${headOn ? `навстречу: $v_2 = ${v2}\\text{ m/s}$` : 'покоится: $v_2 = 0$'}). Найди скорость $u_2$ второго тела после удара (в $\text{m/s}$)!`,
          answer: u2,
          unit: String.raw`\text{m/s}`,
          absTol: 0.03,
          hint: String.raw`Решай через систему ` + '`IES`' + String.raw` и $v_1 + u_1 = v_2 + u_2$ (или $u_2 = \frac{2m_1 v_1 + (m_2 - m_1)v_2}{m_1+m_2}$).`,
          solution: String.raw`$$u_2 = \frac{2\cdot ${m1}\cdot ${v1} + (${m2} - ${m1})\cdot(${v2})}{${m1} + ${m2}} = ${fmt(u2, 2)}\text{ m/s}$$`
        };
      }
    },

    // 8. Gravitation
    {
      id: 'gravitation',
      title: 'Гравитация: r = R + h, v₁, v₂, ΔE_pot',
      subject: 'physik',
      badge: 'Gravitation',
      weakSpot: false,
      generate() {
        const mode = randInt(1, 3);
        if (mode === 1) {
          const R = pick([3380, 6370, 1740]);
          const h = pick([400, 600, 1200, 35800]);
          const r = R + h;
          return {
            kind: 'numeric',
            category: 'gravitation',
            subject: 'physik',
            prompt: String.raw`Радиус планеты $R = ${R}\text{ km}$. Спутник находится на высоте $h = ${h}\text{ km}$ над поверхностью. Какой радиус $r$ (в **$\text{km}$**) нужно подставлять в $F_G$, Кеплера и $E_{\text{pot}}$?`,
            answer: r,
            unit: String.raw`\text{km}`,
            absTol: 0.5,
            hint: String.raw`$r$ — расстояние до ЦЕНТРА планеты ($r = R + h$).`,
            solution: String.raw`$$r = R + h = ${R} + ${h} = ${r}\text{ km}$$`
          };
        }
        if (mode === 2) {
          const v1 = pick([5.0, 7.9, 10.0]);
          const v2 = Math.SQRT2 * v1;
          return {
            kind: 'numeric',
            category: 'gravitation',
            subject: 'physik',
            prompt: String.raw`1-я космическая скорость на планете равна $v_1 = ${fmt(v1, 1)}\text{ km/s}$. Чему равна **2-я космическая скорость** $v_2$ (в $\text{km/s}$)?`,
            answer: v2,
            unit: String.raw`\text{km/s}`,
            absTol: 0.08,
            hint: String.raw`$v_2 = \sqrt{2}\,v_1$.`,
            solution: String.raw`$$v_2 = \sqrt{2}\cdot v_1 = \sqrt{2}\cdot ${fmt(v1, 1)} \approx ${fmt(v2, 2)}\text{ km/s}$$`
          };
        }
        const n = pick([2, 3, 4]);
        return makeChoiceTask({
          category: 'gravitation',
          subject: 'physik',
          prompt: String.raw`Груз поднимают с поверхности планеты ($r_1 = R$) до $r_2 = ${n}R$. Чему равно изменение $\Delta E_{\text{pot}} = E_{\text{pot}}(${n}R) - E_{\text{pot}}(R)$?`,
          hint: String.raw`$E_{\text{pot}}(r) = -G\frac{Mm}{r}$, не забудь два минуса: $\left(-\frac{1}{${n}R}\right) - \left(-\frac{1}{R}\right)$!`,
          options: [
            { text: String.raw`$+\frac{${n - 1}}{${n}} G\frac{Mm}{R}$`, ok: true },
            { text: String.raw`$-\frac{${n - 1}}{${n}} G\frac{Mm}{R}$`, ok: false },
            { text: String.raw`$+\frac{1}{${n}} G\frac{Mm}{R}$`, ok: false },
            { text: String.raw`$+${n - 1} G\frac{Mm}{R}$`, ok: false }
          ],
          solution: String.raw`$$\Delta E_{\text{pot}} = -G\frac{Mm}{${n}R} - \left(-G\frac{Mm}{R}\right) = G\frac{Mm}{R}\left(1 - \frac{1}{${n}}\right) = +\frac{${n - 1}}{${n}}G\frac{Mm}{R}$$`
        });
      }
    },

    // 9. Fehlerrechnung
    {
      id: 'fehlerrechnung',
      title: 'Погрешности: степени и проценты',
      subject: 'physik',
      badge: 'Fehlerrechnung',
      weakSpot: false,
      generate() {
        const p = pick([1, 2]);
        const q = pick([1, 2, 3]);
        const pa = pick([1, 2, 3]);
        const pb = pick([1, 2, 4]);
        const ans = p * pa + q * pb;
        return {
          kind: 'numeric',
          category: 'fehlerrechnung',
          subject: 'physik',
          prompt: String.raw`Дана формула $f = 4\pi^2 \cdot \dfrac{a^{${p}}}{b^{${q}}}$. Относительные погрешности: $\frac{\Delta a}{a} = ${pa}\%$, $\frac{\Delta b}{b} = ${pb}\%$. Найди максимальную относительную погрешность $\frac{\Delta f}{f}$ в **процентах ($\%$)**!`,
          answer: ans,
          unit: String.raw`\%`,
          absTol: 0.01,
          hint: String.raw`Показатели берутся по модулю и складываются: $|p|\frac{\Delta a}{a} + |q|\frac{\Delta b}{b}$. Константа $4\pi^2$ не даёт погрешности.`,
          solution: String.raw`$$\frac{\Delta f}{f} = ${p}\cdot ${pa}\% + ${q}\cdot ${pb}\% = ${ans}\%$$`
        };
      }
    },

    // 10. Limits & L'Hospital
    {
      id: 'limits-lh',
      title: 'Пределы: e-предел, Polstelle и запрет l\'H',
      subject: 'mathe',
      badge: 'Grenzwerte',
      weakSpot: true,
      generate() {
        const mode = randInt(1, 3);
        if (mode === 1) {
          const a = pick([2, 3, 4, 5, 6]);
          const b = pick([2, 3, 4]);
          const c = pick([1, 2, 5]);
          const d = pick([3, 6, 8, 9]);
          const expVal = (a * d) / b;
          const exprTex = Number.isInteger(expVal) ? String(expVal) : String.raw`\frac{${a * d}}{${b}}`;
          const wrong1 = a * d;
          return makeChoiceTask({
            category: 'limits-lh',
            subject: 'mathe',
            prompt: String.raw`Вычисли ` + '`e`' + String.raw`-предел (не потеряй знаменатель показателя!): $$\lim_{n \to \infty} \left(1 + \frac{${a}}{${b}n - ${c}}\right)^{${d}n}$$`,
            hint: String.raw`Показатель степени стремится к $\frac{${a}\cdot ${d}}{${b}}$.`,
            options: [
              { text: String.raw`$e^{${exprTex}}$`, ok: true },
              { text: String.raw`$e^{${wrong1}}$`, ok: false },
              { text: String.raw`$e^{${a}}$`, ok: false },
              { text: String.raw`$1$`, ok: false }
            ],
            solution: String.raw`$$\lim_{n\to\infty}\left(1 + \frac{${a}}{${b}n-${c}}\right)^{(${b}n-${c})\cdot \frac{${d}n}{${b}n-${c}}} = e^{${a}\cdot\frac{${d}}{${b}}} = e^{${exprTex}}$$`
          });
        }
        if (mode === 2) {
          const c = pick([5, 12, 20]);
          const x0 = pick([2, 3, 4]);
          return makeChoiceTask({
            category: 'limits-lh',
            subject: 'mathe',
            prompt: String.raw`При подстановке $x \stackrel{>}{\to} ${x0}$ дробь дала $\frac{${c}}{0^+}$. Какой следующий шаг на FSP?`,
            hint: String.raw`Числитель НЕ равен нулю!`,
            options: [
              { text: String.raw`Сразу ` + '`Polstelle`' + String.raw` $x = ${x0}$ (предел $+\infty$), **` + "`l'H`" + String.raw` запрещён!**`, ok: true },
              { text: String.raw`Применить правило Лопиталя $f'/g'$`, ok: false },
              { text: String.raw`Написать ответ $0$`, ok: false },
              { text: String.raw`Найти ` + '`hebbare Lücke`' + String.raw``, ok: false }
            ],
            solution: String.raw`При $\frac{\text{НЕ }0}{0}$ правило Лопиталя применять запрещено — это сразу вертикальная асимптота (` + '`Polstelle`' + String.raw`).`
          });
        }
        const a = pick([2, 3, 5]);
        return makeChoiceTask({
          category: 'limits-lh',
          subject: 'mathe',
          prompt: String.raw`Чему равен $\displaystyle\lim_{x \stackrel{>}{\to} 0} \frac{\ln(${a}x)}{x^2}$?`,
          hint: String.raw`При $x \to 0^+$ логарифм $\ln(${a}x) \to -\infty$, знаменатель $x^2 \to 0^+$.`,
          options: [
            { text: String.raw`$-\infty$ (сразу без Лопиталя!)`, ok: true },
            { text: String.raw`$0$ (через Лопиталя)`, ok: false },
            { text: String.raw`$+\infty$`, ok: false },
            { text: String.raw`$\frac{1}{2}$`, ok: false }
          ],
          solution: String.raw`$\lim_{x\to 0^+}\ln(${a}x) = -\infty$, поэтому получаем $\frac{-\infty}{0^+} = -\infty$ без всякого Лопиталя.`
        });
      }
    },

    // 11. Derivatives (Kettenregel)
    {
      id: 'derivatives',
      title: 'Производные и Kettenregel',
      subject: 'mathe',
      badge: 'Differentialrechnung',
      weakSpot: true,
      generate() {
        const mode = randInt(1, 3);
        if (mode === 1) {
          const a = pick([2, 3, 5, 7]);
          return makeChoiceTask({
            category: 'derivatives',
            subject: 'mathe',
            prompt: String.raw`Найди производную функции $f(x) = \ln(${a}x)$ ($x > 0$):`,
            hint: String.raw`По ` + '`Kettenregel`' + String.raw` умножь $\frac{1}{${a}x}$ на $(${a}x)' = ${a}$.`,
            options: [
              { text: String.raw`$\frac{1}{x}$`, ok: true },
              { text: String.raw`$\frac{1}{${a}x}$`, ok: false },
              { text: String.raw`$\frac{${a}}{x}$`, ok: false },
              { text: String.raw`$\ln(${a})$`, ok: false }
            ],
            solution: String.raw`$$f'(x) = \frac{1}{${a}x} \cdot ${a} = \frac{1}{x}$$`
          });
        }
        if (mode === 2) {
          const k = pick([2, 3, -2, -3]);
          const b = pick([1, 4, 5]);
          return makeChoiceTask({
            category: 'derivatives',
            subject: 'mathe',
            prompt: String.raw`Найди производную $f(x) = e^{${k}x + ${b}}$:`,
            hint: String.raw`Внутренняя производная показателя равна ${k}.`,
            options: [
              { text: String.raw`$${k} \cdot e^{${k}x + ${b}}$`, ok: true },
              { text: String.raw`$e^{${k}x + ${b}}$`, ok: false },
              { text: String.raw`$(${k}x + ${b})\cdot e^{${k}x + ${b}}$`, ok: false },
              { text: String.raw`$\frac{1}{${k}} e^{${k}x + ${b}}$`, ok: false }
            ],
            solution: String.raw`$$f'(x) = e^{${k}x + ${b}} \cdot (${k}x + ${b})' = ${k} e^{${k}x + ${b}}$$`
          });
        }
        const c = pick([2, 3, 4]);
        const x0 = pick([1, 2, 3]);
        // f(x) = (x - c)^2 => f'(x) = 2(x - c)
        const ans = 2 * (x0 - c);
        return {
          kind: 'numeric',
          category: 'derivatives',
          subject: 'mathe',
          prompt: String.raw`Дана $f(x) = (x - ${c})^2$. Вычисли угловой коэффициент касательной $m = f'(${x0})$:`,
          answer: ans,
          unit: '',
          absTol: 0.001,
          hint: String.raw`$f'(x) = 2(x - ${c})$.`,
          solution: String.raw`$$f'(${x0}) = 2(${x0} - ${c}) = ${ans}$$`
        };
      }
    },

    // 12. Integrals
    {
      id: 'integrals',
      title: 'Интегралы (1/r², степени, Rotationskörper)',
      subject: 'mathe',
      badge: 'Integralrechnung',
      weakSpot: false,
      generate() {
        const mode = randInt(1, 3);
        if (mode === 1) {
          const r1 = pick([1, 2]);
          const r2 = r1 * 2;
          const k = pick([4, 8, 12]);
          // int_{r1}^{r2} k / r^2 dr = k * (1/r1 - 1/r2)
          const ans = k * (1 / r1 - 1 / r2);
          return {
            kind: 'numeric',
            category: 'integrals',
            subject: 'mathe',
            prompt: String.raw`Вычисли интеграл (прямо как в гравитации!): $$\int_{${r1}}^{${r2}} \frac{${k}}{r^2}\,dr$$`,
            answer: ans,
            unit: '',
            absTol: 0.02,
            hint: String.raw`$\int r^{-2}dr = -\frac{1}{r}$, затем верхний минус нижний предел.`,
            solution: String.raw`$$${k}\left[-\frac{1}{r}\right]_{${r1}}^{${r2}} = ${k}\left(-\frac{1}{${r2}} + \frac{1}{${r1}}\right) = ${fmt(ans, 2)}$$`
          };
        }
        if (mode === 2) {
          const b = pick([1, 2, 3]);
          const c = pick([1, 2]);
          // Volume of f(x) = sqrt(c*x) on [0, b] => pi * int c*x dx = pi * c * b^2 / 2
          const coeff = (c * b * b) / 2;
          const ans = Math.PI * coeff;
          return {
            kind: 'numeric',
            category: 'integrals',
            subject: 'mathe',
            prompt: String.raw`Функция $f(x) = \sqrt{${c === 1 ? '' : c}x}$ вращается вокруг оси $x$ на $[0; ${b}]$. Найди **численно** объём тела вращения $V$ (округли до 2 знаков)!`,
            answer: ans,
            unit: '',
            absTol: 0.08,
            hint: String.raw`$V = \pi \int_0^{${b}} (f(x))^2\,dx = \pi \int_0^{${b}} ${c === 1 ? '' : c}x\,dx$.`,
            solution: String.raw`$$V = \pi \left[\frac{${c === 1 ? '' : c}x^2}{2}\right]_0^{${b}} = ${fmt(coeff, 2)}\pi \approx ${fmt(ans, 2)}$$`
          };
        }
        const a = pick([2, 3, 4]);
        const n = pick([2, 3]);
        const b = pick([1, 2]);
        const ans = (a * Math.pow(b, n + 1)) / (n + 1);
        return {
          kind: 'numeric',
          category: 'integrals',
          subject: 'mathe',
          prompt: String.raw`Вычисли определённый интеграл: $$\int_0^{${b}} ${a}x^{${n}}\,dx$$`,
          answer: ans,
          unit: '',
          absTol: 0.02,
          hint: String.raw`Первообразная: $\frac{${a}}{${n + 1}} x^{${n + 1}}$.`,
          solution: String.raw`$$\left[\frac{${a}}{${n + 1}}x^{${n + 1}}\right]_0^{${b}} = \frac{${a}\cdot ${Math.pow(b, n + 1)}}{${n + 1}} \approx ${fmt(ans, 2)}$$`
        };
      }
    },

    // 13. Vectors 3D
    {
      id: 'vectors-3d',
      title: 'Векторы 3D (Skalar-, Kreuzprodukt, длина)',
      subject: 'mathe',
      badge: 'Analytische Geometrie',
      weakSpot: true,
      generate() {
        const mode = randInt(1, 3);
        if (mode === 1) {
          const a = [randInt(-3, 4), randInt(-3, 4), randInt(-3, 4)];
          const b = [randInt(-3, 4), randInt(-3, 4), randInt(-3, 4)];
          const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
          return {
            kind: 'numeric',
            category: 'vectors-3d',
            subject: 'mathe',
            prompt: String.raw`Найди скалярное произведение $\vec{a}\cdot\vec{b}$ для $\vec{a} = \begin{pmatrix}${a[0]}\\${a[1]}\\${a[2]}\end{pmatrix}$ и $\vec{b} = \begin{pmatrix}${b[0]}\\${b[1]}\\${b[2]}\end{pmatrix}$:`,
            answer: dot,
            unit: '',
            absTol: 0.001,
            hint: String.raw`$a_1 b_1 + a_2 b_2 + a_3 b_3$.`,
            solution: String.raw`$$\vec{a}\cdot\vec{b} = (${a[0]})(${b[0]}) + (${a[1]})(${b[1]}) + (${a[2]})(${b[2]}) = ${dot}$$`
          };
        }
        if (mode === 2) {
          // Orthogonal parameter k
          const a1 = pick([2, 3, -2]);
          const a2 = pick([1, -1, 2]);
          const a3 = pick([4, -3, 2]);
          const b1 = pick([3, -2, 1]);
          const b2 = pick([2, 4, -3]);
          // a1*b1 + a2*b2 + a3*k = 0 -> k = -(a1*b1 + a2*b2)/a3
          const num = -(a1 * b1 + a2 * b2);
          const ans = num / a3;
          return {
            kind: 'numeric',
            category: 'vectors-3d',
            subject: 'mathe',
            prompt: String.raw`При каком $k$ векторы $\vec{a} = \begin{pmatrix}${a1}\\${a2}\\${a3}\end{pmatrix}$ и $\vec{b} = \begin{pmatrix}${b1}\\${b2}\\k\end{pmatrix}$ **перпендикулярны** ($\vec{a} \perp \vec{b}$)?`,
            answer: ans,
            unit: '',
            absTol: 0.02,
            hint: String.raw`$\vec{a}\cdot\vec{b} = 0$.`,
            solution: String.raw`$$(${a1})(${b1}) + (${a2})(${b2}) + (${a3})k = 0 \implies k = \frac{${num}}{${a3}} = ${fmt(ans, 2)}$$`
          };
        }
        // Pythagorean triple 3D length
        const triples = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 4, 4, 6]];
        const [x, y, z, len] = pick(triples);
        return {
          kind: 'numeric',
          category: 'vectors-3d',
          subject: 'mathe',
          prompt: String.raw`Найди длину (модуль) $|\vec{v}|$ вектора $\vec{v} = \begin{pmatrix}${x}\\-${y}\\${z}\end{pmatrix}$:`,
          answer: len,
          unit: '',
          absTol: 0.01,
          hint: String.raw`$|\vec{v}| = \sqrt{v_1^2 + v_2^2 + v_3^2}$.`,
          solution: String.raw`$$|\vec{v}| = \sqrt{${x}^2 + (-${y})^2 + ${z}^2} = \sqrt{${x * x + y * y + z * z}} = ${len}$$`
        };
      }
    }
  ];

  function parseNumericInput(raw) {
    if (raw === null || raw === undefined) return NaN;
    let s = String(raw).trim();
    if (!s) return NaN;
    // Allow "pi" or "π" expressions like "2pi" or "2*pi"
    s = s.replace(/,/g, '.').replace(/π/g, 'pi');
    // Remove trailing units (letters like m, kg, s, N, J, %, m/s, etc.)
    const m = s.match(/^([+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?)(?:\s*\*?\s*pi)?/i);
    if (!m) return NaN;
    let val = parseFloat(m[1]);
    if (/pi/i.test(m[0])) val *= Math.PI;
    return val;
  }

  function checkBlitzAnswer(task, rawInput) {
    if (task.kind === 'choice') {
      const idx = Number(rawInput);
      return { ok: idx === task.correctIndex, parsed: idx };
    }
    const val = parseNumericInput(rawInput);
    if (!Number.isFinite(val)) return { ok: false, parsed: NaN, reason: 'Введи число (можно с запятой или точкой)' };
    const absTol = task.absTol !== undefined ? task.absTol : 0.03;
    const relTol = task.relTol !== undefined ? task.relTol : 0.025;
    const tol = Math.max(absTol, relTol * Math.abs(task.answer));
    const ok = Math.abs(val - task.answer) <= tol;
    return { ok, parsed: val };
  }

  window.FSP_APP.blitzGenerators = generators;
  window.FSP_APP.checkBlitzAnswer = checkBlitzAnswer;
  window.FSP_APP.formatBlitzNum = fmt;
})();
