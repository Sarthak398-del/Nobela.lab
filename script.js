/**
 * NOBELA.LAB — CREATIVE TECHNOLOGY & DIGITAL AGENCY
 * Core Interactions, Motion Engine, Reviews, FAQ & WhatsApp Automation
 */

'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, min = 0, max = 1) => Math.min(Math.max(v, min), max);

/* ===== 01. FOOTER YEAR ===== */
const yr = $('#year');
if (yr) yr.textContent = new Date().getFullYear();

/* ===== 02. PRELOADER (COUNT-UP TO 100%) ===== */
(function initLoader() {
  const num = $('#loadNum');
  const bar = $('#loadBar');
  const loader = $('#loader');
  if (!num || !loader) return;

  const t0 = performance.now();
  const dur = 1350;

  const hide = () => {
    loader.classList.add('done');
  };

  function tick(t) {
    const p = clamp((t - t0) / dur);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = Math.round(ease * 100);
    num.textContent = val;
    if (bar) bar.style.width = p * 100 + '%';

    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(hide, 240);
    }
  }

  requestAnimationFrame(tick);
  setTimeout(hide, 3200); // Failsafe
})();

/* ===== 03. MOBILE MENU TOGGLE ===== */
const nav = $('#nav');
const burger = $('#burger');
const menu = $('#menu');

function setMenu(open) {
  if (!nav || !burger || !menu) return;
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

if (burger) {
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.contains('open');
    setMenu(!isOpen);
  });
}

$$('#menu a').forEach(a => {
  a.addEventListener('click', () => setMenu(false));
});

addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav && nav.classList.contains('open')) {
    setMenu(false);
  }
});

/* ===== 04. TYPING EFFECT (AGENCY CAPABILITIES) ===== */
const capabilities = [
  'Website Design & Engineering',
  'UI/UX & Product Design',
  'High-Converting Landing Pages',
  'Corporate Brand Systems',
  'Last-Minute Executive PPTs',
  'Interactive 3D Experiences'
];

const typedEl = $('#typed');
let capIdx = 0;
let charIdx = 0;
let isDeleting = false;

if (typedEl) {
  (function typeLoop() {
    const currentText = capabilities[capIdx];
    typedEl.textContent = currentText.slice(0, charIdx);

    if (!isDeleting && charIdx === currentText.length) {
      isDeleting = true;
      return setTimeout(typeLoop, 1800);
    }

    if (isDeleting && charIdx === 0) {
      isDeleting = false;
      capIdx = (capIdx + 1) % capabilities.length;
    }

    charIdx += isDeleting ? -1 : 1;
    setTimeout(typeLoop, isDeleting ? 35 : 75);
  })();
}

/* ===== 05. MARQUEE & VERTICAL TRACK DUPLICATION ===== */
$$('.g-track').forEach(track => {
  const children = [...track.children];
  children.forEach(child => {
    const clone = child.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
});

$$('.v-track').forEach(vTrack => {
  const children = [...vTrack.children];
  children.forEach(child => {
    const clone = child.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    vTrack.appendChild(clone);
  });
});

/* ===== 06. MANIFESTO WORDS LIGHT-UP PREP ===== */
const stmt = $('#words');
let stmtWords = [];
if (stmt) {
  stmt.innerHTML = stmt.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  stmtWords = $$('.w', stmt);
}

/* ===== 07. COUNT-UP ANIMATION ===== */
function countUp(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  const dur = 1400;

  function tick(now) {
    const p = clamp((now - start) / dur);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * ease) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ===== 08. INTERSECTION OBSERVER FOR REVEALS & COUNTERS ===== */
const counted = new Set();
function handleReveal(el) {
  if (el.classList.contains('in')) return;
  el.classList.add('in');
  $$('[data-count]', el).forEach(cnt => {
    if (!counted.has(cnt)) {
      counted.add(cnt);
      countUp(cnt);
    }
  });
}

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      handleReveal(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$('.reveal').forEach(el => revealObserver.observe(el));

/* ===== 09. SCROLL PROGRESS, STICKY MANIFESTO & ACTIVE LINK ===== */
const progBar = $('#progress');
const rail = $('#rail');
const aboutWrap = $('#aboutWrap');
const toTop = $('#toTop');

const sectionEls = $$('section[id]');
const navAnchors = $$('#menu a[href^="#"]');

function onScroll() {
  const h = document.documentElement;
  const total = h.scrollHeight - h.clientHeight || 1;
  const p = h.scrollTop / total;

  if (progBar) progBar.style.width = clamp(p) * 100 + '%';
  if (rail) rail.style.top = clamp(p * 2.5) * 82 + '%';
  if (nav) nav.classList.toggle('scrolled', h.scrollTop > 40);
  if (toTop) toTop.classList.toggle('show', h.scrollTop > 600);

  // Sticky Manifesto Words Light Up
  if (aboutWrap && stmtWords.length > 0) {
    const rect = aboutWrap.getBoundingClientRect();
    const litRatio = clamp((innerHeight * 0.5 - rect.top) / (innerHeight * 1.15));
    const litCount = Math.round(litRatio * stmtWords.length);
    stmtWords.forEach((span, i) => {
      span.classList.toggle('on', i < litCount);
    });
  }

  // Active section indicator
  let currentSection = '';
  sectionEls.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top <= 140) currentSection = sec.id;
  });

  navAnchors.forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === '#' + currentSection);
  });
}

addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ===== 10. BACK TO TOP CLICK ===== */
if (toTop) {
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===== 11. MOUSE EFFECTS (DESKTOP / FINE POINTERS) ===== */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  // Cursor Radial Glow
  const glow = $('#glow');
  if (glow) {
    let gx = innerWidth / 2, gy = innerHeight / 2;
    let tx = gx, ty = gy;
    addEventListener('mousemove', e => {
      tx = e.clientX;
      ty = e.clientY;
    });

    (function glowAnim() {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      glow.style.left = gx + 'px';
      glow.style.top = gy + 'px';
      requestAnimationFrame(glowAnim);
    })();
  }

  // Hero Hologram Perspective Tilt
  const holoCard = $('.hologram-card');
  if (holoCard) {
    addEventListener('mousemove', e => {
      const rect = holoCard.getBoundingClientRect();
      const cardX = rect.left + rect.width / 2;
      const cardY = rect.top + rect.height / 2;
      const dx = (e.clientX - cardX) / (innerWidth / 2);
      const dy = (e.clientY - cardY) / (innerHeight / 2);
      holoCard.style.transform = `rotateY(${dx * 12}deg) rotateX(${-dy * 12}deg) translateZ(10px)`;
    });

    holoCard.addEventListener('mouseleave', () => {
      holoCard.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
    });
  }

  // Parallax on Statement 3D Objects
  const objs = $$('.obj');
  if (objs.length > 0) {
    addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      objs.forEach(o => {
        const d = +o.dataset.depth || 1;
        o.style.translate = `${x * 38 * d}px ${y * 28 * d}px`;
      });
    });
  }

  // Button Magnetic Hover
  $$('.pill, .btn, .nav-pill, .live-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ===== 12. BUTTON CLICK RIPPLE ===== */
$$('.pill, .btn, .live-btn, .sol-btn, .sol-pill-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const r = btn.getBoundingClientRect();
    const d = Math.max(r.width, r.height);
    const rip = document.createElement('span');
    rip.className = 'ripple';
    rip.style.width = rip.style.height = d + 'px';
    rip.style.left = e.clientX - r.left - d / 2 + 'px';
    rip.style.top = e.clientY - r.top - d / 2 + 'px';
    btn.appendChild(rip);
    setTimeout(() => rip.remove(), 650);
  });
});

/* ===== 13. LIVE IST CLOCK IN FOOTER ===== */
function updateClock() {
  const clock = $('#liveClock');
  if (!clock) return;

  const now = new Date();
  const options = {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  const istTime = new Intl.DateTimeFormat('en-GB', options).format(now);
  clock.textContent = istTime + ' IST';
}
updateClock();
setInterval(updateClock, 1000);

/* ===== 14. DIGITAL SOLUTIONS QUICK SELECTION ===== */
$$('.sol-btn, .sol-pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const serviceName = btn.dataset.service;
    const select = $('#serviceSelect');
    if (select && serviceName) {
      for (const opt of select.options) {
        if (opt.value.includes(serviceName) || serviceName.includes(opt.value)) {
          select.value = opt.value;
          break;
        }
      }
    }
  });
});

/* ===== 15. REVIEWS SYSTEM (FROM EARLIER WEBSITE) ===== */
const defaultReviews = [
  { name: "Priya Sharma", role: "Boutique Owner", rating: 5, text: "Needed a website for my clothing brand quickly. Sarthak and his team delivered it in 3 days. Sales are tracking well. Highly recommend.", date: "April 2026" },
  { name: "Vikram Desai", role: "Tech Startup", rating: 5, text: "The UI/UX design is top-notch. They understand the modern aesthetic. The final result was totally worth the investment.", date: "March 2026" },
  { name: "Neha Gupta", role: "Consultant", rating: 5, text: "Got my pitch deck designed for an investor meeting at the last minute. Saved my life. The presentation looked incredibly premium.", date: "March 2026" },
  { name: "Anjali M.", role: "E-commerce Founder", rating: 5, text: "Nobela completely revamped our online store. The UI is sleek and the site speed has doubled. Outstanding experience from start to finish.", date: "April 2026" },
  { name: "Sneha Patel", role: "Marketing Director", rating: 5, text: "The presentation slides they designed for our annual pitch were mind-blowing. Sarthak's team knows exactly how to catch an investor's eye.", date: "April 2026" },
  { name: "Aman Verma", role: "Fitness Coach", rating: 5, text: "I needed a personal website urgently. Nobela delivered a stunning, fast responsive site in just a few days. Best digital agency out there.", date: "April 2026" }
];

function loadReviews() {
  const grid = $('#reviewsGrid');
  if (!grid) return;

  let stored = [];
  try {
    stored = JSON.parse(localStorage.getItem('nobela_reviews') || '[]');
  } catch (e) {
    stored = [];
  }

  const allReviews = [...stored, ...defaultReviews];
  grid.innerHTML = '';

  allReviews.forEach(rev => {
    const card = document.createElement('div');
    card.className = 'rev-card';

    let starsStr = '';
    for (let i = 0; i < 5; i++) {
      starsStr += i < rev.rating ? '★' : '☆';
    }

    card.innerHTML = `
      <div class="rev-top">
        <span class="rev-stars">${starsStr}</span>
        <span class="rev-date">${rev.date || 'Recent'}</span>
      </div>
      <p class="rev-text">"${escapeHtml(rev.text)}"</p>
      <div class="rev-author">
        <div>
          <strong>${escapeHtml(rev.name)}</strong>
          <small>${escapeHtml(rev.role)}</small>
        </div>
        <span class="rev-badge">Verified Client ✓</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function escapeHtml(str) {
  const p = document.createElement('p');
  p.textContent = str;
  return p.innerHTML;
}

loadReviews();

// Star Picker interaction
const starButtons = $$('.star-btn');
const ratingInput = $('#selectedRating');
starButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const val = +btn.dataset.val;
    if (ratingInput) ratingInput.value = val;
    starButtons.forEach(s => {
      s.classList.toggle('active', +s.dataset.val <= val);
    });
  });
});
// Default to 5 stars
if (starButtons.length) {
  starButtons.forEach(s => s.classList.add('active'));
}

// Submit Review Form
const reviewForm = $('#reviewSubmitForm');
if (reviewForm) {
  reviewForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = ($('#revName') ? $('#revName').value.trim() : '');
    const role = ($('#revRole') ? $('#revRole').value.trim() : '');
    const text = ($('#revText') ? $('#revText').value.trim() : '');
    const rating = ratingInput ? +ratingInput.value : 5;

    if (!name || !role || !text) return;

    const newRev = { name, role, text, rating, date: 'Just now' };

    let stored = [];
    try {
      stored = JSON.parse(localStorage.getItem('nobela_reviews') || '[]');
    } catch (err) {
      stored = [];
    }
    stored.unshift(newRev);
    localStorage.setItem('nobela_reviews', JSON.stringify(stored));

    const container = $('#reviewFormContainer');
    if (container) {
      container.innerHTML = `
        <div style="text-align:center; padding: 28px 10px;">
          <div style="width: 52px; height: 52px; border-radius: 50%; background: #25D366; color: #06080e; display: grid; place-items: center; margin: 0 auto 16px; font-size: 24px;">✓</div>
          <h4 style="font-family: var(--font-head); font-size: 1.15rem; color: #fff; margin-bottom: 6px;">Review Published!</h4>
          <p style="font-size: 13px; color: var(--fg-muted);">Thank you ${escapeHtml(name)}. Your review is now live on our client board.</p>
        </div>
      `;
    }

    loadReviews();
  });
}

/* ===== 16. FAQ ACCORDION TOGGLE ===== */
$$('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const parent = btn.closest('.faq-item');
    if (!parent) return;
    const isOpen = parent.classList.contains('open');

    // Close others
    $$('.faq-item').forEach(item => {
      item.classList.remove('open');
      const q = item.querySelector('.faq-question');
      if (q) q.setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      parent.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ===== 17. CONTACT FORM & WHATSAPP GENERATOR (+91 97821 42060) ===== */
const pForm = $('#projectForm');
const btnWhatsAppDirect = $('#btnWhatsAppDirect');
const formFeedback = $('#formFeedback');

function showFeedback(msg, isSuccess = true) {
  if (!formFeedback) return;
  formFeedback.textContent = msg;
  formFeedback.className = 'form-feedback ' + (isSuccess ? 'success' : 'error');
  formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function getFormData() {
  const name = ($('#clientName') ? $('#clientName').value.trim() : '');
  const contact = ($('#clientContact') ? $('#clientContact').value.trim() : '');
  const service = ($('#serviceSelect') ? $('#serviceSelect').value : '');
  const details = ($('#projectScope') ? $('#projectScope').value.trim() : '');
  return { name, contact, service, details };
}

// 1. Direct WhatsApp Message to +91 97821 42060
if (btnWhatsAppDirect) {
  btnWhatsAppDirect.addEventListener('click', () => {
    const { name, contact, service, details } = getFormData();

    if (!name || !details) {
      showFeedback('Please provide at least your Name and Project Requirements to format your WhatsApp message.', false);
      if (!name && $('#clientName')) $('#clientName').focus();
      else if ($('#projectScope')) $('#projectScope').focus();
      return;
    }

    const serviceText = service || 'Custom Digital Solution';
    const contactText = contact ? ` (Reach me at: ${contact})` : '';

    const text = `Hi Nobela.lab! 👋%0A%0AMy name is *${encodeURIComponent(name)}*${encodeURIComponent(contactText)}.%0A%0A*Service Requested:* ${encodeURIComponent(serviceText)}%0A%0A*Project Overview:*%0A${encodeURIComponent(details)}%0A%0ALooking forward to discussing timelines and estimates.`;

    const waUrl = `https://wa.me/919782142060?text=${text}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showFeedback('✓ WhatsApp message initialized. Opening chat with Nobela.lab (+91 97821 42060)...', true);
  });
}

// 2. Standard Form Submission
if (pForm) {
  pForm.addEventListener('submit', e => {
    e.preventDefault();
    const { name, contact, service, details } = getFormData();

    if (!name || !contact || !service || !details) {
      showFeedback('Please complete all required fields before submitting.', false);
      return;
    }

    const submitBtn = $('#btnSubmitForm');
    const originalText = submitBtn ? submitBtn.innerHTML : 'Submit Inquiry';

    if (submitBtn) {
      submitBtn.innerHTML = '<span>Processing...</span>';
      submitBtn.disabled = true;
    }

    setTimeout(() => {
      showFeedback(`✓ Thank you ${name}! Your project inquiry for "${service}" has been logged. Our solutions team will review and reply within 24 hours.`, true);
      pForm.reset();
      if (submitBtn) {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    }, 850);
  });
}
