/**
 * 戸田動物病院・大塚犬猫病院 リニューアル提案用 試作サイト
 * 依存ライブラリなし
 */
(() => {
  'use strict';

  /**
   * 試作モード。
   * true  : 電話ボタンを押すと「試作サイトのため発信しません」ダイアログを表示
   * false : data-tel を持つリンクを tel: リンクへ書き換え（正式公開時）
   */
  const PROTOTYPE_MODE = true;

  /* ---------- ハンバーガーメニュー ---------- */
  const menuBtn = document.querySelector('.js-menu-btn');
  const gnav = document.getElementById('gnav');
  const mqPc = window.matchMedia('(min-width: 1024px)');

  const setMenu = (open) => {
    if (!menuBtn || !gnav) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.querySelector('.menu-btn__label').textContent = open ? '閉じる' : 'メニュー';
    menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    if (open) {
      const hd = document.querySelector('.header');
      document.documentElement.style.setProperty('--drawer-top', `${Math.max(0, hd.getBoundingClientRect().bottom)}px`);
    }
    gnav.hidden = !open && !mqPc.matches;
    document.body.classList.toggle('is-menu-open', open);
    if (open) {
      const first = gnav.querySelector('a');
      if (first) first.focus();
    }
  };

  if (menuBtn && gnav) {
    gnav.hidden = !mqPc.matches;
    menuBtn.addEventListener('click', () => {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    gnav.addEventListener('click', (e) => {
      if (e.target.closest('a') && !mqPc.matches) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    mqPc.addEventListener('change', () => {
      document.body.classList.remove('is-menu-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      gnav.hidden = !mqPc.matches;
    });
  }

  /* ---------- 電話ボタン ---------- */
  const dialog = document.getElementById('proto-dialog');
  const telLinks = document.querySelectorAll('[data-tel]');

  telLinks.forEach((link) => {
    const tel = link.dataset.tel;
    if (!PROTOTYPE_MODE) {
      link.setAttribute('href', `tel:${tel.replace(/-/g, '')}`);
      return;
    }
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (!dialog || typeof dialog.showModal !== 'function') {
        window.alert(`試作サイトのため発信しません。\n正式公開時はこのボタンから ${link.dataset.clinic || ''}（${tel}）へ電話がつながります。`);
        return;
      }
      dialog.querySelector('.js-dialog-clinic').textContent = link.dataset.clinic || '';
      dialog.querySelector('.js-dialog-tel').textContent = tel;
      dialog.showModal();
    });
  });

  if (dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('.js-dialog-close')) dialog.close();
    });
  }

  /* ---------- 画像が未配置の場合の代替表示 ---------- */
  const markMissing = (img) => {
    const box = img.closest('[data-src-label]');
    if (box) box.classList.add('is-missing');
    const logo = img.closest('.js-logo');
    if (logo) logo.classList.add('is-logo-missing');
  };
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) markMissing(img);
    img.addEventListener('error', () => markMissing(img), { once: true });
  });

  /* ---------- 年表示 ---------- */
  document.querySelectorAll('.js-year').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
