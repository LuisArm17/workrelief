/* ============================================================
   MAIN.JS — Equilibra pitch deck animations (GSAP + ScrollTrigger)
   ============================================================ */

'use strict';

/* ─── Import shared utilities ─── */
import {
  initProgressBar,
  initNav,
  initCounters,
  initPhoneVideos,
  initCardVideos,
  initFadeIns,
  initTabs,
  initChartOnScroll
} from '../../../shared/js/core.js';

/* ─── Bootstrap ─── */
window.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  initProgressBar();
  initNav();
  initCounters();
  initPhoneVideos();
  initCardVideos();
  initFadeIns();
  initTabs('.solution-tabs');

  initHeroAnimation();
  initProblemSection();
  initSolutionSection();
  initKPISection();
  initEvidenceSection();
  initGrowthChart();
  initDiffSection();
  initCloserSection();
});

/* ─── 1. HERO ─── */
function initHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo('.hero-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
    .fromTo('.hero-title',   { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, '-=0.4')
    .fromTo('.hero-subtitle',{ opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .fromTo('.hero-cta',     { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.5')
    .fromTo('.hero-scroll',  { opacity: 0 },         { opacity: 1, duration: 0.6 }, '-=0.2')
    .fromTo('.hero-blob--1', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 }, 0.2)
    .fromTo('.hero-blob--2', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 }, 0.5);
}

/* ─── 2. PROBLEM SECTION ─── */
function initProblemSection() {
  const section = document.querySelector('#problem');
  if (!section) return;

  gsap.fromTo('#problem .section-label',
    { opacity: 0, x: -20 },
    {
      opacity: 1, x: 0, duration: 0.7,
      scrollTrigger: { trigger: '#problem', start: 'top 75%' }
    }
  );
  gsap.fromTo('#problem .text-h1',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0, duration: 0.9,
      scrollTrigger: { trigger: '#problem', start: 'top 70%' }
    }
  );

  gsap.utils.toArray('#problem .problem-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 82%', toggleActions: 'play none none reverse' }
      }
    );
  });
}

/* ─── 3. SOLUTION SECTION (PINNED + TABS) ─── */
function initSolutionSection() {
  const section = document.querySelector('#solution');
  if (!section) return;

  // Intro animation
  gsap.fromTo('#solution .solution-intro > *',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#solution', start: 'top 75%' }
    }
  );

  // Animate tab panels on button click (tabs already handled by initTabs)
  // Additional: highlight active tab with GSAP
  document.querySelectorAll('.solution-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      gsap.fromTo('.tab-panel.is-active .solution-tab-content > *',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out', delay: 0.05 }
      );
    });
  });
}

/* ─── 4. KPI SECTION ─── */
function initKPISection() {
  const section = document.querySelector('#kpis');
  if (!section) return;

  gsap.fromTo('#kpis .kpi-section-header > *',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0, stagger: 0.12, duration: 0.8,
      scrollTrigger: { trigger: '#kpis', start: 'top 75%' }
    }
  );

  gsap.utils.toArray('#kpis .kpi-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1, scale: 1,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '#kpis .kpi-grid', start: 'top 80%', toggleActions: 'play none none reverse' }
      }
    );
  });
}

/* ─── 5. EVIDENCE SECTION ─── */
function initEvidenceSection() {
  gsap.utils.toArray('.study-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0,
        duration: 0.7,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
      }
    );
  });
}

/* ─── 6. GROWTH CHART ─── */
function initGrowthChart() {
  initChartOnScroll('growthChart', {
    type: 'line',
    data: {
      labels: ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6'],
      datasets: [
        {
          label: 'Reducción de estrés percibido (%)',
          data: [8, 15, 23, 31, 38, 44],
          borderColor: '#3bffd8',
          backgroundColor: 'rgba(59,255,216,0.08)',
          pointBackgroundColor: '#3bffd8',
          pointRadius: 5,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Mejora en productividad autoreportada (%)',
          data: [5, 10, 17, 24, 30, 38],
          borderColor: '#1a6fff',
          backgroundColor: 'rgba(26,111,255,0.06)',
          pointBackgroundColor: '#1a6fff',
          pointRadius: 5,
          tension: 0.4,
          fill: true
        }
      ]
    },
    options: {
      animation: { duration: 1800, easing: 'easeInOutQuart' },
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#7b97b3',
            font: { family: "'DM Sans', sans-serif", size: 12 },
            boxWidth: 12,
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: '#0e161f',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#edf2f7',
          bodyColor: '#7b97b3',
          padding: 12,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: +${ctx.parsed.y}%`
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#7b97b3', font: { family: "'DM Sans', sans-serif" } }
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: {
            color: '#7b97b3',
            font: { family: "'DM Sans', sans-serif" },
            callback: v => v + '%'
          },
          beginAtZero: true,
          max: 50
        }
      }
    }
  });
}

/* ─── 7. DIFFERENTIATOR SECTION (PINNED) ─── */
function initDiffSection() {
  const section = document.querySelector('#differentiator');
  if (!section) return;

  // Pin the section and animate text on scroll
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: 'top top',
      end: '+=100%',
      scrub: 1,
    }
  });

  tl.fromTo('.diff-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 })
    .fromTo('.diff-statement', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.1')
    .fromTo('.diff-body',     { opacity: 0 },          { opacity: 1, duration: 0.4 }, '-=0.1')
    .to('.diff-statement em', { backgroundSize: '100% 100%', duration: 0.3 }, '+=0.1');
}

/* ─── 8. CLOSER SECTION (PINNED) ─── */
function initCloserSection() {
  const section = document.querySelector('#closer');
  if (!section) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: 'top top',
      end: '+=80%',
      scrub: 1
    }
  });

  tl.fromTo('.closer-tagline', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 })
    .fromTo('.closer-logo',    { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5 }, '-=0.2')
    .fromTo('.closer-sub',     { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.3 }, '-=0.1')
    .fromTo('.closer-cta',     { opacity: 0 }, { opacity: 1, duration: 0.3 }, '-=0.05');
}
