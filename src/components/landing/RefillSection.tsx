import { Link } from 'react-router-dom';
import { BellRing, Lock, MessageCircle, Stamp } from 'lucide-react';
import ClubCard from './ClubCard';
import RefillPhone from './RefillPhone';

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
    <section className={`cm-rf ${standalone ? 'cms-section' : 'cm-band cm-b-teal'}`} id={id} style={standalone ? { paddingTop: 0 } : undefined}>
      <style>{`
        .cm-rf-top{display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center;margin-bottom:32px}
        .cm-rf .cms-h2 b{font-weight:400;color:var(--g)}
        .cm-rf-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
        .cm-rf-mid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:40px;align-items:center}
        .cm-rf-steps{display:grid;grid-template-columns:1fr;gap:14px}
        .cm-rf-step{display:grid;grid-template-columns:auto 1fr;column-gap:18px;row-gap:4px;align-items:start}
        .cm-rf-step .cm-rf-ic{grid-row:1 / span 3}
        .cm-rf-ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:rgba(94,234,168,.1);color:var(--g);border:1px solid rgba(94,234,168,.25)}
        .cm-rf-step h3{font-size:22px;font-weight:400;letter-spacing:-.01em}
        .cm-rf-step p{color:rgba(255,255,255,.7);line-height:1.5}
        .cm-rf-trust{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:20px;font-size:.86rem;color:var(--muted)}
        .cm-rf-trust span{display:inline-flex;gap:7px;align-items:center}
        .cm-rf-ph{margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
        .cm-rf-ph p{color:rgba(255,255,255,.75);max-width:640px;line-height:1.5}
        @media(max-width:900px){.cm-rf-top{grid-template-columns:1fr}.cm-rf-mid{grid-template-columns:1fr}}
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

        <ClubCard />
      </div>

      <div className="cm-rf-mid">
        <div className="cm-rf-steps">
          {steps.map((s, i) => (
            <div key={s.t} className="cms-card cm-rf-step">
              <div className="cm-rf-ic"><s.icon size={20} /></div>
              <span className="cm-svc-n" style={{ fontSize: 13, color: 'rgba(255,255,255,.6)' }}>0{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.b}</p>
            </div>
          ))}
        </div>
        <RefillPhone />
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
