// Section motion for agentforge (#targets, the hero already has its own canvas): one rule in .agentforge.yaml fans out as sparks to every agent's config file; a click re-forges all of them.
(() => {
  const hero = document.querySelector('#targets');
  if (!hero) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'site-motion';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;border-radius:inherit';
  hero.style.position = 'relative';
  hero.style.isolation = 'isolate';
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: 0.5, y: 0.5, inside: false };
  let w = 0, h = 0, raf = 0, visible = true, t = 0, band = 0;
  const color = (name, fb) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const table = hero.querySelector('.tblw'); // draw only in the heading band above the opaque table
    band = table ? Math.max(160, table.offsetTop - 12) : h * 0.4;
    draw();
  }

  // --- subject-specific state and drawing ---
  const names = ['Cursor', 'Claude Code', 'Windsurf', 'Antigravity', 'Copilot', 'Aider', 'Cline', 'Codex', 'Gemini'];
  const lit = names.map(() => 0), sparks = [];
  let flash = 0, nextIdle = 0;
  const cubic = (a, b, c, d, u) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c + u ** 3 * d;

  function draw() {
    const molt = color('--molt', '#f0a04b'), amb = color('--amb', '#e8b04b'), ok = color('--ok', '#5fd6a0'), dim = color('--dim', '#8089a8');
    ctx.clearRect(0, 0, w, h);
    const rtl = document.documentElement.dir === 'rtl', dir = rtl ? -1 : 1;
    const R = Math.min(320, w * 0.34), edge = rtl ? 16 : w - 16, tx = edge - dir * 84, sx = tx - dir * R * 0.8;
    const top = 34, bot = band - 14, sy = (top + bot) / 2, ty = i => top + (bot - top) * i / (names.length - 1);
    const py = pointer.y * h, hov = pointer.inside && py < band + 20 ? names.reduce((m, _, i) => Math.abs(ty(i) - py) < Math.abs(ty(m) - py) ? i : m, 0) : -1;
    const path = (i, u) => ({ x: cubic(sx, sx + dir * R * 0.45, tx - dir * R * 0.35, tx, u), y: cubic(sy, sy, ty(i), ty(i), u) });
    if (flash > 0) flash -= 1;
    ctx.lineWidth = 1.2; ctx.font = '10px ui-monospace, Menlo, Consolas, monospace'; ctx.textAlign = rtl ? 'right' : 'left'; ctx.textBaseline = 'middle';
    names.forEach((n, i) => {
      if (lit[i] > 0) lit[i] -= 1;
      const on = i === hov || lit[i] > 0;
      ctx.globalAlpha = on ? 0.32 : 0.12; ctx.strokeStyle = molt;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(sx + dir * R * 0.45, sy, tx - dir * R * 0.35, ty(i), tx, ty(i)); ctx.stroke();
      ctx.globalAlpha = on ? 0.5 : 0.22; ctx.fillStyle = lit[i] ? ok : molt;
      ctx.beginPath(); ctx.arc(tx, ty(i), 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = lit[i] ? ok : dim; ctx.fillText(n + (lit[i] ? ' ✓' : ''), tx + dir * 9, ty(i));
    });
    // the single rule card everything is forged from
    ctx.globalAlpha = 0.22 + flash / 100; ctx.fillStyle = ctx.strokeStyle = molt; ctx.lineWidth = 1.5;
    ctx.strokeRect(sx - 24, sy - 17, 48, 34);
    [30, 22, 26].forEach((lw, k) => ctx.fillRect(rtl ? sx + 16 - lw : sx - 16, sy - 9 + k * 8, lw, 3));
    ctx.globalAlpha = 0.3; ctx.fillStyle = dim; ctx.textAlign = 'center'; ctx.fillText('.agentforge.yaml', sx, sy + 28);
    // sparks travelling down the fan
    if (--nextIdle <= 0) { sparks.push({ i: hov >= 0 && Math.random() < 0.6 ? hov : Math.floor(Math.random() * names.length), t: 0 }); nextIdle = hov >= 0 ? 14 : 30; }
    for (let k = sparks.length - 1; k >= 0; k--) {
      const s = sparks[k];
      s.t += 0.016;
      if (s.t >= 1) { lit[s.i] = 50; sparks.splice(k, 1); continue; }
      if (s.t <= 0) continue;
      const p = path(s.i, s.t), q = path(s.i, Math.max(0, s.t - 0.06));
      ctx.globalAlpha = 0.55; ctx.strokeStyle = amb; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function loop() {
    raf = 0;
    if (!visible || document.hidden || reduced.matches) return;
    t++; draw();
    raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

  hero.addEventListener('pointermove', e => {
    const b = hero.getBoundingClientRect();
    pointer.x = (e.clientX - b.left) / b.width; pointer.y = (e.clientY - b.top) / b.height; pointer.inside = true;
  });
  hero.addEventListener('pointerleave', () => { pointer.inside = false; });
  hero.addEventListener('pointerdown', () => {
    flash = 40; names.forEach((_, i) => sparks.push({ i, t: -i * 0.05 })); // edit the rule once, every target is re-forged in turn
    if (reduced.matches) { lit.fill(50); draw(); }
  });
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(hero);
  document.addEventListener('visibilitychange', start);
  reduced.addEventListener('change', () => { draw(); start(); });
  resize(); start();
})();
