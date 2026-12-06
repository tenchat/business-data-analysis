const STORAGE_KEY = 'strategy_study_reviewed_v1';

// Tab Switching
const tabs = document.querySelectorAll('.nav-tab');
const sections = document.querySelectorAll('.section');

function switchTab(targetId) {
  tabs.forEach(b => {
    const active = b.dataset.target === targetId;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  sections.forEach(s => {
    s.classList.toggle('active', s.id === 'section-' + targetId);
  });
  renderVisibleMermaid();
  loadVisiblePdfs();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadVisiblePdfs() {
  document.querySelectorAll('.section.active iframe.pdf-viewer[data-src]').forEach(el => {
    if (!el.getAttribute('src')) {
      el.setAttribute('src', el.dataset.src);
    }
  });
}

// Offline Mermaid Rendering (renders visible sections cleanly)
if (window.mermaid) {
  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'base',
    flowchart: {
      curve: 'basis',
      nodeSpacing: 28,
      rankSpacing: 38,
      padding: 14,
      useMaxWidth: true
    },
    themeVariables: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", sans-serif',
      fontSize: '14.5px',
      primaryColor: '#edf5ff',
      primaryTextColor: '#004999',
      primaryBorderColor: '#9ec5fe',
      lineColor: '#6e6e73',
      secondaryColor: '#fff7eb',
      secondaryTextColor: '#9a4d00',
      secondaryBorderColor: '#f3d299',
      tertiaryColor: '#f5f9ff',
      tertiaryTextColor: '#004999',
      tertiaryBorderColor: '#b8d4f5',
      clusterBkg: '#f5f9ff',
      clusterBorder: '#b8d4f5',
      titleColor: '#004999'
    }
  });
}

function fixMermaidContrast(rootNodes) {
  rootNodes.forEach(container => {
    container.querySelectorAll('.cluster > rect').forEach(r => {
      r.style.setProperty('fill', '#eef5ff', 'important');
      r.style.setProperty('stroke', '#3b82f6', 'important');
      r.style.setProperty('stroke-width', '1.5px', 'important');
    });
    container.querySelectorAll('.cluster-label, .cluster-label *').forEach(el => {
      el.style.setProperty('color', '#003366', 'important');
      el.style.setProperty('fill', '#003366', 'important');
      el.style.setProperty('font-weight', '700', 'important');
      el.style.setProperty('font-size', '14.5px', 'important');
    });
    const palette = [
      ['.node.root', '#0052cc', '#003d99', '#ffffff'],
      ['.node.s5',   '#fff1f2', '#be123c', '#881337'],
      ['.node.s4',   '#fffbeb', '#d97706', '#78350f'],
      ['.node.s3',   '#eff6ff', '#2563eb', '#1e3a8a']
    ];
    palette.forEach(([sel, bg, bd, fg]) => {
      container.querySelectorAll(sel).forEach(node => {
        node.querySelectorAll('rect, polygon, circle, ellipse').forEach(s => {
          s.style.setProperty('fill', bg, 'important');
          s.style.setProperty('stroke', bd, 'important');
        });
        node.querySelectorAll('.nodeLabel, .label, span, p, div, text').forEach(t => {
          t.style.setProperty('color', fg, 'important');
          t.style.setProperty('fill', fg, 'important');
          t.style.setProperty('font-weight', '600', 'important');
        });
      });
    });
  });
}

function renderVisibleMermaid() {
  if (!window.mermaid) return;
  const nodes = Array.from(document.querySelectorAll('.section.active .mermaid:not([data-processed="true"])'));
  if (!nodes.length) return;
  window.mermaid.run({ nodes }).then(() => fixMermaidContrast(nodes)).catch(() => {});
}

document.addEventListener('DOMContentLoaded', renderVisibleMermaid);
if (document.readyState !== 'loading') {
  renderVisibleMermaid();
}

tabs.forEach(button => {
  button.addEventListener('click', () => switchTab(button.dataset.target));
});

document.querySelectorAll('[data-switch-tab]').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.switchTab));
});

tabs.forEach(b => b.setAttribute('aria-pressed', String(b.classList.contains('active'))));

// Star Importance Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const kpCards = document.querySelectorAll('.kp-card[data-stars]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const minStars = Number(btn.dataset.min || 0);
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));

    kpCards.forEach(card => {
      const stars = Number(card.dataset.stars || 0);
      card.classList.toggle('card-hidden', stars < minStars);
    });

    // Update empty messages per section
    sections.forEach(sec => {
      const msg = sec.querySelector('.empty-filter-msg');
      if (!msg) return;
      const secCards = sec.querySelectorAll('.kp-card[data-stars]');
      if (!secCards.length) return;
      const visibleCount = Array.from(secCards).filter(c => !c.classList.contains('card-hidden')).length;
      msg.style.display = visibleCount === 0 ? 'block' : 'none';
    });
  });
});

// Interactive Q&A Toggles
document.querySelectorAll('.qa-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const ans = btn.nextElementSibling;
    if (!ans) return;
    const open = ans.classList.toggle('open');
    btn.textContent = open ? '收起解析 ▲' : '查看参考答案与采分点 ▼';
  });
});

const toggleAllBtn = document.querySelector('#toggleAllAnswers');
if (toggleAllBtn) {
  let allOpen = false;
  toggleAllBtn.addEventListener('click', () => {
    allOpen = !allOpen;
    document.querySelectorAll('.qa-answer').forEach(ans => ans.classList.toggle('open', allOpen));
    document.querySelectorAll('.qa-toggle').forEach(btn => {
      btn.textContent = allOpen ? '收起解析 ▲' : '查看参考答案与采分点 ▼';
    });
    toggleAllBtn.textContent = allOpen ? '全部收起答案' : '全部展开答案';
  });
}

// Chapter Review Completion Sync
const reviewBtn = document.querySelector('#markReviewedBtn');
if (reviewBtn) {
  const unitId = document.body.dataset.unitId;
  const loadState = () => {
    try {
      const map = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return !!map[unitId];
    } catch {
      return false;
    }
  };

  const renderBtn = done => {
    reviewBtn.classList.toggle('done', done);
    reviewBtn.textContent = done ? '✓ 本章已标记为复习完成（点击取消）' : '☐ 标记本章已复习完成';
  };

  let isDone = loadState();
  renderBtn(isDone);

  reviewBtn.addEventListener('click', () => {
    isDone = !isDone;
    try {
      const map = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      map[unitId] = isDone;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {}
    renderBtn(isDone);
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'strategy-review-toggle', unitId, reviewed: isDone }, '*');
      }
    } catch {}
  });
}

// Cross-unit jump buttons inside iframe
document.querySelectorAll('[data-jump-unit]').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.jumpUnit;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'strategy-jump', unitId: targetId }, '*');
    }
  });
});

// 默写模式 (Cloze Recall Mode)
(function initReciteMode() {
  const navInner = document.querySelector('.nav-bar-inner');
  if (!navInner) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'recite-btn';
  btn.id = 'reciteModeBtn';
  btn.setAttribute('aria-pressed', 'false');
  btn.textContent = '🧠 默写模式';

  const starFilter = navInner.querySelector('.star-filter');
  if (starFilter) {
    starFilter.appendChild(btn);
  } else {
    navInner.appendChild(btn);
  }

  let active = false;
  btn.addEventListener('click', () => {
    active = !active;
    document.body.classList.toggle('recite-mode', active);
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = active ? '👁️ 显示全部' : '🧠 默写模式';
    if (!active) {
      document.querySelectorAll('.page-wrap strong.revealed').forEach(el => el.classList.remove('revealed'));
    }
  });

  // Click any blurred <strong> to reveal/hide individually
  const pageWrap = document.querySelector('.page-wrap');
  if (pageWrap) {
    pageWrap.addEventListener('click', e => {
      if (!document.body.classList.contains('recite-mode')) return;
      const target = e.target.closest('.card strong, .qa-answer strong');
      if (!target) return;
      target.classList.toggle('revealed');
    });
  }
})();
