/* =========================================================
   ГРАНАТ — слой анимаций и микровзаимодействий
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Индикатор прокрутки ---------- */
  function initProgress() {
    const bar = document.createElement('div');
    bar.className = 'progress-bar';
    document.body.appendChild(bar);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Бегущая строка ---------- */
  function initTicker() {
    const header = $('.site-header');
    if (!header) return;
    const line = '<span>МУЖСКАЯ ОДЕЖДА С ХАРАКТЕРОМ</span><span>•</span><span>БЕСПЛАТНАЯ ДОСТАВКА ОТ <b>2000 ₽</b></span><span>•</span><span>ПРИМЕРКА В АБАКАНЕ, УЛ. СЕВЕРНАЯ, 17</span><span>•</span><span>БРЕНДОВЫЕ И ОБЫЧНЫЕ ВЕЩИ</span><span>•</span>';
    const ticker = document.createElement('div');
    ticker.className = 'ticker';
    ticker.innerHTML = '<div class="ticker-track">' + line + line + line + line + '</div>';
    header.after(ticker);
  }

  /* ---------- Появление элементов при прокрутке ---------- */
  function initReveal() {
    const targets = [
      '.card', '.cat-tile', '.perk', '.value', '.section-head',
      '.product-info', '.gallery-main', '.checkout-card', '.summary-box',
      '.cart-item', '.order-table', '.about-visual', '.contact-list li', '.map'
    ];
    let nodes = [];
    targets.forEach(sel => { nodes = nodes.concat($$(sel)); });
    nodes.forEach(el => el.classList.add('reveal'));

    // Лёгкая задержка для сеток — эффект «каскада»
    $$('.grid-products, .cat-grid, .perks, .values').forEach(group => {
      $$('.reveal', group).forEach((el, i) => {
        el.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
      });
    });

    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    nodes.forEach(el => observer.observe(el));
  }

  /* ---------- Плавная загрузка фотографий ---------- */
  function initImageFade() {
    const imgs = $$('img');
    imgs.forEach(img => {
      if (!img.src || img.dataset.fade !== undefined) return;
      img.dataset.fade = '1';
      const done = () => img.classList.add('loaded');
      if (img.complete && img.naturalWidth > 0) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    });
  }

  /* ---------- Анимация чисел в герое ---------- */
  function initCounters() {
    const stats = $$('.hero-stats b');
    if (reduced) return;
    stats.forEach(el => {
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d\s]+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1].replace(/\s/g, ''), 10);
      const suffix = match[2];
      const duration = 1300;
      const start = performance.now();
      el.textContent = '0' + suffix;
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = Math.round(target * eased).toLocaleString('ru-RU');
        el.textContent = value + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- Пульс счётчика корзины ---------- */
  function initCartPulse() {
    const count = $('#cart-count');
    if (!count) return;
    let last = count.textContent;
    new MutationObserver(() => {
      if (count.textContent !== last) {
        last = count.textContent;
        count.classList.remove('pulse');
        void count.offsetWidth;
        count.classList.add('pulse');
        setTimeout(() => count.classList.remove('pulse'), 600);
      }
    }).observe(count, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- Анимация смены фото в карточке товара ---------- */
  function initGallery() {
    const main = $('#p-img');
    if (!main) return;
    const observer = new MutationObserver(() => {
      main.style.animation = 'none';
      void main.offsetWidth;
      main.style.animation = '';
    });
    observer.observe(main, { attributes: true, attributeFilter: ['src'] });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initProgress();
    initTicker();
    initReveal();
    initImageFade();
    initCounters();
    initCartPulse();
    initGallery();
  });

  // Динамически добавленные карточки тоже получают анимацию
  const obs = new MutationObserver(() => initReveal());
  obs.observe(document.body, { childList: true, subtree: true });
})();
