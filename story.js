(() => {
  const shell = document.querySelector('.deck-shell');
  const deck = document.querySelector('.deck');
  if (!shell || !deck) return;
  const slides = [...deck.querySelectorAll('.slide')];
  const ticks = [...shell.querySelectorAll('.deck-rail a')];
  const controls = shell.querySelector('.deck-ctl');
  const count = shell.querySelector('.deck-count');
  const previous = shell.querySelector('.deck-prev');
  const next = shell.querySelector('.deck-next');
  const header = document.querySelector('.top');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pad = number => String(number).padStart(2, '0');
  let current = -1;
  let hashTimer = 0;
  let frame = 0;

  const headerHeight = () => header && getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
  const position = () => Math.max(0, Math.min(slides.length - 1, Math.round(deck.scrollLeft / Math.max(1, deck.clientWidth))));

  const fit = () => {
    shell.style.setProperty('--header-h', `${headerHeight()}px`);
    deck.style.height = current >= 0 ? `${slides[current].offsetHeight}px` : '';
  };

  const align = () => {
    const top = shell.getBoundingClientRect().top - headerHeight();
    if (top < -4) window.scrollTo({ top: window.scrollY + top, behavior: 'auto' });
  };

  const writeHash = () => {
    const wanted = current > 0 ? `#${slides[current].id}` : '';
    if (location.hash === wanted) return;
    try { history.replaceState(null, '', wanted || location.pathname + location.search); } catch {}
  };

  const sync = () => {
    ticks.forEach((tick, index) => {
      tick.classList.toggle('done', index < current);
      if (index === current) tick.setAttribute('aria-current', 'true'); else tick.removeAttribute('aria-current');
    });
    if (count) count.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
    if (previous) previous.disabled = current === 0;
    if (next) next.disabled = current === slides.length - 1;
    fit();
    clearTimeout(hashTimer);
    hashTimer = setTimeout(writeHash, 250);
  };

  const settle = () => {
    frame = 0;
    const index = position();
    if (index === current) return;
    const moved = current >= 0;
    current = index;
    sync();
    if (moved) align();
  };

  const go = index => {
    const target = Math.max(0, Math.min(slides.length - 1, index));
    deck.scrollTo({ left: slides[target].offsetLeft - slides[0].offsetLeft, behavior: reduced.matches ? 'auto' : 'smooth' });
    align();
  };

  deck.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(settle); }, { passive: true });

  shell.addEventListener('click', event => {
    const link = event.target.closest && event.target.closest('a[href^="#s-"]');
    if (!link) return;
    const index = slides.findIndex(slide => `#${slide.id}` === link.getAttribute('href'));
    if (index < 0) return;
    event.preventDefault();
    go(index);
  });

  if (previous) previous.addEventListener('click', () => go(current - 1));
  if (next) next.addEventListener('click', () => go(current + 1));

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const target = event.target;
    if (target && target.closest && target.closest('.diagram, input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    go(current + (event.key === 'ArrowRight' ? 1 : -1));
  });

  window.addEventListener('resize', () => {
    if (current >= 0) deck.scrollLeft = slides[current].offsetLeft - slides[0].offsetLeft;
    fit();
  });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(fit);
    slides.forEach(slide => observer.observe(slide));
  }

  shell.classList.add('live');
  if (controls) controls.hidden = false;
  const opened = slides.findIndex(slide => `#${slide.id}` === location.hash);
  if (opened > 0) deck.scrollTo({ left: slides[opened].offsetLeft - slides[0].offsetLeft, behavior: 'instant' });
  settle();
})();
