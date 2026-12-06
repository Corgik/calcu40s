/* ==========================================================================
   MAT 138 — Bilingual Exam Data (Final Exam 0 + Practice Variants 1–5 + Syllabus)
   All 48 problems verified for SDU Mathematics for IS / CS 2
   ========================================================================== */

const UI_STRINGS = {
  ru: {
    tabZero: "Zero",
    tabLabs: "Визуализация",
    tabVariants: "Варианты 1–5",
    tabSyllabus: "Формулы",
    expandAll: "Все решения",
    collapseAll: "Скрыть",
    resetCheck: "Сброс",
    timerStart: "Старт",
    timerPause: "Пауза",
    timerReset: "Сброс",
    problemLabel: "№",
    ptsLabel: "б.",
    solvedLabel: "Готово",
    btnHint: "Подсказка",
    btnSolution: "Решение",
    btnAnswer: "Ответ",
    btnOpenLab: "График",
    answerPrefix: "Ответ:",
    trapPrefix: "Важно:",
    totalRow: "Σ",
    variantLabel: "V"
  },
  en: {
    tabZero: "Zero",
    tabLabs: "Visuals",
    tabVariants: "Variants 1–5",
    tabSyllabus: "Formulas",
    expandAll: "Show All",
    collapseAll: "Hide",
    resetCheck: "Reset",
    timerStart: "Start",
    timerPause: "Pause",
    timerReset: "Reset",
    problemLabel: "#",
    ptsLabel: "pts",
    solvedLabel: "Done",
    btnHint: "Hint",
    btnSolution: "Solution",
    btnAnswer: "Answer",
    btnOpenLab: "Plot",
    answerPrefix: "Answer:",
    trapPrefix: "Note:",
    totalRow: "Σ",
    variantLabel: "V"
  }
};

const TOPIC_NAMES = [
  { ru: "ОДУ: метод неопределённых коэффициентов", en: "ODE: Method of Undetermined Coefficients" },
  { ru: "Преобразование Лапласа", en: "Laplace Transform IVP" },
  { ru: "Ряды: интервал сходимости", en: "Series: Intervals of Convergence" },
  { ru: "Двойной интеграл в полярных координатах", en: "Double Integral in Polar Coordinates" },
  { ru: "Площадь области между кривыми", en: "Area of Region Bounded by Curves" },
  { ru: "Поток векторного поля (Flux)", en: "Flux of a Vector Field by Definition" },
  { ru: "Криволинейный интеграл 1-го рода", en: "Scalar Line Integral over Path C" },
  { ru: "Ряд Фурье: график и коэффициенты", en: "Fourier Series: Graph & Coefficients" }
];

// Official point distribution (sums to 100 pts -> scaled to 40/40)
const PROBLEM_WEIGHTS = [13, 13, 13, 13, 13, 12, 12, 11];

const VARIANTS = [
  // =========================================================================
  // VARIANT 0 — EXACT FINAL EXAMINATION 0 (SDU MAT 138)
  // =========================================================================
  {
    id: 0,
    code: "Final Examination 0",
    problems: [
      {
        num: 1, pts: 13, labIndex: 0,
        statement: {
          ru: "Решите дифференциальное уравнение методом неопределённых коэффициентов: $$y'' - 12y' + 36y = 14e^{6x}$$",
          en: "Solve the equation by the method of undetermined coefficients: $$y'' - 12y' + 36y = 14e^{6x}$$"
        },
        hint: {
          ru: "Найдите корни $r^2 - 12r + 36 = 0$. Так как $r = 6$ — корень кратности $2$, частное решение ищите в виде $y_p = Ax^2 e^{6x}$.",
          en: "Find the roots of $r^2 - 12r + 36 = 0$. Since $r = 6$ has multiplicity $2$, try $y_p = Ax^2 e^{6x}$."
        },
        steps: [
          {
            title: { ru: "1. Однородное решение $y_h$", en: "1. Homogeneous solution $y_h$" },
            body: {
              ru: "Характеристическое уравнение: $r^2 - 12r + 36 = (r - 6)^2 = 0 \\implies r_1 = r_2 = 6$ (кратность $s = 2$). Следовательно: $$y_h = (C_1 + C_2 x)e^{6x}$$",
              en: "Characteristic equation: $r^2 - 12r + 36 = (r - 6)^2 = 0 \\implies r_1 = r_2 = 6$ (multiplicity $s = 2$). Therefore: $$y_h = (C_1 + C_2 x)e^{6x}$$"
            }
          },
          {
            title: { ru: "2. Вид частного решения $y_p$ (резонанс)", en: "2. Form of particular solution $y_p$ (resonance)" },
            body: {
              ru: "В правой части $14e^{6x}$ показатель $\\alpha = 6$ совпадает с двойным корнем. Домножаем на $x^2$: $$y_p = Ax^2 e^{6x}$$",
              en: "In the RHS $14e^{6x}$, $\\alpha = 6$ matches the double root. Multiply by $x^2$: $$y_p = Ax^2 e^{6x}$$"
            }
          },
          {
            title: { ru: "3. Подстановка и нахождение $A$", en: "3. Substitute and solve for $A$" },
            body: {
              ru: "$y_p' = A(2x + 6x^2)e^{6x}$, $\\; y_p'' = A(2 + 24x + 36x^2)e^{6x}$. Подставляем в левую часть: $$Ae^{6x}\\big[(2 + 24x + 36x^2) - 12(2x + 6x^2) + 36x^2\\big] = 2Ae^{6x} = 14e^{6x} \\implies A = 7$$",
              en: "$y_p' = A(2x + 6x^2)e^{6x}$, $\\; y_p'' = A(2 + 24x + 36x^2)e^{6x}$. Substituting into the LHS: $$Ae^{6x}\\big[(2 + 24x + 36x^2) - 12(2x + 6x^2) + 36x^2\\big] = 2Ae^{6x} = 14e^{6x} \\implies A = 7$$"
            }
          }
        ],
        answer: "$$y(x) = (C_1 + C_2 x + 7x^2)e^{6x}$$",
        trap: {
          ru: "Если взять $Ae^{6x}$ или $Axe^{6x}$, левая часть обнулится. Всегда проверяйте совпадение $\\alpha$ с корнями характеристического уравнения!",
          en: "Guessing $Ae^{6x}$ or $Axe^{6x}$ makes the LHS vanish identically. Always check root multiplicity!"
        }
      },
      {
        num: 2, pts: 13, labIndex: 1,
        statement: {
          ru: "Решите задачу Коши с помощью преобразования Лапласа: $$y' + y = 2\\sin t, \\quad y(0) = -1$$",
          en: "Solve by Laplace transform: $$y' + y = 2\\sin t, \\quad y(0) = -1$$"
        },
        hint: {
          ru: "Примените $\\mathcal{L}\\{y'\\} = sY(s) - y(0)$ и $\\mathcal{L}\\{\\sin t\\} = \\frac{1}{s^2+1}$, затем разложите дробь на простейшие.",
          en: "Apply $\\mathcal{L}\\{y'\\} = sY(s) - y(0)$ and $\\mathcal{L}\\{\\sin t\\} = \\frac{1}{s^2+1}$, then use partial fractions."
        },
        steps: [
          {
            title: { ru: "1. Преобразование уравнения", en: "1. Transform the equation" },
            body: {
              ru: "$$\\big(sY(s) - y(0)\\big) + Y(s) = \\frac{2}{s^2 + 1}$$ Подставляем $y(0) = -1$: $$(s + 1)Y(s) + 1 = \\frac{2}{s^2 + 1} \\implies Y(s) = \\frac{2}{(s+1)(s^2+1)} - \\frac{1}{s+1}$$",
              en: "$$\\big(sY(s) - y(0)\\big) + Y(s) = \\frac{2}{s^2 + 1}$$ Substitute $y(0) = -1$: $$(s + 1)Y(s) + 1 = \\frac{2}{s^2 + 1} \\implies Y(s) = \\frac{2}{(s+1)(s^2+1)} - \\frac{1}{s+1}$$"
            }
          },
          {
            title: { ru: "2. Разложение на простейшие дроби", en: "2. Partial fraction decomposition" },
            body: {
              ru: "$$\\frac{2}{(s+1)(s^2+1)} = \\frac{A}{s+1} + \\frac{Bs + C}{s^2 + 1} \\implies 2 = A(s^2+1) + (Bs+C)(s+1)$$ При $s = -1$: $2 = 2A \\implies A = 1$. При $s^2$: $A+B = 0 \\implies B = -1$. При $s = 0$: $A+C = 2 \\implies C = 1$.",
              en: "$$\\frac{2}{(s+1)(s^2+1)} = \\frac{A}{s+1} + \\frac{Bs + C}{s^2 + 1} \\implies 2 = A(s^2+1) + (Bs+C)(s+1)$$ At $s = -1$: $2 = 2A \\implies A = 1$. Comparing $s^2$: $B = -1$. At $s = 0$: $C = 1$."
            }
          },
          {
            title: { ru: "3. Упрощение и обратное преобразование", en: "3. Simplify and invert" },
            body: {
              ru: "Дроби $\\frac{1}{s+1}$ взаимно уничтожаются! $$Y(s) = \\frac{1}{s+1} + \\frac{-s + 1}{s^2 + 1} - \\frac{1}{s+1} = -\\frac{s}{s^2+1} + \\frac{1}{s^2+1}$$ Берём $\\mathcal{L}^{-1}$: $y(t) = -\\cos t + \\sin t$.",
              en: "The $\\frac{1}{s+1}$ terms cancel! $$Y(s) = \\frac{1}{s+1} + \\frac{-s + 1}{s^2 + 1} - \\frac{1}{s+1} = -\\frac{s}{s^2+1} + \\frac{1}{s^2+1}$$ Taking $\\mathcal{L}^{-1}$: $y(t) = -\\cos t + \\sin t$."
            }
          }
        ],
        answer: "$$y(t) = \\sin t - \\cos t$$",
        trap: {
          ru: "Осторожнее со знаком в $-y(0) = -(-1) = +1$. Обязательно проверьте $y(0)$ и $y'+y$ в конце!",
          en: "Watch the double negative in $-y(0) = -(-1) = +1$. Always plug back in to check $y(0)$ and $y'+y$!"
        }
      },
      {
        num: 3, pts: 13, labIndex: 2,
        statement: {
          ru: "Найдите интервалы сходимости рядов: $$\\text{a) } \\sum_{n=1}^{\\infty} x^n \\tan\\frac{x}{2^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(x-1)^n}{n^2}$$",
          en: "Find the intervals of convergence: $$\\text{a) } \\sum_{n=1}^{\\infty} x^n \\tan\\frac{x}{2^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(x-1)^n}{n^2}$$"
        },
        hint: {
          ru: "В (a) используйте эквивалентность $\\tan(x/2^n) \\sim x/2^n$ и признак Даламбера. В (b) проверьте оба конца интервала ($p$-ряд с $p = 2 > 1$).",
          en: "For (a), use $\\tan(x/2^n) \\sim x/2^n$ with the Ratio Test. For (b), check both endpoints ($p$-series with $p = 2 > 1$)."
        },
        steps: [
          {
            title: { ru: "1. Пункт (a): признак Даламбера", en: "1. Part (a): Ratio Test" },
            body: {
              ru: "При $x = 0$ ряд сходится. При $x \\ne 0$: $$L = \\lim_{n\\to\\infty}\\left|\\frac{x^{n+1}\\tan(x/2^{n+1})}{x^n\\tan(x/2^n)}\\right| = |x|\\lim_{n\\to\\infty}\\left|\\frac{\\tan(x/2^{n+1})}{x/2^{n+1}}\\cdot\\frac{x/2^n}{\\tan(x/2^n)}\\cdot\\frac{1}{2}\\right| = \\frac{|x|}{2}$$ Условие $L < 1 \\implies |x| < 2 \\implies (-2, 2)$. На $[-2, 2]$ выполнено $|x/2^n| \\le 1 < \\frac{\\pi}{2}$, разрывов у тангенса нет.",
              en: "At $x = 0$ the series converges. For $x \\ne 0$: $$L = \\lim_{n\\to\\infty}\\left|\\frac{x^{n+1}\\tan(x/2^{n+1})}{x^n\\tan(x/2^n)}\\right| = |x|\\cdot\\frac{1}{2} = \\frac{|x|}{2} < 1 \\implies -2 < x < 2$$ On $[-2, 2]$, $|x/2^n| \\le 1 < \\frac{\\pi}{2}$, so $\\tan$ has no poles."
            }
          },
          {
            title: { ru: "2. Пункт (a): проверка границ $x = \\pm 2$", en: "2. Part (a): Endpoint check $x = \\pm 2$" },
            body: {
              ru: "При $x = 2$: $\\lim_{n\\to\\infty} 2^n \\tan(2/2^n) = 2 \\ne 0$ (расходится). При $x = -2$: $|a_n(-2)| \\to 2 \\ne 0$ (расходится). Итог (a): $(-2, 2)$.",
              en: "At $x = 2$: $\\lim_{n\\to\\infty} 2^n \\tan(2/2^n) = 2 \\ne 0$ (diverges). At $x = -2$: $|a_n(-2)| \\to 2 \\ne 0$ (diverges). Result (a): $(-2, 2)$."
            }
          },
          {
            title: { ru: "3. Пункт (b): признак Даламбера и границы", en: "3. Part (b): Ratio Test & endpoints" },
            body: {
              ru: "$L = \\lim_{n\\to\\infty} |x-1|\\left(\\frac{n}{n+1}\\right)^2 = |x-1| < 1 \\implies 0 < x < 2$. При $x = 2$: $\\sum \\frac{1}{n^2}$ сходится ($p = 2 > 1$). При $x = 0$: $\\sum \\frac{(-1)^n}{n^2}$ сходится абсолютно. Итог (b): $[0, 2]$.",
              en: "$L = |x-1| < 1 \\implies 0 < x < 2$. At $x = 2$: $\\sum \\frac{1}{n^2}$ converges ($p = 2 > 1$). At $x = 0$: $\\sum \\frac{(-1)^n}{n^2}$ converges absolutely. Result (b): $[0, 2]$."
            }
          }
        ],
        answer: "$$\\text{a) } (-2, 2); \\qquad \\text{b) } [0, 2]$$",
        trap: {
          ru: "Без проверки концов интервала обычно снимают 3–4 балла! Всегда проверяйте оба конца.",
          en: "Skipping endpoint checks typically costs 3–4 points! Always test both endpoints."
        }
      },
      {
        num: 4, pts: 13, labIndex: 3,
        typoNote: {
          ru: "<strong>Внимание (опечатка в билете):</strong> В оригинальном PDF стоит нижний предел $-\\sqrt{1-x^2}$ при $x \\in [-2, 2]$, но при $|x| > 1$ корень $\\sqrt{1-x^2}$ не существует. Почти наверняка имелся в виду полный круг $-\\sqrt{4-x^2}$ (либо кольцо $1 \\le r \\le 2$). Ниже приведено решение для полного круга $r \\le 2$ и примечание для кольца.",
          en: "<strong>Exam Sheet Typo Alert:</strong> The original PDF prints lower limit $-\\sqrt{1-x^2}$ for $x \\in [-2, 2]$, which is undefined for $|x| > 1$. The intended region is almost certainly the full disk ($-\\sqrt{4-x^2}$ to $\\sqrt{4-x^2}$), or the annulus $1 \\le r \\le 2$. Below is the full-disk solution plus the annulus note."
        },
        statement: {
          ru: "Вычислите интеграл в полярных координатах (исправленный предел для круга $r \\le 2$): $$\\int_{-2}^{2} \\int_{-\\sqrt{4-x^2}}^{\\sqrt{4-x^2}} e^{-(x^2+y^2)} \\, dy\\,dx$$",
          en: "Evaluate the integral in polar coordinates (corrected full-disk limit $r \\le 2$): $$\\int_{-2}^{2} \\int_{-\\sqrt{4-x^2}}^{\\sqrt{4-x^2}} e^{-(x^2+y^2)} \\, dy\\,dx$$"
        },
        hint: {
          ru: "Перейдите к $x^2 + y^2 = r^2$, $dy\\,dx = r\\,dr\\,d\\theta$. Пределы для круга радиуса $2$: $0 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$.",
          en: "Set $x^2 + y^2 = r^2$, $dy\\,dx = r\\,dr\\,d\\theta$. Limits for disk of radius $2$: $0 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$."
        },
        steps: [
          {
            title: { ru: "1. Переход в полярные координаты", en: "1. Convert to polar coordinates" },
            body: {
              ru: "Область $D$: круг $x^2 + y^2 \\le 4$, значит $0 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$. Элемент площади $dA = r\\,dr\\,d\\theta$: $$I = \\int_{0}^{2\\pi} \\int_{0}^{2} e^{-r^2} r\\,dr\\,d\\theta$$",
              en: "Region $D$ is the disk $x^2 + y^2 \\le 4$, so $0 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$, and $dA = r\\,dr\\,d\\theta$: $$I = \\int_{0}^{2\\pi} \\int_{0}^{2} e^{-r^2} r\\,dr\\,d\\theta$$"
            }
          },
          {
            title: { ru: "2. Внутренний интеграл по $r$", en: "2. Inner integral over $r$" },
            body: {
              ru: "Замена $u = -r^2 \\implies r\\,dr = -\\frac{1}{2}du$: $$\\int_{0}^{2} e^{-r^2} r\\,dr = \\left[-\\frac{1}{2}e^{-r^2}\\right]_{0}^{2} = \\frac{1 - e^{-4}}{2}$$",
              en: "Substitute $u = -r^2 \\implies r\\,dr = -\\frac{1}{2}du$: $$\\int_{0}^{2} e^{-r^2} r\\,dr = \\left[-\\frac{1}{2}e^{-r^2}\\right]_{0}^{2} = \\frac{1 - e^{-4}}{2}$$"
            }
          },
          {
            title: { ru: "3. Внешний интеграл по $\\theta$", en: "3. Outer integral over $\\theta$" },
            body: {
              ru: "$$I = \\int_{0}^{2\\pi} \\frac{1 - e^{-4}}{2}\\,d\\theta = 2\\pi \\cdot \\frac{1 - e^{-4}}{2} = \\pi(1 - e^{-4})$$ *(Если область — кольцо $1 \\le r \\le 2$, то ответ $\\pi(e^{-1} - e^{-4})$.)*",
              en: "$$I = \\int_{0}^{2\\pi} \\frac{1 - e^{-4}}{2}\\,d\\theta = \\pi(1 - e^{-4})$$ *(For the annulus $1 \\le r \\le 2$, the result is $\\pi(e^{-1} - e^{-4})$.)*"
            }
          }
        ],
        answer: "$$\\pi(1 - e^{-4})$$",
        trap: {
          ru: "Главная ошибка — забыть якобиан $r$ перед $dr\\,d\\theta$. Без него $e^{-r^2}$ вообще не интегрируется в элементарных функциях!",
          en: "Never forget the Jacobian factor $r$ in $r\\,dr\\,d\\theta$. Without it, $e^{-r^2}$ has no elementary antiderivative!"
        }
      },
      {
        num: 5, pts: 13, labIndex: 4,
        statement: {
          ru: "Найдите площадь области $D$, ограниченной кривыми: $$y = x^2, \\qquad y = -x$$",
          en: "Evaluate the area of region $D$ bounded by: $$y = x^2, \\qquad y = -x$$"
        },
        hint: {
          ru: "Приравняйте $x^2 = -x$, найдите точки пересечения $x = -1$ и $x = 0$, затем проинтегрируйте (верхняя − нижняя).",
          en: "Solve $x^2 = -x$ for intersections $x = -1, 0$, then integrate (top − bottom)."
        },
        steps: [
          {
            title: { ru: "1. Точки пересечения", en: "1. Intersection points" },
            body: {
              ru: "$$x^2 = -x \\implies x^2 + x = 0 \\implies x(x + 1) = 0 \\implies x = -1,\\; x = 0$$",
              en: "$$x^2 = -x \\implies x(x + 1) = 0 \\implies x = -1,\\; x = 0$$"
            }
          },
          {
            title: { ru: "2. Определяем верхнюю и нижнюю границы", en: "2. Top vs. bottom curve" },
            body: {
              ru: "На отрезке $[-1, 0]$ при $x = -0.5$: прямая $y = -x = 0.5$ выше параболы $y = x^2 = 0.25$.",
              en: "On $[-1, 0]$, test $x = -0.5$: line $y = -x = 0.5$ is above parabola $y = x^2 = 0.25$."
            }
          },
          {
            title: { ru: "3. Интегрирование", en: "3. Integration" },
            body: {
              ru: "$$A = \\int_{-1}^{0} (-x - x^2)\\,dx = \\left[-\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_{-1}^{0} = 0 - \\left(-\\frac{1}{2} + \\frac{1}{3}\\right) = \\frac{1}{6}$$",
              en: "$$A = \\int_{-1}^{0} (-x - x^2)\\,dx = \\left[-\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_{-1}^{0} = 0 - \\left(-\\frac{1}{2} + \\frac{1}{3}\\right) = \\frac{1}{6}$$"
            }
          }
        ],
        answer: "$$A = \\frac{1}{6}$$",
        trap: {
          ru: "Площадь всегда строго положительна. Если вышел минус — вы перепутали верхнюю и нижнюю кривые.",
          en: "Area must always be positive. A negative result means top and bottom curves were swapped."
        }
      },
      {
        num: 6, pts: 12, labIndex: 5,
        statement: {
          ru: "Найдите поток по определению $\\displaystyle\\int_C (M\\,dy - N\\,dx)$ поля скоростей $\\vec{F} = -y^2\\vec{i} - x^2\\vec{j}$ через кривую: $$\\vec{r}(t) = (\\cos t)\\vec{i} + (\\sin t)\\vec{j}, \\quad 0 \\le t \\le \\pi$$",
          en: "Find the flux by definition $\\displaystyle\\int_C (M\\,dy - N\\,dx)$ of the velocity field $\\vec{F} = -y^2\\vec{i} - x^2\\vec{j}$ across the curve: $$\\vec{r}(t) = (\\cos t)\\vec{i} + (\\sin t)\\vec{j}, \\quad 0 \\le t \\le \\pi$$"
        },
        hint: {
          ru: "$M = -y^2$, $N = -x^2$, $x = \\cos t$, $y = \\sin t$, $dx = -\\sin t\\,dt$, $dy = \\cos t\\,dt$.",
          en: "$M = -y^2$, $N = -x^2$, $x = \\cos t$, $y = \\sin t$, $dx = -\\sin t\\,dt$, $dy = \\cos t\\,dt$."
        },
        steps: [
          {
            title: { ru: "1. Параметризация и дифференциалы", en: "1. Parametrization & differentials" },
            body: {
              ru: "$x = \\cos t \\implies dx = -\\sin t\\,dt$; $\\; y = \\sin t \\implies dy = \\cos t\\,dt$. Компоненты поля: $M = -\\sin^2 t$, $N = -\\cos^2 t$.",
              en: "$x = \\cos t \\implies dx = -\\sin t\\,dt$; $\\; y = \\sin t \\implies dy = \\cos t\\,dt$. Field components: $M = -\\sin^2 t$, $N = -\\cos^2 t$."
            }
          },
          {
            title: { ru: "2. Подстановка в $M\\,dy - N\\,dx$", en: "2. Substitute into $M\\,dy - N\\,dx$" },
            body: {
              ru: "$$M\\,dy - N\\,dx = (-\\sin^2 t)(\\cos t\\,dt) - (-\\cos^2 t)(-\\sin t\\,dt) = (-\\sin^2 t\\cos t - \\cos^2 t\\sin t)\\,dt$$",
              en: "$$M\\,dy - N\\,dx = (-\\sin^2 t)(\\cos t\\,dt) - (-\\cos^2 t)(-\\sin t\\,dt) = (-\\sin^2 t\\cos t - \\cos^2 t\\sin t)\\,dt$$"
            }
          },
          {
            title: { ru: "3. Вычисление интеграла", en: "3. Evaluate the integral" },
            body: {
              ru: "$$\\text{Flux} = \\left[-\\frac{\\sin^3 t}{3} + \\frac{\\cos^3 t}{3}\\right]_{0}^{\\pi} = \\left(0 - \\frac{1}{3}\\right) - \\left(0 + \\frac{1}{3}\\right) = -\\frac{2}{3}$$",
              en: "$$\\text{Flux} = \\left[-\\frac{\\sin^3 t}{3} + \\frac{\\cos^3 t}{3}\\right]_{0}^{\\pi} = \\left(0 - \\frac{1}{3}\\right) - \\left(0 + \\frac{1}{3}\\right) = -\\frac{2}{3}$$"
            }
          }
        ],
        answer: "$$\\text{Flux} = -\\frac{2}{3}$$",
        trap: {
          ru: "Внимание на тройной минус в $-N\\,dx = -(-\\cos^2 t)(-\\sin t\\,dt) = -\\cos^2 t\\sin t\\,dt$!",
          en: "Watch the triple negative in $-N\\,dx = -(-\\cos^2 t)(-\\sin t\\,dt) = -\\cos^2 t\\sin t\\,dt$!"
        }
      },
      {
        num: 7, pts: 12, labIndex: 6,
        statement: {
          ru: "Проинтегрируйте $f(x, y, z) = x + \\sqrt{y} - z^2$ вдоль пути $C$: $$\\vec{r}(t) = 2\\vec{i} + 3\\vec{j} + 2t\\vec{k}, \\quad 0 \\le t \\le 1 \\qquad \\left(\\int_C f(x,y,z)|\\vec{v}(t)|\\,dt\\right)$$",
          en: "Integrate $f(x, y, z) = x + \\sqrt{y} - z^2$ over the path $C$: $$\\vec{r}(t) = 2\\vec{i} + 3\\vec{j} + 2t\\vec{k}, \\quad 0 \\le t \\le 1 \\qquad \\left(\\int_C f(x,y,z)|\\vec{v}(t)|\\,dt\\right)$$"
        },
        hint: {
          ru: "Найдите вектор скорости $\\vec{v}(t) = \\vec{r}'(t) = (0, 0, 2)$ и его модуль $|\\vec{v}(t)| = 2$.",
          en: "Compute velocity $\\vec{v}(t) = \\vec{r}'(t) = (0, 0, 2)$ and speed $|\\vec{v}(t)| = 2$."
        },
        steps: [
          {
            title: { ru: "1. Скорость и её модуль", en: "1. Velocity and speed" },
            body: {
              ru: "$\\vec{v}(t) = \\vec{r}'(t) = 0\\vec{i} + 0\\vec{j} + 2\\vec{k} \\implies |\\vec{v}(t)| = \\sqrt{0^2 + 0^2 + 2^2} = 2$.",
              en: "$\\vec{v}(t) = \\vec{r}'(t) = 0\\vec{i} + 0\\vec{j} + 2\\vec{k} \\implies |\\vec{v}(t)| = \\sqrt{0^2 + 0^2 + 2^2} = 2$."
            }
          },
          {
            title: { ru: "2. Подстановка кривой в $f(x,y,z)$", en: "2. Substitute path into $f(x,y,z)$" },
            body: {
              ru: "$f(\\vec{r}(t)) = 2 + \\sqrt{3} - (2t)^2 = 2 + \\sqrt{3} - 4t^2$.",
              en: "$f(\\vec{r}(t)) = 2 + \\sqrt{3} - (2t)^2 = 2 + \\sqrt{3} - 4t^2$."
            }
          },
          {
            title: { ru: "3. Интегрирование", en: "3. Integrate" },
            body: {
              ru: "$$\\int_{0}^{1} (2 + \\sqrt{3} - 4t^2)\\cdot 2\\,dt = 2\\left[(2 + \\sqrt{3})t - \\frac{4}{3}t^3\\right]_{0}^{1} = 2\\left(\\frac{2}{3} + \\sqrt{3}\\right) = \\frac{4}{3} + 2\\sqrt{3}$$",
              en: "$$\\int_{0}^{1} (2 + \\sqrt{3} - 4t^2)\\cdot 2\\,dt = 2\\left[(2 + \\sqrt{3})t - \\frac{4}{3}t^3\\right]_{0}^{1} = \\frac{4}{3} + 2\\sqrt{3}$$"
            }
          }
        ],
        answer: "$$\\frac{4}{3} + 2\\sqrt{3}$$",
        trap: {
          ru: "Не забывайте домножить на $|\\vec{v}(t)|$ и возвести в квадрат $2t \\to 4t^2$!",
          en: "Do not forget the factor $|\\vec{v}(t)|$ and remember $(2t)^2 = 4t^2$!"
        }
      },
      {
        num: 8, pts: 11, labIndex: 7,
        statement: {
          ru: "Нарисуйте график и найдите коэффициенты $a_0, b_n$ ряда Фурье для функции: $$f(x) = \\begin{cases} 5x + 1, & -\\pi < x < 0 \\\\ 0, & 0 \\le x \\le \\pi \\end{cases}$$",
          en: "Draw the graph and find the coefficients $a_0, b_n$ in the Fourier series for the function: $$f(x) = \\begin{cases} 5x + 1, & -\\pi < x < 0 \\\\ 0, & 0 \\le x \\le \\pi \\end{cases}$$"
        },
        hint: {
          ru: "Для $b_n$ интегрируйте по частям: $u = 5x+1$, $dv = \\sin(nx)\\,dx$. Помните: $\\cos(-n\\pi) = (-1)^n$ и $\\sin(n\\pi) = 0$.",
          en: "For $b_n$, integrate by parts with $u = 5x+1$, $dv = \\sin(nx)\\,dx$. Recall $\\cos(-n\\pi) = (-1)^n$ and $\\sin(n\\pi) = 0$."
        },
        steps: [
          {
            title: { ru: "1. График функции (см. Лабораторию 8)", en: "1. Graph of $f(x)$ (see Lab 8)" },
            body: {
              ru: "На $(-\\pi, 0)$ — отрезок прямой от выколотой точки $(-\\pi, 1-5\\pi)$ до выколотой точки $(0, 1)$, пересекает ось $Ox$ при $x = -0.2$. На $[0, \\pi]$ — горизонтальный отрезок $y = 0$ с закрашенными концами $(0,0)$ и $(\\pi,0)$.",
              en: "On $(-\\pi, 0)$: line segment from open circle $(-\\pi, 1-5\\pi)$ to open circle $(0, 1)$, crossing the $x$-axis at $x = -0.2$. On $[0, \\pi]$: flat segment $y = 0$ with filled endpoints $(0,0)$ and $(\\pi,0)$."
            }
          },
          {
            title: { ru: "2. Коэффициент $a_0$", en: "2. Coefficient $a_0$" },
            body: {
              ru: "В стандартной записи $f(x) \\sim \\frac{a_0}{2} + \\sum (a_n\\cos nx + b_n\\sin nx)$: $$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{0} (5x + 1)\\,dx = \\frac{1}{\\pi}\\left[\\frac{5x^2}{2} + x\\right]_{-\\pi}^{0} = 1 - \\frac{5\\pi}{2}$$",
              en: "Using the standard convention $f(x) \\sim \\frac{a_0}{2} + \\sum (a_n\\cos nx + b_n\\sin nx)$: $$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{0} (5x + 1)\\,dx = \\frac{1}{\\pi}\\left[\\frac{5x^2}{2} + x\\right]_{-\\pi}^{0} = 1 - \\frac{5\\pi}{2}$$"
            }
          },
          {
            title: { ru: "3. Коэффициент $b_n$ (по частям)", en: "3. Coefficient $b_n$ (by parts)" },
            body: {
              ru: "$$b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{0} (5x + 1)\\sin(nx)\\,dx = \\frac{1}{\\pi}\\left(\\left[-\\frac{(5x+1)\\cos(nx)}{n}\\right]_{-\\pi}^{0} + \\frac{5}{n}\\underbrace{\\int_{-\\pi}^{0}\\cos(nx)\\,dx}_{=\\,0}\\right)$$ Подставляем пределы ($\\cos 0 = 1$, $\\cos(-n\\pi) = (-1)^n$): $$b_n = \\frac{1}{\\pi}\\left(-\\frac{1}{n} + \\frac{(1 - 5\\pi)(-1)^n}{n}\\right) = \\frac{(1 - 5\\pi)(-1)^n - 1}{\\pi n}$$",
              en: "$$b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{0} (5x + 1)\\sin(nx)\\,dx = \\frac{1}{\\pi}\\left(\\left[-\\frac{(5x+1)\\cos(nx)}{n}\\right]_{-\\pi}^{0} + \\frac{5}{n}\\underbrace{\\int_{-\\pi}^{0}\\cos(nx)\\,dx}_{=\\,0}\\right)$$ Plugging in limits ($\\cos 0 = 1$, $\\cos(-n\\pi) = (-1)^n$): $$b_n = \\frac{(1 - 5\\pi)(-1)^n - 1}{\\pi n}$$"
            }
          }
        ],
        answer: "$$a_0 = 1 - \\frac{5\\pi}{2}, \\qquad b_n = \\frac{(1 - 5\\pi)(-1)^n - 1}{\\pi n}$$",
        trap: {
          ru: "Обязательно нарисуйте график с выколотыми и закрашенными точками — за график дают 2–3 балла из 11!",
          en: "Be sure to sketch the graph with open/closed endpoints—it is worth 2–3 easy points out of 11!"
        }
      }
    ]
  },

  // =========================================================================
  // PRACTICE VARIANT 1
  // =========================================================================
  {
    id: 1,
    code: "Practice Variant 1",
    problems: [
      {
        num: 1, pts: 13, labIndex: 0,
        statement: {
          ru: "Решите уравнение методом неопределённых коэффициентов: $$y'' - 6y' + 9y = 10e^{3x}$$",
          en: "Solve by the method of undetermined coefficients: $$y'' - 6y' + 9y = 10e^{3x}$$"
        },
        hint: { ru: "Корень $r = 3$ кратности $2 \\implies y_p = Ax^2 e^{3x}$.", en: "Double root $r = 3 \\implies y_p = Ax^2 e^{3x}$." },
        steps: [
          { title: { ru: "1. Однородное решение", en: "1. Homogeneous solution" }, body: { ru: "$(r-3)^2 = 0 \\implies r_{1,2} = 3$, $y_h = (C_1 + C_2 x)e^{3x}$.", en: "$(r-3)^2 = 0 \\implies r_{1,2} = 3$, $y_h = (C_1 + C_2 x)e^{3x}$." } },
          { title: { ru: "2. Частное решение", en: "2. Particular solution" }, body: { ru: "$y_p = Ax^2 e^{3x}$. Подстановка даёт $2Ae^{3x} = 10e^{3x} \\implies A = 5$.", en: "$y_p = Ax^2 e^{3x}$. Substituting yields $2Ae^{3x} = 10e^{3x} \\implies A = 5$." } }
        ],
        answer: "$$y(x) = (C_1 + C_2 x + 5x^2)e^{3x}$$",
        trap: { ru: "Резонанс 2-го порядка: не забудьте множитель $x^2$.", en: "Order-2 resonance: do not forget the $x^2$ factor." }
      },
      {
        num: 2, pts: 13, labIndex: 1,
        statement: {
          ru: "Решите с помощью преобразования Лапласа: $$y' + 2y = 5\\cos t, \\quad y(0) = 2$$",
          en: "Solve by Laplace transform: $$y' + 2y = 5\\cos t, \\quad y(0) = 2$$"
        },
        hint: { ru: "$\\mathcal{L}\\{\\cos t\\} = \\frac{s}{s^2+1}$. Дробь $\\frac{2}{s+2}$ сократится после разложения!", en: "$\\mathcal{L}\\{\\cos t\\} = \\frac{s}{s^2+1}$. The $\\frac{2}{s+2}$ term cancels!" },
        steps: [
          { title: { ru: "1. Преобразование", en: "1. Transform" }, body: { ru: "$(s+2)Y(s) - 2 = \\frac{5s}{s^2+1} \\implies Y(s) = \\frac{5s}{(s+2)(s^2+1)} + \\frac{2}{s+2}$.", en: "$(s+2)Y(s) - 2 = \\frac{5s}{s^2+1} \\implies Y(s) = \\frac{5s}{(s+2)(s^2+1)} + \\frac{2}{s+2}$." } },
          { title: { ru: "2. Простейшие дроби", en: "2. Partial fractions" }, body: { ru: "$\\frac{5s}{(s+2)(s^2+1)} = \\frac{-2}{s+2} + \\frac{2s+1}{s^2+1}$. Тогда $Y(s) = \\frac{2s}{s^2+1} + \\frac{1}{s^2+1}$.", en: "$\\frac{5s}{(s+2)(s^2+1)} = \\frac{-2}{s+2} + \\frac{2s+1}{s^2+1}$. Thus $Y(s) = \\frac{2s}{s^2+1} + \\frac{1}{s^2+1}$." } }
        ],
        answer: "$$y(t) = 2\\cos t + \\sin t$$",
        trap: { ru: "Не путайте $\\mathcal{L}\\{\\cos t\\} = \\frac{s}{s^2+1}$ с $\\mathcal{L}\\{\\sin t\\} = \\frac{1}{s^2+1}$.", en: "Do not confuse $\\mathcal{L}\\{\\cos t\\} = \\frac{s}{s^2+1}$ with $\\mathcal{L}\\{\\sin t\\} = \\frac{1}{s^2+1}$." }
      },
      {
        num: 3, pts: 13, labIndex: 2,
        statement: {
          ru: "Найдите интервалы сходимости: $$\\text{a) } \\sum_{n=1}^{\\infty} x^n \\sin\\frac{x}{3^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(x+2)^n}{n}$$",
          en: "Find the intervals of convergence: $$\\text{a) } \\sum_{n=1}^{\\infty} x^n \\sin\\frac{x}{3^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(x+2)^n}{n}$$"
        },
        hint: { ru: "В (a) $\\sin(x/3^n) \\sim x/3^n$. В (b) проверьте $x=-3$ (ряд Лейбница) и $x=-1$ (гармонический).", en: "In (a) $\\sin(x/3^n) \\sim x/3^n$. In (b) test $x=-3$ (alternating) and $x=-1$ (harmonic)." },
        steps: [
          { title: { ru: "1. Пункт (a)", en: "1. Part (a)" }, body: { ru: "$L = |x|/3 < 1 \\implies (-3, 3)$. При $x = \\pm 3$: $|a_n| \\to 3 \\ne 0$ (расходится).", en: "$L = |x|/3 < 1 \\implies (-3, 3)$. At $x = \\pm 3$: $|a_n| \\to 3 \\ne 0$ (diverges)." } },
          { title: { ru: "2. Пункт (b)", en: "2. Part (b)" }, body: { ru: "$|x+2| < 1 \\implies (-3, -1)$. При $x=-1$: $\\sum 1/n$ расходится. При $x=-3$: $\\sum (-1)^n/n$ сходится по Лейбницу.", en: "$|x+2| < 1 \\implies (-3, -1)$. At $x=-1$: $\\sum 1/n$ diverges. At $x=-3$: $\\sum (-1)^n/n$ converges." } }
        ],
        answer: "$$\\text{a) } (-3, 3); \\qquad \\text{b) } [-3, -1)$$",
        trap: { ru: "В (b) интервал полуоткрытый: левая граница включена, правая — нет.", en: "In (b) the interval is half-open: left endpoint included, right excluded." }
      },
      {
        num: 4, pts: 13, labIndex: 3,
        statement: {
          ru: "Вычислите интеграл в полярных координатах: $$\\int_{0}^{3} \\int_{0}^{\\sqrt{9-x^2}} e^{-(x^2+y^2)}\\,dy\\,dx$$",
          en: "Evaluate in polar coordinates: $$\\int_{0}^{3} \\int_{0}^{\\sqrt{9-x^2}} e^{-(x^2+y^2)}\\,dy\\,dx$$"
        },
        hint: { ru: "Это первая четверть круга радиуса $3$: $0 \\le \\theta \\le \\pi/2$, $0 \\le r \\le 3$.", en: "First quadrant of disk of radius $3$: $0 \\le \\theta \\le \\pi/2$, $0 \\le r \\le 3$." },
        steps: [
          { title: { ru: "1. Переход в полярные", en: "1. Polar setup" }, body: { ru: "$$I = \\int_{0}^{\\pi/2} d\\theta \\int_{0}^{3} e^{-r^2} r\\,dr = \\frac{\\pi}{2}\\left[-\\frac{1}{2}e^{-r^2}\\right]_{0}^{3} = \\frac{\\pi}{4}(1 - e^{-9})$$", en: "$$I = \\int_{0}^{\\pi/2} d\\theta \\int_{0}^{3} e^{-r^2} r\\,dr = \\frac{\\pi}{2}\\left[-\\frac{1}{2}e^{-r^2}\\right]_{0}^{3} = \\frac{\\pi}{4}(1 - e^{-9})$$" } }
        ],
        answer: "$$\\frac{\\pi}{4}(1 - e^{-9})$$",
        trap: { ru: "Предел по $\\theta$ равен $\\pi/2$, а не $2\\pi$, так как $x \\ge 0$ и $y \\ge 0$!", en: "The $\\theta$-limit is $\\pi/2$, not $2\\pi$, because $x \\ge 0$ and $y \\ge 0$!" }
      },
      {
        num: 5, pts: 13, labIndex: 4,
        statement: {
          ru: "Найдите площадь области $D$, ограниченной $y = x^2$ и $y = 2x$.",
          en: "Evaluate the area of region $D$ bounded by $y = x^2$ and $y = 2x$."
        },
        hint: { ru: "Точки пересечения: $x = 0$ и $x = 2$. Верхняя кривая — $y = 2x$.", en: "Intersections: $x = 0, 2$. Top curve is $y = 2x$." },
        steps: [
          { title: { ru: "1. Интегрирование", en: "1. Integration" }, body: { ru: "$$A = \\int_{0}^{2} (2x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_{0}^{2} = 4 - \\frac{8}{3} = \\frac{4}{3}$$", en: "$$A = \\int_{0}^{2} (2x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_{0}^{2} = 4 - \\frac{8}{3} = \\frac{4}{3}$$" } }
        ],
        answer: "$$A = \\frac{4}{3}$$",
        trap: { ru: "Проверьте, какая кривая выше при $x = 1$: $2(1) > 1^2$.", en: "Verify which curve is higher at $x = 1$: $2(1) > 1^2$." }
      },
      {
        num: 6, pts: 12, labIndex: 5,
        statement: {
          ru: "Найдите поток поля $\\vec{F} = x\\vec{i} + y\\vec{j}$ через окружность $\\vec{r}(t) = 2\\cos t\\,\\vec{i} + 2\\sin t\\,\\vec{j}$, $0 \\le t \\le 2\\pi$.",
          en: "Find the flux of $\\vec{F} = x\\vec{i} + y\\vec{j}$ across $\\vec{r}(t) = 2\\cos t\\,\\vec{i} + 2\\sin t\\,\\vec{j}$, $0 \\le t \\le 2\\pi$."
        },
        hint: { ru: "$M\\,dy - N\\,dx = (2\\cos t)(2\\cos t\\,dt) - (2\\sin t)(-2\\sin t\\,dt) = 4\\,dt$.", en: "$M\\,dy - N\\,dx = (2\\cos t)(2\\cos t\\,dt) - (2\\sin t)(-2\\sin t\\,dt) = 4\\,dt$." },
        steps: [
          { title: { ru: "1. Подстановка", en: "1. Substitution" }, body: { ru: "$M\\,dy - N\\,dx = 4(\\cos^2 t + \\sin^2 t)\\,dt = 4\\,dt$.", en: "$M\\,dy - N\\,dx = 4(\\cos^2 t + \\sin^2 t)\\,dt = 4\\,dt$." } },
          { title: { ru: "2. Интеграл", en: "2. Integral" }, body: { ru: "$\\text{Flux} = \\int_{0}^{2\\pi} 4\\,dt = 8\\pi$.", en: "$\\text{Flux} = \\int_{0}^{2\\pi} 4\\,dt = 8\\pi$." } }
        ],
        answer: "$$\\text{Flux} = 8\\pi$$",
        trap: { ru: "Можно проверить теоремой Грина: $\\operatorname{div}\\vec{F} = 2$, площадь круга $4\\pi$, поток $2 \\cdot 4\\pi = 8\\pi$.", en: "Sanity check via Green's theorem: $\\operatorname{div}\\vec{F} = 2$, area $= 4\\pi$, flux $= 8\\pi$." }
      },
      {
        num: 7, pts: 12, labIndex: 6,
        statement: {
          ru: "Проинтегрируйте $f(x,y,z) = x + y + z$ вдоль $\\vec{r}(t) = 3t\\vec{i} + 4t\\vec{j} + 2\\vec{k}$, $0 \\le t \\le 1$.",
          en: "Integrate $f(x,y,z) = x + y + z$ over $\\vec{r}(t) = 3t\\vec{i} + 4t\\vec{j} + 2\\vec{k}$, $0 \\le t \\le 1$."
        },
        hint: { ru: "$|\\vec{v}(t)| = \\sqrt{3^2 + 4^2 + 0^2} = 5$.", en: "$|\\vec{v}(t)| = \\sqrt{3^2 + 4^2 + 0^2} = 5$." },
        steps: [
          { title: { ru: "1. Расчёт", en: "1. Computation" }, body: { ru: "$f(\\vec{r}(t)) = 7t + 2$, $|\\vec{v}(t)| = 5$. $$\\int_{0}^{1} 5(7t + 2)\\,dt = 5\\left[\\frac{7}{2}t^2 + 2t\\right]_{0}^{1} = \\frac{55}{2}$$", en: "$f(\\vec{r}(t)) = 7t + 2$, $|\\vec{v}(t)| = 5$. $$\\int_{0}^{1} 5(7t + 2)\\,dt = 5\\left[\\frac{7}{2}t^2 + 2t\\right]_{0}^{1} = \\frac{55}{2}$$" } }
        ],
        answer: "$$\\frac{55}{2}$$",
        trap: { ru: "Производная от константы $2\\vec{k}$ равна $0$, не включайте $2^2$ под корень!", en: "Derivative of constant $2\\vec{k}$ is $0$—do not put $2^2$ inside the square root!" }
      },
      {
        num: 8, pts: 11, labIndex: 7,
        statement: {
          ru: "Нарисуйте график и найдите $a_0, b_n$ ряда Фурье для $$f(x) = \\begin{cases} 0, & -\\pi < x < 0 \\\\ 3x - 2, & 0 \\le x \\le \\pi \\end{cases}$$",
          en: "Draw the graph and find $a_0, b_n$ in the Fourier series for $$f(x) = \\begin{cases} 0, & -\\pi < x < 0 \\\\ 3x - 2, & 0 \\le x \\le \\pi \\end{cases}$$"
        },
        hint: { ru: "Интегрируйте от $0$ до $\\pi$; для $b_n$ возьмите $u = 3x - 2$, $dv = \\sin(nx)\\,dx$.", en: "Integrate from $0$ to $\\pi$; for $b_n$ set $u = 3x - 2$, $dv = \\sin(nx)\\,dx$." },
        steps: [
          { title: { ru: "1. Коэффициент $a_0$", en: "1. Coefficient $a_0$" }, body: { ru: "$a_0 = \\frac{1}{\\pi}\\int_{0}^{\\pi}(3x-2)\\,dx = \\frac{1}{\\pi}\\left[\\frac{3}{2}x^2 - 2x\\right]_{0}^{\\pi} = \\frac{3\\pi}{2} - 2$.", en: "$a_0 = \\frac{1}{\\pi}\\int_{0}^{\\pi}(3x-2)\\,dx = \\frac{3\\pi}{2} - 2$." } },
          { title: { ru: "2. Коэффициент $b_n$", en: "2. Coefficient $b_n$" }, body: { ru: "$$b_n = \\frac{1}{\\pi}\\left[-\\frac{(3x-2)\\cos nx}{n}\\right]_{0}^{\\pi} = \\frac{1}{\\pi}\\left(-\\frac{(3\\pi-2)(-1)^n}{n} - \\frac{2}{n}\\right) = \\frac{(2 - 3\\pi)(-1)^n - 2}{\\pi n}$$", en: "$$b_n = \\frac{1}{\\pi}\\left[-\\frac{(3x-2)\\cos nx}{n}\\right]_{0}^{\\pi} = \\frac{(2 - 3\\pi)(-1)^n - 2}{\\pi n}$$" } }
        ],
        answer: "$$a_0 = \\frac{3\\pi}{2} - 2, \\qquad b_n = \\frac{(2 - 3\\pi)(-1)^n - 2}{\\pi n}$$",
        trap: { ru: "При $x = 0$: $-\\frac{(0 - 2)\\cos 0}{n} = +\\frac{2}{n}$, а при вычитании нижнего предела знак становится $-\\frac{2}{n}$.", en: "At $x = 0$, $-\\frac{-2}{n} = +\\frac{2}{n}$; subtracting the lower limit gives $-\\frac{2}{n}$." }
      }
    ]
  },

  // =========================================================================
  // PRACTICE VARIANT 2
  // =========================================================================
  {
    id: 2,
    code: "Practice Variant 2",
    problems: [
      {
        num: 1, pts: 13, labIndex: 0,
        statement: { ru: "Решите методом неопределённых коэффициентов: $$y'' - 5y' + 6y = 4e^{2x}$$", en: "Solve by undetermined coefficients: $$y'' - 5y' + 6y = 4e^{2x}$$" },
        hint: { ru: "Корни $r_1 = 2, r_2 = 3$. Резонанс кратности $1 \\implies y_p = Axe^{2x}$.", en: "Roots $r_1 = 2, r_2 = 3$. Multiplicity-1 resonance $\\implies y_p = Axe^{2x}$." },
        steps: [
          { title: { ru: "1. Однородное решение", en: "1. Homogeneous solution" }, body: { ru: "$(r-2)(r-3)=0 \\implies y_h = C_1 e^{2x} + C_2 e^{3x}$.", en: "$(r-2)(r-3)=0 \\implies y_h = C_1 e^{2x} + C_2 e^{3x}$." } },
          { title: { ru: "2. Частное решение", en: "2. Particular solution" }, body: { ru: "$y_p = Axe^{2x} \\implies y_p' = A(1+2x)e^{2x}$, $y_p'' = A(4+4x)e^{2x}$. Левая часть: $-Ae^{2x} = 4e^{2x} \\implies A = -4$.", en: "$y_p = Axe^{2x} \\implies$ LHS $= -Ae^{2x} = 4e^{2x} \\implies A = -4$." } }
        ],
        answer: "$$y(x) = C_1 e^{2x} + C_2 e^{3x} - 4xe^{2x}$$",
        trap: { ru: "Здесь корень $r=2$ простой (кратности $1$), поэтому домножаем на $x$, а не на $x^2$.", en: "Here $r=2$ is a simple root (multiplicity $1$), so multiply by $x$, not $x^2$." }
      },
      {
        num: 2, pts: 13, labIndex: 1,
        statement: { ru: "Решите преобразованием Лапласа: $$y' - y = 2e^{3t}, \\quad y(0) = 1$$", en: "Solve by Laplace transform: $$y' - y = 2e^{3t}, \\quad y(0) = 1$$" },
        hint: { ru: "$\\mathcal{L}\\{e^{3t}\\} = \\frac{1}{s-3}$.", en: "$\\mathcal{L}\\{e^{3t}\\} = \\frac{1}{s-3}$." },
        steps: [
          { title: { ru: "1. Преобразование и разложение", en: "1. Transform & partial fractions" }, body: { ru: "$(s-1)Y(s) - 1 = \\frac{2}{s-3} \\implies Y(s) = \\frac{2}{(s-1)(s-3)} + \\frac{1}{s-1} = \\left(-\\frac{1}{s-1} + \\frac{1}{s-3}\\right) + \\frac{1}{s-1} = \\frac{1}{s-3}$.", en: "$(s-1)Y(s) - 1 = \\frac{2}{s-3} \\implies Y(s) = \\frac{2}{(s-1)(s-3)} + \\frac{1}{s-1} = \\frac{1}{s-3}$." } }
        ],
        answer: "$$y(t) = e^{3t}$$",
        trap: { ru: "Проверка: $y(0) = 1$, $y' - y = 3e^{3t} - e^{3t} = 2e^{3t}$.", en: "Check: $y(0) = 1$, $y' - y = 3e^{3t} - e^{3t} = 2e^{3t}$." }
      },
      {
        num: 3, pts: 13, labIndex: 2,
        statement: { ru: "Найдите интервалы сходимости: $$\\text{a) } \\sum_{n=1}^{\\infty} \\frac{x^n}{2^n\\sqrt{n}}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(-1)^n(x-3)^n}{n^2 + 1}$$", en: "Find the intervals of convergence: $$\\text{a) } \\sum_{n=1}^{\\infty} \\frac{x^n}{2^n\\sqrt{n}}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(-1)^n(x-3)^n}{n^2 + 1}$$" },
        hint: { ru: "В (a) радиус $R = 2$, $p = 1/2 \\le 1$. В (b) сравните с $\\sum 1/n^2$.", en: "In (a) $R = 2$, $p = 1/2 \\le 1$. In (b) compare with $\\sum 1/n^2$." },
        steps: [
          { title: { ru: "1. Пункт (a)", en: "1. Part (a)" }, body: { ru: "$|x|/2 < 1 \\implies (-2, 2)$. При $x=2$: $\\sum 1/\\sqrt{n}$ расходится. При $x=-2$: $\\sum (-1)^n/\\sqrt{n}$ сходится (Лейбниц).", en: "$|x|/2 < 1 \\implies (-2, 2)$. At $x=2$ diverges; at $x=-2$ converges by Alternating Series Test." } },
          { title: { ru: "2. Пункт (b)", en: "2. Part (b)" }, body: { ru: "$|x-3| < 1 \\implies (2, 4)$. На обоих концах $\\sum \\frac{1}{n^2+1}$ сходится (сравнение с $\\sum 1/n^2$).", en: "$|x-3| < 1 \\implies (2, 4)$. Both endpoints converge absolutely by comparison with $\\sum 1/n^2$." } }
        ],
        answer: "$$\\text{a) } [-2, 2); \\qquad \\text{b) } [2, 4]$$",
        trap: { ru: "Знакочередующийся множитель $(-1)^n$ не меняет радиус сходимости, но важен на концах.", en: "The $(-1)^n$ factor does not change the radius of convergence, only endpoint behavior." }
      },
      {
        num: 4, pts: 13, labIndex: 3,
        statement: { ru: "Вычислите в полярных координатах: $$\\int_{-2}^{2} \\int_{0}^{\\sqrt{4-x^2}} (x^2 + y^2)\\,dy\\,dx$$", en: "Evaluate in polar coordinates: $$\\int_{-2}^{2} \\int_{0}^{\\sqrt{4-x^2}} (x^2 + y^2)\\,dy\\,dx$$" },
        hint: { ru: "Верхний полукруг: $0 \\le \\theta \\le \\pi$, $0 \\le r \\le 2$. Подынтегральная функция: $r^2 \\cdot r = r^3$.", en: "Upper half-disk: $0 \\le \\theta \\le \\pi$, $0 \\le r \\le 2$. Integrand: $r^2 \\cdot r = r^3$." },
        steps: [
          { title: { ru: "1. Интегрирование", en: "1. Integration" }, body: { ru: "$$I = \\int_{0}^{\\pi} d\\theta \\int_{0}^{2} r^3\\,dr = \\pi\\left[\\frac{r^4}{4}\\right]_{0}^{2} = 4\\pi$$", en: "$$I = \\int_{0}^{\\pi} d\\theta \\int_{0}^{2} r^3\\,dr = \\pi\\left[\\frac{r^4}{4}\\right]_{0}^{2} = 4\\pi$$" } }
        ],
        answer: "$$4\\pi$$",
        trap: { ru: "Нижний предел по $y$ равен $0$, значит берём только верхний полукруг ($\\theta \\in [0, \\pi]$).", en: "Lower $y$-limit is $0$, so it is the upper half-disk ($\\theta \\in [0, \\pi]$)." }
      },
      {
        num: 5, pts: 13, labIndex: 4,
        statement: { ru: "Найдите площадь области $D$, ограниченной $y = 4 - x^2$ и $y = x + 2$.", en: "Find the area of region $D$ bounded by $y = 4 - x^2$ and $y = x + 2$." },
        hint: { ru: "$4 - x^2 = x + 2 \\implies (x+2)(x-1) = 0$.", en: "$4 - x^2 = x + 2 \\implies (x+2)(x-1) = 0$." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "$$A = \\int_{-2}^{1} (2 - x - x^2)\\,dx = \\left[2x - \\frac{x^2}{2} - \\frac{x^3}{3}\\right]_{-2}^{1} = \\frac{7}{6} - \\left(-\\frac{10}{3}\\right) = \\frac{9}{2}$$", en: "$$A = \\int_{-2}^{1} (2 - x - x^2)\\,dx = \\frac{7}{6} - \\left(-\\frac{10}{3}\\right) = \\frac{9}{2}$$" } }
        ],
        answer: "$$A = \\frac{9}{2}$$",
        trap: { ru: "Аккуратнее с отрицательным нижним пределом $x = -2$: $(-2)^3 = -8$.", en: "Careful with the negative lower limit $x = -2$: $(-2)^3 = -8$." }
      },
      {
        num: 6, pts: 12, labIndex: 5,
        statement: { ru: "Найдите поток поля $\\vec{F} = y\\vec{i} - x\\vec{j}$ через кривую $\\vec{r}(t) = 3\\cos t\\,\\vec{i} + 3\\sin t\\,\\vec{j}$, $0 \\le t \\le \\pi$.", en: "Find the flux of $\\vec{F} = y\\vec{i} - x\\vec{j}$ across $\\vec{r}(t) = 3\\cos t\\,\\vec{i} + 3\\sin t\\,\\vec{j}$, $0 \\le t \\le \\pi$." },
        hint: { ru: "Поле вращения всегда касается окружности, поэтому поток равен $0$ — покажите это по определению.", en: "A rotational field is tangent to circles, so flux is $0$—verify directly via $M\\,dy - N\\,dx$." },
        steps: [
          { title: { ru: "1. Подстановка", en: "1. Substitution" }, body: { ru: "$M\\,dy - N\\,dx = (3\\sin t)(3\\cos t\\,dt) - (-3\\cos t)(-3\\sin t\\,dt) = (9\\sin t\\cos t - 9\\sin t\\cos t)\\,dt = 0$.", en: "$M\\,dy - N\\,dx = 9\\sin t\\cos t\\,dt - 9\\sin t\\cos t\\,dt = 0$." } }
        ],
        answer: "$$\\text{Flux} = 0$$",
        trap: { ru: "Не путайте поток ($0$) с циркуляцией ($-9\\pi$).", en: "Do not confuse flux ($0$) with circulation ($-9\\pi$)." }
      },
      {
        num: 7, pts: 12, labIndex: 6,
        statement: { ru: "Проинтегрируйте $f(x,y,z) = x^2 + y^2 + z$ вдоль винтовой линии $\\vec{r}(t) = \\cos t\\,\\vec{i} + \\sin t\\,\\vec{j} + t\\vec{k}$, $0 \\le t \\le \\pi$.", en: "Integrate $f(x,y,z) = x^2 + y^2 + z$ over the helix $\\vec{r}(t) = \\cos t\\,\\vec{i} + \\sin t\\,\\vec{j} + t\\vec{k}$, $0 \\le t \\le \\pi$." },
        hint: { ru: "$|\\vec{v}(t)| = \\sqrt{\\sin^2 t + \\cos^2 t + 1} = \\sqrt{2}$, а $x^2 + y^2 = 1$.", en: "$|\\vec{v}(t)| = \\sqrt{2}$ and $x^2 + y^2 = 1$." },
        steps: [
          { title: { ru: "1. Интегрирование", en: "1. Integration" }, body: { ru: "$$\\int_{0}^{\\pi} (1 + t)\\sqrt{2}\\,dt = \\sqrt{2}\\left[t + \\frac{t^2}{2}\\right]_{0}^{\\pi} = \\sqrt{2}\\left(\\pi + \\frac{\\pi^2}{2}\\right)$$", en: "$$\\int_{0}^{\\pi} (1 + t)\\sqrt{2}\\,dt = \\sqrt{2}\\left(\\pi + \\frac{\\pi^2}{2}\\right)$$" } }
        ],
        answer: "$$\\sqrt{2}\\left(\\pi + \\frac{\\pi^2}{2}\\right)$$",
        trap: { ru: "Используйте основное тригонометрическое тождество $\\cos^2 t + \\sin^2 t = 1$ сразу до интегрирования.", en: "Use $\\cos^2 t + \\sin^2 t = 1$ immediately before integrating." }
      },
      {
        num: 8, pts: 11, labIndex: 7,
        statement: { ru: "Нарисуйте график и найдите $a_0, b_n$ для ступенчатой функции: $$f(x) = \\begin{cases} -2, & -\\pi < x < 0 \\\\ 4, & 0 \\le x \\le \\pi \\end{cases}$$", en: "Draw the graph and find $a_0, b_n$ for the step function: $$f(x) = \\begin{cases} -2, & -\\pi < x < 0 \\\\ 4, & 0 \\le x \\le \\pi \\end{cases}$$" },
        hint: { ru: "Разбейте интеграл на $(-\\pi, 0)$ и $(0, \\pi)$. Интегрирование по частям не требуется!", en: "Split the integral on $(-\\pi, 0)$ and $(0, \\pi)$. No integration by parts needed!" },
        steps: [
          { title: { ru: "1. $a_0$", en: "1. $a_0$" }, body: { ru: "$a_0 = \\frac{1}{\\pi}(-2\\pi + 4\\pi) = 2$.", en: "$a_0 = \\frac{1}{\\pi}(-2\\pi + 4\\pi) = 2$." } },
          { title: { ru: "2. $b_n$", en: "2. $b_n$" }, body: { ru: "$b_n = \\frac{1}{\\pi}\\left(\\frac{2(1-(-1)^n)}{n} + \\frac{4(1-(-1)^n)}{n}\\right) = \\frac{6(1-(-1)^n)}{\\pi n}$.", en: "$b_n = \\frac{6(1-(-1)^n)}{\\pi n}$." } }
        ],
        answer: "$$a_0 = 2, \\qquad b_n = \\frac{6\\big(1 - (-1)^n\\big)}{\\pi n}$$",
        trap: { ru: "Для чётных $n$ получается $b_n = 0$, для нечётных $b_n = \\frac{12}{\\pi n}$.", en: "For even $n$, $b_n = 0$; for odd $n$, $b_n = \\frac{12}{\\pi n}$." }
      }
    ]
  },

  // =========================================================================
  // PRACTICE VARIANT 3
  // =========================================================================
  {
    id: 3,
    code: "Practice Variant 3",
    problems: [
      {
        num: 1, pts: 13, labIndex: 0,
        statement: { ru: "Решите методом неопределённых коэффициентов: $$y'' + 4y' + 4y = 6e^{-2x}$$", en: "Solve by undetermined coefficients: $$y'' + 4y' + 4y = 6e^{-2x}$$" },
        hint: { ru: "Двойной корень $r = -2 \\implies y_p = Ax^2 e^{-2x}$.", en: "Double root $r = -2 \\implies y_p = Ax^2 e^{-2x}$." },
        steps: [
          { title: { ru: "1. Решение", en: "1. Solution" }, body: { ru: "$(r+2)^2 = 0 \\implies y_h = (C_1 + C_2 x)e^{-2x}$. Подставляем $y_p = Ax^2 e^{-2x}$: $2Ae^{-2x} = 6e^{-2x} \\implies A = 3$.", en: "$(r+2)^2 = 0 \\implies y_h = (C_1 + C_2 x)e^{-2x}$. Substituting $y_p = Ax^2 e^{-2x}$ gives $2A = 6 \\implies A = 3$." } }
        ],
        answer: "$$y(x) = (C_1 + C_2 x + 3x^2)e^{-2x}$$",
        trap: { ru: "Следите за минусом в показателе $e^{-2x}$ при дифференцировании!", en: "Watch the negative exponent in $e^{-2x}$ when differentiating!" }
      },
      {
        num: 2, pts: 13, labIndex: 1,
        statement: { ru: "Решите преобразованием Лапласа: $$y' + 3y = 10\\sin t, \\quad y(0) = 0$$", en: "Solve by Laplace transform: $$y' + 3y = 10\\sin t, \\quad y(0) = 0$$" },
        hint: { ru: "$Y(s) = \\frac{10}{(s+3)(s^2+1)} = \\frac{A}{s+3} + \\frac{Bs+C}{s^2+1}$.", en: "$Y(s) = \\frac{10}{(s+3)(s^2+1)} = \\frac{A}{s+3} + \\frac{Bs+C}{s^2+1}$." },
        steps: [
          { title: { ru: "1. Разложение", en: "1. Decomposition" }, body: { ru: "$10 = A(s^2+1) + (Bs+C)(s+3)$. При $s=-3$: $A=1$; затем $B=-1$, $C=3$. $$Y(s) = \\frac{1}{s+3} - \\frac{s}{s^2+1} + \\frac{3}{s^2+1}$$", en: "$A = 1, B = -1, C = 3 \\implies Y(s) = \\frac{1}{s+3} - \\frac{s}{s^2+1} + \\frac{3}{s^2+1}$." } }
        ],
        answer: "$$y(t) = e^{-3t} - \\cos t + 3\\sin t$$",
        trap: { ru: "Проверка: $y(0) = 1 - 1 + 0 = 0$.", en: "Check: $y(0) = 1 - 1 + 0 = 0$." }
      },
      {
        num: 3, pts: 13, labIndex: 2,
        statement: { ru: "Найдите интервалы сходимости: $$\\text{a) } \\sum_{n=1}^{\\infty} x^n \\tan\\frac{x}{4^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(2x - 1)^n}{n \\cdot 3^n}$$", en: "Find the intervals of convergence: $$\\text{a) } \\sum_{n=1}^{\\infty} x^n \\tan\\frac{x}{4^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(2x - 1)^n}{n \\cdot 3^n}$$" },
        hint: { ru: "В (a) аналогично Zero Variant: $|x|/4 < 1$. В (b) $|2x-1|/3 < 1 \\implies -1 < x < 2$.", en: "In (a), just like Zero Variant: $|x|/4 < 1$. In (b), $|2x-1|/3 < 1 \\implies -1 < x < 2$." },
        steps: [
          { title: { ru: "1. Пункт (a)", en: "1. Part (a)" }, body: { ru: "$L = |x|/4 < 1 \\implies (-4, 4)$. На концах $|a_n| \\to 4 \\ne 0$, расходится.", en: "$L = |x|/4 < 1 \\implies (-4, 4)$. Endpoints diverge since $|a_n| \\to 4 \\ne 0$." } },
          { title: { ru: "2. Пункт (b)", en: "2. Part (b)" }, body: { ru: "$-3 < 2x-1 < 3 \\implies -1 < x < 2$. При $x=2$: $\\sum 1/n$ расходится; при $x=-1$: $\\sum (-1)^n/n$ сходится.", en: "$-3 < 2x-1 < 3 \\implies -1 < x < 2$. At $x=2$ diverges; at $x=-1$ converges." } }
        ],
        answer: "$$\\text{a) } (-4, 4); \\qquad \\text{b) } [-1, 2)$$",
        trap: { ru: "Не забудьте поделить на $2$ при решении неравенства $-3 < 2x - 1 < 3$.", en: "Remember to divide by $2$ when solving $-3 < 2x - 1 < 3$." }
      },
      {
        num: 4, pts: 13, labIndex: 3,
        statement: { ru: "Вычислите в полярных координатах: $$\\iint_{D} \\frac{1}{1 + x^2 + y^2}\\,dA, \\quad D: 1 \\le x^2 + y^2 \\le 4$$", en: "Evaluate in polar coordinates: $$\\iint_{D} \\frac{1}{1 + x^2 + y^2}\\,dA, \\quad D: 1 \\le x^2 + y^2 \\le 4$$" },
        hint: { ru: "Кольцо: $1 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$. Замена $u = 1 + r^2$.", en: "Annulus: $1 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$. Substitute $u = 1 + r^2$." },
        steps: [
          { title: { ru: "1. Интегрирование", en: "1. Integration" }, body: { ru: "$$I = \\int_{0}^{2\\pi} d\\theta \\int_{1}^{2} \\frac{r}{1 + r^2}\\,dr = 2\\pi\\left[\\frac{1}{2}\\ln(1+r^2)\\right]_{1}^{2} = \\pi\\ln\\frac{5}{2}$$", en: "$$I = 2\\pi\\left[\\frac{1}{2}\\ln(1+r^2)\\right]_{1}^{2} = \\pi\\ln\\frac{5}{2}$$" } }
        ],
        answer: "$$\\pi\\ln\\frac{5}{2}$$",
        trap: { ru: "Радиусы кольца — это $\\sqrt{1} = 1$ и $\\sqrt{4} = 2$, а не $1$ и $4$!", en: "The radii are $\\sqrt{1} = 1$ and $\\sqrt{4} = 2$, not $1$ and $4$!" }
      },
      {
        num: 5, pts: 13, labIndex: 4,
        statement: { ru: "Найдите площадь области $D$, ограниченной $y = x^2$ и $y = \\sqrt{x}$.", en: "Find the area of region $D$ bounded by $y = x^2$ and $y = \\sqrt{x}$." },
        hint: { ru: "На $[0, 1]$ выполняется $\\sqrt{x} \\ge x^2$.", en: "On $[0, 1]$, $\\sqrt{x} \\ge x^2$." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "$$A = \\int_{0}^{1} (\\sqrt{x} - x^2)\\,dx = \\left[\\frac{2}{3}x^{3/2} - \\frac{x^3}{3}\\right]_{0}^{1} = \\frac{1}{3}$$", en: "$$A = \\int_{0}^{1} (\\sqrt{x} - x^2)\\,dx = \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}$$" } }
        ],
        answer: "$$A = \\frac{1}{3}$$",
        trap: { ru: "На $(0, 1)$ корень больше квадрата!", en: "On $(0, 1)$, $\\sqrt{x}$ is above $x^2$!" }
      },
      {
        num: 6, pts: 12, labIndex: 5,
        statement: { ru: "Найдите поток поля $\\vec{F} = x^2\\vec{i} + y^2\\vec{j}$ через дугу $\\vec{r}(t) = \\cos t\\,\\vec{i} + \\sin t\\,\\vec{j}$, $0 \\le t \\le \\pi/2$.", en: "Find the flux of $\\vec{F} = x^2\\vec{i} + y^2\\vec{j}$ across $\\vec{r}(t) = \\cos t\\,\\vec{i} + \\sin t\\,\\vec{j}$, $0 \\le t \\le \\pi/2$." },
        hint: { ru: "$M\\,dy - N\\,dx = (\\cos^3 t + \\sin^3 t)\\,dt$. Используйте $\\cos^3 t = (1-\\sin^2 t)\\cos t$.", en: "$M\\,dy - N\\,dx = (\\cos^3 t + \\sin^3 t)\\,dt$. Rewrite $\\cos^3 t = (1-\\sin^2 t)\\cos t$." },
        steps: [
          { title: { ru: "1. Расчёт", en: "1. Computation" }, body: { ru: "$\\int_{0}^{\\pi/2} \\cos^3 t\\,dt = \\left[\\sin t - \\frac{\\sin^3 t}{3}\\right]_{0}^{\\pi/2} = \\frac{2}{3}$. Аналогично $\\int_{0}^{\\pi/2} \\sin^3 t\\,dt = \\frac{2}{3}$. Сумма: $\\frac{4}{3}$.", en: "Both $\\int_{0}^{\\pi/2} \\cos^3 t\\,dt$ and $\\int_{0}^{\\pi/2} \\sin^3 t\\,dt$ equal $\\frac{2}{3}$. Total: $\\frac{4}{3}$." } }
        ],
        answer: "$$\\text{Flux} = \\frac{4}{3}$$",
        trap: { ru: "Не интегрируйте $\\cos^3 t$ как $\\frac{\\cos^4 t}{4}$ — нужна подстановка $u = \\sin t$!", en: "Do not integrate $\\cos^3 t$ as $\\cos^4 t / 4$—use $u = \\sin t$!" }
      },
      {
        num: 7, pts: 12, labIndex: 6,
        statement: { ru: "Проинтегрируйте $f(x,y,z) = 2x - y + 3z^2$ вдоль $\\vec{r}(t) = t\\vec{i} + 2t\\vec{j} + 2t\\vec{k}$, $0 \\le t \\le 2$.", en: "Integrate $f(x,y,z) = 2x - y + 3z^2$ over $\\vec{r}(t) = t\\vec{i} + 2t\\vec{j} + 2t\\vec{k}$, $0 \\le t \\le 2$." },
        hint: { ru: "$|\\vec{v}(t)| = \\sqrt{1 + 4 + 4} = 3$, а $2x - y = 2t - 2t = 0$.", en: "$|\\vec{v}(t)| = \\sqrt{1 + 4 + 4} = 3$, and $2x - y = 0$." },
        steps: [
          { title: { ru: "1. Расчёт", en: "1. Computation" }, body: { ru: "$f(\\vec{r}(t)) = 3(2t)^2 = 12t^2$. $$\\int_{0}^{2} 12t^2 \\cdot 3\\,dt = \\left[12t^3\\right]_{0}^{2} = 96$$", en: "$f(\\vec{r}(t)) = 12t^2$. $$\\int_{0}^{2} 36t^2\\,dt = \\left[12t^3\\right]_{0}^{2} = 96$$" } }
        ],
        answer: "$$96$$",
        trap: { ru: "Верхний предел $t = 2$, не $1$!", en: "The upper limit is $t = 2$, not $1$!" }
      },
      {
        num: 8, pts: 11, labIndex: 7,
        statement: { ru: "Нарисуйте график и найдите $a_0, b_n$ для $$f(x) = \\begin{cases} 2x, & -\\pi < x < 0 \\\\ 0, & 0 \\le x \\le \\pi \\end{cases}$$", en: "Draw the graph and find $a_0, b_n$ for $$f(x) = \\begin{cases} 2x, & -\\pi < x < 0 \\\\ 0, & 0 \\le x \\le \\pi \\end{cases}$$" },
        hint: { ru: "$\\int x\\sin(nx)\\,dx = -\\frac{x\\cos nx}{n} + \\frac{\\sin nx}{n^2}$.", en: "$\\int x\\sin(nx)\\,dx = -\\frac{x\\cos nx}{n} + \\frac{\\sin nx}{n^2}$." },
        steps: [
          { title: { ru: "1. $a_0$ и $b_n$", en: "1. $a_0$ and $b_n$" }, body: { ru: "$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{0} 2x\\,dx = -\\pi$. $$b_n = \\frac{2}{\\pi}\\left[-\\frac{x\\cos nx}{n}\\right]_{-\\pi}^{0} = -\\frac{2(-1)^n}{n} = \\frac{2(-1)^{n+1}}{n}$$", en: "$a_0 = -\\pi$, and $b_n = \\frac{2}{\\pi}\\left[-\\frac{x\\cos nx}{n}\\right]_{-\\pi}^{0} = \\frac{2(-1)^{n+1}}{n}$." } }
        ],
        answer: "$$a_0 = -\\pi, \\qquad b_n = \\frac{2(-1)^{n+1}}{n}$$",
        trap: { ru: "При $n=1$: $b_1 = +2 > 0$ (на $(-\\pi, 0)$ и $2x < 0$, и $\\sin x < 0$, так что произведение положительно!).", en: "Check $n=1$: $b_1 = +2 > 0$ since both $2x < 0$ and $\\sin x < 0$ on $(-\\pi, 0)$." }
      }
    ]
  },

  // =========================================================================
  // PRACTICE VARIANT 4
  // =========================================================================
  {
    id: 4,
    code: "Practice Variant 4",
    problems: [
      {
        num: 1, pts: 13, labIndex: 0,
        statement: { ru: "Решите методом неопределённых коэффициентов: $$y'' - 4y' + 3y = 12e^{5x}$$", en: "Solve by undetermined coefficients: $$y'' - 4y' + 3y = 12e^{5x}$$" },
        hint: { ru: "Корни $1$ и $3$, резонанса нет ($\\alpha = 5$) $\\implies y_p = Ae^{5x}$.", en: "Roots $1$ and $3$, no resonance ($\\alpha = 5$) $\\implies y_p = Ae^{5x}$." },
        steps: [
          { title: { ru: "1. Решение", en: "1. Solution" }, body: { ru: "$y_h = C_1 e^x + C_2 e^{3x}$. Подстановка $y_p = Ae^{5x}$: $(25 - 20 + 3)A = 12 \\implies 8A = 12 \\implies A = \\frac{3}{2}$.", en: "$y_h = C_1 e^x + C_2 e^{3x}$. Substituting $y_p = Ae^{5x}$: $8A = 12 \\implies A = \\frac{3}{2}$." } }
        ],
        answer: "$$y(x) = C_1 e^x + C_2 e^{3x} + \\frac{3}{2}e^{5x}$$",
        trap: { ru: "Не домножайте на $x$, когда резонанса нет!", en: "Do not multiply by $x$ when there is no resonance!" }
      },
      {
        num: 2, pts: 13, labIndex: 1,
        statement: { ru: "Решите преобразованием Лапласа (2-й порядок из памятки билета): $$y'' + 4y = 0, \\quad y(0) = 3,\\; y'(0) = -4$$", en: "Solve by Laplace transform (2nd-order from the formula sheet): $$y'' + 4y = 0, \\quad y(0) = 3,\\; y'(0) = -4$$" },
        hint: { ru: "$\\mathcal{L}\\{y''\\} = s^2 Y(s) - sy(0) - y'(0)$.", en: "$\\mathcal{L}\\{y''\\} = s^2 Y(s) - sy(0) - y'(0)$." },
        steps: [
          { title: { ru: "1. Преобразование", en: "1. Transform" }, body: { ru: "$(s^2 Y - 3s + 4) + 4Y = 0 \\implies Y(s) = 3\\frac{s}{s^2+4} - 2\\frac{2}{s^2+4} \\implies y(t) = 3\\cos 2t - 2\\sin 2t$.", en: "$(s^2+4)Y = 3s - 4 \\implies Y(s) = 3\\frac{s}{s^2+4} - 2\\frac{2}{s^2+4} \\implies y(t) = 3\\cos 2t - 2\\sin 2t$." } }
        ],
        answer: "$$y(t) = 3\\cos(2t) - 2\\sin(2t)$$",
        trap: { ru: "Для $\\sin(2t)$ в числителе должно стоять $2$, поэтому $-\\frac{4}{s^2+4} = -2\\cdot\\frac{2}{s^2+4}$.", en: "For $\\sin(2t)$ the numerator needs $2$, so $-\\frac{4}{s^2+4} = -2\\cdot\\frac{2}{s^2+4}$." }
      },
      {
        num: 3, pts: 13, labIndex: 2,
        statement: { ru: "Найдите интервалы сходимости (как в Quiz 3): $$\\text{a) } \\sum_{n=1}^{\\infty} (\\ln x)^n; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(x-2)^n}{n\\cdot 2^n}$$", en: "Find the intervals of convergence (Quiz 3 style): $$\\text{a) } \\sum_{n=1}^{\\infty} (\\ln x)^n; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(x-2)^n}{n\\cdot 2^n}$$" },
        hint: { ru: "(a) — геометрическая прогрессия со знаменателем $q = \\ln x$: $|\\ln x| < 1$.", en: "(a) is a geometric series with ratio $q = \\ln x$: $|\\ln x| < 1$." },
        steps: [
          { title: { ru: "1. Пункт (a)", en: "1. Part (a)" }, body: { ru: "$|\\ln x| < 1 \\iff -1 < \\ln x < 1 \\iff e^{-1} < x < e$. На концах $|q| = 1$, расходится.", en: "$|\\ln x| < 1 \\iff e^{-1} < x < e$. Endpoints diverge." } },
          { title: { ru: "2. Пункт (b)", en: "2. Part (b)" }, body: { ru: "$|x-2|/2 < 1 \\implies (0, 4)$. При $x=4$ расходится, при $x=0$ сходится.", en: "$|x-2|/2 < 1 \\implies (0, 4)$. Diverges at $4$, converges at $0$." } }
        ],
        answer: "$$\\text{a) } (e^{-1}, e); \\qquad \\text{b) } [0, 4)$$",
        trap: { ru: "Помните: $\\ln x$ определён только при $x > 0$, и $e^{-1} = 1/e$.", en: "Remember $\\ln x$ requires $x > 0$, and $e^{-1} = 1/e$." }
      },
      {
        num: 4, pts: 13, labIndex: 3,
        statement: { ru: "Вычислите в полярных координатах: $$\\int_{-1}^{1} \\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}} \\cos(x^2+y^2)\\,dy\\,dx$$", en: "Evaluate in polar coordinates: $$\\int_{-1}^{1} \\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}} \\cos(x^2+y^2)\\,dy\\,dx$$" },
        hint: { ru: "Единичный круг: $0 \\le r \\le 1$, $0 \\le \\theta \\le 2\\pi$.", en: "Unit disk: $0 \\le r \\le 1$, $0 \\le \\theta \\le 2\\pi$." },
        steps: [
          { title: { ru: "1. Интегрирование", en: "1. Integration" }, body: { ru: "$$I = \\int_{0}^{2\\pi} d\\theta \\int_{0}^{1} \\cos(r^2) r\\,dr = 2\\pi\\left[\\frac{1}{2}\\sin(r^2)\\right]_{0}^{1} = \\pi\\sin 1$$", en: "$$I = 2\\pi\\left[\\frac{1}{2}\\sin(r^2)\\right]_{0}^{1} = \\pi\\sin 1$$" } }
        ],
        answer: "$$\\pi\\sin(1)$$",
        trap: { ru: "Оставьте $\\sin(1)$ в точном виде (в радианах), не заменяйте на $\\sin(1^\\circ)$.", en: "Leave $\\sin(1)$ exact (1 radian, not 1 degree)." }
      },
      {
        num: 5, pts: 13, labIndex: 4,
        statement: { ru: "Найдите площадь области $D$, ограниченной $y = 2 - x^2$ и $y = x^2$.", en: "Find the area of region $D$ bounded by $y = 2 - x^2$ and $y = x^2$." },
        hint: { ru: "Точки пересечения $x = \\pm 1$, подынтегральная функция чётная.", en: "Intersections $x = \\pm 1$, integrand is even." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "$$A = \\int_{-1}^{1} (2 - 2x^2)\\,dx = 2\\left[2x - \\frac{2}{3}x^3\\right]_{0}^{1} = \\frac{8}{3}$$", en: "$$A = \\int_{-1}^{1} (2 - 2x^2)\\,dx = \\frac{8}{3}$$" } }
        ],
        answer: "$$A = \\frac{8}{3}$$",
        trap: { ru: "Используйте симметрию $2\\int_0^1$, чтобы не ошибиться со знаками на $-1$.", en: "Use symmetry $2\\int_0^1$ to avoid sign mistakes at $-1$." }
      },
      {
        num: 6, pts: 12, labIndex: 5,
        statement: { ru: "Найдите поток поля $\\vec{F} = 2x\\vec{i} + 3y\\vec{j}$ через единичную окружность $\\vec{r}(t) = \\cos t\\,\\vec{i} + \\sin t\\,\\vec{j}$, $0 \\le t \\le 2\\pi$.", en: "Find the flux of $\\vec{F} = 2x\\vec{i} + 3y\\vec{j}$ across $\\vec{r}(t) = \\cos t\\,\\vec{i} + \\sin t\\,\\vec{j}$, $0 \\le t \\le 2\\pi$." },
        hint: { ru: "$M\\,dy - N\\,dx = (2\\cos^2 t + 3\\sin^2 t)\\,dt$.", en: "$M\\,dy - N\\,dx = (2\\cos^2 t + 3\\sin^2 t)\\,dt$." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "Среднее значение $\\cos^2 t$ и $\\sin^2 t$ на $[0, 2\\pi]$ равно $\\frac{1}{2}$, так что $\\int_0^{2\\pi} (2\\cos^2 t + 3\\sin^2 t)\\,dt = 2\\pi + 3\\pi = 5\\pi$.", en: "$\\int_0^{2\\pi} (2\\cos^2 t + 3\\sin^2 t)\\,dt = 2\\pi + 3\\pi = 5\\pi$." } }
        ],
        answer: "$$\\text{Flux} = 5\\pi$$",
        trap: { ru: "Проверка по дивергенции: $\\operatorname{div}\\vec{F} = 2 + 3 = 5$, площадь $\\pi$, поток $5\\pi$.", en: "Divergence check: $\\operatorname{div}\\vec{F} = 5$, area $= \\pi$, flux $= 5\\pi$." }
      },
      {
        num: 7, pts: 12, labIndex: 6,
        statement: { ru: "Проинтегрируйте $f(x,y,z) = xy + z$ вдоль $\\vec{r}(t) = 2\\cos t\\,\\vec{i} + 2\\sin t\\,\\vec{j} + 3t\\vec{k}$, $0 \\le t \\le \\pi/2$.", en: "Integrate $f(x,y,z) = xy + z$ over $\\vec{r}(t) = 2\\cos t\\,\\vec{i} + 2\\sin t\\,\\vec{j} + 3t\\vec{k}$, $0 \\le t \\le \\pi/2$." },
        hint: { ru: "$|\\vec{v}(t)| = \\sqrt{4 + 9} = \\sqrt{13}$; $xy = 4\\cos t\\sin t = 2\\sin(2t)$.", en: "$|\\vec{v}(t)| = \\sqrt{13}$; $xy = 2\\sin(2t)$." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "$$\\sqrt{13}\\int_{0}^{\\pi/2} (2\\sin 2t + 3t)\\,dt = \\sqrt{13}\\left[-\\cos 2t + \\frac{3}{2}t^2\\right]_{0}^{\\pi/2} = \\sqrt{13}\\left(2 + \\frac{3\\pi^2}{8}\\right)$$", en: "$$\\sqrt{13}\\left[-\\cos 2t + \\frac{3}{2}t^2\\right]_{0}^{\\pi/2} = \\sqrt{13}\\left(2 + \\frac{3\\pi^2}{8}\\right)$$" } }
        ],
        answer: "$$\\sqrt{13}\\left(2 + \\frac{3\\pi^2}{8}\\right)$$",
        trap: { ru: "$-\\cos(\\pi) - (-\\cos 0) = 1 - (-1) = 2$, а не $0$!", en: "$-\\cos(\\pi) - (-\\cos 0) = 1 - (-1) = 2$, not $0$!" }
      },
      {
        num: 8, pts: 11, labIndex: 7,
        statement: { ru: "Нарисуйте график и найдите $a_0, b_n$ для $$f(x) = \\begin{cases} \\pi + x, & -\\pi < x < 0 \\\\ 0, & 0 \\le x \\le \\pi \\end{cases}$$", en: "Draw the graph and find $a_0, b_n$ for $$f(x) = \\begin{cases} \\pi + x, & -\\pi < x < 0 \\\\ 0, & 0 \\le x \\le \\pi \\end{cases}$$" },
        hint: { ru: "При $x = -\\pi$ скобка $\\pi + x = 0$, поэтому нижний предел в $b_n$ обнулится!", en: "At $x = -\\pi$, $\\pi + x = 0$, so the lower boundary term in $b_n$ vanishes!" },
        steps: [
          { title: { ru: "1. $a_0$ и $b_n$", en: "1. $a_0$ and $b_n$" }, body: { ru: "$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{0} (\\pi+x)\\,dx = \\frac{\\pi}{2}$. $$b_n = \\frac{1}{\\pi}\\left[-\\frac{(\\pi+x)\\cos nx}{n}\\right]_{-\\pi}^{0} = \\frac{1}{\\pi}\\left(-\\frac{\\pi}{n} - 0\\right) = -\\frac{1}{n}$$", en: "$a_0 = \\frac{\\pi}{2}$, and $b_n = -\\frac{1}{n}$." } }
        ],
        answer: "$$a_0 = \\frac{\\pi}{2}, \\qquad b_n = -\\frac{1}{n}$$",
        trap: { ru: "Заметьте, насколько чисто сократился $(-1)^n$ благодаря нулю в $x = -\\pi$.", en: "Notice how cleanly $(-1)^n$ vanishes because $\\pi + (-\\pi) = 0$." }
      }
    ]
  },

  // =========================================================================
  // PRACTICE VARIANT 5
  // =========================================================================
  {
    id: 5,
    code: "Practice Variant 5",
    problems: [
      {
        num: 1, pts: 13, labIndex: 0,
        statement: { ru: "Решите методом неопределённых коэффициентов: $$y'' + 4y = 8\\cos(2x)$$", en: "Solve by undetermined coefficients: $$y'' + 4y = 8\\cos(2x)$$" },
        hint: { ru: "Комплексные корни $r = \\pm 2i$, резонанс! Берите $y_p = x(A\\cos 2x + B\\sin 2x)$.", en: "Complex roots $r = \\pm 2i$, resonance! Use $y_p = x(A\\cos 2x + B\\sin 2x)$." },
        steps: [
          { title: { ru: "1. Решение", en: "1. Solution" }, body: { ru: "$y_h = C_1\\cos 2x + C_2\\sin 2x$. Подставляем $y_p = x(A\\cos 2x + B\\sin 2x)$: $-4A\\sin 2x + 4B\\cos 2x = 8\\cos 2x \\implies A = 0, B = 2$.", en: "$y_h = C_1\\cos 2x + C_2\\sin 2x$. Substituting $y_p = x(A\\cos 2x + B\\sin 2x)$ yields $A = 0, B = 2$." } }
        ],
        answer: "$$y(x) = C_1\\cos(2x) + C_2\\sin(2x) + 2x\\sin(2x)$$",
        trap: { ru: "Даже если справа только $\\cos(2x)$, в $y_p$ нужно писать и $\\cos$, и $\\sin$!", en: "Even if the RHS has only $\\cos(2x)$, include both $\\cos$ and $\\sin$ in $y_p$!" }
      },
      {
        num: 2, pts: 13, labIndex: 1,
        statement: { ru: "Решите преобразованием Лапласа: $$y' + 2y = 4t, \\quad y(0) = 1$$", en: "Solve by Laplace transform: $$y' + 2y = 4t, \\quad y(0) = 1$$" },
        hint: { ru: "$\\mathcal{L}\\{t\\} = \\frac{1}{s^2}$. Разложите $\\frac{4}{s^2(s+2)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s+2}$.", en: "$\\mathcal{L}\\{t\\} = \\frac{1}{s^2}$. Decompose $\\frac{4}{s^2(s+2)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s+2}$." },
        steps: [
          { title: { ru: "1. Разложение и обратное преобразование", en: "1. Partial fractions & inverse" }, body: { ru: "$Y(s) = \\frac{4}{s^2(s+2)} + \\frac{1}{s+2} = -\\frac{1}{s} + \\frac{2}{s^2} + \\frac{1}{s+2} + \\frac{1}{s+2} = -\\frac{1}{s} + \\frac{2}{s^2} + \\frac{2}{s+2}$.", en: "$Y(s) = -\\frac{1}{s} + \\frac{2}{s^2} + \\frac{2}{s+2} \\implies y(t) = -1 + 2t + 2e^{-2t}$." } }
        ],
        answer: "$$y(t) = 2t - 1 + 2e^{-2t}$$",
        trap: { ru: "В разложении при $s^2$ обязательно должны быть оба слагаемых: $\\frac{A}{s}$ и $\\frac{B}{s^2}$.", en: "For repeated factor $s^2$, include both $\\frac{A}{s}$ and $\\frac{B}{s^2}$." }
      },
      {
        num: 3, pts: 13, labIndex: 2,
        statement: { ru: "Найдите интервалы сходимости: $$\\text{a) } \\sum_{n=1}^{\\infty} \\frac{n x^n}{5^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}(x+1)^n}{\\sqrt{n}}$$", en: "Find the intervals of convergence: $$\\text{a) } \\sum_{n=1}^{\\infty} \\frac{n x^n}{5^n}; \\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}(x+1)^n}{\\sqrt{n}}$$" },
        hint: { ru: "В (b) будьте внимательны: при $x = -2$ произведение $(-1)^{n-1}(-1)^n = -1$ (все члены одного знака!).", en: "In (b), careful at $x = -2$: $(-1)^{n-1}(-1)^n = -1$ (all terms negative!)." },
        steps: [
          { title: { ru: "1. Пункты (a) и (b)", en: "1. Parts (a) and (b)" }, body: { ru: "(a) $|x|/5 < 1 \\implies (-5, 5)$; на концах $|a_n| = n \\to \\infty$. (b) $|x+1| < 1 \\implies (-2, 0)$; при $x=0$ сходится (Лейбниц), при $x=-2$ получаем $-\\sum 1/\\sqrt{n}$ (расходится).", en: "(a) $(-5, 5)$; endpoints diverge. (b) $(-2, 0)$; converges at $x=0$, diverges at $x=-2$." } }
        ],
        answer: "$$\\text{a) } (-5, 5); \\qquad \\text{b) } (-2, 0]$$",
        trap: { ru: "Из-за $(-1)^{n-1}$ в условии сходится правый конец $0$, а не левый $-2$!", en: "Because of $(-1)^{n-1}$, the right endpoint $0$ converges, not $-2$!" }
      },
      {
        num: 4, pts: 13, labIndex: 3,
        statement: { ru: "Вычислите в полярных координатах: $$\\int_{0}^{2} \\int_{0}^{\\sqrt{4-x^2}} \\sqrt{x^2 + y^2}\\,dy\\,dx$$", en: "Evaluate in polar coordinates: $$\\int_{0}^{2} \\int_{0}^{\\sqrt{4-x^2}} \\sqrt{x^2 + y^2}\\,dy\\,dx$$" },
        hint: { ru: "Первая четверть круга радиуса $2$; $\\sqrt{x^2+y^2}\\cdot r = r^2$.", en: "First quadrant of disk $r \\le 2$; $\\sqrt{x^2+y^2}\\cdot r = r^2$." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "$$I = \\int_{0}^{\\pi/2} d\\theta \\int_{0}^{2} r^2\\,dr = \\frac{\\pi}{2}\\left[\\frac{r^3}{3}\\right]_{0}^{2} = \\frac{4\\pi}{3}$$", en: "$$I = \\frac{\\pi}{2}\\left[\\frac{r^3}{3}\\right]_{0}^{2} = \\frac{4\\pi}{3}$$" } }
        ],
        answer: "$$\\frac{4\\pi}{3}$$",
        trap: { ru: "$\\sqrt{x^2+y^2} = r$, и плюс якобиан $r$, итого $r^2$!", en: "$\\sqrt{x^2+y^2} = r$ times Jacobian $r$ gives $r^2$!" }
      },
      {
        num: 5, pts: 13, labIndex: 4,
        statement: { ru: "Найдите площадь области $D$, ограниченной $y = x^2 - 2x$ и $y = x$.", en: "Find the area of region $D$ bounded by $y = x^2 - 2x$ and $y = x$." },
        hint: { ru: "$x^2 - 2x = x \\implies x = 0, 3$.", en: "$x^2 - 2x = x \\implies x = 0, 3$." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "$$A = \\int_{0}^{3} (3x - x^2)\\,dx = \\left[\\frac{3}{2}x^2 - \\frac{x^3}{3}\\right]_{0}^{3} = \\frac{27}{2} - 9 = \\frac{9}{2}$$", en: "$$A = \\int_{0}^{3} (3x - x^2)\\,dx = \\frac{27}{2} - 9 = \\frac{9}{2}$$" } }
        ],
        answer: "$$A = \\frac{9}{2}$$",
        trap: { ru: "Верхняя кривая $y = x$, нижняя $y = x^2 - 2x$.", en: "Top curve is $y = x$, bottom is $y = x^2 - 2x$." }
      },
      {
        num: 6, pts: 12, labIndex: 5,
        statement: { ru: "Найдите поток поля $\\vec{F} = (x-y)\\vec{i} + (x+y)\\vec{j}$ через полуокружность $\\vec{r}(t) = 2\\cos t\\,\\vec{i} + 2\\sin t\\,\\vec{j}$, $0 \\le t \\le \\pi$.", en: "Find the flux of $\\vec{F} = (x-y)\\vec{i} + (x+y)\\vec{j}$ across $\\vec{r}(t) = 2\\cos t\\,\\vec{i} + 2\\sin t\\,\\vec{j}$, $0 \\le t \\le \\pi$." },
        hint: { ru: "Перекрёстные члены $\\sin t\\cos t$ сократятся!", en: "The cross terms $\\sin t\\cos t$ cancel!" },
        steps: [
          { title: { ru: "1. Расчёт", en: "1. Computation" }, body: { ru: "$M\\,dy - N\\,dx = (4\\cos^2 t - 4\\sin t\\cos t + 4\\sin t\\cos t + 4\\sin^2 t)\\,dt = 4\\,dt$. $$\\text{Flux} = \\int_{0}^{\\pi} 4\\,dt = 4\\pi$$", en: "$M\\,dy - N\\,dx = 4\\,dt \\implies \\text{Flux} = \\int_{0}^{\\pi} 4\\,dt = 4\\pi$." } }
        ],
        answer: "$$\\text{Flux} = 4\\pi$$",
        trap: { ru: "Предел интегрирования $\\pi$ (полуокружность), не $2\\pi$.", en: "Upper limit is $\\pi$ (semicircle), not $2\\pi$." }
      },
      {
        num: 7, pts: 12, labIndex: 6,
        statement: { ru: "Проинтегрируйте $f(x,y,z) = \\sqrt{x^2+y^2} + z$ вдоль $\\vec{r}(t) = 3\\cos t\\,\\vec{i} + 3\\sin t\\,\\vec{j} + 4t\\vec{k}$, $0 \\le t \\le 1$.", en: "Integrate $f(x,y,z) = \\sqrt{x^2+y^2} + z$ over $\\vec{r}(t) = 3\\cos t\\,\\vec{i} + 3\\sin t\\,\\vec{j} + 4t\\vec{k}$, $0 \\le t \\le 1$." },
        hint: { ru: "$|\\vec{v}(t)| = \\sqrt{9 + 16} = 5$, $\\sqrt{x^2+y^2} = 3$.", en: "$|\\vec{v}(t)| = 5$, $\\sqrt{x^2+y^2} = 3$." },
        steps: [
          { title: { ru: "1. Интеграл", en: "1. Integral" }, body: { ru: "$$\\int_{0}^{1} (3 + 4t)\\cdot 5\\,dt = 5\\left[3t + 2t^2\\right]_{0}^{1} = 25$$", en: "$$\\int_{0}^{1} 5(3 + 4t)\\,dt = 25$$" } }
        ],
        answer: "$$25$$",
        trap: { ru: "Пифагорова тройка $(3, 4, 5)$ даёт ровную скорость $|\\vec{v}(t)| = 5$.", en: "Pythagorean triple $(3, 4, 5)$ gives exact speed $|\\vec{v}(t)| = 5$." }
      },
      {
        num: 8, pts: 11, labIndex: 7,
        statement: { ru: "Нарисуйте график и найдите $a_0, b_n$ для $$f(x) = \\begin{cases} 0, & -\\pi < x < 0 \\\\ x, & 0 \\le x \\le \\pi \\end{cases}$$", en: "Draw the graph and find $a_0, b_n$ for $$f(x) = \\begin{cases} 0, & -\\pi < x < 0 \\\\ x, & 0 \\le x \\le \\pi \\end{cases}$$" },
        hint: { ru: "Классическая пилообразная функция на $[0, \\pi]$.", en: "Classic half-sawtooth on $[0, \\pi]$." },
        steps: [
          { title: { ru: "1. $a_0$ и $b_n$", en: "1. $a_0$ and $b_n$" }, body: { ru: "$a_0 = \\frac{1}{\\pi}\\int_{0}^{\\pi} x\\,dx = \\frac{\\pi}{2}$. $$b_n = \\frac{1}{\\pi}\\left[-\\frac{x\\cos nx}{n} + \\frac{\\sin nx}{n^2}\\right]_{0}^{\\pi} = -\\frac{(-1)^n}{n} = \\frac{(-1)^{n+1}}{n}$$", en: "$a_0 = \\frac{\\pi}{2}$, and $b_n = \\frac{(-1)^{n+1}}{n}$." } }
        ],
        answer: "$$a_0 = \\frac{\\pi}{2}, \\qquad b_n = \\frac{(-1)^{n+1}}{n}$$",
        trap: { ru: "$-(-1)^n = (-1)^{n+1}$.", en: "$-(-1)^n = (-1)^{n+1}$." }
      }
    ]
  }
];

const SYLLABUS_DATA = {
  ru: {
    heading: "Силлабус MAT 138, источники (Thomas 12th ed. & Рябушко) и шпаргалка формул",
    lead: "Полная карта соответствия между твоим силлабусом SDU, Quiz 3, книгами Thomas' Calculus (12th ed.) / Рябушко и 8 задачами финального экзамена.",
    examMapTitle: "Соответствие задач Final Exam силлабусу и учебникам",
    quiz3Title: "Разбор Quiz 3 (MAT 138) — как книги ложатся на темы",
    formulasTitle: "Главные формулы на 40/40 (выучить наизусть)",
    examRows: [
      ["Задача 1 (13 б.)", "Неоднородные ОДУ 2-го порядка (метод неопр. коэф.)", "Week 2 · S.L. Ross §4 / Thomas Ch. 17"],
      ["Задача 2 (13 б.)", "Преобразование Лапласа (задача Коши)", "Weeks 4–5 · S.L. Ross §9.1–9.4"],
      ["Задача 3 (13 б.)", "Сходимость рядов, интервал сходимости", "Weeks 6–7 · Thomas Ch. 10 / 11 · Рябушко ИДЗ 13.1–13.2"],
      ["Задача 4 (13 б.)", "Двойной интеграл в полярных координатах", "Week 11 · Thomas Ch. 15.4 (13.3)"],
      ["Задача 5 (13 б.)", "Площадь плоской области двойным интегралом", "Week 11 · Thomas Ch. 15.3 (13.1)"],
      ["Задача 6 (12 б.)", "Поток векторного поля по определению (Flux)", "Weeks 13–14 · Thomas Ch. 16.2, 16.4 (14.2–14.3)"],
      ["Задача 7 (12 б.)", "Криволинейный интеграл 1-го рода по кривой в 3D", "Week 13 · Thomas Ch. 16.1 (14.1)"],
      ["Задача 8 (11 б.)", "Ряды Фурье на $(-\\pi, \\pi)$: график, $a_0, b_n$", "Weeks 9–10 · Лекции / Рябушко Ч. 3"]
    ],
    quiz3Rows: [
      ["1 (3)", "Thomas Ch. 11.3–11.4", "Полярные координаты и графики / площади в полярных"],
      ["2 (3)", "Thomas Ch. 11.5", "Площади и длины дуг в полярных координатах"],
      ["3 (2)", "Thomas Ch. 13.1–13.2", "Вектор-функции, касательная прямая, скорость $\\vec{v}(t)$"],
      ["4 (3)", "Рябушко Ч. 3, ИДЗ 13.2 (2)", "Область сходимости степенных рядов (как задача 3b)"],
      ["5 (3)", "Рябушко Ч. 3, ИДЗ 13.1 (3)", "Признаки сходимости знакоположительных рядов"],
      ["6 (3)", "Рябушко Ч. 3, ИДЗ 13.1 (2,4,6)", "Признак Даламбера, Коши, интегральный признак"],
      ["7 (3)", "Thomas Ch. 11.2", "Параметрические кривые, $dy/dx$, $d^2y/dx^2$, касательная"]
    ],
    formulas: [
      {
        title: "1. ОДУ и резонанс",
        body: "<p>$ay'' + by' + cy = P_m(x)e^{\\alpha x}$</p><p>Если $\\alpha$ — корень кратности $s \\in \\{0,1,2\\}$ характеристического уравнения $ar^2+br+c=0$, то: $$y_p = x^s Q_m(x)e^{\\alpha x}$$</p>"
      },
      {
        title: "2. Таблица Лапласа",
        body: "<p>$\\mathcal{L}\\{y'\\} = sY(s) - y(0)$</p><p>$\\mathcal{L}\\{y''\\} = s^2Y(s) - sy(0) - y'(0)$</p><p>$\\mathcal{L}\\{e^{at}\\} = \\dfrac{1}{s-a}, \\quad \\mathcal{L}\\{t^n\\} = \\dfrac{n!}{s^{n+1}}$</p><p>$\\mathcal{L}\\{\\sin at\\} = \\dfrac{a}{s^2+a^2}, \\quad \\mathcal{L}\\{\\cos at\\} = \\dfrac{s}{s^2+a^2}$</p>"
      },
      {
        title: "3. Признаки сходимости рядов",
        body: "<p>Даламбер: $L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| < 1$</p><p>$p$-ряд $\\sum \\frac{1}{n^p}$ сходится $\\iff p > 1$.</p><p>Лейбниц: $\\sum (-1)^n b_n$ сходится, если $b_n \\downarrow 0$.</p><p>Эквивалентности при $u \\to 0$: $\\sin u \\sim u$, $\\tan u \\sim u$.</p>"
      },
      {
        title: "4. Полярные координаты",
        body: "<p>$x = r\\cos\\theta, \\; y = r\\sin\\theta, \\; x^2+y^2 = r^2$</p><p>Якобиан: $$dy\\,dx = r\\,dr\\,d\\theta$$</p><p>Круг $r \\le R$: $\\theta \\in [0, 2\\pi]$. Верх. полукруг: $[0, \\pi]$. I четверть: $[0, \\pi/2]$.</p>"
      },
      {
        title: "5. Поток (Flux) и Работа (Work)",
        body: "<p>Поток через $C$: $$\\text{Flux} = \\int_C (M\\,dy - N\\,dx)$$</p><p>Циркуляция / работа: $$\\text{Work} = \\int_C (M\\,dx + N\\,dy)$$</p><p>Теорема Грина (поток): $\\oint_C (M\\,dy - N\\,dx) = \\iint_D (M_x + N_y)\\,dA$.</p>"
      },
      {
        title: "6. Криволинейный интеграл 1-го рода & Фурье",
        body: "<p>$$\\int_C f(x,y,z)\\,ds = \\int_a^b f(\\vec{r}(t))\\,|\\vec{r}'(t)|\\,dt$$</p><p>Фурье на $(-\\pi, \\pi)$: $a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,dx$, $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx$.</p><p>$\\cos(n\\pi) = (-1)^n, \\quad \\sin(n\\pi) = 0$.</p>"
      }
    ]
  },
  en: {
    heading: "MAT 138 Syllabus, Textbooks (Thomas 12th ed. & Ryabushko) & Formula Sheet",
    lead: "Exact mapping between the SDU MAT 138 syllabus, Quiz 3, Thomas' Calculus (12th ed.) / Ryabushko, and the 8 Final Exam problems.",
    examMapTitle: "Final Exam Problem-to-Syllabus Mapping",
    quiz3Title: "Quiz 3 (MAT 138) Reference Breakdown",
    formulasTitle: "Essential 40/40 Formula Sheet (Memorize These)",
    examRows: [
      ["Problem 1 (13 pts)", "2nd-Order Nonhomogeneous ODE (Undetermined Coeff.)", "Week 2 · S.L. Ross §4 / Thomas Ch. 17"],
      ["Problem 2 (13 pts)", "Laplace Transform IVP", "Weeks 4–5 · S.L. Ross §9.1–9.4"],
      ["Problem 3 (13 pts)", "Series & Intervals of Convergence", "Weeks 6–7 · Thomas Ch. 10 / 11 · Ryabushko IDZ 13.1–13.2"],
      ["Problem 4 (13 pts)", "Double Integral in Polar Coordinates", "Week 11 · Thomas Ch. 15.4 (13.3)"],
      ["Problem 5 (13 pts)", "Area of Plane Region via Double Integral", "Week 11 · Thomas Ch. 15.3 (13.1)"],
      ["Problem 6 (12 pts)", "Flux of a Vector Field by Definition", "Weeks 13–14 · Thomas Ch. 16.2, 16.4 (14.2–14.3)"],
      ["Problem 7 (12 pts)", "Scalar Line Integral over 3D Path", "Week 13 · Thomas Ch. 16.1 (14.1)"],
      ["Problem 8 (11 pts)", "Fourier Series on $(-\\pi, \\pi)$: Graph, $a_0, b_n$", "Weeks 9–10 · Lectures / Ryabushko Pt. 3"]
    ],
    quiz3Rows: [
      ["1 (3)", "Thomas Ch. 11.3–11.4", "Polar coordinates & graphing polar curves"],
      ["2 (3)", "Thomas Ch. 11.5", "Areas and arc lengths in polar coordinates"],
      ["3 (2)", "Thomas Ch. 13.1–13.2", "Vector-valued functions, velocity $\\vec{v}(t)$, tangent lines"],
      ["4 (3)", "Ryabushko Pt. 3, IDZ 13.2 (2)", "Intervals of convergence of power series (like Q3b)"],
      ["5 (3)", "Ryabushko Pt. 3, IDZ 13.1 (3)", "Convergence tests for positive-term series"],
      ["6 (3)", "Ryabushko Pt. 3, IDZ 13.1 (2,4,6)", "Ratio, Root, and Integral tests"],
      ["7 (3)", "Thomas Ch. 11.2", "Parametric curves, $dy/dx$, $d^2y/dx^2$, tangent line"]
    ],
    formulas: [
      {
        title: "1. ODE & Resonance",
        body: "<p>$ay'' + by' + cy = P_m(x)e^{\\alpha x}$</p><p>If $\\alpha$ is a root of multiplicity $s \\in \\{0,1,2\\}$ of $ar^2+br+c=0$, then: $$y_p = x^s Q_m(x)e^{\\alpha x}$$</p>"
      },
      {
        title: "2. Laplace Transform Table",
        body: "<p>$\\mathcal{L}\\{y'\\} = sY(s) - y(0)$</p><p>$\\mathcal{L}\\{y''\\} = s^2Y(s) - sy(0) - y'(0)$</p><p>$\\mathcal{L}\\{e^{at}\\} = \\dfrac{1}{s-a}, \\quad \\mathcal{L}\\{t^n\\} = \\dfrac{n!}{s^{n+1}}$</p><p>$\\mathcal{L}\\{\\sin at\\} = \\dfrac{a}{s^2+a^2}, \\quad \\mathcal{L}\\{\\cos at\\} = \\dfrac{s}{s^2+a^2}$</p>"
      },
      {
        title: "3. Series Convergence Tests",
        body: "<p>Ratio Test: $L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| < 1$</p><p>$p$-series $\\sum \\frac{1}{n^p}$ converges $\\iff p > 1$.</p><p>Alternating (Leibniz): $\\sum (-1)^n b_n$ converges if $b_n \\downarrow 0$.</p><p>Small-angle asymptotics ($u\\to 0$): $\\sin u \\sim u$, $\\tan u \\sim u$.</p>"
      },
      {
        title: "4. Polar Coordinates",
        body: "<p>$x = r\\cos\\theta, \\; y = r\\sin\\theta, \\; x^2+y^2 = r^2$</p><p>Jacobian: $$dy\\,dx = r\\,dr\\,d\\theta$$</p><p>Full disk: $\\theta \\in [0, 2\\pi]$. Upper half: $[0, \\pi]$. Quadrant I: $[0, \\pi/2]$.</p>"
      },
      {
        title: "5. Flux vs. Work (Circulation)",
        body: "<p>Flux across $C$: $$\\text{Flux} = \\int_C (M\\,dy - N\\,dx)$$</p><p>Work / Circulation: $$\\text{Work} = \\int_C (M\\,dx + N\\,dy)$$</p><p>Green's Theorem (Flux): $\\oint_C (M\\,dy - N\\,dx) = \\iint_D (M_x + N_y)\\,dA$.</p>"
      },
      {
        title: "6. Scalar Line Integral & Fourier",
        body: "<p>$$\\int_C f(x,y,z)\\,ds = \\int_a^b f(\\vec{r}(t))\\,|\\vec{r}'(t)|\\,dt$$</p><p>Fourier on $(-\\pi, \\pi)$: $a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,dx$, $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx$.</p><p>$\\cos(n\\pi) = (-1)^n, \\quad \\sin(n\\pi) = 0$.</p>"
      }
    ]
  }
};
