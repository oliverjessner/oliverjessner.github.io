const controllers = new WeakMap();
const svgNamespace = 'http://www.w3.org/2000/svg';

/** Enhance server-rendered cards; native buttons keep pointer and keyboard input equivalent. */
export function initContentNetwork(root) {
  if (controllers.has(root)) return controllers.get(root);
  const stage = root.querySelector('[data-network-stage]');
  const svg = root.querySelector('[data-network-lines]');
  const explanation = root.querySelector('[data-network-explanation]');
  const selection = root.querySelector('[data-network-selection]');
  const relations = JSON.parse(root.querySelector('[data-network-relations]').textContent);
  const cards = new Map([...root.querySelectorAll('[data-network-card]')].map(card => [card.dataset.networkCard, card]));
  const abort = new AbortController();
  const options = { signal: abort.signal };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pulses = new Map();
  let pinned = null;
  let hovered = null;
  let focused = null;
  let drawnEdges = [];
  let frame = 0;
  let animateUntil = 0;
  let destroyed = false;

  const isVisible = id => Boolean(cards.get(id)?.getClientRects().length);
  const activeId = () => pinned || hovered || focused;
  const anchorFor = (id, kind) => cards.get(id).querySelector(`[data-network-anchor="${kind}"]`);

  function element(name, attributes) {
    const node = document.createElementNS(svgNamespace, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  // Connect the facing edges of the actual highlighted text bounds, including CSS transforms.
  function pointOnAnchor(rect, toward, origin) {
    const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const dx = toward.x - center.x;
    const dy = toward.y - center.y;
    const scale = Math.min(dx ? rect.width / 2 / Math.abs(dx) : Infinity, dy ? rect.height / 2 / Math.abs(dy) : Infinity);
    return { x: center.x + dx * (Number.isFinite(scale) ? scale : 0) - origin.left,
      y: center.y + dy * (Number.isFinite(scale) ? scale : 0) - origin.top };
  }

  function draw() {
    const origin = stage.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${origin.width} ${origin.height}`);
    for (const { relation, path, dots } of drawnEdges) {
      const a = anchorFor(relation.from, relation.anchor).getBoundingClientRect();
      const b = anchorFor(relation.to, relation.anchor).getBoundingClientRect();
      const start = pointOnAnchor(a, { x: b.left + b.width / 2, y: b.top + b.height / 2 }, origin);
      const end = pointOnAnchor(b, { x: a.left + a.width / 2, y: a.top + a.height / 2 }, origin);
      const middle = (start.x + end.x) / 2;
      path.setAttribute('d', `M ${start.x} ${start.y} C ${middle} ${start.y}, ${middle} ${end.y}, ${end.x} ${end.y}`);
      [start, end].forEach((point, index) => {
        dots[index].setAttribute('cx', point.x);
        dots[index].setAttribute('cy', point.y);
      });
    }
  }

  function tick(now) {
    frame = 0;
    if (destroyed || document.hidden) return;
    draw();
    // Sample only while an interaction's transform is settling, never during idle.
    if (!motion.matches && drawnEdges.length && now < animateUntil) frame = requestAnimationFrame(tick);
  }

  function scheduleDraw() {
    animateUntil = performance.now() + 260;
    if (!frame && !destroyed && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function render() {
    let active = activeId();
    if (active && !isVisible(active)) {
      pinned = hovered = focused = null;
      active = null;
    }
    const edges = active ? relations.filter(relation => (relation.from === active || relation.to === active)
      && isVisible(relation.from) && isVisible(relation.to)) : [];
    const connected = new Set(edges.flatMap(relation => [relation.from, relation.to]));
    if (active) root.dataset.networkActive = active;
    else delete root.dataset.networkActive;
    if (pinned) root.dataset.networkPinned = pinned;
    else delete root.dataset.networkPinned;

    for (const [id, card] of cards) {
      card.classList.toggle('is-selected', id === active);
      card.classList.toggle('is-connected', id !== active && connected.has(id));
      card.classList.toggle('is-muted', Boolean(active) && id !== active && !connected.has(id));
      card.querySelector('button').setAttribute('aria-pressed', String(id === pinned));
      card.querySelectorAll('[data-network-anchor]').forEach(anchor => anchor.classList.remove('is-highlighted'));
    }
    for (const relation of edges) {
      anchorFor(relation.from, relation.anchor).classList.add('is-highlighted');
      anchorFor(relation.to, relation.anchor).classList.add('is-highlighted');
    }
    const text = edges.length ? [...new Set(edges.map(relation => relation.label))].join(' · ') : '';
    if (explanation.textContent !== text) explanation.textContent = text;
    selection.textContent = pinned ? 'Auswahl fixiert. Erneut wählen oder Escape: lösen.' : 'Antippen oder klicken: Auswahl fixieren.';

    svg.replaceChildren();
    drawnEdges = edges.map(relation => {
      const group = element('g', { 'data-network-from': relation.from, 'data-network-to': relation.to, 'data-network-anchor': relation.anchor });
      const path = element('path', { class: 'network-link', 'data-network-kind': relation.anchor });
      const dots = [0, 1].map(() => element('circle', { class: 'network-link-dot', r: 3 }));
      group.append(path, ...dots);
      svg.append(group);
      return { relation, path, dots };
    });
    scheduleDraw();
  }

  function reset() {
    pinned = hovered = focused = null;
    render();
  }

  function releasePresses() {
    for (const [button, timer] of pulses) {
      clearTimeout(timer);
      button.classList.remove('is-pressing');
    }
    pulses.clear();
  }

  function pulse(button) {
    clearTimeout(pulses.get(button));
    button.classList.add('is-pressing');
    pulses.set(button, setTimeout(() => {
      button.classList.remove('is-pressing');
      pulses.delete(button);
      scheduleDraw();
    }, 140));
  }

  for (const [id, card] of cards) {
    const button = card.querySelector('button');
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovered = id;
      if (!pinned) render();
    }, options);
    card.addEventListener('pointerleave', () => {
      if (hovered === id) hovered = null;
      if (!pinned) render();
    }, options);
    button.addEventListener('focus', () => { focused = id; hovered = null; if (!pinned) render(); else scheduleDraw(); }, options);
    button.addEventListener('blur', () => { if (focused === id) focused = null; if (!pinned) render(); else scheduleDraw(); }, options);
    button.addEventListener('pointerdown', scheduleDraw, options);
    for (const type of ['keydown', 'keyup']) button.addEventListener(type, event => {
      if (event.key === 'Enter' || event.key === ' ') scheduleDraw();
    }, options);
    button.addEventListener('click', () => {
      if (pinned === id) reset();
      else { pinned = id; hovered = focused = null; render(); }
      pulse(button);
    }, options);
  }
  root.addEventListener('click', event => { if (!event.target.closest('[data-network-card]')) reset(); }, options);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && activeId()) { reset(); releasePresses(); }
  }, options);
  window.addEventListener('blur', () => { hovered = focused = null; releasePresses(); render(); }, options);
  document.addEventListener('visibilitychange', () => {
    releasePresses();
    cancelAnimationFrame(frame);
    frame = 0;
    if (!document.hidden) render();
  }, options);
  window.addEventListener('resize', render, options);
  for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, () => {
    if (activeId()) scheduleDraw();
  }, options);
  motion.addEventListener('change', render, options);
  const observer = new ResizeObserver(render);
  observer.observe(stage);
  cards.forEach(card => observer.observe(card.querySelector('button')));
  Promise.resolve(document.fonts?.ready).then(() => { if (!destroyed) render(); });
  render();

  const cleanup = () => {
    if (destroyed) return;
    destroyed = true;
    abort.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    releasePresses();
    reset();
    controllers.delete(root);
  };
  controllers.set(root, cleanup);
  return cleanup;
}

document.querySelectorAll('[data-content-network]').forEach(initContentNetwork);
