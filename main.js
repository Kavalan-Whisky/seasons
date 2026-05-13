/* =========================================================
   曆 · Lì — main.js
   滾動動畫、互動效果
   ========================================================= */

(function () {
  'use strict';

  // ----- Nav scroll state -----
  const nav = document.querySelector('.nav');
  if (nav) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (window.scrollY > 30) {
            nav.classList.add('scrolled');
          } else {
            nav.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // ----- Reveal on scroll -----
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(el => io.observe(el));
  }

  // ----- Term hover preview (subtle parallax tilt) -----
  const terms = document.querySelectorAll('.term');
  terms.forEach(term => {
    term.addEventListener('mousemove', (e) => {
      const rect = term.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      term.style.transform = `perspective(800px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    term.addEventListener('mouseleave', () => {
      term.style.transform = '';
    });
  });

  // ----- Current solar term display (computed) -----
  // 大致的節氣公式（基於太陽黃經，近似）
  const TERMS = [
    { name: '小寒', date: '01-05' }, { name: '大寒', date: '01-20' },
    { name: '立春', date: '02-04' }, { name: '雨水', date: '02-19' },
    { name: '驚蟄', date: '03-06' }, { name: '春分', date: '03-21' },
    { name: '清明', date: '04-05' }, { name: '穀雨', date: '04-20' },
    { name: '立夏', date: '05-06' }, { name: '小滿', date: '05-21' },
    { name: '芒種', date: '06-06' }, { name: '夏至', date: '06-21' },
    { name: '小暑', date: '07-07' }, { name: '大暑', date: '07-23' },
    { name: '立秋', date: '08-08' }, { name: '處暑', date: '08-23' },
    { name: '白露', date: '09-08' }, { name: '秋分', date: '09-23' },
    { name: '寒露', date: '10-08' }, { name: '霜降', date: '10-23' },
    { name: '立冬', date: '11-07' }, { name: '小雪', date: '11-22' },
    { name: '大雪', date: '12-07' }, { name: '冬至', date: '12-22' }
  ];

  function getCurrentTerm() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const today = `${mm}-${dd}`;
    let current = TERMS[TERMS.length - 1];
    for (let i = 0; i < TERMS.length; i++) {
      if (TERMS[i].date <= today) {
        current = TERMS[i];
      } else {
        break;
      }
    }
    return current;
  }

  const currentTermEl = document.querySelector('[data-current-term]');
  if (currentTermEl) {
    const term = getCurrentTerm();
    currentTermEl.textContent = term.name;
  }

  const currentDateEl = document.querySelector('[data-current-date]');
  if (currentDateEl) {
    const now = new Date();
    const opts = { year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.textContent = now.toLocaleDateString('zh-TW', opts);
  }

  // ----- Cursor follower for hero (subtle) -----
  const hero = document.querySelector('.hero');
  if (hero) {
    const sun = hero.querySelector('.hero-sun');
    if (sun) {
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        sun.style.transform = `translate(${(x - 0.5) * -40}px, ${(y - 0.5) * -40}px)`;
      });
    }
  }

  // ----- Smooth anchor scroll -----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
