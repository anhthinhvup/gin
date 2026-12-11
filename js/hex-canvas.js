/* ============================================================================
 * GIN Signature Architectural Hex-Lattice & Swarm Signal Canvas
 * Original kinetic background tied to GIN's Hex Core & Relay Mesh identity.
 * ============================================================================ */

function mountHexCanvas(canvas, options = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDarkSurface = Boolean(options.darkOnly);
  const hexRadius = options.hexRadius || 44;
  let w = 0, h = 0, dpr = 1;
  let nodes = [], edges = [], pulses = [];
  let pointer = { x: -9999, y: -9999 };
  let visible = true;
  let rafId = 0;

  function buildLattice() {
    nodes = [];
    edges = [];
    const dx = hexRadius * 1.5;
    const dy = hexRadius * Math.sqrt(3);
    const cols = Math.ceil(w / dx) + 2;
    const rows = Math.ceil(h / dy) + 2;
    const map = new Map();

    for (let c = -1; c < cols; c++) {
      for (let r = -1; r < rows; r++) {
        const x = c * dx;
        const y = r * dy + (c % 2 === 0 ? 0 : dy * 0.5);
        const cx = w * 0.5, cy = h * 0.46;
        const distNorm = Math.hypot((x - cx) / Math.max(w * 0.55, 1), (y - cy) / Math.max(h * 0.65, 1));
        const idx = nodes.length;
        nodes.push({ x, y, distNorm, phase: Math.random() * Math.PI * 2 });
        map.set(`${c},${r}`, idx);
      }
    }

    for (let c = -1; c < cols; c++) {
      for (let r = -1; r < rows; r++) {
        const a = map.get(`${c},${r}`);
        if (a === undefined) continue;
        const neigh = c % 2 === 0
          ? [[c + 1, r], [c + 1, r - 1], [c, r + 1]]
          : [[c + 1, r], [c + 1, r + 1], [c, r + 1]];
        for (const [nc, nr] of neigh) {
          const b = map.get(`${nc},${nr}`);
          if (b !== undefined) edges.push([a, b]);
        }
      }
    }

    const pulseCount = Math.min(24, Math.max(10, Math.floor(edges.length / 18)));
    pulses = Array.from({ length: pulseCount }, (_, i) => ({
      edgeIdx: Math.floor(Math.random() * Math.max(edges.length, 1)),
      t: Math.random(),
      speed: 0.0045 + Math.random() * 0.005,
      kind: i % 3 === 0 ? 'emerald' : 'clay',
      dir: Math.random() > 0.5 ? 1 : -1,
    }));
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(300, rect.width);
    h = Math.max(200, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildLattice();
    draw(0);
  }

  function palette() {
    const dark = isDarkSurface || document.documentElement.getAttribute('data-page-theme') === 'graphite';
    return dark
      ? {
          line: 'rgba(255, 255, 255, 0.055)',
          dot: 'rgba(255, 255, 255, 0.14)',
          clay: '#e07a5f',
          clayGlow: 'rgba(224, 122, 95, 0.24)',
          emerald: '#10b981',
          emeraldGlow: 'rgba(16, 185, 129, 0.22)',
        }
      : {
          line: 'rgba(20, 21, 24, 0.055)',
          dot: 'rgba(20, 21, 24, 0.14)',
          clay: '#d46548',
          clayGlow: 'rgba(212, 101, 72, 0.20)',
          emerald: '#059669',
          emeraldGlow: 'rgba(5, 150, 105, 0.18)',
        };
  }

  function draw(now) {
    ctx.clearRect(0, 0, w, h);
    const pal = palette();
    ctx.lineWidth = 1;

    // Subtle radial focus mask so center headline remains pristine & legible
    for (let i = 0; i < edges.length; i++) {
      const a = nodes[edges[i][0]];
      const b = nodes[edges[i][1]];
      const avgDist = (a.distNorm + b.distNorm) * 0.5;
      const edgeFade = Math.max(0, 1 - Math.abs(avgDist - 0.85) * 0.92);
      if (edgeFade < 0.08) continue;
      ctx.strokeStyle = pal.line;
      ctx.globalAlpha = edgeFade * 0.95;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Architectural lattice vertices with subtle cursor responsiveness
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const dPtr = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      const boost = dPtr < 150 ? (1 - dPtr / 150) : 0;
      const baseAlpha = Math.max(0, 1 - Math.abs(n.distNorm - 0.86) * 0.95);
      if (baseAlpha < 0.12 && boost === 0) continue;
      ctx.globalAlpha = Math.min(1, baseAlpha * 0.72 + boost * 0.85);
      ctx.fillStyle = boost > 0.25 ? pal.clay : pal.dot;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.45 + boost * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Travelling Swarm Relay Signal Packets along hex edges
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];
      const e = edges[p.edgeIdx];
      if (!e) continue;
      const a = nodes[e[0]];
      const b = nodes[e[1]];
      const tt = p.dir > 0 ? p.t : 1 - p.t;
      const px = a.x + (b.x - a.x) * tt;
      const py = a.y + (b.y - a.y) * tt;
      const col = p.kind === 'emerald' ? pal.emerald : pal.clay;
      const glow = p.kind === 'emerald' ? pal.emeraldGlow : pal.clayGlow;

      ctx.globalAlpha = 0.85;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, 7.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.96;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(px, py, 2.35, 0, Math.PI * 2);
      ctx.fill();

      if (!reduced && now > 0) {
        p.t += p.speed;
        if (p.t >= 1) {
          p.t = 0;
          p.edgeIdx = Math.floor(Math.random() * edges.length);
          p.dir = Math.random() > 0.5 ? 1 : -1;
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (visible && !reduced) draw(now);
    rafId = requestAnimationFrame(loop);
  }

  const host = canvas.parentElement;
  if (host) {
    host.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    });
    host.addEventListener('pointerleave', () => { pointer.x = -9999; pointer.y = -9999; });
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
  }, { threshold: 0.02 });
  io.observe(canvas);

  window.addEventListener('gin:page-theme-changed', () => draw(0));
  resize();
  if (!reduced) rafId = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(rafId); ro.disconnect(); io.disconnect(); };
}

mountHexCanvas(document.getElementById('hero-hex-canvas'), { hexRadius: 46 });
mountHexCanvas(document.getElementById('closing-hex-canvas'), { hexRadius: 42, darkOnly: true });
