import { useEffect, useRef, useState } from 'react';
import { me, projects, services, skills, socials } from '../data/portfolio';

type Msg = { from: 'aiko' | 'you'; text: string };

const skillNames = Object.values(skills).flat().slice(0, 12).join(', ');

const projectNames = (projects as unknown as { title?: string; name?: string }[])
  .map((p) => p.title || p.name)
  .filter(Boolean)
  .slice(0, 6)
  .join(', ');

function answer(qRaw: string): string {
  const q = qRaw.toLowerCase();
  const bn = /[\u0980-\u09FF]/.test(qRaw);
  const has = (...words: string[]) => words.some((w) => q.includes(w));

  if (has('hello', 'hi', 'hey', 'হ্যালো', 'হাই', 'আসসালামু'))
    return bn
      ? `হ্যালো! আমি Aiko 🧸 ${me.name}-এর পোর্টফোলিওতে স্বাগতম। তার স্কিল, প্রজেক্ট বা যোগাযোগ নিয়ে যেকোনো প্রশ্ন করুন।`
      : `Hello! I'm Aiko 🧸 Welcome to ${me.name}'s portfolio. Ask me about his skills, projects, or how to contact him.`;

  if (has('who', 'about', 'rafi', 'কে', 'সম্পর্কে', 'পরিচয়'))
    return me.about;

  if (has('skill', 'tech', 'stack', 'স্কিল', 'জানে', 'শিখ'))
    return bn
      ? `রাফির মূল স্কিল: ${skillNames || 'HTML, CSS, Tailwind CSS, JavaScript'}। এখন তিনি Programming Hero-র FDE-Minded Full Stack Engineering Batch 01-এ React, TypeScript, Next.js, Python/FastAPI, PostgreSQL ও applied AI শিখছেন।`
      : `Rafi's core skills include ${skillNames || 'HTML, CSS, Tailwind CSS and JavaScript'}. He is currently learning React, TypeScript, Next.js, Python/FastAPI, PostgreSQL and applied AI in Programming Hero's FDE-Minded Full Stack Engineering Batch 01.`;

  if (has('project', 'work', 'portfolio', 'প্রজেক্ট', 'কাজ'))
    return bn
      ? `রাফি ৫০টির বেশি প্রজেক্ট বানিয়েছেন। কয়েকটি হলো: ${projectNames || 'ওয়েবসাইট, গেম ও ওয়েব অ্যাপ'}। বিস্তারিত দেখতে পেজের Projects অংশে যান।`
      : `Rafi has built 50+ projects, including ${projectNames || 'websites, games and web apps'}. Scroll to the Projects section to see them.`;

  if (has('service', 'hire', 'freelance', 'job', 'সার্ভিস', 'হায়ার', 'কাজ করাতে'))
    return bn
      ? `রাফি ওয়েব ডেভেলপমেন্ট, রেসপন্সিভ ডিজাইন ও UI/UX ইমপ্লিমেন্টেশনের কাজ করেন এবং ফ্রিল্যান্স/কোলাবরেশনের জন্য উন্মুক্ত। ইমেইল করুন: ${me.email}`
      : `Rafi offers ${(services as unknown as string[][]).map((s) => s[0]).slice(0, 4).join(', ')} and is open to freelance work and collaboration. Email him at ${me.email}.`;

  if (has('contact', 'email', 'phone', 'যোগাযোগ', 'ইমেইল', 'নম্বর'))
    return bn
      ? `রাফির সঙ্গে যোগাযোগ: ইমেইল ${me.email}। পেজের Contact অংশে ফর্মও আছে। তিনি ${me.location}-এ থাকেন।`
      : `You can reach Rafi at ${me.email}, or use the contact form in the Contact section. He is based in ${me.location}.`;

  if (has('education', 'study', 'student', 'course', 'পড়া', 'কোর্স', 'ছাত্র'))
    return bn
      ? `রাফি ${me.education}। পাশাপাশি Programming Hero-র FDE-Minded Full Stack Engineering Batch 01 করছেন, লক্ষ্য ফুল-স্ট্যাক / AI সফটওয়্যার ইঞ্জিনিয়ার হওয়া।`
      : `Rafi is studying ${me.education}. He is also enrolled in Programming Hero's FDE-Minded Full Stack Engineering Batch 01, aiming to become a full-stack / AI software engineer.`;

  if (has('youtube', 'channel', 'aiko motion', 'চ্যানেল', 'ভিডিও'))
    return bn
      ? `রাফি AIKO MOTION নামে একটি YouTube চ্যানেল চালান: ${socials.youtube}`
      : `Rafi runs a YouTube channel called AIKO MOTION: ${socials.youtube}`;

  if (has('price', 'cost', 'charge', 'দাম', 'খরচ', 'টাকা'))
    return bn
      ? `কাজের ধরন অনুযায়ী দাম ঠিক হয়। আপনার প্রজেক্টের বিবরণ ${me.email}-এ পাঠালে রাফি নিজে জানিয়ে দেবেন।`
      : `Pricing depends on the project. Send your project details to ${me.email} and Rafi will reply personally.`;

  if (has('thank', 'ধন্যবাদ'))
    return bn ? 'আপনাকেও ধন্যবাদ! 🧸 আর কিছু জানতে চাইলে জিজ্ঞেস করুন।' : "You're welcome! 🧸 Ask me anything else about Rafi.";

  return bn
    ? `এই প্রশ্নের উত্তর আমার কাছে নেই, তবে রাফির স্কিল, প্রজেক্ট, সার্ভিস বা যোগাযোগ নিয়ে জিজ্ঞেস করতে পারেন। সরাসরি কথা বলতে ইমেইল করুন: ${me.email}`
    : `I don't have an answer for that yet, but you can ask me about Rafi's skills, projects, services, or contact details. To talk to him directly, email ${me.email}.`;
}

const chips = ['Who is Rafi?', 'His skills?', 'Projects?', 'How to hire him?'];

export default function AikoChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'aiko', text: `Hi, I'm Aiko 🧸 Ask me anything about ${me.name} — skills, projects, or how to hire him.` },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing, open]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { from: 'you', text: t }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: 'aiko', text: answer(t) }]);
      setTyping(false);
    }, 650);
  };

  return (
    <div className="fixed bottom-24 right-5 z-[999] flex flex-col items-end gap-3">
      <style>{`
        @keyframes aiko-pop { from { opacity:0; transform: translateY(14px) scale(.97);} to { opacity:1; transform:none;} }
        @keyframes aiko-dot { 0%,60%,100% { transform: translateY(0); opacity:.4;} 30% { transform: translateY(-4px); opacity:1;} }
        @keyframes aiko-ring { 0% { box-shadow: 0 0 0 0 rgba(245,197,24,.45);} 100% { box-shadow: 0 0 0 16px rgba(245,197,24,0);} }
        .aiko-panel { animation: aiko-pop .28s cubic-bezier(.2,.9,.3,1.2) both; }
        .aiko-msg { animation: aiko-pop .25s ease both; }
        .aiko-launcher { animation: aiko-ring 2.2s ease-out infinite; }
        .aiko-typing span { display:inline-block; width:6px; height:6px; margin-right:3px; border-radius:99px; background:var(--accent2); animation:aiko-dot 1s infinite; }
        .aiko-typing span:nth-child(2){ animation-delay:.15s } .aiko-typing span:nth-child(3){ animation-delay:.3s }
      `}</style>

      {open && (
        <div className="aiko-panel flex h-[32rem] max-h-[calc(100dvh-10rem)] w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-[1.75rem] border border-[var(--border)] shadow-[0_24px_70px_-18px_rgba(0,0,0,.65)] backdrop-blur-xl" style={{ background: 'color-mix(in srgb, var(--bg-soft) 92%, transparent)' }}>
          <div className="relative overflow-hidden px-5 py-4" style={{ background: 'linear-gradient(120deg, #111 0%, #2a2103 55%, #F5C518 140%)' }}>
            <div aria-hidden className="absolute -right-8 -top-10 h-32 w-32 rounded-full opacity-30" style={{ background: 'radial-gradient(circle,#F5C518,transparent 70%)' }} />
            <div className="relative flex items-center gap-3 text-white">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-2xl shadow-lg">🧸
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-black bg-emerald-400" />
              </span>
              <div className="min-w-0">
                <p className="text-base font-extrabold leading-tight tracking-tight">Aiko <span className="text-[#F5C518]">✦</span></p>
                <p className="text-xs leading-tight text-white/70">Rafi's assistant · usually replies instantly</p>
              </div>
              <button aria-label="Close chat" onClick={() => setOpen(false)} className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg leading-none transition hover:bg-white/25">×</button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={`aiko-msg flex items-end gap-2 ${m.from === 'you' ? 'flex-row-reverse' : ''}`}>
                {m.from === 'aiko' && <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-sm">🧸</span>}
                <p className={`max-w-[82%] whitespace-pre-wrap px-4 py-2.5 text-sm leading-relaxed shadow-sm ${m.from === 'you' ? 'rounded-3xl rounded-br-md text-black' : 'rounded-3xl rounded-bl-md border border-[var(--border)]'}`}
                   style={m.from === 'you' ? { background: 'linear-gradient(120deg,#F5C518,#ffd94d)' } : { background: 'var(--bg)' }}>
                  {m.text}
                </p>
              </div>
            ))}
            {typing && (
              <div className="aiko-msg flex items-end gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-sm">🧸</span>
                <p className="aiko-typing rounded-3xl rounded-bl-md border border-[var(--border)] bg-[var(--bg)] px-4 py-3"><span /><span /><span /></p>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex flex-wrap gap-2 px-4 pb-3">
            {chips.map((c) => (
              <button key={c} onClick={() => send(c)} className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium transition hover:-translate-y-0.5 hover:border-[#F5C518] hover:text-[#B45309] dark:hover:text-[#F5C518]">
                {c}
              </button>
            ))}
          </div>

          <form className="flex items-center gap-2 border-t border-[var(--border)] p-3" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Rafi…"
              className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm outline-none transition focus:border-[#F5C518]"
            />
            <button type="submit" aria-label="Send message" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black shadow-md transition hover:scale-105" style={{ background: 'linear-gradient(120deg,#F5C518,#ffd94d)' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></svg>
            </button>
          </form>
          <p className="muted pb-2.5 text-center text-[10px]">Aiko answers from Rafi's portfolio · rafidev37</p>
        </div>
      )}

      <button
        aria-label={open ? 'Close Aiko chat' : 'Chat with Aiko'}
        onClick={() => setOpen((o) => !o)}
        className="aiko-launcher group flex items-center gap-2.5 rounded-full py-2 pl-2 pr-5 text-sm font-bold text-black shadow-[0_14px_36px_-10px_rgba(245,197,24,.75)] transition hover:scale-[1.04]"
        style={{ background: 'linear-gradient(120deg,#F5C518,#ffd94d)' }}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-inner transition group-hover:rotate-6">{open ? '×' : '🧸'}</span>
        {open ? 'Close' : 'Ask Aiko'}
      </button>
    </div>
  );
}
