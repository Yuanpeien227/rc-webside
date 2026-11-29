/* ============================================================
   RC Client 官网交互
   - 滚动进度条 / 导航状态
   - 元素入场（IntersectionObserver，带 stagger）
   - SHA-256 一键复制
   - 下载点击埋点（可换成自己的统计）
   ============================================================ */
(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');

  /* ---------- 滚动进度 + 导航态 ---------- */
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (y / h) * 100 : 0;
    if (progress) progress.style.width = p.toFixed(2) + '%';
    if (nav) nav.classList.toggle('scrolled', y > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 入场动画 ---------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      var i = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Math.min(i * 70, 350);
        setTimeout(function () { el.classList.add('in'); }, delay);
        i++;
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 按钮轻微磁吸（桌面端） ---------- */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.transform = 'translate(' + (dx * 2.4).toFixed(2) + 'px,' +
          (dy * 2.4 - 1).toFixed(2) + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- SHA-256 复制 ---------- */
  var copyBtn = document.getElementById('copySha');
  var shaEl = document.getElementById('sha');
  if (copyBtn && shaEl) {
    copyBtn.addEventListener('click', function () {
      var text = shaEl.textContent.trim();
      var done = function (ok) {
        var old = copyBtn.textContent;
        copyBtn.textContent = ok ? '已复制' : '复制失败';
        copyBtn.disabled = true;
        setTimeout(function () { copyBtn.textContent = old; copyBtn.disabled = false; }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); },
          function () { done(false); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        done(ok);
      }
    });
  }

  /* ---------- 下载链接：记录点击（便于自己接统计） ---------- */
  document.querySelectorAll('a[download]').forEach(function (a) {
    a.addEventListener('click', function () {
      // 如需统计，把下面这行换成自己的上报接口
      // navigator.sendBeacon('/api/download', JSON.stringify({ file: a.getAttribute('href') }));
      a.dataset.clicked = '1';
    });
  });
})();
