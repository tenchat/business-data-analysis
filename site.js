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
    title: 'Pandas 数据分析与统计检验',
    file: 'unit/5.html',
    icon: '05',
    stars: '★★★★★ 压轴核心',
    core: true,
    desc: 'Series/DataFrame 与 loc/iloc、缺失/重复/异常值清洗、merge/groupby/pivot_table、时间序列 resample/rolling、相关性/t检验/ANOVA/回归。'
  },
  {
    id: '6',
    badge: 'Ch07',
    title: 'Matplotlib 数据可视化编程',
    file: 'unit/6.html',
    icon: '06',
    stars: '★★★★☆ 呈现关键',
    core: false,
    desc: 'Figure/Axes/Axis/Artist 四层架构、中文与负号 rcParams 配置、13 类图表 API 与五大商务分析目标选型、双轴组合图与多子图。'
  },
  {
    id: '7',
    badge: 'Ch08+案例',
    title: 'PyEcharts、Excel 与 60 分大题模板',
    file: 'unit/7.html',
    icon: '07',
    stars: '★★★★★ 决胜大题',
    core: true,
    desc: 'PyEcharts 链式调用与全局/系列配置项、漏斗/词云/水球/仪表盘/K线图、Excel 数据透视表、期末 60 分案例五步满分伪代码模板。'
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
