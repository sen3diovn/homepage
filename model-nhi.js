(() => {
  const models = [...document.querySelectorAll('.mini-model')];
  const toggle = document.querySelector('.motion-toggle');
  if (!models.length || !toggle) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let paused = false;
  try {
    paused = localStorage.getItem('sen3d-motion') === 'paused';
  } catch (_) {}
  const rand = (min, max) => min + Math.random() * (max - min);
  const now = () => performance.now();
  const state = models.map((element, index) => ({
    element,
    section: element.closest('.has-mini-model'),
    type: (element.getAttribute('src') || '').split('/').pop().replace('.webp', ''),
    index,
    width: 0,
    range: 0,
    x: 0,
    from: 0,
    target: 0,
    start: 0,
    elapsed: 0,
    duration: 0,
    restUntil: 0,
    phase: rand(0, 7),
    visible: false,
    scrollAngle: 0,
    scrollVelocity: 0,
    hoverAt: 0,
    jumpAt: 0,
    jumpUntil: 0,
    walkBlend: 0,
    lean: 0,
    startleAt: 0,
    startleUntil: 0,
    gearAngle: 0
  }));
  let frame = 0;
  let last = 0;
  let previousWidth = window.innerWidth;
  let previousScroll = window.scrollY;
  let scrollTime = now();
  function measure() {
    state.forEach((item) => {
      item.element.style.translate = '0px 0px';
      item.element.style.rotate = '0deg';
      item.element.style.scale = '1';
      const width = item.section.getBoundingClientRect().width;
      item.width = item.element.getBoundingClientRect().width;
      if (window.innerWidth >= 1700) {
        const rect = item.element.getBoundingClientRect();
        item.range = item.element.classList.contains('mini-model--left') ? -Math.min(28, Math.max(0, rect.left)) : Math.min(28, Math.max(0, window.innerWidth - rect.right));
      } else {
        const cap = item.type === 'hoa-sen' ? 60 : (window.innerWidth <= 640 ? width * 0.4 : Math.min(260, width * 0.28));
        item.range = item.element.classList.contains('mini-model--left') ? Math.max(0, cap) : -Math.max(0, cap);
      }
      item.x = 0;
      item.from = 0;
      item.target = 0;
      item.start = 0;
      item.elapsed = 0;
      item.restUntil = now() + rand(300, 1500);
    });
  }
  function pickTarget(item) {
    const size = Math.abs(item.range);
    if (!size) return item.x;
    const sign = Math.sign(item.range);
    const here = Math.abs(item.x);
    const gap = size * 0.35;
    const below = Math.max(0, here - gap);
    const above = Math.max(0, size - (here + gap));
    const pick = rand(0, below + above);
    return sign * (pick < below ? pick : here + gap + (pick - below));
  }
  function syncToggle() {
    toggle.setAttribute('aria-pressed', String(paused));
    const lang = document.documentElement.lang === 'en' ? 'en' : 'vi';
    toggle.textContent = lang === 'en' ? (paused ? 'Play motion' : 'Pause motion') : (paused ? 'Bật chuyển động' : 'Dừng chuyển động');
    toggle.hidden = reduced.matches;
  }
  function stopFrame() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
  function wake() {
    if (!frame && !paused && !reduced.matches && !document.hidden && state.some((item) => item.visible)) frame = requestAnimationFrame(tick);
  }
  function reset() {
    stopFrame();
    state.forEach((item) => {
      item.element.style.translate = '0px 0px';
      item.element.style.rotate = '0deg';
      item.element.style.scale = '1';
      item.x = 0;
      item.from = 0;
      item.target = 0;
      item.start = 0;
      item.elapsed = 0;
      item.walkBlend = 0;
      item.lean = 0;
      item.scrollAngle = 0;
      item.scrollVelocity = 0;
      item.startleAt = 0;
      item.startleUntil = 0;
      item.jumpUntil = 0;
      item.gearAngle = 0;
      item.restUntil = now() + rand(300, 1500);
    });
  }
  function updateDauPhun(item, time, y, angle) {
    if (item.start && item.startleAt) item.startleAt = 0;
    if (item.startleAt && time >= item.startleAt) {
      item.startleUntil = time + 420;
      item.startleAt = 0;
    }
    if (item.startleUntil) {
      const progress = Math.max(0, Math.min(1, (time - (item.startleUntil - 420)) / 420));
      y -= Math.max(0, Math.sin(Math.PI * progress)) * 16;
      angle += Math.sin(progress * 60) * (1 - progress) * 2;
      if (time >= item.startleUntil) item.startleUntil = 0;
    }
    return { y, angle };
  }
  function updateCharacter(item, time, dt, step, walking, y, angle, scaleX, scaleY) {
    const still = 1 - item.walkBlend;
    if (item.type === 'may-in') angle += Math.sin(item.phase * 3) * 4 * still;
    if (item.type === 'mu-tot-nghiep') y -= (Math.sin(item.phase * 2) + 1) * 2 * still;
    if (item.type === 'cuon-nhua') angle += (Math.sin(item.phase * 8) * 10 * item.walkBlend) + (Math.sin(item.phase * 2.5) * 5 * still);
    if (item.type === 'dau-phun') ({ y, angle } = updateDauPhun(item, time, y, angle));
    if (item.type === 'banh-rang') {
      const gearTarget = Math.round(Math.sin(item.phase * 1.8) * 2) * 6;
      item.gearAngle += (gearTarget - item.gearAngle) * Math.min(1, dt / 90);
      angle += item.gearAngle * still;
    }
    if (item.type === 'thuyen') {
      y -= Math.sin(item.phase * 1.4) * 4 * still;
      angle += Math.sin(item.phase * 1.2) * 3 * still;
    }
    if (item.type === 'khoi-lap-phuong') angle += Math.sin(item.phase * 0.7) * 5 * still;
    if (item.type === 'hoa-sen') {
      scaleX *= 1 + Math.sin(item.phase * 1.2) * 0.02 * still;
      scaleY *= 1 + Math.sin(item.phase * 1.2) * 0.02 * still;
      angle += Math.sin(item.phase * 0.7) * 2 * still;
    }
    if (item.jumpUntil && item.type !== 'dau-phun' && time < item.jumpUntil) y -= Math.sin((time - (item.jumpUntil - 350)) / 350 * Math.PI) * 18;
    return { y, angle, scaleX, scaleY };
  }
  function tick(time) {
    frame = 0;
    if (paused || reduced.matches || document.hidden) return;
    const dt = last ? Math.min(50, time - last) : 0;
    last = time;
    state.forEach((item) => {
      if (!item.visible) return;
      item.phase += dt / 1000;
      if (Math.abs(item.scrollVelocity) < 0.01) item.scrollVelocity = 0;
      item.scrollAngle += (item.scrollVelocity - item.scrollAngle) * Math.min(1, dt / 90);
      item.scrollVelocity *= Math.pow(0.04, dt / 1000);
      if (item.start) item.elapsed += dt;
      const t = item.start ? Math.min(1, item.elapsed / item.duration) : 1;
      const eased = t * t * (3 - 2 * t);
      item.x = item.from + (item.target - item.from) * eased;
      if (t >= 1 && item.start) {
        item.start = 0;
        item.restUntil = time + rand(1500, 4000);
        item.startleAt = item.type === 'dau-phun' ? time + 500 : 0;
      }
      if (!item.start && time >= item.restUntil) {
        item.from = item.x;
        item.target = pickTarget(item);
        item.duration = Math.abs(item.target - item.from) / rand(28, 60) * 1000;
        item.elapsed = 0;
        item.start = item.duration ? time : 0;
      }
      const walking = Boolean(item.start);
      const blend = 1 - Math.exp(-dt / 160);
      item.walkBlend += ((walking ? 1 : 0) - item.walkBlend) * blend;
      const step = Math.abs(Math.sin(item.phase * 8));
      let y = -step * 5 * item.walkBlend;
      let angle = item.scrollAngle;
      item.lean += ((walking ? (item.target >= item.from ? 4 : -4) : 0) - item.lean) * blend;
      let scaleX = 1;
      let scaleY = 1;
      ({ y, angle, scaleX, scaleY } = updateCharacter(item, time, dt, step, walking, y, angle, scaleX, scaleY));
      const squash = Math.pow(1 - step, 4) * item.walkBlend;
      scaleX *= 1 + 0.03 * squash;
      scaleY *= 1 - 0.03 * squash;
      item.element.style.translate = `${item.x.toFixed(2)}px ${Math.min(0, y).toFixed(2)}px`;
      item.element.style.rotate = `${Math.max(-16, Math.min(16, angle + item.lean)).toFixed(2)}deg`;
      item.element.style.scale = `${scaleX.toFixed(3)} ${scaleY.toFixed(3)}`;
    });
    wake();
  }
  measure();
  syncToggle();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const item = state.find((candidate) => candidate.element === entry.target);
      if (!item) return;
      item.visible = entry.isIntersecting;
      if (item.visible && !item.restUntil) item.restUntil = now() + rand(300, 1500);
    });
    if (state.some((item) => item.visible)) wake();
    else stopFrame();
  });
  state.forEach((item) => observer.observe(item.element));
  window.addEventListener('resize', () => {
    if (window.innerWidth !== previousWidth) {
      previousWidth = window.innerWidth;
      measure();
    }
    wake();
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopFrame();
    else {
      last = 0;
      wake();
    }
  });
  reduced.addEventListener('change', () => {
    syncToggle();
    if (reduced.matches) reset();
    else wake();
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    try {
      localStorage.setItem('sen3d-motion', paused ? 'paused' : 'playing');
    } catch (_) {}
    syncToggle();
    if (paused) reset();
    else wake();
  });
  document.addEventListener('sen3d:languagechange', syncToggle);
  window.addEventListener('scroll', () => {
    const time = now();
    const delta = window.scrollY - previousScroll;
    const velocity = delta / Math.max(16, time - scrollTime) * 16;
    state.forEach((item) => {
      item.scrollVelocity = Math.max(-6, Math.min(6, velocity * 0.35));
    });
    previousScroll = window.scrollY;
    scrollTime = time;
    wake();
  }, { passive: true });
  if (finePointer.matches) window.addEventListener('pointermove', (event) => {
    state.forEach((item) => {
      const rect = item.element.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2));
      if (distance < 120 && now() - item.hoverAt > 1500) {
        item.hoverAt = now();
        item.jumpUntil = now() + 350;
        item.jumpAt = now();
        wake();
      }
    });
  }, { passive: true });
  if (paused || reduced.matches) reset();
})();
