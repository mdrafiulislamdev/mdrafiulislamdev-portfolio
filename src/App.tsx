import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ArrowDown, ArrowUpRight, Braces, Briefcase, CheckCircle2, Code2, Mail, MapPin, Menu, Moon, PenTool, Phone, Play, Smartphone, Sun, Users, X, Zap, type LucideIcon } from 'lucide-react';
import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { journey, me, projects, services, skills, socials, stats } from './data/portfolio';
import { AnimatedList, LazySection, Aurora, BlurText, CircularText, ClickSpark, CountUp, CursorGlow, DecryptedText, Dock, GradientText, Magnet, Orb, Particles, Reveal, RotatingText, ScrollVelocity, ShinyText, SplitText, Spotlight, StarBorder, Threads, Tilted } from './components/fx';
import AikoChat from './components/AikoChat';

const links = ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Contact'];
const icons = [Code2, Smartphone, PenTool, Braces, Zap, Users];
const contacts: [LucideIcon, string, string, string?][] = [
  [Mail, 'Email', me.email, 'mailto:' + me.email],
  [Phone, 'Phone', me.phone, 'tel:' + me.phone],
  [MapPin, 'Location', me.location],
];

/* Editorial section header: mono number + decrypted label + blur-in title. */
function SectionHead({ no, label, title }: { no: string; label: string; title: string }) {
  return (
    <div className="mb-12">
      <Reveal>
        <p className="mono-label"><DecryptedText text={`${no} — ${label}`} /></p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl"><BlurText text={title} /></h2>
      </Reveal>
    </div>
  );
}
const Section = ({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) => (
  <section id={id} className={'wrap relative scroll-mt-24 py-24 ' + className}><LazySection>{children}</LazySection></section>
);

function Socials({ dock = false }: { dock?: boolean }) {
  const items = ([[Code2, 'GitHub', socials.github], [Briefcase, 'LinkedIn', socials.linkedin], [Play, 'YouTube', socials.youtube], [Mail, 'Email', 'mailto:' + me.email]] as const)
    .map(([I, l, h]) => (
      <Magnet key={l} strength={0.35}>
        <a href={h} aria-label={l} title={l} {...(h.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
          className="grid h-11 w-11 place-items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur transition-colors hover:text-[var(--accent)]">
          <I size={19} />
        </a>
      </Magnet>
    ));
  return dock ? <Dock>{items}</Dock> : <div className="flex gap-3">{items}</div>;
}

function Nav({ light, toggle }: { light: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useEffect(() => {
    const f = () => {
      let c = 'home';
      links.forEach(l => { const el = document.getElementById(l.toLowerCase()); if (el && el.getBoundingClientRect().top < innerHeight * 0.42) c = el.id; });
      if (innerHeight + scrollY >= document.body.scrollHeight - 4) c = 'contact';
      setActive(c);
    };
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('keydown', k);
    return () => { removeEventListener('scroll', f); removeEventListener('keydown', k); };
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 bottom-0 z-[60] h-1 origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent2)] to-[var(--accent)] shadow-[0_0_14px_var(--accent)]" />
      <nav className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <a href="#home" className="text-xl font-extrabold tracking-tight">{me.brand}<span className="text-[var(--accent)]">.</span></a>
        {/* PillNav with sliding active pill */}
        <ul className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 backdrop-blur-xl md:flex">
          {links.map(l => {
            const on = active === l.toLowerCase();
            return (
              <li key={l} className="relative">
                <a href={'#' + l.toLowerCase()} aria-current={on ? 'location' : undefined}
                  className={'relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors ' + (on ? 'text-[var(--on-accent)]' : 'muted hover:text-[var(--text)]')}>
                  {on && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-[var(--accent)]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  {l}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <Magnet strength={0.3}>
            <button onClick={toggle} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} aria-pressed={light}
              className="grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] backdrop-blur">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={light ? 'moon' : 'sun'} initial={{ y: 18, rotate: 70, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} exit={{ y: -18, rotate: -70, opacity: 0 }} transition={{ duration: 0.28 }}>
                  {light ? <Moon size={19} /> : <Sun size={19} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </Magnet>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] backdrop-blur md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
            className="wrap md:hidden">
            <li className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-soft)] p-3 shadow-2xl">
              {links.map((l, i) => (
                <motion.a key={l} href={'#' + l.toLowerCase()} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="block rounded-2xl px-4 py-3 font-semibold hover:bg-[var(--surface)]">{l}</motion.a>
              ))}
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <div id="home" className="relative overflow-hidden">
      <Particles />
      <span aria-hidden className="giant-word absolute -right-6 top-24 text-[19vw]">RAFI</span>
      <div className="wrap relative grid min-h-svh items-center gap-16 pb-20 pt-36 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <StarBorder><span className="flex items-center gap-2 text-xs font-semibold"><span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" /><span className="h-2 w-2 rounded-full bg-emerald-400" /></span>Available for freelance work</span></StarBorder>
          </motion.div>
          <p className="mono-label mt-8"><DecryptedText text="HELLO, I AM" /></p>
          <h1 className="mt-2 text-[15vw] font-extrabold leading-[0.95] tracking-tighter sm:text-7xl lg:text-[5.4rem]">
            <SplitText text="MD. Rafiul" /><br /><GradientText><SplitText text="Islam" /></GradientText>
            <span className="serif-accent muted ml-3 align-middle text-[.42em]">— rafidev37</span>
          </h1>
          <p className="mt-6 text-2xl font-semibold sm:text-3xl">
            <ShinyText>I build as a</ShinyText> <RotatingText items={me.roles} />
          </p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="muted mt-4 max-w-xl text-lg leading-8">
            {me.tagline} Based in Mymensingh, Bangladesh — currently levelling up from frontend into full-stack AI engineering.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnet><a href="#projects" className="btn">View my projects <ArrowUpRight size={17} /></a></Magnet>
            <Magnet><a href="#contact" className="btn-ghost">Let's talk</a></Magnet>
            <Socials />
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.45, type: 'spring', stiffness: 90, damping: 16 }} className="relative mx-auto w-72 sm:w-88">
          <Orb />
          <Tilted>
            <div className="glare blob relative overflow-hidden border border-[var(--border)] shadow-2xl">
              <img src={me.photo} alt={'Portrait of ' + me.name} width={352} height={365} fetchPriority="high" decoding="async" className="aspect-[1408/1460] w-full object-cover" />
            </div>
          </Tilted>
          {['HTML5', 'Tailwind', 'JavaScript', 'React', 'AI'].map((t, i) => (
            <span key={t} className={'float tag absolute shadow-lg ' + ['-left-8 top-6 -rotate-6', '-right-5 top-16 rotate-3', '-left-10 bottom-20 rotate-2', '-right-7 bottom-10 -rotate-3', 'left-8 -bottom-5 rotate-6'][i]} style={{ animationDelay: -i * 0.9 + 's' }}>{t}</span>
          ))}
          <div className="absolute -left-14 -top-12 hidden text-[var(--accent)] sm:block">
            <CircularText text="FRONTEND DEVELOPER • CST STUDENT • " />
          </div>
        </motion.div>
      </div>
      <motion.a href="#about" aria-label="Scroll down" animate={{ y: [0, 9, 0] }} transition={{ repeat: Infinity, duration: 1.9 }}
        className="absolute bottom-7 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] backdrop-blur">
        <ArrowDown size={18} />
      </motion.a>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All'), [sel, setSel] = useState<(typeof projects)[number]>();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (sel) dialog.current?.showModal(); }, [sel]);
  const Cover = ({ p }: { p: (typeof projects)[number] }) => (
    <div className="glare relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-white/15 to-amber-400/20 text-center text-xl font-extrabold">
      {p.title}
      {p.image && <img src={p.image} alt={p.title + ' screenshot'} loading="lazy" decoding="async" onError={e => (e.currentTarget.style.display = 'none')} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}
      <span className="tag absolute left-3 top-3 z-10 !bg-black/45 text-white backdrop-blur">{p.type}</span>
    </div>
  );
  const shown = projects.filter(p => filter === 'All' || p.type === filter);
  return (
    <Section id="projects">
      <SectionHead no="04" label="SELECTED WORK" title="Projects I've built" />
      <div className="mb-10 flex flex-wrap gap-2">
        {['All', 'Web', 'Creative'].map(f => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className="relative rounded-full px-6 py-2.5 text-sm font-bold">
            {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-[var(--accent)]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className={'relative z-10 ' + (filter === f ? 'text-[var(--on-accent)]' : 'muted')}>{f}</span>
            <span className="absolute inset-0 -z-0 rounded-full border border-[var(--border)]" />
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.article key={p.title} layout initial={{ opacity: 0, y: 34, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ delay: i * 0.06, type: 'spring', stiffness: 170, damping: 22 }} className="group">
              <Tilted className="h-full">
                <Spotlight className="flex h-full flex-col gap-4 !p-4">
                  <Cover p={p} />
                  <div className="flex items-start justify-between gap-3 px-2">
                    <h3 className="text-lg font-bold">{p.title}</h3>
                    <span className="mono-label shrink-0 pt-1">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="muted line-clamp-3 px-2 text-sm leading-6">{p.text}</p>
                  <ul className="flex flex-wrap gap-2 px-2">{p.tech.map(t => <li key={t} className="tag">{t}</li>)}</ul>
                  <button onClick={() => setSel(p)} className="mt-auto flex items-center gap-1 self-start px-2 pb-2 text-sm font-bold text-[var(--accent)] hover:gap-2.5 transition-all" aria-label={'View details of ' + p.title}>
                    View details <ArrowUpRight size={16} />
                  </button>
                </Spotlight>
              </Tilted>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <dialog ref={dialog} onClose={() => setSel(undefined)} onClick={e => e.target === e.currentTarget && e.currentTarget.close()} aria-labelledby="modal-title" className="m-auto w-[min(92vw,36rem)] rounded-3xl p-0 shadow-2xl">
        {sel && (
          <motion.div key={sel.title} initial={{ opacity: 0, scale: 0.95, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="space-y-4 p-6">
            <Cover p={sel} />
            <h3 id="modal-title" className="text-2xl font-extrabold">{sel.title}</h3>
            <p className="muted leading-7">{sel.text}</p>
            <ul className="flex flex-wrap gap-2">{sel.tech.map(t => <li key={t} className="tag">{t}</li>)}</ul>
            <div className="flex flex-wrap gap-3 pt-1">
              {sel.link && <a href={sel.link} target="_blank" rel="noreferrer" className="btn">{sel.title === 'AIKO MOTION' ? 'Visit channel' : 'View live site'} <ArrowUpRight size={16} /></a>}
              <button onClick={() => dialog.current?.close()} className="btn-ghost">Close</button>
            </div>
          </motion.div>
        )}
      </dialog>
    </Section>
  );
}

function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      // Netlify Forms: submission lands in the Netlify dashboard and
      // triggers an email notification to Rafi's inbox.
      const body = new URLSearchParams({ 'form-name': 'contact', ...(Object.fromEntries(new FormData(form)) as Record<string, string>) });
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent'); form.reset();
    } catch { setState('error'); }
  };
  return (
    <form name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit} onChange={() => state !== 'sending' && setState('idle')} className="card space-y-4">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden"><label>Do not fill this out: <input name="bot-field" /></label></p>
      {['name', 'email', 'subject', 'message'].map(n => {
        const C = n === 'message' ? 'textarea' : 'input';
        return (
          <label key={n} className="block text-sm font-semibold capitalize">{n}
            <C name={n} type={n === 'email' ? 'email' : 'text'} required rows={n === 'message' ? 4 : undefined}
              onInput={(e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => e.currentTarget.setCustomValidity(e.currentTarget.value.trim() ? '' : 'Please fill in this field.')}
              className="mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-base font-normal" />
          </label>
        );
      })}
      <Magnet><button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} /></button></Magnet>
      <AnimatePresence>
        {state === 'sent' && (
          <motion.p role="status" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex gap-2 text-sm text-emerald-500">
            <CheckCircle2 size={18} className="shrink-0" />Message sent! I will reply to your email soon.
          </motion.p>
        )}
        {state === 'error' && (
          <motion.p role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-red-500">
            Sending failed. Please email me directly at {me.email}.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function App() {
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light');
  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    localStorage.setItem('theme', light ? 'light' : 'dark');
  }, [light]);
  const allSkills = Object.values(skills).flat();

  return (
    <MotionConfig reducedMotion="user">
      <Aurora /><CursorGlow /><ClickSpark />
      <Nav light={light} toggle={() => setLight(!light)} />
      <main className="relative z-[2]">
        <Hero />

        {/* Stats — bento strip */}
        <dl className="wrap grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <Spotlight className={'flex h-full flex-col-reverse text-center ' + (i % 2 ? 'lg:translate-y-5' : '')}>
                <dt className="muted mt-1 text-sm">{s.label}</dt>
                <dd className="gradient text-5xl font-extrabold"><CountUp to={s.value} />{s.suffix}</dd>
              </Spotlight>
            </Reveal>
          ))}
        </dl>

        <div className="mt-16 border-y border-[var(--border)] bg-[var(--surface)] backdrop-blur">
          <ScrollVelocity items={allSkills} />
        </div>

        {/* About — editorial split */}
        <Section id="about">
          <SectionHead no="01" label="ABOUT ME" title="A student who ships" />
          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr]">
            <Reveal>
              <p className="text-xl leading-9"><BlurText text="Frontend first, full-stack next." /></p>
              <p className="muted mt-5 leading-8">{me.about}</p>
              <p className="serif-accent mt-6 text-2xl text-[var(--accent)]">"Clean code, smooth motion, honest work."</p>
            </Reveal>
            <Reveal delay={0.12}>
              <Spotlight>
                <dl className="space-y-4">
                  {[['Name', me.name], ['Location', me.location], ['Education', me.education], ['Email', me.email], ['Phone', me.phone], ['Focus', me.focus]].map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-0.5 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0">
                      <dt className="mono-label">{k}</dt><dd className="break-words font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Spotlight>
            </Reveal>
          </div>
        </Section>

        {/* Services — numbered hover rows, not generic cards */}
        <Section id="services" className="!py-10">
          <SectionHead no="02" label="WHAT I DO" title="Things I can build for you" />
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur">
            {services.map(([t, d], i) => {
              const I = icons[i % 6];
              return (
                <motion.div key={t} initial={{ opacity: 0, x: i % 2 ? 44 : -44 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ x: 10 }} className="group flex items-start gap-5 border-b border-[var(--border)] p-6 last:border-0 sm:items-center sm:p-7">
                  <span className="mono-label pt-1">{String(i + 1).padStart(2, '0')}</span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[var(--border)] text-[var(--accent2)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"><I size={22} /></span>
                  <div>
                    <h3 className="text-lg font-bold transition-colors group-hover:text-[var(--accent)]">{t}</h3>
                    <p className="muted mt-1 max-w-2xl text-sm leading-6">{d}</p>
                  </div>
                  <ArrowUpRight className="ml-auto hidden shrink-0 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 sm:block" size={20} />
                </motion.div>
              );
            })}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills">
          <SectionHead no="03" label="SKILLS" title="My toolbox" />
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(skills).map(([g, l], i) => (
              <Reveal key={g} delay={i * 0.1}>
                <Tilted className="h-full">
                  <Spotlight className="h-full">
                    <p className="mono-label">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mb-5 mt-2 text-xl font-bold">{g}</h3>
                    <AnimatedList items={l} />
                  </Spotlight>
                </Tilted>
              </Reveal>
            ))}
          </div>
        </Section>

        <Projects />

        {/* Journey with Threads backdrop */}
        <Section id="journey">
          <Threads />
          <SectionHead no="05" label="MY JOURNEY" title="Where I'm headed" />
          <ol className="relative max-w-2xl">
            <motion.span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-[var(--accent)] to-[var(--accent2)]"
              initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeOut' }} />
            {journey.map(([t, d], i) => (
              <li key={t} className="relative pb-11 pl-10 last:pb-2">
                <motion.span aria-hidden className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-[var(--accent)] bg-[var(--bg)]"
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.12, type: 'spring', stiffness: 300, damping: 14 }} />
                <Reveal delay={i * 0.05}>
                  <p className="mono-label">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-lg font-bold">{t}</h3>
                  <p className="muted mt-1 leading-7">{d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        {/* Contact */}
        <Section id="contact">
          <SectionHead no="06" label="CONTACT" title="Let's build something" />
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div className="space-y-4">
              {contacts.map(([I, l, v, h], i) => (
                <Reveal key={l} delay={i * 0.08}>
                  <Spotlight className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[var(--border)] text-[var(--accent)]"><I size={20} /></span>
                    <div className="min-w-0">
                      <p className="mono-label">{l}</p>
                      {h ? <a href={h} className="break-all font-semibold hover:text-[var(--accent)]">{v}</a> : <p className="font-semibold">{v}</p>}
                    </div>
                  </Spotlight>
                </Reveal>
              ))}
              <Reveal delay={0.25}><div className="pt-2"><Socials dock /></div></Reveal>
            </div>
            <Reveal delay={0.1}><ContactForm /></Reveal>
          </div>
        </Section>
      </main>

      <footer className="relative z-[2] overflow-hidden border-t border-[var(--border)] pb-10 pt-16">
        <span aria-hidden className="giant-word absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[13vw]">RAFIDEV37</span>
        <div className="wrap relative flex flex-col items-center gap-5 text-center">
          <p className="text-2xl font-extrabold">{me.brand}<span className="text-[var(--accent)]">.</span></p>
          <p className="muted max-w-md text-sm">{me.tagline}</p>
          <div className="flex flex-wrap justify-center gap-5 text-sm font-medium">
            {links.map(l => <a key={l} href={'#' + l.toLowerCase()} className="muted transition-colors hover:text-[var(--accent)]">{l}</a>)}
          </div>
          <Socials dock />
          <p className="muted text-xs">© {new Date().getFullYear()} {me.name}. Built with React, Tailwind CSS & React Bits style motion.</p>
        </div>
      </footer>
      <AikoChat />
    </MotionConfig>
  );
}
