// Progressive enhancement: the page is complete without JS.
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- Light / dark mode -----
  const modeBtn = document.getElementById('modeBtn');
  const meta = document.querySelector('meta[name="theme-color"]');
  const applyMode = (dark) => {
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    modeBtn?.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    meta?.setAttribute('content', dark ? '#0d1424' : '#fbfaf7');
  };
  applyMode(root.dataset.theme === 'dark');
  modeBtn?.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    applyMode(dark);
    try { localStorage.setItem('mst-mode', dark ? 'dark' : 'light'); } catch (e) {}
  });

  // ----- Header border once the page scrolls -----
  const header = document.querySelector('.site-header');
  const onScroll = () => header?.classList.toggle('scrolled', scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Reveal project tiles as they scroll in -----
  const tiles = document.querySelectorAll('.tile');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en, i) => {
        if (!en.isIntersecting) return;
        en.target.style.transitionDelay = `${(i % 4) * 70}ms`;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    tiles.forEach((t) => io.observe(t));
  } else {
    tiles.forEach((t) => t.classList.add('in'));
  }
})();
