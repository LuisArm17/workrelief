/* ============================================================
   CORE.JS — Shared utilities for all pitch presentations
   ============================================================ */

'use strict';

/* ─── Progress Bar ─── */
export function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width    = pct + '%';
  }, { passive: true });
}

/* ─── Nav scroll class ─── */
export function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ─── Animated Counters ─── */
/**
 * animateCounter(el, target, duration, suffix)
 * el      : DOM element whose innerText will be updated
 * target  : final numeric value
 * duration: animation duration in seconds (default 2)
 * suffix  : string appended after number (e.g. '%', 'K')
 * prefix  : string prepended before number (e.g. '-')
 */
export function animateCounter(el, target, duration = 2, suffix = '', prefix = '') {
  if (!window.gsap) return;
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration,
    ease: 'power2.out',
    snap: { val: target % 1 === 0 ? 1 : 0.1 },
    onUpdate() {
      el.textContent = prefix + (target % 1 === 0
        ? Math.round(obj.val).toLocaleString('es-CL')
        : obj.val.toFixed(1));
    },
    onComplete() {
      el.textContent = prefix + target.toLocaleString('es-CL') + suffix;
    }
  });
}

/**
 * initCounters() — Find all [data-counter] elements and animate on viewport entry
 * Usage in HTML:
 *   <span class="counter-num"
 *         data-target="31"
 *         data-suffix="%"
 *         data-prefix="-"
 *         data-duration="2.5">0</span>
 */
export function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target   = parseFloat(entry.target.dataset.target);
        const suffix   = entry.target.dataset.suffix   || '';
        const prefix   = entry.target.dataset.prefix   || '';
        const duration = parseFloat(entry.target.dataset.duration) || 2;
        animateCounter(entry.target, target, duration, suffix, prefix);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ─── Video Autoplay on Viewport (phone mockups) ─── */
export function initPhoneVideos() {
  const videos = document.querySelectorAll('.phone__screen video');
  if (!videos.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.3 });

  videos.forEach(v => {
    v.muted = true;
    v.loop  = true;
    v.playsInline = true;
    observer.observe(v);
  });
}

/* ─── Video on Hover (cards) ─── */
export function initCardVideos() {
  const cards = document.querySelectorAll('.video-card');
  cards.forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;
    video.muted = true;
    video.loop  = true;
    video.playsInline = true;
    card.addEventListener('mouseenter', () => video.play().catch(() => {}));
    card.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
  });
}

/* ─── Staggered fade-in for generic elements ─── */
export function initFadeIns() {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.utils.toArray('.fade-up').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: (i % 4) * 0.1,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
}

/* ─── Tab system (CSS-driven, JS only toggles classes) ─── */
export function initTabs(containerSelector = '.tabs') {
  document.querySelectorAll(containerSelector).forEach(container => {
    const btns   = container.querySelectorAll('.tab-btn');
    const panels = container.querySelectorAll('.tab-panel');
    btns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('is-active'));
        panels.forEach(p => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        panels[i]?.classList.add('is-active');
      });
    });
    // activate first by default
    btns[0]?.classList.add('is-active');
    panels[0]?.classList.add('is-active');
  });
}

/* ─── Chart.js lazy init ─── */
export function initChartOnScroll(canvasId, chartConfig) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !window.Chart) return;
  let initialized = false;
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !initialized) {
      initialized = true;
      new Chart(canvas, chartConfig);
    }
  }, { threshold: 0.3 });
  observer.observe(canvas);
}
