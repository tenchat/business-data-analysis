// 章节清单：id 必须唯一，file 为相对于 index.html 的路径。
const units = [
  {
    id: '0',
    badge: '考前必读',
    title: '考情总览、官方提纲精解与 60 分攻略',
    file: 'unit/0-exam.html',
    icon: '🎯',
    stars: '★★★★★ 提纲+录音',
    core: true,
    desc: '融合官方复习提纲（28术语默写表 + 15道简答自测卡）与 12-04 课堂录音原声实录，配 7 章星级权重地图与 60 分大题五步模板。'
  },
  {
    id: 'lab',
    badge: '在线编程',
    title: 'Python 交互代码实验室（7 套可运行）',
    file: 'unit/lab.html',
    icon: '🐍',
    stars: '★★★★★ 浏览器真运行',
    core: true,
    desc: '内置 Pyodide (WebAssembly) Python 运行环境，无需开本地黑窗口，网页内直接运行全部 7 套考点代码、输出 Pandas 统计表与 Matplotlib/PyEcharts 图表。'
  },
  {
    id: '1',
    badge: 'Ch01 上',
    title: 'Python 概述与基础语法',
    file: 'unit/1.html',
    icon: '01',
    stars: '★★★★☆ 基础必掌握',
    core: false,
    desc: 'Python 主体框架与解释器流程、变量与运算符、四大组合数据类型对比、控制结构、推导式、深浅拷贝与成绩管理系统。'
  },
  {
    id: '2',
    badge: 'Ch01 下',
    title: '函数、文件操作、异常与数据库',
    file: 'unit/2.html',
    icon: '02',
    stars: '★★★★★ 存储必考',
    core: true,
    desc: '参数传递与作用域 LEGB、lambda 与高阶函数、open() 与 with/CSV/JSON、try-except-else-finally、DB-API 五步事务入库。'
  },
  {
    id: '3',
    badge: 'Ch02-03',
    title: '网络爬虫基础与编程',
    file: 'unit/3.html',
    icon: '03',
    stars: '★★★★★ 压轴核心',
    core: true,
    desc: 'HTTP/状态码/GET与POST/Robots、requests 请求、re/BS4/XPath 三大解析对比、Ajax 动态抓取、反爬应对与 30 分爬虫伪代码模板。'
  },
  {
    id: '4',
    badge: 'Ch04-05',
    title: 'NumPy 数值计算基础',
    file: 'unit/4.html',
    icon: '04',
    stars: '★★★★☆ 矢量化基础',
    core: false,
    desc: 'ndarray 属性与创建、布尔/花式索引、视图与副本、广播机制规则、axis=0/1 轴向统计、argsort 联动排名与线性方程组求解。'
  },
  {
    id: '5',
    badge: 'Ch06',
    title: 'Pandas 数据分析与统计检验（含第6章源码）',
    file: 'unit/5.html',
    icon: '05',
    stars: '★★★★★ 压轴核心',
    core: true,
    desc: 'Series/DataFrame 与清洗透视、时间序列、相关性/t检验/ANOVA/回归，内含第6章全部 10 个配套 Python 源码精讲。'
  },
  {
    id: '6',
    badge: 'Ch07',
    title: 'Matplotlib 可视化编程（含第11章源码）',
    file: 'unit/6.html',
    icon: '06',
    stars: '★★★★☆ 呈现关键',
    core: false,
    desc: '四层架构、中文与负号配置、13 类图表 API 与五大商务选型，内含第11章全部 17 个配套 Matplotlib 源码精讲。'
  },
  {
    id: '7',
    badge: 'Ch08+案例',
    title: 'PyEcharts、Excel 与大题模板（含第12章源码）',
    file: 'unit/7.html',
    icon: '07',
    stars: '★★★★★ 决胜大题',
    core: true,
    desc: 'PyEcharts 配置项与高级图表、Excel 数据透视表、60 分案例五步模板，内含第12章全部 7 个 PyEcharts 源码精讲。'
  },
  {
    id: 'hw1',
    badge: '作业 01',
    title: '综合实战 01 · 成绩管理系统（Python 基础）',
    file: 'unit/hw1.html',
    icon: 'W1',
    stars: '★★★★☆ 关联 U1+U2',
    core: false,
    desc: '关联 Unit 01 基础语法与 Unit 02 文件操作：student/course/score 三表持久化、增删改查、选课批录与五级分段统计。'
  },
  {
    id: 'hw2',
    badge: '作业 02',
    title: '综合实战 02 · 上市公司分红数据爬虫',
    file: 'unit/hw2.html',
    icon: 'W2',
    stars: '★★★★★ 关联 U3+U2',
    core: true,
    desc: '关联 Unit 03 网络爬虫与 Unit 02 存储：东方财富分红与基本信息双表爬取、“10转4/10派5.5”正则数值化与多选查询。'
  },
  {
    id: 'hw3',
    badge: '作业 03',
    title: '综合实战 03 · 地区 GDP 分析与线性方程组',
    file: 'unit/hw3.html',
    icon: 'W3',
    stars: '★★★★☆ 关联 U4',
    core: false,
    desc: '关联 Unit 04 NumPy：2015–2021 GDP 矩阵 argsort 联动排名、矢量化增长率写 Excel、转置直方图与线性方程组秩判定求解。'
  },
  {
    id: 'hw4',
    badge: '作业 04',
    title: '综合实战 04 · 股票交易数据分析处理',
    file: 'unit/hw4.html',
    icon: 'W4',
    stars: '★★★★★ 关联 U5',
    core: true,
    desc: '关联 Unit 05 Pandas 与第 6 章源码：Tushare/东方财富数据获取、Excel 清洗预处理、相关性/t 检验/ANOVA/回归评估。'
  },
  {
    id: 'hw5',
    badge: '作业 05',
    title: '综合实战 05 · 股票交易数据可视化',
    file: 'unit/hw5.html',
    icon: 'W5',
    stars: '★★★★☆ 关联 U6+U7',
    core: false,
    desc: '关联 Unit 06/07 与作业 04：分别使用 Matplotlib（4+图）与 PyEcharts（4+图+Tab大屏）实现要素齐全的多维股票可视化。'
  },
  {
    id: 'hw6',
    badge: '作业 06',
    title: '综合实战 06 · 短视频平台数据综合分析',
    file: 'unit/hw6.html',
    icon: 'W6',
    stars: '★★★★★ 压轴大题原型',
    core: true,
    desc: '串联全书 Unit 01–07：500+账号与10000+视频采集、描述/相关/对比/时间/词云全链路分析与网页集成，直击期末 60 分大题。'
  },
  {
    id: 'mindmap',
    badge: '全景导图',
    title: 'XMind 4 级交互知识思维导图',
    file: 'unit/mindmap.html',
    icon: '🗺️',
    stars: '★★★★★ 冲刺速记',
    core: true,
    desc: '覆盖全书 7 大模块 4 级原子考点知识树，支持左右导图/逻辑图切换、单章专注、背诵遮罩自测、关键词搜索与双指缩放。'
  },
  {
    id: 'materials',
    badge: '打印套件',
    title: '模拟卷、提纲与打印资料中心',
    file: 'unit/materials.html',
    icon: '📄',
    stars: '★★★★★ 16 份 PDF',
    core: true,
    desc: '置顶收录《官方复习提纲精解》及知识点汇总、章节练习、模拟卷 A–E 与答案册、升级版速查卡与复习计划，支持页内预览与一键下载。'
  }
];

const STORAGE_KEY = 'bda_review_progress_v1';
const sidebar = document.querySelector('#sidebar');
const nav = document.querySelector('#navList');
const welcome = document.querySelector('#welcome');
const wrap = document.querySelector('#frameWrap');
const frame = document.querySelector('#frame');
const mobile = document.querySelector('#mobileToggle');
const collapse = document.querySelector('#collapse');
const chapterGrid = document.querySelector('#chapterGrid');
const progressText = document.querySelector('#progressText');
const progressFill = document.querySelector('#progressFill');

function getReviewed() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function setReviewedMap(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {}
}

function updateProgressUI() {
  const reviewed = getReviewed();
  const doneCount = units.filter(u => reviewed[u.id]).length;
  if (progressText) progressText.textContent = `${doneCount}/${units.length}`;
  if (progressFill) progressFill.style.width = `${units.length ? Math.round((doneCount / units.length) * 100) : 0}%`;

  nav.querySelectorAll('[data-id]').forEach(btn => {
    btn.classList.toggle('reviewed', !!reviewed[btn.dataset.id]);
  });
  chapterGrid.querySelectorAll('[data-card-id]').forEach(card => {
    const isDone = !!reviewed[card.dataset.cardId];
    card.classList.toggle('reviewed', isDone);
    const status = card.querySelector('.status-tag');
    if (status) status.textContent = isDone ? '✓ 已复习' : '进入学习 →';
  });
}

function buildNav() {
  nav.innerHTML = '';

  const homeBtn = document.createElement('button');
  homeBtn.type = 'button';
  homeBtn.className = 'nav-item';
  homeBtn.dataset.home = 'true';
  homeBtn.innerHTML = `
    <span class="nav-icon">🏠</span>
    <span class="nav-text-wrap">
      <span class="nav-text">总览主页</span>
    </span>
  `;
  homeBtn.addEventListener('click', () => selectUnit(null, true));
  nav.appendChild(homeBtn);

  units.forEach(u => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nav-item';
    b.dataset.id = u.id;
    b.title = `${u.title}（${u.stars}）`;
    b.innerHTML = `
      <span class="nav-icon">${u.icon}</span>
      <span class="nav-text-wrap">
        <span class="nav-text">${u.title}</span>
        <span class="nav-stars ${u.core ? 'core' : ''}">${u.stars}</span>
      </span>
      <span class="nav-done-dot" title="已复习">✓</span>
    `;
    b.addEventListener('click', () => selectUnit(u.id, true));
    nav.appendChild(b);
  });
}

function buildWelcomeCards() {
  chapterGrid.innerHTML = '';
  units.forEach(u => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `chapter-card ${u.core ? 'is-core' : ''}`;
    card.dataset.cardId = u.id;
    card.innerHTML = `
      <div class="chapter-card-top">
        <span class="ch-badge">${u.badge}</span>
        <span class="ch-stars ${u.stars.startsWith('★★★★★') ? 'five' : ''}">${u.stars}</span>
      </div>
      <h4>${u.title}</h4>
      <p>${u.desc}</p>
      <div class="chapter-card-foot">
        <span class="status-tag">进入学习 →</span>
      </div>
    `;
    card.addEventListener('click', () => selectUnit(u.id, true));
    chapterGrid.appendChild(card);
  });
}

function selectUnit(id, push = false) {
  const unit = units.find(u => u.id === id);
  welcome.style.display = unit ? 'none' : 'block';
  wrap.classList.toggle('active', !!unit);

  nav.querySelectorAll('.nav-item').forEach(b => {
    if (b.dataset.home) {
      b.classList.toggle('active', !unit);
    } else {
      b.classList.toggle('active', !!unit && b.dataset.id === unit.id);
    }
  });

  if (unit) {
    if (frame.getAttribute('src') !== unit.file) {
      frame.src = unit.file;
    }
    frame.title = unit.title;
  }

  if (push) {
    try {
      const url = new URL(location.href);
      unit ? url.searchParams.set('unit', unit.id) : url.searchParams.delete('unit');
      history.pushState(null, '', url);
    } catch {}
  }

  sidebar.classList.remove('open');
  mobile.setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('[data-jump]').forEach(btn => {
  btn.addEventListener('click', () => selectUnit(btn.dataset.jump, true));
});

mobile.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  mobile.setAttribute('aria-expanded', String(open));
});

collapse.addEventListener('click', () => {
  const closed = sidebar.classList.toggle('collapsed');
  collapse.setAttribute('aria-expanded', String(!closed));
  try {
    localStorage.setItem('studySidebarCollapsed', String(closed));
  } catch {}
});

try {
  if (localStorage.getItem('studySidebarCollapsed') === 'true') {
    sidebar.classList.add('collapsed');
  }
} catch {}
collapse.setAttribute('aria-expanded', String(!sidebar.classList.contains('collapsed')));

window.addEventListener('message', e => {
  if (e.data && e.data.type === 'strategy-review-toggle') {
    const map = getReviewed();
    map[e.data.unitId] = !!e.data.reviewed;
    setReviewedMap(map);
    updateProgressUI();
  } else if (e.data && e.data.type === 'strategy-jump') {
    selectUnit(e.data.unitId, true);
  }
});

window.addEventListener('storage', e => {
  if (e.key === STORAGE_KEY) updateProgressUI();
});

window.addEventListener('popstate', () => {
  selectUnit(new URLSearchParams(location.search).get('unit'), false);
});

buildNav();
buildWelcomeCards();
updateProgressUI();
selectUnit(new URLSearchParams(location.search).get('unit'), false);
