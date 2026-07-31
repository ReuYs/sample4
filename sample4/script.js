/* ==========================================================================
   PIRX — script.js
   ハンバーガーメニュー / スクロール連動の判子演出 & フェードイン /
   FAQアコーディオン / お問い合わせフォームのバリデーション
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- モバイルナビゲーション ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.classList.toggle('is-open', !isOpen);
      document.body.style.overflow = !isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- スクロールで要素をフェードイン & 判子を捺す ---------- */
  const revealTargets = document.querySelectorAll('.reveal, .seal');

  if ('IntersectionObserver' in window && revealTargets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(
            entry.target.classList.contains('seal') ? 'is-stamped' : 'is-visible'
          );
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible', 'is-stamped'));
  }

  /* ---------- FAQ アコーディオン ---------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';
      // 他の項目を閉じる（一問ずつ確認する体裁に合わせる）
      item.parentElement.querySelectorAll('.faq-item').forEach((other) => {
        other.setAttribute('data-open', 'false');
        other.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
      });
      item.setAttribute('data-open', String(!isOpen));
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- お問い合わせフォームのバリデーション ---------- */
  const form = document.querySelector('#contact-form');
  if (form) {
    const showError = (field, message) => {
      const errorEl = form.querySelector(`[data-error-for="${field.name}"]`);
      if (errorEl) errorEl.textContent = message;
    };

    const validators = {
      name: (v) => (v.trim().length > 0 ? '' : 'お名前を入力してください。'),
      email: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : '正しいメールアドレスを入力してください。',
      category: (v) => (v ? '' : '区分を選択してください。'),
      message: (v) => (v.trim().length >= 10 ? '' : '内容を10文字以上でご記入ください。'),
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasError = false;

      Object.keys(validators).forEach((name) => {
        const field = form.elements.namedItem(name);
        if (!field) return;
        const message = validators[name](field.value || '');
        showError(field, message);
        if (message) hasError = true;
      });

      const status = form.querySelector('.form-status');
      if (hasError) {
        if (status) {
          status.textContent = '未入力または不備のある項目があります。ご確認ください。';
          status.style.color = 'var(--color-accent-strong)';
          status.classList.add('is-visible');
        }
        return;
      }

      if (status) {
        status.textContent = '受理しました。担当部門より折り返しご連絡いたします（暗号化回線経由）。';
        status.style.color = 'var(--color-olive)';
        status.classList.add('is-visible');
      }
      form.reset();
    });
  }

  /* ---------- フッター年号の自動更新 ---------- */
  const yearEl = document.querySelector('#current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();