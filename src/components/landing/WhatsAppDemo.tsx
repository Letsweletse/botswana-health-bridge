import { useEffect, useMemo, useRef, useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { MapPin, MessageCircle, CheckCheck, Search, ArrowRight, UserRound, Lock, ChevronLeft, Phone, Video, Plus, Mic, Signal, Wifi, BatteryFull } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import logoMark from '@/assets/chekameds-mark.webp';

const WA_LINK =
  'https://wa.me/26771424486?text=' +
  encodeURIComponent('Hi ChekaMeds, I am looking for a medicine. Please help me find a pharmacy with availability.');

// One shared search drives BOTH the website search bar and the WhatsApp phone.
const SEARCHES = [
  { med: 'Panado 500mg', town: 'Gaborone' },
  { med: 'Amoxicillin', town: 'Francistown' },
  { med: 'Insulin', town: 'Maun' },
  { med: 'Ventolin inhaler', town: 'Palapye' },
];

const FALLBACK = [
  { name: 'Participating pharmacy', area: 'Example listing' },
  { name: 'Participating pharmacy', area: 'Example listing' },
  { name: 'Participating pharmacy', area: 'Example listing' },
];

type Pharm = { name: string; area: string };
const norm = (v?: string | null) => (v || '').toLowerCase().replace(/[^a-z0-9]/g, '');

// phase: 0 typing in the search bar, 1 press search, 2 message appears on phone,
// 3 typing dots, 4 reply, 5-7 pharmacy cards, 8 hold
const PHASE_MS = [0, 650, 800, 1300, 900, 650, 650, 650, 3000];

export default function WhatsAppDemo() {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [qi, setQi] = useState(0);
  const [phase, setPhase] = useState(reduce ? 8 : 0);
  const [typed, setTyped] = useState(reduce ? `${SEARCHES[0].med} in ${SEARCHES[0].town}` : '');
  const [userText, setUserText] = useState<string | null>(null); // set once a visitor types their own search

  // soft 3D parallax: pointer moves the stage, phone and browser tilt in opposite depth

  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(max-width: 900px)');
    const f = () => setNarrow(m.matches);
    f();
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);

  const current = SEARCHES[qi];
  const demoText = `${current.med} in ${current.town}`;

  // Real participating pharmacies (names + town only, no stock claims). Falls back to a generic example.
  const { data: facilities = [] } = useQuery<{ facility_name: string | null; city_town: string | null; area: string | null }[]>({
    queryKey: ['landing-demo-facilities'],
    enabled: inView,
    staleTime: 10 * 60 * 1000,
    retry: 0,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('chekameds_public_facilities_map')
        .select('facility_name, city_town, area')
        .limit(120);
      if (error) throw error;
      return data || [];
    },
  });

  const results: Pharm[] = useMemo(() => {
    const valid = facilities.filter((f) => f.facility_name);
    const town = norm(current.town);
    const local = valid.filter((f) => norm(f.city_town).includes(town));
    const pick = (local.length >= 3 ? local : valid).slice(0, 3);
    if (pick.length === 0) return FALLBACK;
    return pick.map((f) => ({ name: f.facility_name as string, area: f.area || f.city_town || current.town }));
  }, [facilities, current.town]);

  // typewriter in the website search bar
  useEffect(() => {
    if (reduce || !inView || userText !== null || phase !== 0) return;
    let i = 0;
    let t: number;
    const tick = () => {
      i += 1;
      setTyped(demoText.slice(0, i));
      if (i >= demoText.length) { t = window.setTimeout(() => setPhase(1), 500); return; }
      t = window.setTimeout(tick, 65);
    };
    setTyped('');
    t = window.setTimeout(tick, 350);
    return () => window.clearTimeout(t);
  }, [phase, qi, inView, reduce, userText, demoText]);

  // timeline after the search is submitted
  useEffect(() => {
    if (reduce || !inView || userText !== null || phase === 0) return;
    const t = window.setTimeout(() => {
      if (phase >= 8) { setQi((n) => (n + 1) % SEARCHES.length); setPhase(0); }
      else setPhase(phase + 1);
    }, PHASE_MS[phase]);
    return () => window.clearTimeout(t);
  }, [phase, inView, reduce, userText]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const text = (userText ?? current.med).trim();
    if (text.length < 2) return;
    navigate(`/search?q=${encodeURIComponent(text)}`);
  };

  const bubble = { initial: { opacity: 0, y: 12, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.35 } };
  const shownText = userText ?? typed;
  const pressing = phase === 1 && userText === null;
  const sent = phase >= 2;

  return (
    <section className="cm-demo" id="whatsapp-demo" ref={ref} aria-label="Example ChekaMeds search on the website and on WhatsApp">
      <style>{`
        .cm-demo{position:relative;padding:110px 0 120px;overflow:hidden;isolation:isolate}
        .cm-demo:before{content:"";position:absolute;inset:0;z-index:-2;background:
          radial-gradient(60% 50% at 72% 36%,rgba(41,242,154,.22),transparent 70%),
          radial-gradient(50% 45% at 14% 72%,rgba(24,130,92,.28),transparent 70%),
          radial-gradient(40% 30% at 50% 0%,rgba(125,211,252,.08),transparent 70%),
          linear-gradient(180deg,#050a08 0%,#07130e 45%,#050a08 100%)}
        .cm-demo:after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.5;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .08 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");mix-blend-mode:overlay}
        .cm-beam{position:absolute;top:-10%;left:50%;width:70%;height:90%;z-index:-1;transform:translateX(-30%) rotate(14deg);background:conic-gradient(from 160deg at 50% 0%,transparent 0 20%,rgba(164,255,210,.07) 28%,transparent 40%);filter:blur(8px);animation:cmbeam 9s ease-in-out infinite alternate}
        @keyframes cmbeam{from{opacity:.55;transform:translateX(-34%) rotate(12deg)}to{opacity:1;transform:translateX(-26%) rotate(16deg)}}
        .cm-floor{position:absolute;left:0;right:0;bottom:0;height:38%;z-index:-1;pointer-events:none;background:
          linear-gradient(180deg,transparent,rgba(5,10,8,.9)),
          repeating-linear-gradient(90deg,rgba(41,242,154,.08) 0 1px,transparent 1px 64px),
          repeating-linear-gradient(0deg,rgba(41,242,154,.06) 0 1px,transparent 1px 48px);
          transform:perspective(500px) rotateX(58deg);transform-origin:50% 100%;-webkit-mask-image:linear-gradient(180deg,transparent,#000 60%);mask-image:linear-gradient(180deg,transparent,#000 60%)}
        .cm-demo-head{width:min(1180px,calc(100% - 48px));margin-left:auto;margin-right:auto}
        .cm-demo-head h2,.cm-demo-lead{max-width:760px}
        .cm-demo-head h2{font-family:Manrope,system-ui,sans-serif;font-size:clamp(2rem,4.6vw,3.6rem);line-height:1.04;letter-spacing:-.03em;margin:14px 0 16px}
        .cm-demo-lead{color:var(--muted);font-size:1.08rem;line-height:1.65;margin:0}
        .cm-person{margin:26px auto 0;display:inline-flex;align-items:center;gap:12px;color:var(--muted);font-size:.9rem;padding:9px 15px 9px 9px;border-radius:7px;border:1px solid var(--line);background:rgba(255,255,255,.035)}
        .cm-person-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#27503e,#0d2219);color:var(--green);box-shadow:0 0 0 2px rgba(41,242,154,.25)}
        .cm-person b{color:var(--white);font-weight:600}

        .cm-stage{position:relative;width:min(1180px,calc(100% - 48px));margin-left:auto;margin-right:auto;margin-top:56px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:28px;align-items:stretch}
        .cm-link{position:absolute;left:50%;top:50%;width:0;height:0;z-index:0;pointer-events:none}
        .cm-pulse{position:absolute;left:-90px;top:-1px;width:180px;height:2px;background:linear-gradient(90deg,transparent,var(--green),transparent);filter:drop-shadow(0 0 8px var(--green));animation:cmpulse 2.4s linear infinite;opacity:.0}
        .cm-pulse.on{opacity:.9}
        @keyframes cmpulse{from{transform:translateX(-60px)}to{transform:translateX(60px)}}

        .cm-browser3d{position:relative;z-index:1;display:flex}
        .cm-browser3d .cm-browser{width:100%;border-radius:10px;background:#0a130f;border:1px solid rgba(211,255,232,.14);overflow:hidden}
        .cm-bar{display:flex;align-items:center;gap:14px;padding:12px 16px;background:linear-gradient(180deg,#16251d,#101c16);border-bottom:1px solid rgba(255,255,255,.06)}
        .cm-dotsrow{display:flex;gap:7px}.cm-dotsrow i{width:11px;height:11px;border-radius:50%;background:#ff5f57}.cm-dotsrow i:nth-child(2){background:#febc2e}.cm-dotsrow i:nth-child(3){background:#28c840}
        .cm-url{flex:1;max-width:340px;margin:0 auto;display:flex;align-items:center;justify-content:center;gap:6px;font-size:.76rem;color:#a9bdb2;background:rgba(0,0,0,.28);border-radius:8px;padding:6px 10px}
        .cm-url svg{color:var(--green)}
        .cm-site{padding:22px 26px 24px;min-height:430px;background:radial-gradient(70% 50% at 20% 0%,rgba(41,242,154,.12),transparent 70%)}
        .cm-site-nav{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}
        .cm-logo{display:flex;align-items:center;gap:8px;font-family:Manrope,system-ui,sans-serif;font-weight:800}
        .cm-logo i{width:24px;height:24px;border-radius:8px;background:linear-gradient(135deg,var(--green),#0d8f5a)}
        .cm-site-nav span{font-size:.78rem;color:#7d9488;display:flex;gap:16px}
        .cm-site h3{font-family:Manrope,system-ui,sans-serif;font-size:1.5rem;letter-spacing:-.02em;margin:0 0 4px}
        .cm-site p.sub{font-size:.85rem;color:var(--muted);margin:0 0 16px}
        .cm-demo-search{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.06);border:1px solid rgba(211,255,232,.18);border-radius:14px;padding:6px 6px 6px 14px;transition:border-color .3s,box-shadow .3s;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
        .cm-demo-search:focus-within,.cm-demo-search.is-active{border-color:rgba(41,242,154,.6);box-shadow:0 0 0 4px rgba(41,242,154,.1),inset 0 1px 0 rgba(255,255,255,.06)}
        .cm-demo-search>svg{color:var(--green);flex:none}
        .cm-demo-input{flex:1;min-width:0;background:transparent!important;box-shadow:none;border-radius:0;border:0;outline:0;color:var(--white);font:inherit;font-size:1rem;padding:10px 0}
        .cm-demo-input::placeholder{color:#6f857a}
        .cm-demo-go{flex:none;display:inline-flex;align-items:center;gap:6px;border:0;cursor:pointer;background:var(--green);color:#03150d;font-weight:700;font-family:inherit;font-size:.88rem;padding:10px 15px;border-radius:10px;transition:transform .15s,box-shadow .15s}
        .cm-demo-go.press{transform:scale(.93);box-shadow:0 0 0 6px rgba(41,242,154,.28)}
        .cm-caret{display:inline-block;width:2px;height:1.1em;background:var(--green);margin-left:-8px;vertical-align:-.15em;animation:cmblink 1s steps(1) infinite}
        @keyframes cmblink{50%{opacity:0}}
        .cm-res-head{margin:18px 0 6px;font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:#7d9488}
        .cm-web-empty{color:#6f857a;font-size:.88rem;padding:30px 4px;text-align:center}
        .cm-row{display:flex;gap:12px;align-items:center;padding:11px 12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(211,255,232,.08)}
        .cm-row .pin{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(41,242,154,.12);color:var(--green)}
        .cm-row b{display:block;font-size:.9rem}
        .cm-row span{font-size:.75rem;color:var(--muted)}
        .cm-hint{margin:14px 0 0;font-size:.72rem;color:#6f857a}

        .cm-phone-wrap{position:relative;z-index:2;display:flex}
        .cm-phone{position:relative;width:100%;max-width:350px;margin:0 auto 40px;display:flex}
        .cm-phone-front{position:relative;width:100%;display:flex;flex-direction:column;padding:11px;border-radius:46px;background:linear-gradient(145deg,#2d363c,#0b0f12 40%,#1c2328);box-shadow:0 0 0 1.5px #3b454b,0 0 0 3px #090c0e,0 50px 80px -28px rgba(0,0,0,.8),0 22px 44px -22px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.08)}
        .cm-phone-front:before{content:'';position:absolute;right:-4px;top:130px;width:4px;height:66px;border-radius:0 3px 3px 0;background:#2d363c}
        .cm-phone-front:after{content:'';position:absolute;left:-4px;top:100px;width:4px;height:40px;border-radius:3px 0 0 3px;background:#2d363c}
        .cm-notch{position:absolute;top:9px;left:50%;transform:translateX(-50%);width:90px;height:25px;border-radius:15px;background:#000;z-index:5}
        .cm-status{display:flex;justify-content:space-between;align-items:center;padding:13px 24px 6px;background:#1f2c34;color:#e9edef;font:600 .74rem Inter,system-ui,sans-serif}
        .cm-status span{display:flex;gap:5px;align-items:center}
        .cm-wa-date{align-self:center;margin:2px 0 4px;padding:4px 10px;border-radius:7px;background:#182229;color:#8696a0;font:500 .64rem Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase}
        
        @keyframes cmfloat{50%{margin-top:-12px}}
        .cm-phone-screen{position:relative;flex:1;min-height:560px;overflow:hidden;border-radius:36px;background:#0b141a;display:flex;flex-direction:column}
        @keyframes cmsheen{from{background-position:130% 0}to{background-position:-60% 0}}
        .cm-wa-head{display:flex;align-items:center;gap:8px;padding:6px 12px 9px;background:#1f2c34}
        .cm-wa-head>svg{color:#aebac1}
        .cm-wa-av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--green),#0d8f5a);display:grid;place-items:center;color:#03150d;font-weight:800;font-size:.75rem}
        .cm-wa-head .who{flex:1}.cm-wa-head b{display:block;font-size:.92rem;line-height:1.1;font-weight:500;color:#e9edef}
        .cm-wa-head small{color:#8696a0;font-size:.68rem}
        .cm-wa-head .ico{display:flex;gap:16px;color:#aebac1}
        .cm-wa-body{flex:1;padding:12px 10px;display:flex;flex-direction:column;gap:7px;justify-content:flex-end;overflow:hidden;background-color:#0b141a;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' fill='none' stroke='white' stroke-opacity='.045' stroke-width='1.3' stroke-linecap='round'><circle cx='18' cy='20' r='5'/><path d='M62 14l8 8M70 14l-8 8'/><path d='M96 30c4-6 8 6 12 0'/><rect x='14' y='64' width='11' height='11' rx='3'/><path d='M60 70h14M67 63v14'/><circle cx='98' cy='88' r='4'/><path d='M30 104c4-6 8 6 12 0'/></svg>");background-size:120px 120px}
        .cm-msg{position:relative;max-width:84%;padding:7px 10px;border-radius:9px;font-size:.82rem;line-height:1.38;color:#e9edef;box-shadow:0 1px .5px rgba(0,0,0,.35)}
        .cm-msg.me{align-self:flex-end;background:#005c4b;border-top-right-radius:3px}
        .cm-msg.me:after{content:"";position:absolute;top:0;right:-7px;border:7px solid transparent;border-top-color:#005c4b;border-left-color:#005c4b}
        .cm-msg.bot{align-self:flex-start;background:#202c33;border-top-left-radius:2px}
        .cm-msg.bot:after{content:"";position:absolute;top:0;left:-7px;border:7px solid transparent;border-top-color:#202c33;border-right-color:#202c33}
        .cm-msg small{display:flex;justify-content:flex-end;gap:3px;align-items:center;color:rgba(255,255,255,.5);font-size:.62rem;margin-top:2px}
        .cm-dots{display:flex;gap:4px;padding:5px 2px}
        .cm-dots span{width:6px;height:6px;border-radius:50%;background:#7fa595;animation:cmdot 1s infinite}
        .cm-dots span:nth-child(2){animation-delay:.15s}.cm-dots span:nth-child(3){animation-delay:.3s}
        @keyframes cmdot{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}
        .cm-card{align-self:flex-start;width:90%;display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:9px;background:#202c33;border:1px solid rgba(255,255,255,.05);box-shadow:0 1px 1px rgba(0,0,0,.35)}
        .cm-card .pin{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:rgba(41,242,154,.12);color:var(--green)}
        .cm-card b{font-size:.8rem;display:block}.cm-card span{font-size:.68rem;color:var(--muted)}
        .cm-inputbar{display:flex;align-items:center;gap:8px;padding:7px 9px 18px;background:#0b141a;color:#8696a0}
        .cm-inputbar .field{flex:1;background:#202c33;border-radius:22px;padding:9px 14px;font-size:.8rem;color:#8696a0}
        .cm-inputbar .mic{width:36px;height:36px;border-radius:50%;background:#00a884;display:grid;place-items:center;color:#0b141a}
        .cm-tag{position:absolute;left:0;right:0;bottom:-34px;text-align:center;color:rgba(255,255,255,.7);font-size:.78rem}
        .cm-demo-cta-row{display:flex;justify-content:center;margin-top:64px}
        .cm-demo-cta{display:inline-flex;align-items:center;gap:10px;background:var(--green);color:#03150d!important;font-weight:700;padding:14px 26px;border-radius:8px;transition:transform .2s,box-shadow .2s}
        .cm-demo-cta:hover{transform:translateY(-2px);box-shadow:0 12px 36px rgba(41,242,154,.35)}
        @media(max-width:900px){
          .cm-demo{padding:64px 0 72px}.cm-demo-head,.cm-stage{width:calc(100% - 34px)}
          .cm-stage{display:flex;flex-direction:column;gap:40px;margin-top:36px;perspective:none}
          .cm-browser3d,.cm-phone-wrap{transform:none!important;animation:none!important;width:100%}
          .cm-browser3d .cm-browser{transform:none;box-shadow:0 20px 40px -20px rgba(0,0,0,.7)}
          .cm-site{padding:18px 16px;min-height:0}
          .cm-site-nav span{display:none}
          .cm-phone-wrap{margin-top:0;display:flex;justify-content:center}
          .cm-phone{width:100%}
          .cm-phone-screen{min-height:520px}
          .cm-person{backdrop-filter:none}
          .cm-demo-cta-row{margin-top:40px}
        }
        @media(max-width:980px){.cm-demo-head,.cm-stage{width:min(100% - 36px,760px)}}
        @media (prefers-reduced-motion:reduce){.cm-phone,.cm-beam,.cm-sheen,.cm-pulse{animation:none}}
      `}</style>
      <div className="cm-beam" aria-hidden="true" />
      <div className="cm-floor" aria-hidden="true" />

      <div className="cm-demo-head">
        <h2>Search on the website.<br />Or just ask on WhatsApp.</h2>
        <p className="cm-demo-lead">
          Type a medicine and your town. You get the same answer on the website and in WhatsApp: participating pharmacies on ChekaMeds, ready to contact.
        </p>
        <div className="cm-person" aria-hidden="true">
          <span className="cm-person-av"><UserRound size={18} /></span>
          <span><b>Someone in {current.town}</b> needs {current.med}…</span>
        </div>
      </div>

      <div className="cm-stage">
        <div className="cm-link" aria-hidden="true"><div className={`cm-pulse${sent ? ' on' : ''}`} /></div>

        <motion.div className="cm-browser3d">
          <div className="cm-browser">
          <div className="cm-bar">
            <div className="cm-dotsrow" aria-hidden="true"><i /><i /><i /></div>
            <div className="cm-url"><Lock size={12} /> chekameds.co.bw/search</div>
          </div>
          <div className="cm-site">
            <div className="cm-site-nav">
              <div className="cm-logo"><img src={logoMark} alt="" width="24" height="24" style={{ width: 24, height: 24, borderRadius: 7 }} /> ChekaMeds</div>
              <span><em style={{ fontStyle: 'normal' }}>Find medicine</em><em style={{ fontStyle: 'normal' }}>Pharmacies</em><em style={{ fontStyle: 'normal' }}>About</em></span>
            </div>
            <h3>Find your medicine</h3>
            <p className="sub">Search participating pharmacies across Botswana.</p>

            <form className={`cm-demo-search${pressing || (shownText && phase === 0) ? ' is-active' : ''}`} onSubmit={submit} role="search">
              <Search size={19} aria-hidden="true" />
              <input
                className="cm-demo-input"
                aria-label="Search for a medicine"
                placeholder="Search a medicine, e.g. Panado"
                value={shownText}
                onChange={(e) => setUserText(e.target.value)}
                maxLength={80}
                autoComplete="off"
                enterKeyHint="search"
              />
              {userText === null && phase === 0 && !reduce && <span className="cm-caret" aria-hidden="true" />}
              <button type="submit" className={`cm-demo-go${pressing ? ' press' : ''}`}>Search <ArrowRight size={15} /></button>
            </form>

            <div className="cm-res-head">Participating pharmacies · example</div>
            <div aria-live="off">
              {phase < 5 && userText === null ? (
                <div className="cm-web-empty">{sent ? 'Searching participating pharmacies…' : 'Results appear here'}</div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {results.map((r, i) =>
                    (userText !== null || phase >= 5 + i) ? (
                      <motion.div key={`${qi}-${r.name}-${i}`} className="cm-row" {...bubble}>
                        <span className="pin"><MapPin size={17} /></span>
                        <div><b>{r.name}</b><span>{r.area} · Participating on ChekaMeds</span></div>
                      </motion.div>
                    ) : null
                  )}
                </AnimatePresence>
              )}
            </div>
            <p className="cm-hint">Try it: type your own medicine and press Search. Availability is reported by pharmacies; always confirm stock, price and hours.</p>
          </div>
          </div>
        </motion.div>

        <motion.div className="cm-phone-wrap">
          <div className="cm-phone">
            <div className="cm-phone-front">
            <div className="cm-phone-screen">
              <span className="cm-notch" aria-hidden="true" />
              <div className="cm-status" aria-hidden="true"><span>9:41</span><span><Signal size={13} /><Wifi size={13} /><BatteryFull size={16} /></span></div>
              <div className="cm-wa-head">
                <ChevronLeft size={22} />
                <div className="cm-wa-av"><img src={logoMark} alt="" width="26" height="26" style={{ width: 26, height: 26, borderRadius: 6 }} /></div>
                <div className="who"><b>ChekaMeds</b><small>Business account</small></div>
                <div className="ico"><Video size={19} /><Phone size={18} /></div>
              </div>
              <div className="cm-wa-body" aria-live="off">
                <div className="cm-wa-date">Today</div>
                <div className="cm-msg bot">Hi 👋 Tell me the medicine and your town, and I'll find pharmacies on ChekaMeds that report it.<small>09:40</small></div>
                <AnimatePresence mode="popLayout">
                  {sent && (
                    <motion.div key={`u-${qi}`} className="cm-msg me" {...bubble}>
                      {demoText}
                      <small>09:41 <CheckCheck size={12} color="#53bdeb" /></small>
                    </motion.div>
                  )}
                  {phase === 3 && (
                    <motion.div key={`t-${qi}`} className="cm-msg bot" {...bubble} exit={{ opacity: 0 }}>
                      <div className="cm-dots"><span /><span /><span /></div>
                    </motion.div>
                  )}
                  {phase >= 4 && (
                    <motion.div key={`r-${qi}`} className="cm-msg bot" {...bubble}>
                      Participating pharmacies near {current.town} for {current.med}:
                    </motion.div>
                  )}
                  {results.map((r, i) =>
                    phase >= 5 + i ? (
                      <motion.div key={`c-${qi}-${i}`} className="cm-card" {...bubble}>
                        <span className="pin"><MapPin size={16} /></span>
                        <div><b>{r.name}</b><span>{r.area}</span></div>
                      </motion.div>
                    ) : null
                  )}
                  {phase >= 8 && (
                    <motion.div key={`n-${qi}`} className="cm-msg bot" {...bubble}>
                      Please contact the pharmacy to confirm stock, price and opening hours before you travel.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="cm-inputbar" aria-hidden="true">
                <Plus size={22} /><div className="field">Message</div><span className="mic"><Mic size={17} /></span>
              </div>
            </div>
            </div>
            <span className="cm-tag">Example conversation</span>
          </div>
        </motion.div>
      </div>

      <div className="cm-demo-cta-row">
        <a className="cm-demo-cta" href={WA_LINK} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} /> Try it on WhatsApp
        </a>
      </div>
    </section>
  );
}
