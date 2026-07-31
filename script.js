(() => {
  const intro = document.getElementById('hd-intro');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (intro && !reduceMotion) {
    const streakLayer = document.getElementById('hd-intro-streaks');
    const streakCount = 40;
    const length = Math.hypot(window.innerWidth, window.innerHeight) * 0.65;
    for (let i = 0; i < streakCount; i++) {
      const el = document.createElement('div');
      el.className = 'hd-streak';
      const angle = (360 / streakCount) * i + (Math.random() * 6 - 3);
      el.style.setProperty('--angle', `${angle}deg`);
      el.style.width = `${length}px`;
      el.style.animationDelay = `${Math.random() * 140}ms`;
      streakLayer.appendChild(el);
    }
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => {
      intro.classList.add('hd-intro-out');
      document.body.style.overflow = '';
    }, 1400);
    intro.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'opacity') intro.remove();
    });
  } else if (intro) {
    intro.remove();
  }

  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach((el) => io.observe(el));

  const glow1 = document.getElementById('hd-glow-1');
  const glow2 = document.getElementById('hd-glow-2');
  let glowTicking = false;
  window.addEventListener('scroll', () => {
    if (glowTicking) return;
    glowTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      if (glow1) glow1.style.transform = `translateY(${y * 0.15}px)`;
      if (glow2) glow2.style.transform = `translateY(${y * -0.08}px)`;
      glowTicking = false;
    });
  }, { passive: true });

  const heroWrap = document.getElementById('hd-hero-wrap');
  const heroContent = document.getElementById('hd-hero-content');
  let heroTicking = false;
  const updateHero = () => {
    if (heroTicking || !heroWrap || !heroContent) return;
    heroTicking = true;
    requestAnimationFrame(() => {
      const rect = heroWrap.getBoundingClientRect();
      const total = heroWrap.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
      const scale = 1 - progress * 0.18;
      const opacity = 1 - progress * 0.85;
      const translateY = progress * -40;
      heroContent.style.transform = `scale(${scale}) translateY(${translateY}px)`;
      heroContent.style.opacity = String(opacity);
      heroTicking = false;
    });
  };
  window.addEventListener('scroll', updateHero, { passive: true });
  updateHero();
})();
