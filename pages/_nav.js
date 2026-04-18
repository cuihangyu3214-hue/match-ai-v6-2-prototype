// Match AI 6.0 · 共享脚本：导航 / 主题同步 / Toast / 流程态
(function () {
  'use strict';

  // ====== 流程态：用 sessionStorage（顶层 window）记住「微信号是否已填」 ======
  function getFlow() {
    try {
      var raw = (window.top || window).sessionStorage.getItem('ma_flow');
      return raw ? JSON.parse(raw) : { wechatFilled: false };
    } catch (e) { return { wechatFilled: false }; }
  }
  function setFlow(patch) {
    var cur = getFlow();
    var next = Object.assign({}, cur, patch);
    try { (window.top || window).sessionStorage.setItem('ma_flow', JSON.stringify(next)); } catch (e) {}
    return next;
  }

  // ====== 跳转：通知顶层 index.html 切 iframe.src + 侧边栏选中 ======
  function nav(page) {
    if (!page) return;
    try {
      window.parent.postMessage({ type: 'nav', page: page }, '*');
    } catch (e) {}
    // 兜底：直接修改 location（独立打开 page 时也能跳）
    try {
      if (window.parent === window) {
        window.location.href = page;
      }
    } catch (e) {}
  }

  // ====== Tab 切换：3 主 Tab 之间互联 ======
  var TAB_PAGE = {
    home: '04_首页_已激活.html',
    circle: '06_圈子_单圈子.html',
    me: '08_我的_分身管理台.html'
  };
  function tab(name) {
    var p = TAB_PAGE[name];
    if (p) nav(p);
  }

  // ====== Toast ======
  function ensureToastRoot() {
    var root = document.getElementById('ma-toast-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'ma-toast-root';
      root.style.cssText = 'position:fixed;top:60px;left:0;right:0;display:flex;justify-content:center;pointer-events:none;z-index:9999;';
      document.body.appendChild(root);
    }
    return root;
  }
  function toast(text, opts) {
    opts = opts || {};
    var root = ensureToastRoot();
    var el = document.createElement('div');
    el.className = 'ma-toast';
    el.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:14px;height:14px;color:var(--success)"><polyline points="20 6 9 17 4 12"/></svg>' +
      '<span>' + text + '</span>';
    el.style.cssText =
      'display:inline-flex;align-items:center;gap:8px;padding:10px 16px;' +
      'background:var(--bg-elev);border:1px solid var(--border);border-radius:12px;' +
      'box-shadow:0 12px 40px rgba(15,18,28,0.14);color:var(--fg);font-size:13px;font-weight:500;' +
      'transform:translateY(-12px);opacity:0;transition:all 240ms cubic-bezier(.16,1,.3,1);' +
      'backdrop-filter:saturate(140%) blur(12px);-webkit-backdrop-filter:saturate(140%) blur(12px);';
    root.appendChild(el);
    requestAnimationFrame(function () {
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
    });
    setTimeout(function () {
      el.style.transform = 'translateY(-8px)';
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 250);
    }, opts.duration || 2200);
  }

  // ====== 复制微信号：未填则去 15，已填则停留 + toast ======
  function copyWechat() {
    var f = getFlow();
    if (!f.wechatFilled) {
      nav('15_微信号填写拦截.html');
    } else {
      toast('已复制 TA 的微信号');
    }
  }

  // ====== 接收主题同步 ======
  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'theme') {
      document.documentElement.setAttribute('data-theme', d.theme);
      document.documentElement.setAttribute('data-accent', d.accent);
    }
  });

  // ====== 进入动效 stagger ======
  function applyEnterAnim() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var els = document.querySelectorAll('.page-header, .scenes, .bento-grid, .match-card, .menu-list, .group-list, .panel, .card, .invite-card, .lp-stage, .hero, .interest-grid, .gender-grid, .stepper, .upload-card, .target-card, .reasons, .qa-block, .grow-card, .circle-banner, .scene-row, .footer-bar, .hot-rail');
    var i = 0;
    els.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 320ms cubic-bezier(.16,1,.3,1), transform 320ms cubic-bezier(.16,1,.3,1)';
      el.style.transitionDelay = (i * 45) + 'ms';
      i++;
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        els.forEach(function (el) {
          el.style.opacity = '';
          el.style.transform = '';
        });
        setTimeout(function () {
          els.forEach(function (el) {
            el.style.transition = '';
            el.style.transitionDelay = '';
          });
        }, 1200);
      });
    });
  }

  // 暴露
  window.MA = {
    nav: nav,
    tab: tab,
    toast: toast,
    copyWechat: copyWechat,
    flow: getFlow,
    setFlow: setFlow
  };

  // 自动绑定：data-nav, data-tab, data-toast, data-copy-wechat, .nav-back
  document.addEventListener('click', function (e) {
    // 优先级：copy-wechat > toast > back > tab > nav（这样按钮在卡片里也能正确路由）
    var t = e.target.closest('[data-copy-wechat]');
    if (t) { e.preventDefault(); e.stopPropagation(); copyWechat(); return; }
    t = e.target.closest('[data-toast]');
    if (t) { e.preventDefault(); e.stopPropagation(); toast(t.getAttribute('data-toast')); return; }
    t = e.target.closest('[data-back]');
    if (t) { e.preventDefault(); e.stopPropagation(); nav(t.getAttribute('data-back')); return; }
    t = e.target.closest('[data-tab]');
    if (t) { e.preventDefault(); e.stopPropagation(); tab(t.getAttribute('data-tab')); return; }
    t = e.target.closest('[data-nav]');
    if (t) { e.preventDefault(); nav(t.getAttribute('data-nav')); return; }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyEnterAnim);
  } else {
    applyEnterAnim();
  }
})();
