'use strict';

/* ============================================
   1. CONTADOR DE PESSOAS ONLINE
   ============================================ */
(function initOnlineCounter() {
  const el = document.getElementById('onlineCount');
  if (!el) return;

  function randomBetween(min, max, avoid) {
    let n;
    do { n = Math.floor(Math.random() * (max - min + 1)) + min; }
    while (n === avoid);
    return n;
  }

  let current = randomBetween(9, 27, -1);
  el.textContent = current;

  // ✅ OTIMIZAÇÃO: aplicar transition via CSS class, não inline style
  el.style.transition = 'opacity 0.6s ease';

  setInterval(function () {
    current = randomBetween(9, 27, current);
    el.style.opacity = '0';
    setTimeout(function () {
      el.textContent = current;
      el.style.opacity = '1';
    }, 600);
  }, 15000);
})();


/* ============================================
   2. FAQ — ACORDEÃO
   ============================================ */
(function initFaq() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(function (item) {
    const btn    = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', function () {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Fecha todos os outros
      items.forEach(function (other) {
        if (other === item) return;
        const ob = other.querySelector('.faq-question');
        const oa = other.querySelector('.faq-answer');
        if (ob && oa) {
          ob.setAttribute('aria-expanded', 'false');
          oa.classList.remove('open');
        }
      });

      // Alterna o atual
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.classList.toggle('open', !isOpen);
    });
  });
})();


/* ============================================
   3. SCROLL FADE-IN
   ✅ OTIMIZAÇÃO: usa requestAnimationFrame para evitar layout thrashing
   ============================================ */
(function initScrollFade() {
  const targets = document.querySelectorAll(
    '.step-card, .transformation-list li, .product-feature-card, ' +
    '.access-step, .comparison-card, .faq-item, .transition-card, ' +
    '.pricing-card, .guarantee-badge'
  );

  targets.forEach(function (el) { el.classList.add('fade-in'); });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      // ✅ OTIMIZAÇÃO: rAF garante que a classe é adicionada no momento certo do ciclo de render
      requestAnimationFrame(function () {
        entry.target.classList.add('visible');
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function (el) { observer.observe(el); });
})();


/* ============================================
   4. SMOOTH SCROLL
   ============================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 56;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();


/* ============================================
   5. HIGHLIGHT DE URGÊNCIA NO PREÇO
   ✅ OTIMIZAÇÃO: usa CSS transform (GPU) em vez de escala inline repetida
   ============================================ */
(function initPriceHighlight() {
  const priceEls = document.querySelectorAll('.pricing-value, .pricing-final-value');
  if (!priceEls.length) return;

  priceEls.forEach(function (el) {
    el.style.transition = 'transform 0.2s ease';
  });

  let scaled = false;
  setInterval(function () {
    scaled = !scaled;
    priceEls.forEach(function (el) {
      el.style.transform = scaled ? 'scale(1.04)' : 'scale(1)';
    });
  }, 3500);
})();


/* ============================================
   6. BARRA DE PROVA SOCIAL — entrada
   ✅ OTIMIZAÇÃO: usa rAF duplo para garantir transição após paint inicial
   ============================================ */
(function initSocialBar() {
  const bar = document.getElementById('socialProofBar');
  if (!bar) return;

  bar.style.cssText = 'opacity:0;transform:translateY(-100%);transition:opacity 0.5s ease,transform 0.5s ease';

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      bar.style.opacity = '1';
      bar.style.transform = 'translateY(0)';
    });
  });
})();


/* ============================================
   7. STAGGERED ANIMATION
   ============================================ */
(function initStagger() {
  document.querySelectorAll('.transformation-list, .steps-list, .access-steps')
    .forEach(function (list) {
      list.querySelectorAll('.fade-in').forEach(function (child, i) {
        child.style.transitionDelay = (i * 0.08) + 's';
      });
    });
})();
