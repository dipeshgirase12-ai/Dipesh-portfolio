 // ==========================================
// 2026 REDESIGN - BENTO GRID & INTERACTIONS
// Added on top of existing script.js.
// Safe: every enhancement degrades gracefully.
// ==========================================

(function () {
  'use strict';

  // ----------------------------------------------------------
  // 0. ACTIVATE BENTO HERO (one-line revert: remove this line)
  // ----------------------------------------------------------
  const heroSection = document.getElementById('home');
  if (heroSection) {
    heroSection.classList.add('bento-active');
  }

  // Defensive: if the inline head script didn't run, still gate reveals.
  if (!document.documentElement.classList.contains('js-enabled')) {
    document.documentElement.classList.add('js-enabled');
  }

  // ----------------------------------------------------------
  // 1. SCROLL-TRIGGERED REVEAL ANIMATIONS
  //    Gated behind .js-enabled. Safety timeout force-reveals
  //    everything so content is never permanently hidden.
  // ----------------------------------------------------------
  (function initScrollReveals() {
    const revealElements = document.querySelectorAll('[data-reveal]');

    // Fallback for browsers without IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      revealElements.forEach(el => el.classList.add('revealed'));
      return;
    }

    try {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      });

      revealElements.forEach(el => revealObserver.observe(el));

      // Safety net: force-reveal anything still hidden after 4s
      // (protects against observer edge cases, e.g. inside display:none)
      setTimeout(() => {
        revealElements.forEach(el => el.classList.add('revealed'));
      }, 4000);
    } catch (e) {
      revealElements.forEach(el => el.classList.add('revealed'));
    }
  })();

  // ----------------------------------------------------------
  // 2. BENTO HERO BUTTONS
  // ----------------------------------------------------------
  (function initHeroButtons() {
    const viewWorkBtn = document.getElementById('bentoViewWork');
    const contactBtn = document.getElementById('bentoContact');

    if (viewWorkBtn) {
      viewWorkBtn.addEventListener('click', () => {
        const projects = document.getElementById('projects');
        if (projects) projects.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (contactBtn) {
      contactBtn.addEventListener('click', () => {
        const contact = document.getElementById('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      });
    }
  })();

  // ----------------------------------------------------------
  // 3. LIVE GITHUB STATS (graceful fallback to placeholders)
  // ----------------------------------------------------------
  (function initGitHubStats() {
    const els = {
      repos: document.getElementById('ghRepos'),
      stars: document.getElementById('ghStars'),
      followers: document.getElementById('ghFollowers'),
      following: document.getElementById('ghFollowing')
    };

    const hasAny = els.repos || els.stars || els.followers || els.following;
    if (!hasAny) return;

    const username = 'dipeshgirase12-ai';
    const setText = (el, value) => { if (el) el.textContent = value; };

    fetch('https://api.github.com/users/' + username)
      .then(res => {
        if (!res.ok) throw new Error('GitHub API error');
        return res.json();
      })
      .then(user => {
        setText(els.repos, user.public_repos != null ? user.public_repos : '-');
        setText(els.followers, user.followers != null ? user.followers : '-');
        setText(els.following, user.following != null ? user.following : '-');
      })
      .catch(() => {
        // Silent fallback - keep placeholders
        setText(els.repos, '-');
        setText(els.followers, '-');
        setText(els.following, '-');
      });

    // Total stars requires summing stargazers across repos
    fetch('https://api.github.com/users/' + username + '/repos?per_page=100&sort=updated')
      .then(res => {
        if (!res.ok) throw new Error('GitHub API error');
        return res.json();
      })
      .then(repos => {
        const totalStars = Array.isArray(repos)
          ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
          : 0;
        setText(els.stars, totalStars);
      })
      .catch(() => {
        setText(els.stars, '-');
      });
  })();

  // ----------------------------------------------------------
  // 4. BENTO HERO PARALLAX (lightweight)
  //    Uses translate3d so it doesn't fight the reveal transform.
  // ----------------------------------------------------------
  (function initBentoParallax() {
    const bentoHero = document.querySelector('.bento-hero');
    const heroMain = bentoHero ? bentoHero.querySelector('.bento-hero-main') : null;
    if (!bentoHero || !heroMain) return;

    // Wait for reveal to finish before enabling parallax
    setTimeout(() => {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight * 0.8) {
              heroMain.style.transform = 'translate3d(0, ' + (scrolled * 0.06) + 'px, 0)';
            }
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }, 800);
  })();

})();
