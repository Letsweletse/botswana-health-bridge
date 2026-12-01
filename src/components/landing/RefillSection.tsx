import { Link } from 'react-router-dom';
import { BellRing, Lock, MessageCircle, Stamp } from 'lucide-react';

/* Refill reminders + ChekaMeds Club (WhatsApp REFILL flow, see the
   refill-reminders edge function). Copy must match how it really works:
   reminder ~5 days before run-out, 1 stamp per refill, 2 when on time,
   reward set by each pharmacy, medicine never named in messages. */

export const WA_REFILL = 'https://wa.me/26771424486?text=REFILL';

const steps = [
  { icon: MessageCircle, t: 'Send REFILL', b: 'WhatsApp REFILL to 71 424 486. Tell us your pharmacy and how many days your supply lasts. It takes a minute.' },
  { icon: BellRing, t: 'We remind you', b: 'About 5 days before you run out, we message you with pharmacies that report it in stock. If you miss it, we nudge you once.' },
  { icon: Stamp, t: 'Collect and earn', b: 'Every refill earns a stamp on your ChekaMeds Club card, and 2 when you collect on time. Fill the card for a reward from your pharmacy.' },
];

export default function RefillSection({ id = 'refills', standalone = false }: { id?: string; standalone?: boolean }) {
  return (
    <section className="cms-section cm-rf" id={id} style={standalone ? { paddingTop: 0 } : undefined}>
      <style>{`
        .cm-rf-top{display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center;margin-bottom:32px}
        .cm-rf .cms-h2 b{font-weight:400;color:var(--g)}
        .cm-rf-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
        .cm-rf-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
        .cm-rf-step{display:flex;flex-direction:column;gap:12px}
        .cm-rf-ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:rgba(94,234,168,.1);color:var(--g);border:1px solid rgba(94,234,168,.25)}
        .cm-rf-step h3{font-size:22px;font-weight:400;letter-spacing:-.01em}
        .cm-rf-step p{color:rgba(255,255,255,.7);line-height:1.5}
        .cm-club{position:relative;border-radius:24px;padding:26px 26px 22px;background:linear-gradient(135deg,#0f3d2c 0%,#0b1f2e 55%,#0c0f24 100%);border:1px solid rgba(94,234,168,.28);box-shadow:0 30px 80px -30px rgba(94,234,168,.35);overflow:hidden;max-width:420px;width:100%;justify-self:end}
        .cm-club:before{content:'';position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(94,234,168,.25),transparent 70%)}
        .cm-club-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px}
        .cm-club-h b{font-size:20px;font-weight:500;letter-spacing:-.01em}
        .cm-club-h span{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.55)}
        .cm-club-s{font-size:13px;color:rgba(255,255,255,.6);margin-bottom:20px}
        .cm-club-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:18px}
        .cm-club-grid i{aspect-ratio:1;border-radius:50%;border:1.5px dashed rgba(255,255,255,.25);display:grid;place-items:center;font-style:normal;font-size:12px;color:rgba(255,255,255,.35)}
        .cm-club-grid i.on{border:none;background:var(--g);color:#06251a;font-weight:700;box-shadow:0 0 18px rgba(94,234,168,.45)}
        .cm-club-f{display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,.6);border-top:1px solid rgba(255,255,255,.1);padding-top:12px}
        .cm-rf-trust{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:20px;font-size:.86rem;color:var(--muted)}
        .cm-rf-trust span{display:inline-flex;gap:7px;align-items:center}
        .cm-rf-ph{margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
        .cm-rf-ph p{color:rgba(255,255,255,.75);max-width:640px;line-height:1.5}
        @media(max-width:900px){.cm-rf-top{grid-template-columns:1fr}.cm-club{justify-self:start}.cm-rf-steps{grid-template-columns:1fr}}
      `}</style>

      <div className="cm-rf-top">
        <div className="cms-head" style={{ marginBottom: 0 }}>
          <span className="cms-eyebrow"><i /> New · Refill reminders and ChekaMeds Club</span>
          <h2 className="cms-h2">Never run out of your <b>chronic medicine.</b></h2>
          <p className="cms-sub">For blood pressure, diabetes, asthma, HIV and other repeat medicines. We remind you before your supply runs out, show you where it is in stock, and reward you for collecting on time.</p>
          <div className="cm-rf-acts">
            <a href={WA_REFILL} target="_blank" rel="noreferrer" className="cms-btn cms-btn-p">Send REFILL on WhatsApp</a>
            {!standalone && <Link to="/refill" className="cms-btn cms-btn-g">How it works</Link>}
            {!standalone && <Link to="/pulse" className="cms-btn cms-btn-g">Pulse early warning</Link>}
          </div>
        </div>

        <div className="cm-club" aria-label="Example ChekaMeds Club card with 6 of 10 stamps">
          <div className="cm-club-h"><b>ChekaMeds Club</b><span>Digital card</span></div>
          <p className="cm-club-s">Your WhatsApp number is your card. Text CARD to see it.</p>
          <div className="cm-club-grid" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => <i key={i} className={i < 6 ? 'on' : ''}>{i < 6 ? '✓' : i + 1}</i>)}
          </div>
          <div className="cm-club-f"><span>6 of 10 stamps</span><span>Reward from your pharmacy</span></div>
        </div>
      </div>

      <div className="cm-rf-steps">
        {steps.map((s, i) => (
          <div key={s.t} className="cms-card cm-rf-step">
            <div className="cm-rf-ic"><s.icon size={20} /></div>
            <span className="cm-svc-n" style={{ fontSize: 14, color: 'var(--dim)' }}>0{i + 1}</span>
            <h3>{s.t}</h3>
            <p>{s.b}</p>
          </div>
        ))}
      </div>

      <div className="cm-rf-trust">
        <span><Lock size={15} /> Messages never name your medicine</span>
        <span>Free for patients</span>
        <span>Reply STOP at any time</span>
      </div>

      <div className="cms-card cm-rf-ph">
        <p><b style={{ fontWeight: 500, color: '#fff' }}>Pharmacies:</b> keep your chronic patients coming back to you. Enrol patients at the counter, see who is due and who has lapsed, record collections with your staff key, and set your own Club reward.</p>
        <a href="mailto:info@chekameds.co.bw?subject=Refill%20reminders%20for%20my%20pharmacy" className="cms-btn cms-btn-g cms-btn-sm" style={{ borderColor: 'rgba(255,255,255,.35)' }}>Join as a pharmacy</a>
      </div>
    </section>
  );
}
