// React Bits style effects (reactbits.dev), recreated with Motion + canvas/CSS
// so the project builds anywhere without extra registry setup.
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { ReactNode, useEffect, useRef, useState } from 'react';

/* ---------- Backgrounds ---------- */

// Aurora: drifting colour fields + grid + grain, fixed behind the whole page.
export const Aurora = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <i className="aurora -left-1/4 -top-1/3" style={{ background: 'radial-gradient(circle, var(--aurora1) 0%, transparent 68%)' }} />
    <i className="aurora -right-1/4 top-1/4" style={{ background: 'radial-gradient(circle, var(--aurora2) 0%, transparent 68%)', animationDelay: '-6s' }} />
    <i className="aurora bottom-[-30%] left-1/3" style={{ background: 'radial-gradient(circle, var(--aurora3) 0%, transparent 68%)', animationDelay: '-11s' }} />
    <div className="grid-bg absolute inset-0" />
    <div className="grain absolute inset-0" />
  </div>
);

// Particles: lightweight canvas starfield that drifts and reacts to the mouse.
export function Particles({ count = 36 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current; if (!canvas || still) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    let w = 0, h = 0, raf = 0; const mouse = { x: -9999, y: -9999 };
    const pts = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.4, vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0006 }));
    const resize = () => { const r = canvas.parentElement!.getBoundingClientRect(); w = canvas.width = r.width; h = canvas.height = r.height; };
    resize(); addEventListener('resize', resize);
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    addEventListener('pointermove', move);
    let visible = true;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const dark = !document.documentElement.classList.contains('light');
      for (const p of pts) {
        p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1;
        let px = p.x * w, py = p.y * h;
        const dx = px - mouse.x, dy = py - mouse.y, d = Math.hypot(dx, dy);
        if (d < 110 && d > 0) { px += (dx / d) * (110 - d) * 0.25; py += (dy / d) * (110 - d) * 0.25; }
        ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)'; ctx.fill();
      }
    };
    const loop = () => {
      if (!visible || document.hidden) { raf = 0; return; }
      draw();
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); if (visible && !raf) loop(); });
    io.observe(canvas);
    loop();
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); removeEventListener('pointermove', move); };
  }, [count, still]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}

// Orb: rotating conic glow ring behind the portrait.
export const Orb = () => <div aria-hidden className="orb" />;

// Threads: animated wavy SVG lines for section backdrops.
export const Threads = () => (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none" viewBox="0 0 1000 400">
    {[0, 1, 2, 3, 4].map(i => (
      <motion.path key={i} d={`M0 ${60 + i * 70} C 250 ${10 + i * 70}, 500 ${120 + i * 60}, 1000 ${50 + i * 70}`} fill="none"
        stroke={i % 2 ? '#F5C518' : '#FFFFFF'} strokeWidth="1.2" strokeDasharray="6 8"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, delay: i * 0.18 }} />
    ))}
  </svg>
);

/* ---------- Text animations ---------- */

export const SplitText = ({ text, className = '' }: { text: string; className?: string }) => (
  <span aria-label={text} role="text" className={className}>
    {text.split('').map((c, i) => (
      <motion.span aria-hidden key={i} className="inline-block" initial={{ opacity: 0, y: 46, rotateX: -80 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.25 + i * 0.045, type: 'spring', stiffness: 220, damping: 18 }}>
        {c === ' ' ? '\u00A0' : c}
      </motion.span>
    ))}
  </span>
);

export const BlurText = ({ text, className = '' }: { text: string; className?: string }) => (
  <span aria-label={text} role="text" className={className}>
    {text.split(' ').map((w, i) => (
      <motion.span aria-hidden key={i} className="mr-[.28em] inline-block" initial={{ opacity: 0, filter: 'blur(14px)', y: 14 }} whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.55 }}>
        {w}
      </motion.span>
    ))}
  </span>
);

export function RotatingText({ items }: { items: string[] }) {
  const [i, set] = useState(0), still = useReducedMotion();
  useEffect(() => { if (still) return; const t = setInterval(() => set(n => (n + 1) % items.length), 2400); return () => clearInterval(t); }, [still, items.length]);
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span key={i} className="gradient inline-block font-bold" initial={{ y: '110%', rotate: 3 }} animate={{ y: 0, rotate: 0 }} exit={{ y: '-110%', rotate: -3 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// DecryptedText: scramble-decode effect for mono labels.
export function DecryptedText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null), seen = useInView(ref, { once: true }), still = useReducedMotion();
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!seen || still) { setOut(text); return; }
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>{}';
    let frame = 0;
    const t = setInterval(() => {
      frame++;
      setOut(text.split('').map((c, i) => (c === ' ' || i < frame / 2 ? c : chars[Math.floor(Math.random() * chars.length)])).join(''));
      if (frame / 2 >= text.length) { setOut(text); clearInterval(t); }
    }, 34);
    return () => clearInterval(t);
  }, [seen, still, text]);
  return <span ref={ref}>{out}</span>;
}

// CircularText: rotating badge text on a circle path.
export const CircularText = ({ text }: { text: string }) => (
  <div aria-hidden className="spin-slow relative h-28 w-28">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
      <text className="fill-current text-[9.5px] font-semibold uppercase tracking-[2.5px]"><textPath href="#circ">{text}</textPath></text>
    </svg>
    <span className="absolute inset-0 grid place-items-center text-xl">✦</span>
  </div>
);

export const GradientText = ({ children, className = '' }: { children: ReactNode; className?: string }) => <span className={'gradient ' + className}>{children}</span>;
export const ShinyText = ({ children, className = '' }: { children: ReactNode; className?: string }) => <span className={'shiny ' + className}>{children}</span>;

export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null), seen = useInView(ref, { once: true }), still = useReducedMotion();
  const [n, set] = useState(0);
  useEffect(() => { if (!seen) return; const a = animate(0, to, { duration: still ? 0 : 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: v => set(Math.round(v)) }); return () => a.stop(); }, [seen, to, still]);
  return <span ref={ref}>{n}</span>;
}

/* ---------- Interaction / cards ---------- */

export function Magnet({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 }), y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 }), still = useReducedMotion();
  return (
    <motion.div className="inline-block" style={{ x, y }}
      onPointerMove={e => { if (still || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

// SpotlightCard: radial glow follows the cursor inside the card.
export const Spotlight = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={'card ' + className} onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', e.clientX - r.left + 'px'); e.currentTarget.style.setProperty('--y', e.clientY - r.top + 'px'); }}>
    {children}
  </div>
);

// TiltedCard: 3D tilt toward the cursor with a moving glare.
export function Tilted({ children, className = '' }: { children: ReactNode; className?: string }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 }), ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 }), still = useReducedMotion();
  return (
    <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 950 }}
      onPointerMove={e => { if (still || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 10); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10); }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

// StarBorder: animated travelling border light.
export const StarBorder = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={'star-border ' + className}><span className="relative z-10">{children}</span></span>
);

export function ClickSpark() {
  const [s, set] = useState<{ id: number; x: number; y: number }[]>([]), still = useReducedMotion();
  useEffect(() => { const f = (e: PointerEvent) => set(a => [...a.slice(-3), { id: e.timeStamp, x: e.clientX, y: e.clientY }]); addEventListener('pointerdown', f); return () => removeEventListener('pointerdown', f); }, []);
  if (still) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      {s.map(p => (
        <span key={p.id} className="absolute" style={{ left: p.x, top: p.y }}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <span key={i} className="absolute" style={{ rotate: i * 45 + 'deg' }}><i className="spark" /></span>)}
        </span>
      ))}
    </div>
  );
}

// SplashCursor-lite: soft glow trail following the mouse (desktop only).
export function CursorGlow() {
  const x = useSpring(useMotionValue(-400), { stiffness: 120, damping: 20 }), y = useSpring(useMotionValue(-400), { stiffness: 120, damping: 20 }), still = useReducedMotion();
  useEffect(() => { const f = (e: PointerEvent) => { if (e.pointerType === 'mouse') { x.set(e.clientX - 180); y.set(e.clientY - 180); } }; addEventListener('pointermove', f); return () => removeEventListener('pointermove', f); }, [x, y]);
  if (still) return null;
  return <motion.div aria-hidden style={{ x, y }} className="cursor-glow" />;
}

/* ---------- Scroll / reveal ---------- */

export const Reveal = ({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 34, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}>
    {children}
  </motion.div>
);

// ScrollVelocity: marquee whose speed/skew reacts to scroll velocity.
export function ScrollVelocity({ items }: { items: string[] }) {
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const skew = useSpring(useTransform(vel, [-1200, 1200], [-7, 7]), { stiffness: 120, damping: 24 });
  const still = useReducedMotion();
  return (
    <div aria-hidden className="overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <motion.div style={{ skewX: still ? 0 : skew }} className="marquee flex w-max items-center">
        {[...items, ...items].map((s, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
            <span className={i % 2 ? 'outline-text' : ''}>{s}</span><span className="text-xl text-[var(--accent2)]">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// AnimatedList: staggered rows that slide in one by one.
export const AnimatedList = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((s, i) => (
      <motion.li key={s} className="tag" initial={{ opacity: 0, x: -16, scale: 0.9 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07, type: 'spring', stiffness: 260, damping: 20 }} whileHover={{ scale: 1.08, rotate: i % 2 ? 1.5 : -1.5 }}>
        {s}
      </motion.li>
    ))}
  </ul>
);

// Dock: macOS-style magnifying icon row.
export function Dock({ children }: { children: ReactNode[] }) {
  const [hover, setHover] = useState(-1);
  return (
    <div className="dock" onPointerLeave={() => setHover(-1)}>
      {children.map((c, i) => (
        <motion.div key={i} onPointerEnter={() => setHover(i)} animate={{ scale: hover === i ? 1.28 : Math.abs(hover - i) === 1 ? 1.12 : 1, y: hover === i ? -7 : 0 }} transition={{ type: 'spring', stiffness: 320, damping: 18 }}>
          {c}
        </motion.div>
      ))}
    </div>
  );
}

/* LazySection: renders children only when the section is near the viewport,
   so below-the-fold content/images/animations don't all load at once. */
export function LazySection({ children, minHeight = 480 }: { children: ReactNode; minHeight?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setShow(true); return; }
    const io = new IntersectionObserver(
      entries => { if (entries.some(e => e.isIntersecting)) { setShow(true); io.disconnect(); } },
      { rootMargin: '700px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={show ? undefined : { minHeight }}>{show ? children : null}</div>;
}
