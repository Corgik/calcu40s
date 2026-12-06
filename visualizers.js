/* ==========================================================================
   MAT 138 — 8 Interactive Mathematical Visualizers (Monochrome Academic Style)
   Strictly uses CSS --paper / --ink variables (Black & #fff9c7)
   ========================================================================== */

const LAB_DEFS = [
  {
    id: 0,
    title: { ru: "1. ОДУ и резонанс (метод неопр. коэф.)", en: "1. ODE & Resonance (Undetermined Coeff.)" },
    ref: "Final Exam 0 · Problem 1",
    theory: {
      ru: "Для $(D - r)^2 y = 14 e^{\\alpha x}$ при $\\alpha \\ne r$ частное решение имеет вид $y_p = \\frac{14}{(\\alpha-r)^2}e^{\\alpha x}$. Но при $\\alpha \\to r$ знаменатель обнуляется — возникает <strong>резонанс кратности 2</strong>, и появляется множитель $x^2$: $y_p = 7x^2 e^{rx}$. Попробуй подвести слайдер $\\alpha$ к $r$!",
      en: "For $(D - r)^2 y = 14 e^{\\alpha x}$ when $\\alpha \\ne r$, $y_p = \\frac{14}{(\\alpha-r)^2}e^{\\alpha x}$. As $\\alpha \\to r$, the denominator vanishes—creating <strong>order-2 resonance</strong> and producing $y_p = 7x^2 e^{rx}$. Slide $\\alpha$ onto $r$ to see the switch!"
    },
    sliders: [
      { key: "r", label: { ru: "Двойной корень $r$", en: "Double root $r$" }, min: -2, max: 6, step: 0.5, val: 6 },
      { key: "alpha", label: { ru: "Показатель правой части $\\alpha$", en: "Forcing exponent $\\alpha$" }, min: -2, max: 6, step: 0.5, val: 6 },
      { key: "c1", label: { ru: "Константа $C_1$", en: "Constant $C_1$" }, min: -3, max: 3, step: 0.5, val: 1 },
      { key: "c2", label: { ru: "Константа $C_2$", en: "Constant $C_2$" }, min: -3, max: 3, step: 0.5, val: -1 }
    ]
  },
  {
    id: 1,
    title: { ru: "2. Преобразование Лапласа: отклик во времени", en: "2. Laplace Transform: Time-Domain Response" },
    ref: "Final Exam 0 · Problem 2",
    theory: {
      ru: "Уравнение $y' + ay = 2\\sin(\\omega t)$ с начальным условием $y(0) = y_0$. Решение состоит из <strong>переходной</strong> (затухающей $Ke^{-at}$) и <strong>установившейся</strong> (синусоидальной) частей. При $a = 1, \\omega = 1, y_0 = -1$ (как в Zero Variant!) переходная часть $Ke^{-t}$ обнуляется полностью ($K = 0$)!",
      en: "For $y' + ay = 2\\sin(\\omega t)$ with $y(0) = y_0$, the solution splits into a <strong>transient</strong> term $Ke^{-at}$ and a <strong>steady-state</strong> oscillation. At $a = 1, \\omega = 1, y_0 = -1$ (Zero Variant!), the transient cancels completely ($K = 0$)!"
    },
    sliders: [
      { key: "y0", label: { ru: "Начальное условие $y(0)$", en: "Initial value $y(0)$" }, min: -3, max: 3, step: 0.25, val: -1 },
      { key: "a", label: { ru: "Коэффициент затухания $a$", en: "Damping parameter $a$" }, min: 0.2, max: 3, step: 0.2, val: 1 },
      { key: "w", label: { ru: "Частота $\\omega$ в $2\\sin(\\omega t)$", en: "Frequency $\\omega$ in $2\\sin(\\omega t)$" }, min: 0.5, max: 3, step: 0.25, val: 1 }
    ]
  },
  {
    id: 2,
    title: { ru: "3. Ряды и интервал сходимости", en: "3. Series & Interval of Convergence" },
    ref: "Final Exam 0 · Problem 3",
    theory: {
      ru: "Частичная сумма $S_N(x)$ для обоих рядов из Задачи 3. Внутри интервала сходимости кривые $S_N(x)$ прижимаются к предельной функции; за границами интервала они мгновенно улетают в бесконечность. Двигай число членов $N$ и пробную точку $x_0$.",
      en: "Partial sums $S_N(x)$ for both series in Problem 3. Inside the interval of convergence, $S_N(x)$ stabilizes rapidly; outside, it blows up. Adjust the number of terms $N$ and probe point $x_0$."
    },
    sliders: [
      { key: "mode", label: { ru: "Ряд (0 = 3a: $x^n\\tan(x/2^n)$, 1 = 3b: $(x-1)^n/n^2$)", en: "Series (0 = 3a: $x^n\\tan(x/2^n)$, 1 = 3b: $(x-1)^n/n^2$)" }, min: 0, max: 1, step: 1, val: 0 },
      { key: "N", label: { ru: "Число слагаемых $N$", en: "Partial sum terms $N$" }, min: 1, max: 18, step: 1, val: 8 },
      { key: "x0", label: { ru: "Пробная точка $x_0$", en: "Probe point $x_0$" }, min: -2.4, max: 2.4, step: 0.1, val: 1.5 }
    ]
  },
  {
    id: 3,
    title: { ru: "4. Двойной интеграл в полярных координатах", en: "4. Double Integral in Polar Coordinates" },
    ref: "Final Exam 0 · Problem 4",
    theory: {
      ru: "Область интегрирования $D = \\{(r,\\theta): r_{\\min} \\le r \\le r_{\\max},\\; 0 \\le \\theta \\le \\theta_{\\max}\\}$ для $I = \\iint_D e^{-r^2} r\\,dr\\,d\\theta = \\frac{\\theta_{\\max}}{2}(e^{-r_{\\min}^2} - e^{-r_{\\max}^2})$. Сравни полный круг ($r_{\\min}=0, r_{\\max}=2, \\theta_{\\max}=2\\pi$) и кольцо ($r_{\\min}=1, r_{\\max}=2$).",
      en: "Polar domain $D = \\{(r,\\theta): r_{\\min} \\le r \\le r_{\\max},\\; 0 \\le \\theta \\le \\theta_{\\max}\\}$ for $I = \\iint_D e^{-r^2} r\\,dr\\,d\\theta = \\frac{\\theta_{\\max}}{2}(e^{-r_{\\min}^2} - e^{-r_{\\max}^2})$. Compare the full disk ($r_{\\min}=0, r_{\\max}=2$) and the annulus ($r_{\\min}=1, r_{\\max}=2$)."
    },
    sliders: [
      { key: "rmin", label: { ru: "Внутренний радиус $r_{\\min}$", en: "Inner radius $r_{\\min}$" }, min: 0, max: 2, step: 0.25, val: 0 },
      { key: "rmax", label: { ru: "Внешний радиус $r_{\\max}$", en: "Outer radius $r_{\\max}$" }, min: 0.5, max: 3, step: 0.25, val: 2 },
      { key: "tmax", label: { ru: "Угол $\\theta_{\\max}$ (в долях $\\pi$)", en: "Angle $\\theta_{\\max}$ (multiples of $\\pi$)" }, min: 0.25, max: 2, step: 0.25, val: 2 }
    ]
  },
  {
    id: 4,
    title: { ru: "5. Площадь между кривыми $y = ax^2$ и $y = -bx$", en: "5. Area Between $y = ax^2$ and $y = -bx$" },
    ref: "Final Exam 0 · Problem 5",
    theory: {
      ru: "Точки пересечения $ax^2 = -bx \\implies x = -\\frac{b}{a}$ и $x = 0$. Площадь заштрихованной области $D$: $A = \\int_{-b/a}^{0} (-bx - ax^2)\\,dx = \\frac{b^3}{6a^2}$. При $a = 1, b = 1$ получаем ровно $\\frac{1}{6}$!",
      en: "Intersections: $ax^2 = -bx \\implies x = -\\frac{b}{a}$ and $x = 0$. Shaded area: $A = \\int_{-b/a}^{0} (-bx - ax^2)\\,dx = \\frac{b^3}{6a^2}$. At $a = 1, b = 1$ (Zero Variant), $A = \\frac{1}{6}$!"
    },
    sliders: [
      { key: "a", label: { ru: "Коэффициент параболы $a$", en: "Parabola coeff. $a$" }, min: 0.5, max: 2.5, step: 0.25, val: 1 },
      { key: "b", label: { ru: "Наклон прямой $b$ (в $y=-bx$)", en: "Line slope $b$ (in $y=-bx$)" }, min: 0.5, max: 2.5, step: 0.25, val: 1 }
    ]
  },
  {
    id: 5,
    title: { ru: "6. Векторное поле и поток через дугу", en: "6. Vector Field & Outward Flux" },
    ref: "Final Exam 0 · Problem 6",
    theory: {
      ru: "Поле $\\vec{F} = -y^2\\vec{i} - x^2\\vec{j}$ и дуга $\\vec{r}(t) = (R\\cos t, R\\sin t)$, $0 \\le t \\le t_{\\max}$. Векторы $\\vec{F}$ показаны тонкими стрелками, а внешние нормали $\\vec{n}$ вдоль дуги — жирными. При $t_{\\max} = \\pi$ и $R = 1$ поток равен $-\\frac{2}{3}$, а при $t_{\\max} = 2\\pi$ (замкнутая окружность) он обнуляется!",
      en: "Field $\\vec{F} = -y^2\\vec{i} - x^2\\vec{j}$ across $\\vec{r}(t) = (R\\cos t, R\\sin t)$, $0 \\le t \\le t_{\\max}$. Thin arrows show $\\vec{F}$; bold arrows along the arc show outward normals $\\vec{n}$. At $t_{\\max} = \\pi, R = 1$, flux is $-\\frac{2}{3}$; at $t_{\\max} = 2\\pi$, total flux returns to $0$!"
    },
    sliders: [
      { key: "tmax", label: { ru: "Конечный угол $t_{\\max}$ (в долях $\\pi$)", en: "End angle $t_{\\max}$ (multiples of $\\pi$)" }, min: 0.25, max: 2, step: 0.25, val: 1 },
      { key: "R", label: { ru: "Радиус дуги $R$", en: "Arc radius $R$" }, min: 0.5, max: 1.5, step: 0.25, val: 1 }
    ]
  },
  {
    id: 6,
    title: { ru: "7. Криволинейный интеграл 1-го рода", en: "7. Scalar Line Integral over 3D Path" },
    ref: "Final Exam 0 · Problem 7",
    theory: {
      ru: "Движение вдоль вертикального отрезка $\\vec{r}(t) = (2, 3, kt)$, $t \\in [0, t_1]$. Скорость постоянна: $|\\vec{v}(t)| = k$. Слева показан профиль $f(\\vec{r}(t))\\cdot|\\vec{v}(t)| = (2 + \\sqrt{3} - k^2 t^2)k$ и заштрихованная площадь под ним — это и есть значение интеграла!",
      en: "Motion along $\\vec{r}(t) = (2, 3, kt)$, $t \\in [0, t_1]$ with constant speed $|\\vec{v}(t)| = k$. The plot shows $f(\\vec{r}(t))\\cdot|\\vec{v}(t)| = (2 + \\sqrt{3} - k^2 t^2)k$ and its shaded signed area—which equals the line integral!"
    },
    sliders: [
      { key: "k", label: { ru: "Скорость $k = |\\vec{v}(t)|$", en: "Speed $k = |\\vec{v}(t)|$" }, min: 1, max: 3, step: 0.5, val: 2 },
      { key: "t1", label: { ru: "Верхний предел $t_1$", en: "Upper limit $t_1$" }, min: 0.2, max: 1.5, step: 0.1, val: 1 }
    ]
  },
  {
    id: 7,
    title: { ru: "8. Ряд Фурье и явление Гиббса", en: "8. Fourier Series & Gibbs Phenomenon" },
    ref: "Final Exam 0 · Problem 8",
    theory: {
      ru: "Пунктиром нарисован точный график $f(x)$ из Задачи 8 (выколотые точки на $(-\\pi, 0)$ и закрашенные на $[0, \\pi]$), а сплошной линией — частичная сумма Фурье $S_N(x) = \\frac{a_0}{2} + \\sum_{n=1}^{N} (a_n\\cos nx + b_n\\sin nx)$. Увеличь $N$ до 30 и посмотри на скачки в точках разрыва $x = 0$ и $x = \\pm\\pi$!",
      en: "The dashed line is the exact piecewise $f(x)$ from Problem 8 (open endpoints on $(-\\pi, 0)$, filled on $[0, \\pi]$); the solid curve is the $N$-th Fourier partial sum $S_N(x)$. Crank $N$ up to 30 to observe Gibbs overshoot at the jumps $x = 0$ and $x = \\pm\\pi$!"
    },
    sliders: [
      { key: "N", label: { ru: "Число гармоник $N$", en: "Number of harmonics $N$" }, min: 1, max: 35, step: 1, val: 7 },
      { key: "slope", label: { ru: "Наклон $m$ в $f(x) = mx + 1$", en: "Slope $m$ in $f(x) = mx + 1$" }, min: 1, max: 6, step: 1, val: 5 }
    ]
  }
];

function getPalette() {
  const cs = getComputedStyle(document.body);
  return {
    paper: cs.getPropertyValue("--bg").trim() || "#fdf4f7",
    paperAlt: cs.getPropertyValue("--surface-tint").trim() || "#f6dce6",
    accent: cs.getPropertyValue("--accent").trim() || "#b82962",
    accentFill: cs.getPropertyValue("--accent-fill").trim() || "rgba(184, 41, 98, 0.16)",
    ink: cs.getPropertyValue("--ink").trim() || "#24131b",
    muted: cs.getPropertyValue("--ink-muted").trim() || "#6e4f5e"
  };
}

function setupCanvas(canvas, w = 540, h = 360) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.aspectRatio = `${w} / ${h}`;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const pal = getPalette();
  ctx.fillStyle = pal.paper;
  ctx.fillRect(0, 0, w, h);
  return { ctx, w, h, pal };
}

function drawAxes(ctx, w, h, xMin, xMax, yMin, yMax, pal, xLabel = "x", yLabel = "y") {
  const pad = 38;
  const toX = (x) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
  const toY = (y) => h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);

  ctx.save();
  ctx.strokeStyle = pal.ink;
  ctx.fillStyle = pal.ink;
  ctx.lineWidth = 1;
  ctx.font = "italic 13px 'STIX Two Text', 'Times New Roman', serif";

  // Subtle frame
  ctx.globalAlpha = 0.2;
  ctx.strokeRect(pad, pad, w - 2 * pad, h - 2 * pad);
  ctx.globalAlpha = 1;

  // X-axis
  if (yMin <= 0 && yMax >= 0) {
    const y0 = toY(0);
    ctx.beginPath();
    ctx.moveTo(pad, y0);
    ctx.lineTo(w - pad, y0);
    ctx.stroke();
    ctx.fillText(xLabel, w - pad + 8, y0 + 4);
  }
  // Y-axis
  if (xMin <= 0 && xMax >= 0) {
    const x0 = toX(0);
    ctx.beginPath();
    ctx.moveTo(x0, pad);
    ctx.lineTo(x0, h - pad);
    ctx.stroke();
    ctx.fillText(yLabel, x0 - 4, pad - 10);
  }

  // Min/max corner ticks
  ctx.font = "11px 'STIX Two Text', 'Times New Roman', serif";
  ctx.fillStyle = pal.muted;
  ctx.fillText(xMin.toFixed(1), pad, h - pad + 14);
  ctx.fillText(xMax.toFixed(1), w - pad - 20, h - pad + 14);
  ctx.fillText(yMax.toFixed(1), 6, pad + 4);
  ctx.fillText(yMin.toFixed(1), 6, h - pad);
  ctx.restore();

  return { toX, toY, pad };
}

function drawArrow(ctx, x1, y1, x2, y2, headLen = 6) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(ang - 0.42), y2 - headLen * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - headLen * Math.cos(ang + 0.42), y2 - headLen * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
}

function renderLabCanvas(labId, canvas, state, lang) {
  const { ctx, w, h, pal } = setupCanvas(canvas, 540, 360);
  let readoutHtml = "";

  if (labId === 0) {
    // LAB 1: ODE & Resonance — plot scaled y(x)*e^(-r*x) so it's crystal clear even for r=6!
    const { r, alpha, c1, c2 } = state;
    const isRes = Math.abs(alpha - r) < 1e-6;
    const xMin = -1.2, xMax = 1.6, yMin = -8, yMax = 20;
    const { toX, toY } = drawAxes(ctx, w, h, xMin, xMax, yMin, yMax, pal, "x", "y·e⁻ʳˣ");

    const evalScaled = (x) => {
      const yh = c1 + c2 * x;
      const yp = isRes ? 7 * x * x : (14 / ((alpha - r) ** 2)) * Math.exp((alpha - r) * x);
      return { yh, yp, y: yh + yp };
    };

    // Plot yh (dashed)
    ctx.save();
    ctx.strokeStyle = pal.ink;
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const x = xMin + (i / 200) * (xMax - xMin);
      const val = evalScaled(x).yh;
      const py = toY(Math.max(yMin - 5, Math.min(yMax + 5, val)));
      if (i === 0) ctx.moveTo(toX(x), py); else ctx.lineTo(toX(x), py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Plot total y*e^(-rx) (solid bold rose)
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 220; i++) {
      const x = xMin + (i / 220) * (xMax - xMin);
      const val = evalScaled(x).y;
      const py = toY(Math.max(yMin - 5, Math.min(yMax + 5, val)));
      if (i === 0) ctx.moveTo(toX(x), py); else ctx.lineTo(toX(x), py);
    }
    ctx.stroke();

    // Legend
    ctx.fillStyle = pal.ink;
    ctx.font = "12px 'STIX Two Text', serif";
    ctx.fillText(lang === "ru" ? "— сплошная: (y_h + y_p)e⁻ʳˣ   --- пунктир: y_h·e⁻ʳˣ" : "— solid: (y_h + y_p)e⁻ʳˣ   --- dashed: y_h·e⁻ʳˣ", 46, 22);
    ctx.restore();

    if (isRes) {
      readoutHtml = lang === "ru"
        ? `<div class="lab-readout-row"><strong>Режим: РЕЗОНАНС ($\\alpha = r = ${r}$, кратность $s = 2$)</strong></div>
           <div class="lab-readout-row">$y_p(x) = 7x^2 e^{${r}x}$</div>
           <div class="lab-readout-row">$y(x) = (${c1} ${c2 >= 0 ? "+" : ""} ${c2}x + 7x^2)e^{${r}x}$</div>`
        : `<div class="lab-readout-row"><strong>Regime: RESONANCE ($\\alpha = r = ${r}$, multiplicity $s = 2$)</strong></div>
           <div class="lab-readout-row">$y_p(x) = 7x^2 e^{${r}x}$</div>
           <div class="lab-readout-row">$y(x) = (${c1} ${c2 >= 0 ? "+" : ""} ${c2}x + 7x^2)e^{${r}x}$</div>`;
    } else {
      const A = (14 / ((alpha - r) ** 2)).toFixed(2);
      readoutHtml = lang === "ru"
        ? `<div class="lab-readout-row">Режим: без резонанса ($\\alpha = ${alpha} \\ne r = ${r}$)</div>
           <div class="lab-readout-row">$y_p(x) = ${A}\\,e^{${alpha}x}$</div>
           <div class="lab-readout-row">Подведи $\\alpha$ к $r = ${r}$, чтобы включить резонанс!</div>`
        : `<div class="lab-readout-row">Regime: Non-resonant ($\\alpha = ${alpha} \\ne r = ${r}$)</div>
           <div class="lab-readout-row">$y_p(x) = ${A}\\,e^{${alpha}x}$</div>
           <div class="lab-readout-row">Move $\\alpha$ to $r = ${r}$ to trigger resonance!</div>`;
    }
  } else if (labId === 1) {
    // LAB 2: Laplace Transform y' + a y = 2 sin(w t), y(0) = y0
    const { y0, a, w: om } = state;
    const denom = a * a + om * om;
    const B = (2 * a) / denom;       // coeff of sin(om t)
    const C = (-2 * om) / denom;     // coeff of cos(om t)
    const K = y0 - C;                // transient coeff of e^(-a t)

    const xMin = 0, xMax = 10, yMin = -3.5, yMax = 3.5;
    const { toX, toY } = drawAxes(ctx, w, h, xMin, xMax, yMin, yMax, pal, "t", "y(t)");

    // Steady-state (dashed)
    ctx.save();
    ctx.strokeStyle = pal.ink;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const t = (i / 240) * xMax;
      const yss = B * Math.sin(om * t) + C * Math.cos(om * t);
      if (i === 0) ctx.moveTo(toX(t), toY(yss)); else ctx.lineTo(toX(t), toY(yss));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Full solution (solid bold rose)
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const t = (i / 240) * xMax;
      const y = K * Math.exp(-a * t) + B * Math.sin(om * t) + C * Math.cos(om * t);
      const yc = Math.max(yMin, Math.min(yMax, y));
      if (i === 0) ctx.moveTo(toX(t), toY(yc)); else ctx.lineTo(toX(t), toY(yc));
    }
    ctx.stroke();

    // Initial point dot
    ctx.fillStyle = pal.ink;
    ctx.beginPath();
    ctx.arc(toX(0), toY(y0), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "12px 'STIX Two Text', serif";
    ctx.fillText(lang === "ru" ? "— y(t) (полное)   --- установившееся (sin/cos)" : "— y(t) (full)   --- steady-state (sin/cos)", 46, 22);
    ctx.restore();

    readoutHtml = `<div class="lab-readout-row">$y(t) = (${K.toFixed(2)})e^{-${a}t} + (${B.toFixed(2)})\\sin(${om}t) + (${C.toFixed(2)})\\cos(${om}t)$</div>
      <div class="lab-readout-row">${lang === "ru" ? "Переходный коэффициент $K$" : "Transient amplitude $K$"} = <strong>${K.toFixed(3)}</strong> ${Math.abs(K) < 1e-3 ? (lang === "ru" ? "(полностью сократился!)" : "(cancels completely!)") : ""}</div>`;
  } else if (labId === 2) {
    // LAB 3: Series & Interval of Convergence
    const { mode, N, x0 } = state;
    const isA = mode === 0;
    const xMin = -2.6, xMax = 2.6, yMin = -4, yMax = 5;
    const { toX, toY } = drawAxes(ctx, w, h, xMin, xMax, yMin, yMax, pal, "x", "S_N(x)");

    const leftB = isA ? -2 : 0;
    const rightB = 2;

    // Shade convergence band
    ctx.save();
    ctx.fillStyle = pal.paperAlt;
    ctx.fillRect(toX(leftB), toY(yMax), toX(rightB) - toX(leftB), toY(yMin) - toY(yMax));
    ctx.strokeStyle = pal.ink;
    ctx.setLineDash([3, 3]);
    [leftB, rightB].forEach((b) => {
      ctx.beginPath();
      ctx.moveTo(toX(b), toY(yMin));
      ctx.lineTo(toX(b), toY(yMax));
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const evalS = (x, terms) => {
      let s = 0;
      for (let n = 1; n <= terms; n++) {
        if (isA) {
          s += Math.pow(x, n) * Math.tan(x / Math.pow(2, n));
        } else {
          s += Math.pow(x - 1, n) / (n * n);
        }
        if (!Number.isFinite(s) || Math.abs(s) > 1e6) return NaN;
      }
      return s;
    };

    // Draw partial sum curve
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 260; i++) {
      const x = xMin + (i / 260) * (xMax - xMin);
      const val = evalS(x, N);
      if (Number.isNaN(val) || val < yMin - 1 || val > yMax + 1) {
        started = false;
        continue;
      }
      if (!started) { ctx.moveTo(toX(x), toY(val)); started = true; }
      else ctx.lineTo(toX(x), toY(val));
    }
    ctx.stroke();

    // Probe point
    const val0 = evalS(x0, N);
    const inInterval = isA ? (x0 > -2 && x0 < 2) : (x0 >= 0 && x0 <= 2);
    if (!Number.isNaN(val0) && val0 >= yMin && val0 <= yMax) {
      ctx.fillStyle = pal.ink;
      ctx.beginPath();
      ctx.arc(toX(x0), toY(val0), 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = pal.ink;
    ctx.font = "12px 'STIX Two Text', serif";
    ctx.fillText(isA ? "3a: (−2, 2)" : "3b: [0, 2]", toX(leftB) + 6, 22);
    ctx.restore();

    const status = inInterval
      ? (lang === "ru" ? "СХОДИТСЯ" : "CONVERGES")
      : (lang === "ru" ? "РАСХОДИТСЯ" : "DIVERGES");
    readoutHtml = `<div class="lab-readout-row">${isA ? "$\\sum_{n=1}^{" + N + "} x^n \\tan(x/2^n)$" : "$\\sum_{n=1}^{" + N + "} \\frac{(x-1)^n}{n^2}$"}</div>
      <div class="lab-readout-row">$x_0 = ${x0.toFixed(1)}$: <strong>${status}</strong> · $S_{${N}}(x_0) = ${Number.isFinite(val0) ? val0.toFixed(4) : "\\infty"}$</div>`;
  } else if (labId === 3) {
    // LAB 4: Polar Double Integral
    const rmin = Math.min(state.rmin, state.rmax - 0.25);
    const rmax = state.rmax;
    const tmax = state.tmax * Math.PI;
    const lim = 3.3;
    const cx = w / 2, cy = h / 2;
    const scale = (Math.min(w, h) - 80) / (2 * lim);

    ctx.save();
    // Concentric guide circles
    ctx.strokeStyle = pal.ink;
    ctx.globalAlpha = 0.2;
    for (let rad = 1; rad <= 3; rad++) {
      ctx.beginPath();
      ctx.arc(cx, cy, rad * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Axes
    ctx.beginPath();
    ctx.moveTo(30, cy); ctx.lineTo(w - 30, cy);
    ctx.moveTo(cx, 26); ctx.lineTo(cx, h - 26);
    ctx.stroke();

    // Shaded polar sector/annulus
    ctx.beginPath();
    ctx.arc(cx, cy, rmax * scale, 0, -tmax, true);
    if (rmin > 0) {
      ctx.arc(cx, cy, rmin * scale, -tmax, 0, false);
    } else {
      ctx.lineTo(cx, cy);
    }
    ctx.closePath();
    ctx.fillStyle = pal.accentFill;
    ctx.fill();
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Radius annotations
    ctx.fillStyle = pal.ink;
    ctx.font = "italic 13px 'STIX Two Text', serif";
    ctx.fillText(`r = ${rmax}`, cx + rmax * scale + 4, cy - 6);
    if (rmin > 0) ctx.fillText(`r = ${rmin}`, cx + rmin * scale + 4, cy + 14);
    ctx.restore();

    const exactVal = (tmax / 2) * (Math.exp(-rmin * rmin) - Math.exp(-rmax * rmax));
    readoutHtml = `<div class="lab-readout-row">$D: ${rmin} \\le r \\le ${rmax}, \\quad 0 \\le \\theta \\le ${state.tmax}\\pi$</div>
      <div class="lab-readout-row">$I = \\frac{${state.tmax}\\pi}{2}\\left(e^{-${(rmin*rmin).toFixed(2)}} - e^{-${(rmax*rmax).toFixed(2)}}\\right) \\approx \\mathbf{${exactVal.toFixed(4)}}$</div>`;
  } else if (labId === 4) {
    // LAB 5: Area between y = a x^2 and y = -b x
    const { a, b } = state;
    const xInt = -b / a;
    const xMin = Math.min(-2.2, xInt - 0.5), xMax = 1.0;
    const yPeak = b * (-xInt);
    const yMin = -0.5, yMax = Math.max(2.2, yPeak + 0.6);
    const { toX, toY } = drawAxes(ctx, w, h, xMin, xMax, yMin, yMax, pal, "x", "y");

    // Shaded area
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const x = xInt + (i / 100) * (0 - xInt);
      const y = -b * x;
      if (i === 0) ctx.moveTo(toX(x), toY(y)); else ctx.lineTo(toX(x), toY(y));
    }
    for (let i = 100; i >= 0; i--) {
      const x = xInt + (i / 100) * (0 - xInt);
      const y = a * x * x;
      ctx.lineTo(toX(x), toY(y));
    }
    ctx.closePath();
    ctx.fillStyle = pal.accentFill;
    ctx.fill();

    // Parabola y = a x^2
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const x = xMin + (i / 200) * (xMax - xMin);
      const y = a * x * x;
      if (y > yMax + 1) continue;
      if (i === 0) ctx.moveTo(toX(x), toY(y)); else ctx.lineTo(toX(x), toY(y));
    }
    ctx.stroke();

    // Line y = -b x (dashed)
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(toX(xMin), toY(-b * xMin));
    ctx.lineTo(toX(xMax), toY(-b * xMax));
    ctx.stroke();
    ctx.setLineDash([]);

    // Intersection dots
    ctx.fillStyle = pal.ink;
    [[0, 0], [xInt, yPeak]].forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(toX(px), toY(py), 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    const area = (b * b * b) / (6 * a * a);
    readoutHtml = `<div class="lab-readout-row">${lang === "ru" ? "Точки пересечения" : "Intersections"}: $x = ${xInt.toFixed(2)},\\; x = 0$</div>
      <div class="lab-readout-row">$A = \\dfrac{b^3}{6a^2} = \\mathbf{${area.toFixed(4)}}$</div>`;
  } else if (labId === 5) {
    // LAB 6: Vector Field & Flux
    const { tmax, R } = state;
    const tEnd = tmax * Math.PI;
    const lim = 1.9;
    const cx = w / 2, cy = h / 2;
    const scale = (Math.min(w, h) - 70) / (2 * lim);
    const toX = (x) => cx + x * scale;
    const toY = (y) => cy - y * scale;

    ctx.save();
    ctx.strokeStyle = pal.ink;
    ctx.fillStyle = pal.ink;

    // Axes
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(30, cy); ctx.lineTo(w - 30, cy);
    ctx.moveTo(cx, 24); ctx.lineTo(cx, h - 24);
    ctx.stroke();

    // Vector field arrows F = (-y^2, -x^2)
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.45;
    for (let gx = -1.5; gx <= 1.5; gx += 0.5) {
      for (let gy = -1.5; gy <= 1.5; gy += 0.5) {
        const fx = -gy * gy;
        const fy = -gx * gx;
        const mag = Math.hypot(fx, fy);
        if (mag < 0.05) continue;
        const len = Math.min(22, 9 * mag);
        const ux = (fx / mag) * len;
        const uy = (-fy / mag) * len; // screen y inverted
        drawArrow(ctx, toX(gx), toY(gy), toX(gx) + ux, toY(gy) + uy, 4);
      }
    }

    // Arc r(t)
    ctx.globalAlpha = 1;
    ctx.strokeStyle = pal.accent;
    ctx.fillStyle = pal.accent;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, R * scale, 0, -tEnd, true);
    ctx.stroke();

    // Outward normal arrows along arc
    ctx.lineWidth = 1.6;
    const steps = Math.max(4, Math.round(tmax * 6));
    for (let i = 0; i <= steps; i++) {
      const tt = (i / steps) * tEnd;
      const px = toX(R * Math.cos(tt));
      const py = toY(R * Math.sin(tt));
      drawArrow(ctx, px, py, px + 18 * Math.cos(tt), py - 18 * Math.sin(tt), 5);
    }
    ctx.restore();

    // Exact flux for F=(-y^2, -x^2) on r=(R cos t, R sin t):
    // R^3 * [-sin^3(t)/3 + cos^3(t)/3]_0^tEnd
    const fluxVal = Math.pow(R, 3) * ((-Math.pow(Math.sin(tEnd), 3) + Math.pow(Math.cos(tEnd), 3) - 1) / 3);
    readoutHtml = `<div class="lab-readout-row">$\\vec{F} = -y^2\\vec{i} - x^2\\vec{j}, \\quad R = ${R}, \\quad 0 \\le t \\le ${tmax}\\pi$</div>
      <div class="lab-readout-row">$\\text{Flux} = R^3\\left[-\\frac{\\sin^3 t}{3} + \\frac{\\cos^3 t}{3}\\right]_0^{${tmax}\\pi} = \\mathbf{${fluxVal.toFixed(4)}}$</div>`;
  } else if (labId === 6) {
    // LAB 7: Scalar Line Integral f(r(t)) * |v(t)|
    const { k, t1 } = state;
    const xMin = 0, xMax = 1.6, yMin = -12, yMax = 14;
    const { toX, toY } = drawAxes(ctx, w, h, xMin, xMax, yMin, yMax, pal, "t", "f·|v|");

    const fVal = (t) => (2 + Math.sqrt(3) - k * k * t * t) * k;

    // Shaded integral area on [0, t1]
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * t1;
      ctx.lineTo(toX(t), toY(Math.max(yMin, Math.min(yMax, fVal(t)))));
    }
    ctx.lineTo(toX(t1), toY(0));
    ctx.closePath();
    ctx.fillStyle = pal.accentFill;
    ctx.fill();

    // Curve
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const t = (i / 180) * xMax;
      const y = Math.max(yMin, Math.min(yMax, fVal(t)));
      if (i === 0) ctx.moveTo(toX(t), toY(y)); else ctx.lineTo(toX(t), toY(y));
    }
    ctx.stroke();

    // Vertical marker at t1
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(toX(t1), toY(yMin));
    ctx.lineTo(toX(t1), toY(yMax));
    ctx.stroke();
    ctx.restore();

    const integral = k * ((2 + Math.sqrt(3)) * t1 - (k * k * Math.pow(t1, 3)) / 3);
    readoutHtml = `<div class="lab-readout-row">$|\\vec{v}(t)| = ${k}, \\quad f(\\vec{r}(t)) = 2 + \\sqrt{3} - ${(k*k).toFixed(2)}t^2$</div>
      <div class="lab-readout-row">$\\int_0^{${t1}} f(\\vec{r}(t))|\\vec{v}(t)|\\,dt = \\mathbf{${integral.toFixed(4)}}$</div>`;
  } else if (labId === 7) {
    // LAB 8: Fourier Series S_N(x) for f(x) = slope*x + 1 on (-pi, 0), 0 on [0, pi]
    const { N, slope } = state;
    const xMin = -Math.PI, xMax = Math.PI;
    const yMin = -slope * Math.PI - 2, yMax = 5;
    const { toX, toY } = drawAxes(ctx, w, h, xMin, xMax, yMin, yMax, pal, "x", "f(x)");

    // Exact coefficients for f(x) = slope*x + 1 on (-pi, 0), 0 on [0, pi]:
    // a0 = 1 - slope*pi/2
    // an = (1/pi) * int_{-pi}^0 (slope*x + 1) cos(nx) dx = (slope / (pi * n^2)) * (1 - (-1)^n)
    // bn = ((1 - slope*pi)*(-1)^n - 1) / (pi * n)
    const a0 = 1 - (slope * Math.PI) / 2;
    const evalFourier = (x) => {
      let s = a0 / 2;
      for (let n = 1; n <= N; n++) {
        const sgn = n % 2 === 0 ? 1 : -1;
        const an = (slope / (Math.PI * n * n)) * (1 - sgn);
        const bn = ((1 - slope * Math.PI) * sgn - 1) / (Math.PI * n);
        s += an * Math.cos(n * x) + bn * Math.sin(n * x);
      }
      return s;
    };

    ctx.save();
    // Exact piecewise f(x) (dashed)
    ctx.strokeStyle = pal.ink;
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(toX(-Math.PI), toY(-slope * Math.PI + 1));
    ctx.lineTo(toX(0), toY(1));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(Math.PI), toY(0));
    ctx.stroke();
    ctx.setLineDash([]);

    // Open circles on (-pi, 0) endpoints
    ctx.fillStyle = pal.paper;
    ctx.lineWidth = 1.8;
    [[-Math.PI, -slope * Math.PI + 1], [0, 1]].forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(toX(px), toY(py), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    // Filled circles on [0, pi] endpoints
    ctx.fillStyle = pal.ink;
    [[0, 0], [Math.PI, 0]].forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(toX(px), toY(py), 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Fourier partial sum S_N(x) (solid bold rose)
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 320; i++) {
      const x = xMin + (i / 320) * (xMax - xMin);
      const y = Math.max(yMin, Math.min(yMax, evalFourier(x)));
      if (i === 0) ctx.moveTo(toX(x), toY(y)); else ctx.lineTo(toX(x), toY(y));
    }
    ctx.stroke();
    ctx.restore();

    readoutHtml = `<div class="lab-readout-row">$a_0 = 1 - \\frac{${slope}\\pi}{2} \\approx ${a0.toFixed(3)}$</div>
      <div class="lab-readout-row">$b_n = \\dfrac{(1 - ${slope}\\pi)(-1)^n - 1}{\\pi n}$ · ${lang === "ru" ? `Показано гармоник: <strong>${N}</strong>` : `Harmonics shown: <strong>${N}</strong>`}</div>`;
  }

  return readoutHtml;
}
