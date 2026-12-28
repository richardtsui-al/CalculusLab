addChapters([
  {
    "id": "int",
    "title": "不定积分",
    "lessons": [
      {
        "id": "basic",
        "title": "原函数与基本积分",
        "intro": "求原函数就是倒着想求导。先把根式和分母改写成幂，再挑一个求导后能还原题目的式子。",
        "formula": "\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)",
        "note": "幂次为 $-1$ 时要用 $\\ln|x|$。算完把结果求导一次，最容易发现漏掉的系数。",
        "qs": [
          {
            "level": 1,
            "prompt": "求 $\\int x^4\\,dx$。",
            "opts": [
              "$4x^3+C$",
              "$\\frac{x^5}{5}+C$",
              "$\\frac{x^5}{4}+C$",
              "$5x^5+C$"
            ],
            "correct": 1,
            "hints": [
              "先想哪个幂求导后会出现 $x^4$。",
              "$x^5$ 的导数中多了一个因子 $5$。"
            ],
            "steps": [
              "把指数加一，得到 $x^5$。",
              "因为 $(x^5)'=5x^4$，所以原积分为 $\\frac{x^5}{5}+C$。"
            ],
            "trap": "积分时分母用新指数，别把求导的做法搬过来。"
          },
          {
            "level": 2,
            "prompt": "在 $x>0$ 时，求 $\\int x^2\\sqrt{x}\\,dx$。",
            "opts": [
              "$\\frac{2}{5}x^{5/2}+C$",
              "$\\frac{1}{3}x^3+C$",
              "$\\frac{7}{2}x^{7/2}+C$",
              "$\\frac{2}{7}x^{7/2}+C$"
            ],
            "correct": 3,
            "hints": [
              "把 $\\sqrt{x}$ 写成分数次幂。",
              "$x^2x^{1/2}=x^{5/2}$，再给指数加一。"
            ],
            "steps": [
              "同底数的幂相乘，指数相加，得 $x^{2+1/2}=x^{5/2}$。",
              "积分后指数为 $\\frac52+1=\\frac72$。",
              "除以新指数，得 $\\frac{2}{7}x^{7/2}+C$。"
            ],
            "trap": "乘法时指数相加，积分时还要再加一次 $1$。"
          },
          {
            "level": 3,
            "prompt": "在 $x<0$ 时，求 $\\int\\frac{3}{x}\\,dx$。",
            "opts": [
              "$3\\ln(-x)+C$",
              "$-3\\ln(-x)+C$",
              "$-\\frac{3}{x^2}+C$",
              "$3\\ln(1-x)+C$"
            ],
            "correct": 0,
            "hints": [
              "指数为 $-1$ 时要单独处理。",
              "在这个区间上，$|x|=-x$。"
            ],
            "steps": [
              "利用 $\\int\\frac1x\\,dx=\\ln|x|+C$ 得 $3\\ln|x|+C$。",
              "当 $x<0$ 时，结果写作 $3\\ln(-x)+C$。",
              "求导检验，$3\\cdot\\frac1{-x}\\cdot(-1)=\\frac3x$。"
            ],
            "trap": "对负数取绝对值时，外面的系数不用变号。"
          },
          {
            "level": 4,
            "prompt": "设 $x>0$，$F'(x)=\\frac{1}{x^2}+\\frac{2}{\\sqrt{x}}$ 且 $F(1)=1$，求 $F(x)$。",
            "opts": [
              "$-\\frac1x+4\\sqrt{x}+1$",
              "$\\frac1x+4\\sqrt{x}-4$",
              "$-\\frac1x+4\\sqrt{x}-2$",
              "$-\\frac1x+\\sqrt{x}+1$"
            ],
            "correct": 2,
            "hints": [
              "先写出所有原函数，再用已知点确定常数。",
              "$\\int x^{-2}dx=-x^{-1}+C$，另一项指数为 $-\\frac12$。"
            ],
            "steps": [
              "逐项积分得 $F(x)=-\\frac1x+4\\sqrt{x}+C$。",
              "代入 $x=1$，得 $-1+4+C=1$，所以 $C=-2$。",
              "于是 $F(x)=-\\frac1x+4\\sqrt{x}-2$。"
            ],
            "trap": "题目已给函数值，不能把积分常数留到最后不算。"
          },
          {
            "level": 5,
            "prompt": "设 $x>0$，$F''(x)=6x+\\frac1x$，$F'(1)=2$，$F(1)=0$。求 $F(x)$。",
            "opts": [
              "$x^3+x\\ln x-x$",
              "$x^3+x\\ln x-2x+1$",
              "$x^3+x\\ln x-3x+2$",
              "$x^3-x\\ln x-1$"
            ],
            "correct": 1,
            "hints": [
              "积分两次，每次都要用一个独立的常数。",
              "先由 $F'(1)=2$ 求出第一次积分的常数，再用 $(x\\ln x-x)'=\\ln x$。"
            ],
            "steps": [
              "第一次积分得 $F'(x)=3x^2+\\ln x+C_1$，代入 $1$ 得 $C_1=-1$。",
              "第二次积分得 $F(x)=x^3+x\\ln x-2x+C_2$。",
              "由 $F(1)=0$ 得 $C_2=1$，所以 $F(x)=x^3+x\\ln x-2x+1$。"
            ],
            "trap": "第一次的常数到第二次积分时会变成一次项，漏掉它会改变导数。"
          }
        ]
      },
      {
        "id": "split",
        "title": "分项与拆项积分",
        "intro": "看见分式先比较次数。分子次数不低于分母时，先做多项式除法，再拆成熟悉的基本积分。",
        "formula": "\\int(af+bg)\\,dx=a\\int f\\,dx+b\\int g\\,dx",
        "note": "常数可以提到积分号外。一般不能把两个函数的乘积拆成两个积分相乘。",
        "qs": [
          {
            "level": 1,
            "prompt": "求 $\\int(3x^2-2)\\,dx$。",
            "opts": [
              "$x^3-2+C$",
              "$6x-2+C$",
              "$x^3-2x+C$",
              "$3x^3-2x+C$"
            ],
            "correct": 2,
            "hints": [
              "两项分别找原函数。",
              "常数 $-2$ 的一个原函数是 $-2x$。"
            ],
            "steps": [
              "$\\int3x^2dx=x^3+C_1$，$\\int(-2)dx=-2x+C_2$。",
              "合并常数得到 $x^3-2x+C$。"
            ],
            "trap": "常数积分后要乘上自变量。"
          },
          {
            "level": 2,
            "prompt": "在 $x>0$ 时，求 $\\int\\frac{x^3+2x+1}{x}\\,dx$。",
            "opts": [
              "$\\frac{x^3}{3}+2x+\\ln x+C$",
              "$\\frac{x^4}{4}+x^2+\\ln x+C$",
              "$\\frac{x^3}{3}+2+\\ln x+C$",
              "$\\frac{x^3}{3}+2x-\\frac1x+C$"
            ],
            "correct": 0,
            "hints": [
              "让分子每一项都除以 $x$。",
              "拆开得到 $x^2+2+\\frac1x$。"
            ],
            "steps": [
              "$\\frac{x^3+2x+1}{x}=x^2+2+\\frac1x$。",
              "分别积分，得 $\\frac{x^3}{3}+2x+\\ln x+C$。"
            ],
            "trap": "分母作用于整个分子，每项都要除。"
          },
          {
            "level": 3,
            "prompt": "求 $\\int\\frac{x^2}{1+x^2}\\,dx$。",
            "opts": [
              "$\\arctan x+C$",
              "$x+\\arctan x+C$",
              "$1-\\arctan x+C$",
              "$x-\\arctan x+C$"
            ],
            "correct": 3,
            "hints": [
              "试着让分子出现整个分母。",
              "写成 $x^2=(1+x^2)-1$。"
            ],
            "steps": [
              "$\\frac{x^2}{1+x^2}=1-\\frac1{1+x^2}$。",
              "利用 $(\\arctan x)'=\\frac1{1+x^2}$，得 $x-\\arctan x+C$。"
            ],
            "trap": "凑出分母时加过的 $1$ 要减回来。"
          },
          {
            "level": 4,
            "prompt": "求 $\\int\\frac{2x^4+x^2+3}{x^2+1}\\,dx$。",
            "opts": [
              "$\\frac{2x^3}{3}+x+2\\arctan x+C$",
              "$\\frac{2x^3}{3}-x+4\\arctan x+C$",
              "$\\frac{2x^3}{3}-x+3\\arctan x+C$",
              "$\\frac{2x^3}{3}-x+4\\ln(1+x^2)+C$"
            ],
            "correct": 1,
            "hints": [
              "分子次数更高，先做多项式除法。",
              "先减去 $2x^2(x^2+1)$，余下 $-x^2+3$，再除一次。"
            ],
            "steps": [
              "$-x^2+3=-(x^2+1)+4$。",
              "因此原分式为 $2x^2-1+\\frac4{x^2+1}$。",
              "逐项积分得 $\\frac23x^3-x+4\\arctan x+C$。"
            ],
            "trap": "余数要算到次数低于分母为止，最后的常数余数是 $4$。"
          },
          {
            "level": 5,
            "prompt": "第 18 题，在 $x>0$ 时求 $\\int\\frac{dx}{x^4(1+x^2)}$。",
            "opts": [
              "$-\\frac1{3x^3}-\\frac1x+\\arctan x+C$",
              "$-\\frac1{3x^3}+\\frac1x-\\arctan x+C$",
              "$-\\frac1{3x^3}+\\frac1x+\\arctan x+C$",
              "$\\frac1{3x^3}-\\frac1x+\\arctan x+C$"
            ],
            "correct": 2,
            "hints": [
              "把分子 $1$ 改写成 $(1+x^2)-x^2$，先降低分母里 $x$ 的次数。",
              "$\\frac1{x^4(1+x^2)}=\\frac1{x^4}-\\frac1{x^2(1+x^2)}$，对第二项再拆一次。"
            ],
            "steps": [
              "第二项中 $\\frac1{x^2(1+x^2)}=\\frac1{x^2}-\\frac1{1+x^2}$。",
              "原式化为 $\\int(x^{-4}-x^{-2}+\\frac1{1+x^2})\\,dx$。",
              "原积分为 $-\\frac1{3x^3}+\\frac1x+\\arctan x+C$。"
            ],
            "trap": "第二次拆项前有整体负号，末项应取正号。"
          }
        ]
      },
      {
        "id": "sub",
        "title": "凑微分法",
        "intro": "先圈出括号、根号或指数里的式子，再看外面是否恰好有它的导数。差一个常数倍也能换元。",
        "formula": "\\int f(g(x))g'(x)\\,dx=F(g(x))+C,\\quad F'=f",
        "note": "写出 $du$ 后再动积分号，尤其要看清负号和常数倍。",
        "qs": [
          {
            "level": 1,
            "prompt": "求 $\\int 2x\\cos(x^2)\\,dx$。",
            "opts": [
              "$2x\\sin(x^2)+C$",
              "$-\\sin(x^2)+C$",
              "$\\frac12\\sin(x^2)+C$",
              "$\\sin(x^2)+C$"
            ],
            "correct": 3,
            "hints": [
              "看余弦里面的函数。",
              "令 $u=x^2$，就有 $du=2x\\,dx$。"
            ],
            "steps": [
              "换元后得到 $\\int\\cos u\\,du=\\sin u+C$。",
              "代回得 $\\sin(x^2)+C$。"
            ],
            "trap": "外面的 $2x$ 已经并入微分，无需保留。"
          },
          {
            "level": 2,
            "prompt": "在 $x\\ne\\frac12$ 的任一连续区间上，求 $\\int\\frac{dx}{1-2x}$。",
            "opts": [
              "$\\ln|1-2x|+C$",
              "$-\\frac12\\ln|1-2x|+C$",
              "$\\frac12\\ln|1-2x|+C$",
              "$-2\\ln|1-2x|+C$"
            ],
            "correct": 1,
            "hints": [
              "分母是一次式，把它作为新变量。",
              "若 $u=1-2x$，则 $du=-2\\,dx$，所以 $dx=-\\frac12du$。"
            ],
            "steps": [
              "令 $u=1-2x$，原积分为 $-\\frac12\\int\\frac{du}{u}$。",
              "积分得 $-\\frac12\\ln|u|+C$。",
              "代回得 $-\\frac12\\ln|1-2x|+C$。"
            ],
            "trap": "换元时要除以分母的导数 $-2$，同时保留绝对值。"
          },
          {
            "level": 3,
            "prompt": "在 $x>0$ 时，求 $\\int\\frac{e^{1/x}}{x^2}\\,dx$。",
            "opts": [
              "$e^{1/x}+C$",
              "$\\frac{e^{1/x}}{x}+C$",
              "$-e^{1/x}+C$",
              "$-x^2e^{1/x}+C$"
            ],
            "correct": 2,
            "hints": [
              "试试让指数整体变成 $u$。",
              "$d(1/x)=-\\frac1{x^2}dx$，与题中只差一个负号。"
            ],
            "steps": [
              "令 $u=1/x$，可知 $\\frac{dx}{x^2}=-du$。",
              "于是原积分为 $-\\int e^u\\,du=-e^u+C$。",
              "代回得 $-e^{1/x}+C$。"
            ],
            "trap": "$1/x$ 的导数为负，漏掉负号会使答案求导后刚好相反。"
          },
          {
            "level": 4,
            "prompt": "在 $t>0$ 时，求 $\\int\\frac{\\sin\\sqrt t}{\\sqrt t}\\,dt$。",
            "opts": [
              "$-2\\cos\\sqrt t+C$",
              "$-\\cos\\sqrt t+C$",
              "$2\\cos\\sqrt t+C$",
              "$-\\frac12\\cos\\sqrt t+C$"
            ],
            "correct": 0,
            "hints": [
              "让根号消失，令 $u=\\sqrt t$。",
              "$t=u^2$，因此 $dt=2u\\,du$。"
            ],
            "steps": [
              "代入得 $\\int\\frac{\\sin u}{u}\\cdot 2u\\,du=2\\int\\sin u\\,du$。",
              "积分得到 $-2\\cos u+C$，所以答案为 $-2\\cos\\sqrt t+C$。"
            ],
            "trap": "分母约去 $u$ 后，微分中的系数 $2$ 仍要保留。"
          },
          {
            "level": 5,
            "prompt": "在 $x>0$ 时，求 $\\int\\frac{\\ln x}{x[1+(\\ln x)^4]}\\,dx$。",
            "opts": [
              "$\\arctan(\\ln x)+C$",
              "$\\frac14\\ln(1+(\\ln x)^4)+C$",
              "$\\arctan((\\ln x)^2)+C$",
              "$\\frac12\\arctan((\\ln x)^2)+C$"
            ],
            "correct": 3,
            "hints": [
              "$dx/x$ 可以凑出对数的微分，再留意分子还有一个对数。",
              "令 $u=(\\ln x)^2$，分母的四次幂就成了 $u^2$。"
            ],
            "steps": [
              "取 $u=(\\ln x)^2$，则 $du=\\frac{2\\ln x}{x}dx$。",
              "原积分化为 $\\frac12\\int\\frac{du}{1+u^2}=\\frac12\\arctan u+C$。",
              "代回得 $\\frac12\\arctan((\\ln x)^2)+C$。"
            ],
            "trap": "分子里只有一重 $\\ln x$，不能直接凑成四次幂的微分。"
          }
        ]
      }
    ]
  },
  {
    "id": "adv",
    "title": "积分进阶",
    "lessons": [
      {
        "id": "trigsub",
        "title": "三角换元与回代",
        "intro": "根号里的平方和或平方差能用三角恒等式化简。换元时先定角的范围，最后用直角三角形把三角比换回去。",
        "formula": "x=a\\sin\\theta\\ \\Longrightarrow\\ \\sqrt{a^2-x^2}=a\\cos\\theta",
        "note": "上式要求 $a>0$ 且 $-\\frac\\pi2\\le\\theta\\le\\frac\\pi2$，这样 $\\cos\\theta$ 才非负。",
        "qs": [
          {
            "level": 1,
            "prompt": "为化简 $\\sqrt{9-x^2}$，在 $|x|<3$ 时选哪个代换能让根式直接变成 $3\\cos\\theta$？取 $|\\theta|<\\frac\\pi2$。",
            "opts": [
              "$x=3\\sin\\theta$",
              "$x=3\\tan\\theta$",
              "$x=\\sin\\theta$",
              "$x=3\\sec\\theta$"
            ],
            "correct": 0,
            "hints": [
              "观察常数 $9$ 等于哪个数的平方。",
              "利用 $1-\\sin^2\\theta=\\cos^2\\theta$。"
            ],
            "steps": [
              "设 $x=3\\sin\\theta$，根号内变为 $9(1-\\sin^2\\theta)$。",
              "开根号得到 $3|\\cos\\theta|$。给定范围内余弦为正，所以是 $3\\cos\\theta$。"
            ],
            "trap": "用正切代换通常对应平方和，这里是平方差。"
          },
          {
            "level": 2,
            "prompt": "设 $x=4\\tan\\theta$，$0<\\theta<\\frac\\pi2$。用直角三角形回代，$\\sin\\theta$ 等于什么？",
            "opts": [
              "$\\frac{x}{4}$",
              "$\\frac4{\\sqrt{x^2+16}}$",
              "$\\frac{x}{\\sqrt{x^2+16}}$",
              "$\\frac{x}{x^2+16}$"
            ],
            "correct": 2,
            "hints": [
              "把正切写成对边长度与邻边长度的比。",
              "取对边为 $x$，邻边为 $4$，斜边由勾股定理求出。"
            ],
            "steps": [
              "由 $\\tan\\theta=x/4$ 可画出两直角边分别为 $x$ 和 $4$ 的三角形。",
              "斜边为 $\\sqrt{x^2+16}$，所以 $\\sin\\theta=\\frac{x}{\\sqrt{x^2+16}}$。"
            ],
            "trap": "正弦用对边除以斜边，分母不能沿用正切的邻边。"
          },
          {
            "level": 3,
            "prompt": "在 $|x|<2$ 时，求 $\\int\\frac{dx}{\\sqrt{4-x^2}}$。",
            "opts": [
              "$2\\arcsin\\frac{x}{2}+C$",
              "$\\arcsin\\frac{x}{2}+C$",
              "$\\frac12\\arcsin\\frac{x}{2}+C$",
              "$\\arctan\\frac{x}{2}+C$"
            ],
            "correct": 1,
            "hints": [
              "用正弦代换消去根号。",
              "令 $x=2\\sin\\theta$，取 $|\\theta|<\\frac\\pi2$。"
            ],
            "steps": [
              "有 $dx=2\\cos\\theta\\,d\\theta$，且 $\\sqrt{4-x^2}=2\\cos\\theta$。",
              "相消后得 $\\int d\\theta=\\theta+C$。",
              "由 $\\sin\\theta=x/2$ 得结果 $\\arcsin\\frac{x}{2}+C$。"
            ],
            "trap": "微分和根号里都有因子 $2$，相消后外面没有系数。"
          },
          {
            "level": 4,
            "prompt": "在 $x>0$ 时，求 $\\int\\frac{dx}{(x^2+9)^{3/2}}$。",
            "opts": [
              "$\\frac{x}{3\\sqrt{x^2+9}}+C$",
              "$\\frac{1}{9\\sqrt{x^2+9}}+C$",
              "$\\frac{3x}{\\sqrt{x^2+9}}+C$",
              "$\\frac{x}{9\\sqrt{x^2+9}}+C$"
            ],
            "correct": 3,
            "hints": [
              "平方和对应 $1+\\tan^2\\theta=\\sec^2\\theta$。",
              "取 $x=3\\tan\\theta$，此时 $dx=3\\sec^2\\theta\\,d\\theta$。"
            ],
            "steps": [
              "令 $0<\\theta<\\frac\\pi2$，分母为 $(9\\sec^2\\theta)^{3/2}=27\\sec^3\\theta$。",
              "相除得 $\\frac19\\int\\cos\\theta\\,d\\theta=\\frac19\\sin\\theta+C$。",
              "三角形的对边为 $x$，邻边为 $3$，斜边为 $\\sqrt{x^2+9}$，所以答案为 $\\frac{x}{9\\sqrt{x^2+9}}+C$。"
            ],
            "trap": "$9^{3/2}=27$，别把根式外的三次幂漏掉。"
          },
          {
            "level": 5,
            "prompt": "在 $0<x<3$ 时，求 $\\int\\sqrt{9-x^2}\\,dx$。",
            "opts": [
              "$\\frac x2\\sqrt{9-x^2}+\\frac32\\arcsin\\frac x3+C$",
              "$\\frac x2\\sqrt{9-x^2}-\\frac92\\arcsin\\frac x3+C$",
              "$\\frac x2\\sqrt{9-x^2}+\\frac92\\arcsin\\frac x3+C$",
              "$x\\sqrt{9-x^2}+9\\arcsin\\frac x3+C$"
            ],
            "correct": 2,
            "hints": [
              "令 $x=3\\sin\\theta$，根号与微分各提供一个余弦。",
              "用 $\\cos^2\\theta=(1+\\cos 2\\theta)/2$ 降幂，回代时将 $\\sin2\\theta$ 拆开。"
            ],
            "steps": [
              "取 $0<\\theta<\\frac\\pi2$，原积分化为 $9\\int\\cos^2\\theta\\,d\\theta$。",
              "降幂后积分得 $\\frac92(\\theta+\\sin\\theta\\cos\\theta)+C$。",
              "直角三角形的对边为 $x$，斜边为 $3$，故 $\\cos\\theta=\\frac{\\sqrt{9-x^2}}3$。",
              "代回得 $\\frac{x}{2}\\sqrt{9-x^2}+\\frac92\\arcsin\\frac{x}{3}+C$。"
            ],
            "trap": "降幂会产生一个 $\\frac12$，对 $\\cos2\\theta$ 积分还要再除以 $2$。"
          }
        ]
      },
      {
        "id": "parts",
        "title": "分部积分",
        "intro": "把乘积里求导后会变简单的一项当作 $u$，把容易找原函数的一项连同微分一起当作 $dv$。",
        "formula": "\\int u\\,dv=uv-\\int v\\,du",
        "note": "选完先看一眼新的积分。若多项式次数降了，或对数消失了，通常说明方向合适。",
        "qs": [
          {
            "level": 1,
            "prompt": "计算 $\\int xe^x\\,dx$，取 $u=x$、$dv=e^x\\,dx$。分部一次后得到哪一式？",
            "opts": [
              "$xe^x+\\int e^x\\,dx$",
              "$xe^x-\\int e^x\\,dx$",
              "$e^x-\\int xe^x\\,dx$",
              "$xe^x-\\int xe^x\\,dx$"
            ],
            "correct": 1,
            "hints": [
              "先分别求 $du$ 和 $v$。",
              "$du=dx$，可取 $v=e^x$。"
            ],
            "steps": [
              "把 $u=x$、$v=e^x$ 代入公式，得到 $xe^x-\\int e^x\\,dx$。",
              "再算一步就是 $(x-1)e^x+C$。"
            ],
            "trap": "新的积分里放 $v\\,du$，原来的 $x$ 求导后已经变成 $1$。"
          },
          {
            "level": 2,
            "prompt": "在 $x>0$ 时，求 $\\int\\ln x\\,dx$。",
            "opts": [
              "$\\frac1x+C$",
              "$x\\ln x+C$",
              "$x\\ln x+x+C$",
              "$x\\ln x-x+C$"
            ],
            "correct": 3,
            "hints": [
              "把单独的对数看成 $\\ln x$ 与 $1$ 的乘积。",
              "令 $u=\\ln x$，$dv=dx$，则 $v=x$。"
            ],
            "steps": [
              "因为 $du=\\frac1x\\,dx$，原积分化为 $x\\ln x-\\int x\\cdot\\frac1x\\,dx$。",
              "约分得到 $x\\ln x-\\int1\\,dx=x\\ln x-x+C$。"
            ],
            "trap": "给 $x\\ln x$ 求导会多出一个 $1$，所以要再减去 $x$。"
          },
          {
            "level": 3,
            "prompt": "求 $\\int x\\sin x\\,dx$。",
            "opts": [
              "$-x\\cos x+\\sin x+C$",
              "$x\\cos x-\\sin x+C$",
              "$-x\\cos x-\\sin x+C$",
              "$x\\sin x+\\cos x+C$"
            ],
            "correct": 0,
            "hints": [
              "让 $x$ 去求导，$\\sin x$ 去积分。",
              "$\\sin x$ 的一个原函数是 $-\\cos x$。"
            ],
            "steps": [
              "取 $u=x$、$dv=\\sin x\\,dx$，于是 $du=dx$、$v=-\\cos x$。",
              "原式化为 $-x\\cos x+\\int\\cos x\\,dx$。",
              "得到 $-x\\cos x+\\sin x+C$。"
            ],
            "trap": "公式中的减号碰到 $v$ 自带的负号，第二项应当相加。"
          },
          {
            "level": 4,
            "prompt": "求 $\\int x^2\\cos x\\,dx$。",
            "opts": [
              "$x^2\\sin x-2x\\cos x+2\\sin x+C$",
              "$x^2\\sin x+2x\\cos x+2\\sin x+C$",
              "$x^2\\sin x+2x\\cos x-2\\sin x+C$",
              "$x^2\\sin x+x\\cos x-\\sin x+C$"
            ],
            "correct": 2,
            "hints": [
              "让 $x^2$ 连续求导两次，逐步降低次数。",
              "第一次分部得到 $x^2\\sin x-2\\int x\\sin x\\,dx$。"
            ],
            "steps": [
              "取 $u=x^2$、$dv=\\cos x\\,dx$，得到 $x^2\\sin x-2\\int x\\sin x\\,dx$。",
              "第二次分部得 $\\int x\\sin x\\,dx=-x\\cos x+\\sin x+C$。",
              "代回并展开括号，得到 $x^2\\sin x+2x\\cos x-2\\sin x+C$。"
            ],
            "trap": "第一次留下的 $-2$ 要乘进第二次分部得到的整个括号。"
          },
          {
            "level": 5,
            "prompt": "在 $x>0$ 时，求 $\\int x(\\ln x)^2\\,dx$。",
            "opts": [
              "$\\frac{x^2}{2}[(\\ln x)^2-\\ln x]+C$",
              "$\\frac{x^2}{2}[(\\ln x)^2-\\ln x+\\frac12]+C$",
              "$\\frac{x^2}{2}[(\\ln x)^2-2\\ln x+2]+C$",
              "$\\frac{x^2}{2}[(\\ln x)^2+\\ln x-\\frac12]+C$"
            ],
            "correct": 1,
            "hints": [
              "让对数的幂次逐次降低，把 $x\\,dx$ 交给积分。",
              "$d[(\\ln x)^2]=\\frac{2\\ln x}{x}dx$，与 $\\frac{x^2}{2}$ 相乘只剩 $x\\ln x\\,dx$。"
            ],
            "steps": [
              "第一次分部得 $\\frac{x^2}{2}(\\ln x)^2-\\int x\\ln x\\,dx$。",
              "再分部得 $\\int x\\ln x\\,dx=\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+C$。",
              "代回整理得 $\\frac{x^2}{2}[(\\ln x)^2-\\ln x+\\frac12]+C$。"
            ],
            "trap": "第二次分部还要对 $x/2$ 积分，最后的 $x^2/4$ 不能并入常数。"
          }
        ]
      },
      {
        "id": "cycle",
        "title": "循环分部积分",
        "intro": "连续两次分部后，原来的积分有时会再次出现。把它先记成一个未知数，再用移项求解。",
        "formula": "I=A-kI\\ \\Longrightarrow\\ I=\\frac{A}{1+k}\\quad(k\\ne-1)",
        "note": "推导中先选取一组原函数，最后统一补 $C$。第二次分部沿用同一方向，避免原路返回。",
        "qs": [
          {
            "level": 1,
            "prompt": "设 $I=\\int e^x\\cos x\\,dx$，已得 $I=e^x(\\cos x+\\sin x)-I$。补上常数后，$I$ 是什么？",
            "opts": [
              "$e^x(\\cos x+\\sin x)+C$",
              "$\\frac{e^x}2(\\cos x-\\sin x)+C$",
              "$\\frac{e^x}2(\\cos x+\\sin x)+C$",
              "$2e^x(\\cos x+\\sin x)+C$"
            ],
            "correct": 2,
            "hints": [
              "把右侧的 $-I$ 移到左边。",
              "左边变成 $2I$，右边的整个式子都要除以 $2$。"
            ],
            "steps": [
              "移项得 $2I=e^x(\\cos x+\\sin x)$。",
              "两边除以 $2$，再补上常数得 $I=\\frac{e^x}2(\\cos x+\\sin x)+C$。"
            ],
            "trap": "看到原积分再次出现时别停在移项前，容易把答案放大一倍。"
          },
          {
            "level": 2,
            "prompt": "求 $\\int e^x\\sin x\\,dx$。",
            "opts": [
              "$\\frac{e^x}2(\\sin x-\\cos x)+C$",
              "$\\frac{e^x}2(\\sin x+\\cos x)+C$",
              "$e^x(\\sin x-\\cos x)+C$",
              "$\\frac{e^x}2(\\cos x-\\sin x)+C$"
            ],
            "correct": 0,
            "hints": [
              "两次都让三角函数求导，指数函数积分。",
              "令 $I=\\int e^x\\sin x\\,dx$，$J=\\int e^x\\cos x\\,dx$，先写出 $I=e^x\\sin x-J$。"
            ],
            "steps": [
              "分部得到 $I=e^x\\sin x-J$。",
              "对 $J$ 同样分部，得 $J=e^x\\cos x+I$。",
              "代入得 $2I=e^x(\\sin x-\\cos x)$，故 $I=\\frac{e^x}2(\\sin x-\\cos x)+C$。"
            ],
            "trap": "代入 $J$ 时，前面的负号要作用到 $J$ 的全部两项。"
          },
          {
            "level": 3,
            "prompt": "在 $x>0$ 时，求 $\\int\\cos(\\ln x)\\,dx$。",
            "opts": [
              "$x\\sin(\\ln x)+C$",
              "$\\frac x2[\\cos(\\ln x)-\\sin(\\ln x)]+C$",
              "$x[\\cos(\\ln x)+\\sin(\\ln x)]+C$",
              "$\\frac x2[\\cos(\\ln x)+\\sin(\\ln x)]+C$"
            ],
            "correct": 3,
            "hints": [
              "让 $\\cos(\\ln x)$ 求导，把 $dx$ 积成 $x$。",
              "第一次分部后得到 $I=x\\cos(\\ln x)+\\int\\sin(\\ln x)\\,dx$。"
            ],
            "steps": [
              "记原积分为 $I$。因 $d[\\cos(\\ln x)]=-\\frac{\\sin(\\ln x)}x\\,dx$，故 $I=x\\cos(\\ln x)+\\int\\sin(\\ln x)\\,dx$。",
              "对余下积分再分部，得 $\\int\\sin(\\ln x)\\,dx=x\\sin(\\ln x)-I$。",
              "代回得 $2I=x[\\cos(\\ln x)+\\sin(\\ln x)]$。",
              "所以 $I=\\frac x2[\\cos(\\ln x)+\\sin(\\ln x)]+C$。"
            ],
            "trap": "第一次分部时，余弦求导的负号与公式中的减号抵消。最后还要除以 $2$。"
          },
          {
            "level": 4,
            "prompt": "求 $\\int e^{2x}\\cos x\\,dx$。",
            "opts": [
              "$\\frac{e^{2x}}5(\\cos x+2\\sin x)+C$",
              "$\\frac{e^{2x}}5(2\\cos x+\\sin x)+C$",
              "$\\frac{e^{2x}}5(2\\cos x-\\sin x)+C$",
              "$\\frac{e^{2x}}2(2\\cos x+\\sin x)+C$"
            ],
            "correct": 1,
            "hints": [
              "每次对 $e^{2x}$ 积分都会多出因子 $\\frac12$。",
              "令 $J=\\int e^{2x}\\sin x\\,dx$，则 $I=\\frac12 e^{2x}\\cos x+\\frac12J$。"
            ],
            "steps": [
              "两次分部得 $I=\\frac12 e^{2x}\\cos x+\\frac12J$，$J=\\frac12 e^{2x}\\sin x-\\frac12 I$。",
              "代入得 $I=\\frac12 e^{2x}\\cos x+\\frac14 e^{2x}\\sin x-\\frac14I$。",
              "移项乘以 $\\frac45$，得 $I=\\frac{e^{2x}}5(2\\cos x+\\sin x)+C$。"
            ],
            "trap": "两次产生的 $\\frac12$ 应连乘，故回到原积分时系数为 $-\\frac14$。"
          },
          {
            "level": 5,
            "prompt": "在 $x>0$ 时，求 $\\int x\\cos(2\\ln x)\\,dx$。",
            "opts": [
              "$\\frac{x^2}{4}[\\cos(2\\ln x)+\\sin(2\\ln x)]+C$",
              "$\\frac{x^2}{2}[\\cos(2\\ln x)+\\sin(2\\ln x)]+C$",
              "$\\frac{x^2}{4}[\\cos(2\\ln x)-\\sin(2\\ln x)]+C$",
              "$\\frac{x^2}{5}[2\\cos(2\\ln x)+\\sin(2\\ln x)]+C$"
            ],
            "correct": 0,
            "hints": [
              "把 $x\\,dx$ 积成 $\\frac{x^2}{2}$，观察它与内层导数的乘积。",
              "写 $w=2\\ln x$，则 $\\frac{x^2}{2}\\cdot w'=x$，再次出现同样的权重。"
            ],
            "steps": [
              "记 $I=\\int x\\cos w\\,dx$、$J=\\int x\\sin w\\,dx$，其中 $w=2\\ln x$。",
              "依次分部得 $I=\\frac{x^2}{2}\\cos w+J$，$J=\\frac{x^2}{2}\\sin w-I$。",
              "所以 $2I=\\frac{x^2}{2}(\\cos w+\\sin w)$。",
              "得 $I=\\frac{x^2}{4}[\\cos(2\\ln x)+\\sin(2\\ln x)]+C$。"
            ],
            "trap": "第一次出现的 $\\frac12$ 来自 $x$ 的积分，第二个 $\\frac12$ 来自移项，两者都要算。"
          }
        ]
      }
    ]
  },
  {
    "id": "special",
    "title": "特殊类型积分",
    "lessons": [
      {
        "id": "rational",
        "title": "有理函数与部分分式",
        "intro": "有理分式先看能否直接拆项，再把分母分解成因式。每个因式的次数决定了对应分子的形式。",
        "formula": "\\frac{Ax+B}{(x-a)^2}=\\frac A{x-a}+\\frac{Aa+B}{(x-a)^2}",
        "note": "一次因式重复几次，就从一次到对应幂次逐项列全。不可约的二次因式上方通常要设一次式。",
        "qs": [
          {
            "level": 1,
            "prompt": "把 $\\frac1{x^2-1}$ 拆成部分分式，哪一项正确？设 $x>1$。",
            "opts": [
              "$\\frac1{x-1}-\\frac1{x+1}$",
              "$\\frac12(\\frac1{x-1}+\\frac1{x+1})$",
              "$\\frac12(\\frac1{x+1}-\\frac1{x-1})$",
              "$\\frac12(\\frac1{x-1}-\\frac1{x+1})$"
            ],
            "correct": 3,
            "hints": [
              "先写成 $(x-1)(x+1)$。",
              "把 $\\frac1{x-1}-\\frac1{x+1}$ 通分，看分子还多了多少。"
            ],
            "steps": [
              "通分得 $\\frac{(x+1)-(x-1)}{x^2-1}=\\frac2{x^2-1}$。",
              "除以 $2$ 得 $\\frac1{x^2-1}=\\frac12(\\frac1{x-1}-\\frac1{x+1})$。"
            ],
            "trap": "两个分母相差 $2$，拆开后还需补因子 $\\frac12$。"
          },
          {
            "level": 2,
            "prompt": "在 $x>0$ 时，求 $\\int\\frac{3x+5}{(x+1)(x+2)}\\,dx$。",
            "opts": [
              "$\\ln(x+1)+2\\ln(x+2)+C$",
              "$3\\ln(x+1)+5\\ln(x+2)+C$",
              "$2\\ln(x+1)+\\ln(x+2)+C$",
              "$2\\ln(x+1)-\\ln(x+2)+C$"
            ],
            "correct": 2,
            "hints": [
              "设分式为 $\\frac A{x+1}+\\frac B{x+2}$。",
              "通分得到多项式恒等式 $3x+5=A(x+2)+B(x+1)$。"
            ],
            "steps": [
              "在恒等式中代 $x=-1$ 得 $A=2$，代 $x=-2$ 得 $B=1$。",
              "所以原积分为 $\\int(\\frac2{x+1}+\\frac1{x+2})\\,dx$。",
              "结果为 $2\\ln(x+1)+\\ln(x+2)+C$。"
            ],
            "trap": "代入零点时用约去分母后的恒等式。$A$ 乘的是另一个因式 $x+2$。"
          },
          {
            "level": 3,
            "prompt": "在 $x>1$ 时，求 $\\int\\frac{x}{(x-1)(x^2+1)}\\,dx$。",
            "opts": [
              "$\\frac12\\ln(x-1)-\\frac14\\ln(x^2+1)+\\frac12\\arctan x+C$",
              "$\\frac12\\ln(x-1)-\\frac12\\ln(x^2+1)+\\frac12\\arctan x+C$",
              "$\\frac12\\ln(x-1)-\\frac14\\ln(x^2+1)-\\frac12\\arctan x+C$",
              "$\\frac12\\ln(x-1)+\\frac14\\ln(x^2+1)+\\frac12\\arctan x+C$"
            ],
            "correct": 0,
            "hints": [
              "分母有不可约的二次因式，给它配一个一次分子。",
              "设 $\\frac A{x-1}+\\frac{Bx+D}{x^2+1}$，通分后先代 $x=1$。"
            ],
            "steps": [
              "由 $x=A(x^2+1)+(Bx+D)(x-1)$ 得 $A=\\frac12$，比较二次项和常数项得 $B=-\\frac12$、$D=\\frac12$。",
              "原分式为 $\\frac1{2(x-1)}-\\frac{x}{2(x^2+1)}+\\frac1{2(x^2+1)}$。",
              "逐项积分得 $\\frac12\\ln(x-1)-\\frac14\\ln(x^2+1)+\\frac12\\arctan x+C$。"
            ],
            "trap": "中间一项的分母求导后是 $2x$，积分时还要再除以 $2$。"
          },
          {
            "level": 4,
            "prompt": "在 $x>1$ 时，求 $\\int\\frac{x-3}{(x-1)^2(x+1)}\\,dx$。",
            "opts": [
              "$\\ln\\frac{x-1}{x+1}-\\frac1{x-1}+C$",
              "$\\ln\\frac{x-1}{x+1}+\\frac1{x-1}+C$",
              "$\\ln\\frac{x+1}{x-1}+\\frac1{x-1}+C$",
              "$\\ln(x^2-1)+\\frac1{x-1}+C$"
            ],
            "correct": 1,
            "hints": [
              "重因式 $(x-1)^2$ 要对应两项。",
              "列出 $\\frac{A}{x-1}+\\frac{B}{(x-1)^2}+\\frac{D}{x+1}$，先代两个零点。"
            ],
            "steps": [
              "通分后 $x-3=A(x-1)(x+1)+B(x+1)+D(x-1)^2$。",
              "代 $x=1,-1$ 得 $B=-1$、$D=-1$，再比较二次项得 $A=1$。",
              "对 $-\\frac1{(x-1)^2}$ 积分得 $\\frac1{x-1}$，另外两项给出对数之差。",
              "结果为 $\\ln\\frac{x-1}{x+1}+\\frac1{x-1}+C$。"
            ],
            "trap": "若漏写 $\\frac{A}{x-1}$，就无法满足通分后的多项式恒等式。"
          },
          {
            "level": 5,
            "prompt": "第 51 题，在 $x>0$ 时求 $\\int\\frac{dx}{x^8(1+x^2)}$。",
            "opts": [
              "$-\\frac1{7x^7}+\\frac1{5x^5}-\\frac1{3x^3}+\\frac1x-\\arctan x+C$",
              "$-\\frac1{7x^7}-\\frac1{5x^5}-\\frac1{3x^3}-\\frac1x+\\arctan x+C$",
              "$-\\frac1{7x^7}+\\frac1{5x^5}+\\frac1{3x^3}-\\frac1x+\\arctan x+C$",
              "$-\\frac1{7x^7}+\\frac1{5x^5}-\\frac1{3x^3}+\\frac1x+\\arctan x+C$"
            ],
            "correct": 3,
            "hints": [
              "沿用第 18 题的降幂拆法，每拆一次，分母中 $x$ 的次数减少 $2$。",
              "记 $R_n=\\frac1{x^n(1+x^2)}$，利用 $R_n=x^{-n}-R_{n-2}$。"
            ],
            "steps": [
              "用 $1=(1+x^2)-x^2$ 拆两次得 $R_8=x^{-8}-x^{-6}+R_4$。",
              "再拆得 $R_4=x^{-4}-x^{-2}+\\frac1{1+x^2}$。",
              "前四项积分得到 $-\\frac1{7x^7}+\\frac1{5x^5}-\\frac1{3x^3}+\\frac1x$。",
              "加上最后一项的积分，得 $-\\frac1{7x^7}+\\frac1{5x^5}-\\frac1{3x^3}+\\frac1x+\\arctan x+C$。"
            ],
            "trap": "每次递推都要换符号，共拆四次，最后的反正切取正号。"
          }
        ]
      },
      {
        "id": "square",
        "title": "凑分母导数与配方",
        "intro": "一次式除以二次式时，先把分子写成分母导数的倍数加常数。前一项给出对数，余项再配方。",
        "formula": "\\frac{Aq'(x)+B}{q(x)}=A\\frac{q'(x)}{q(x)}+\\frac{B}{q(x)}",
        "note": "先比较一次项确定 $A$，再比较常数项求 $B$。分母配成平方和时，留心反正切的内外系数。",
        "qs": [
          {
            "level": 1,
            "prompt": "将 $x^2+6x+13$ 配方，正确结果是哪一个？",
            "opts": [
              "$(x+3)^2+13$",
              "$(x+3)^2+4$",
              "$(x+6)^2+4$",
              "$(x-3)^2+4$"
            ],
            "correct": 1,
            "hints": [
              "平方里的常数取一次项系数的一半。",
              "先展开 $(x+3)^2$，比较常数项。"
            ],
            "steps": [
              "$(x+3)^2=x^2+6x+9$。",
              "还差 $13-9=4$，所以 $x^2+6x+13=(x+3)^2+4$。"
            ],
            "trap": "配平方时已经补进 $9$，不能把原常数 $13$ 照搬过来。"
          },
          {
            "level": 2,
            "prompt": "求 $\\int\\frac{x+1}{x^2+2x+5}\\,dx$。",
            "opts": [
              "$\\ln(x^2+2x+5)+C$",
              "$2\\ln(x^2+2x+5)+C$",
              "$\\frac12\\arctan\\frac{x+1}{2}+C$",
              "$\\frac12\\ln(x^2+2x+5)+C$"
            ],
            "correct": 3,
            "hints": [
              "先求分母的导数。",
              "$2x+2$ 正好是分子的两倍。"
            ],
            "steps": [
              "令 $u=x^2+2x+5$，则 $(x+1)dx=\\frac12du$。",
              "原积分为 $\\frac12\\ln|u|+C$。",
              "由 $u=(x+1)^2+4>0$，得 $\\frac12\\ln(x^2+2x+5)+C$。"
            ],
            "trap": "分子比分母的导数少一个因子 $2$，所以对数前要乘 $\\frac12$。"
          },
          {
            "level": 3,
            "prompt": "求 $\\int\\frac{dx}{x^2-4x+13}$。",
            "opts": [
              "$\\frac13\\arctan\\frac{x-2}{3}+C$",
              "$\\arctan\\frac{x-2}{3}+C$",
              "$\\frac19\\arctan\\frac{x-2}{3}+C$",
              "$\\frac13\\arctan\\frac{x+2}{3}+C$"
            ],
            "correct": 0,
            "hints": [
              "分子是常数，先把分母配成平方和。",
              "$x^2-4x+13=(x-2)^2+9$，令 $u=(x-2)/3$。"
            ],
            "steps": [
              "由 $x=3u+2$ 得 $dx=3\\,du$，分母为 $9(1+u^2)$。",
              "约分后得到 $\\frac13\\int\\frac{du}{1+u^2}$。",
              "因此结果为 $\\frac13\\arctan\\frac{x-2}{3}+C$。"
            ],
            "trap": "分母提取的 $9$ 还要和微分带来的 $3$ 约分。"
          },
          {
            "level": 4,
            "prompt": "求 $\\int\\frac{3x+5}{x^2+2x+5}\\,dx$。",
            "opts": [
              "$\\frac32\\ln(x^2+2x+5)+2\\arctan\\frac{x+1}{2}+C$",
              "$3\\ln(x^2+2x+5)+\\arctan\\frac{x+1}{2}+C$",
              "$\\frac32\\ln(x^2+2x+5)+\\arctan\\frac{x+1}{2}+C$",
              "$\\frac32\\ln(x^2+2x+5)+\\frac12\\arctan\\frac{x+1}{2}+C$"
            ],
            "correct": 2,
            "hints": [
              "分母的导数是 $2x+2$，先把分子拆成它的倍数与常数的和。",
              "设 $3x+5=A(2x+2)+B$，比较一次项与常数项。"
            ],
            "steps": [
              "先写 $3x+5=A(2x+2)+B$。由 $2A=3$、$2A+B=5$ 得 $A=\\frac32$、$B=2$。",
              "记 $q=x^2+2x+5=(x+1)^2+4>0$。第一项为 $\\frac32\\int\\frac{q'}q\\,dx=\\frac32\\ln q$。",
              "第二项为 $2\\int\\frac{dx}{(x+1)^2+4}=2\\cdot\\frac12\\arctan\\frac{x+1}{2}$。",
              "合并得 $\\frac32\\ln(x^2+2x+5)+\\arctan\\frac{x+1}{2}+C$。"
            ],
            "trap": "余项是 $5-2A=2$。配方后它与反正切前的 $\\frac12$ 正好抵消。"
          },
          {
            "level": 5,
            "prompt": "设 $q=x^2+2x+5$，求 $\\int\\frac{dx}{q^2}$。",
            "opts": [
              "$\\frac{x+1}{4q}+\\frac18\\arctan\\frac{x+1}{2}+C$",
              "$\\frac{x+1}{8q}+\\frac1{16}\\arctan\\frac{x+1}{2}+C$",
              "$\\frac{x+1}{8q}-\\frac1{16}\\arctan\\frac{x+1}{2}+C$",
              "$\\frac{x+1}{8q}+\\frac18\\arctan\\frac{x+1}{2}+C$"
            ],
            "correct": 1,
            "hints": [
              "先配方，设 $u=x+1$。试求 $\\frac{u}{u^2+4}$ 的导数。",
              "$\\left(\\frac{u}{u^2+4}\\right)'=\\frac{4-u^2}{(u^2+4)^2}$，再加上 $\\frac1{u^2+4}$ 试试。"
            ],
            "steps": [
              "令 $u=x+1$，则 $q=u^2+4$。",
              "通分得到 $\\left(\\frac{u}{u^2+4}\\right)'+\\frac1{u^2+4}=\\frac8{(u^2+4)^2}$。",
              "两边除以 $8$ 再积分，得 $\\frac{u}{8(u^2+4)}+\\frac1{16}\\arctan\\frac u2+C$。",
              "代回得 $\\frac{x+1}{8q}+\\frac1{16}\\arctan\\frac{x+1}{2}+C$。"
            ],
            "trap": "分母有平方时，直接套反正切会少一项。通分后分子为 $8$，要整体除以 $8$。"
          }
        ]
      },
      {
        "id": "trig",
        "title": "三角函数有理式",
        "intro": "先试着把一部分正弦或余弦凑成微分。若分子分母都混着三角函数，可以用半角正切把它们变成有理式。",
        "formula": "t=\\tan\\frac{x}{2},\\quad \\sin x=\\frac{2t}{1+t^2},\\quad \\cos x=\\frac{1-t^2}{1+t^2}",
        "note": "用半角正切换元时，别漏掉 $dx=\\frac{2\\,dt}{1+t^2}$。先看有没有更短的直接换元法。",
        "qs": [
          {
            "level": 1,
            "prompt": "在 $|x|<\\frac\\pi2$ 时，求 $\\int\\tan x\\,dx$。",
            "opts": [
              "$-\\ln(\\cos x)+C$",
              "$\\ln(\\cos x)+C$",
              "$\\sec^2x+C$",
              "$-\\cos x+C$"
            ],
            "correct": 0,
            "hints": [
              "先把正切改写成正弦与余弦的商。",
              "令 $u=\\cos x$，则 $du=-\\sin x\\,dx$。"
            ],
            "steps": [
              "$\\int\\frac{\\sin x}{\\cos x}\\,dx=-\\int\\frac{du}{u}$。",
              "区间内 $\\cos x>0$，所以原积分为 $-\\ln(\\cos x)+C$。"
            ],
            "trap": "余弦的导数有负号，分子只有正弦，必须额外补负号。"
          },
          {
            "level": 2,
            "prompt": "在 $|x|<\\frac\\pi2$ 时，求 $\\int\\frac{\\cos x}{1+\\sin x}\\,dx$。",
            "opts": [
              "$\\frac1{1+\\sin x}+C$",
              "$-\\ln(1+\\sin x)+C$",
              "$\\ln(1+\\sin x)+C$",
              "$\\arctan(\\sin x)+C$"
            ],
            "correct": 2,
            "hints": [
              "看看分子的函数与分母的导数有什么关系。",
              "$d(1+\\sin x)=\\cos x\\,dx$。"
            ],
            "steps": [
              "令 $u=1+\\sin x>0$，原式化为 $\\int\\frac{du}{u}$。",
              "故结果为 $\\ln(1+\\sin x)+C$。"
            ],
            "trap": "此时分母求导恰好得到分子，不需要额外负号。"
          },
          {
            "level": 3,
            "prompt": "求 $\\int\\frac{\\cos^3 x}{1+\\sin^2x}\\,dx$。",
            "opts": [
              "$\\sin x-2\\arctan(\\sin x)+C$",
              "$-\\sin x+\\arctan(\\sin x)+C$",
              "$\\sin x+2\\arctan(\\sin x)+C$",
              "$-\\sin x+2\\arctan(\\sin x)+C$"
            ],
            "correct": 3,
            "hints": [
              "保留一个 $\\cos x$ 与 $dx$ 配成微分。",
              "令 $u=\\sin x$，则剩余的 $\\cos^2x=1-u^2$。"
            ],
            "steps": [
              "换元得 $\\int\\frac{1-u^2}{1+u^2}\\,du$。",
              "由 $1-u^2=-(1+u^2)+2$，原式为 $\\int(-1+\\frac2{1+u^2})\\,du$。",
              "代回得 $-\\sin x+2\\arctan(\\sin x)+C$。"
            ],
            "trap": "把 $1-u^2$ 改写成分母的相反数加常数时，余数是 $2$。"
          },
          {
            "level": 4,
            "prompt": "在 $|x|<\\frac\\pi2$ 时，求 $\\int\\frac{\\sin x}{1+\\sin x}\\,dx$。",
            "opts": [
              "$x-\\frac{\\cos x}{1+\\sin x}+C$",
              "$x+\\frac{\\cos x}{1+\\sin x}+C$",
              "$x+\\ln(1+\\sin x)+C$",
              "$x-\\frac1{1+\\sin x}+C$"
            ],
            "correct": 1,
            "hints": [
              "先把分子改写成 $(1+\\sin x)-1$。",
              "给 $\\frac1{1+\\sin x}$ 的分子分母同乘 $1-\\sin x$，再用 $1-\\sin^2x=\\cos^2x$。"
            ],
            "steps": [
              "原式为 $x-\\int\\frac{dx}{1+\\sin x}$。",
              "有 $\\frac1{1+\\sin x}=\\frac{1-\\sin x}{\\cos^2x}=\\sec^2x-\\sec x\\tan x$。",
              "积分得 $x-(\\tan x-\\sec x)+C$。",
              "因为 $\\sec x-\\tan x=\\frac{1-\\sin x}{\\cos x}=\\frac{\\cos x}{1+\\sin x}$，故原积分为 $x+\\frac{\\cos x}{1+\\sin x}+C$。"
            ],
            "trap": "分子是正弦，分母的导数却是余弦。直接写对数会把这两种题混淆。"
          },
          {
            "level": 5,
            "prompt": "在 $-\\pi<x<\\pi$ 时，求 $\\int\\frac{dx}{2+\\cos x}$。",
            "opts": [
              "$\\frac2{\\sqrt3}\\arctan\\left(\\frac{\\tan(x/2)}{\\sqrt3}\\right)+C$",
              "$\\frac1{\\sqrt3}\\arctan\\left(\\frac{\\tan(x/2)}{\\sqrt3}\\right)+C$",
              "$\\frac2{\\sqrt3}\\arctan\\left(\\sqrt3\\tan(x/2)\\right)+C$",
              "$2\\arctan\\left(\\frac{\\tan(x/2)}{3}\\right)+C$"
            ],
            "correct": 0,
            "hints": [
              "分子没有正弦因子，试用 $t=\\tan(x/2)$。",
              "$\\cos x=\\frac{1-t^2}{1+t^2}$，$dx=\\frac{2\\,dt}{1+t^2}$，分母通分后可以约去 $1+t^2$。"
            ],
            "steps": [
              "令 $t=\\tan(x/2)$，则 $2+\\cos x=\\frac{3+t^2}{1+t^2}$。",
              "连同微分一起代入，得到 $\\int\\frac{2\\,dt}{3+t^2}=\\frac2{\\sqrt3}\\arctan\\frac{t}{\\sqrt3}+C$。",
              "代回得 $\\frac2{\\sqrt3}\\arctan\\left(\\frac{\\tan(x/2)}{\\sqrt3}\\right)+C$。"
            ],
            "trap": "分母配成 $t^2+a^2$ 后，$a=\\sqrt3$。内外都要除以 $\\sqrt3$，且保留微分带来的 $2$。"
          }
        ]
      }
    ]
  }
]);
