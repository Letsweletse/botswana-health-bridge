import { useEffect } from 'react';
import SiteHeader from '@/components/SiteHeader';
import RefillSection from '@/components/landing/RefillSection';

/* /refill: shareable page for posters and social posts. */

const faq = [
  { q: 'Which medicines can I add?', a: 'Any medicine you collect again and again: blood pressure, diabetes, asthma, HIV, epilepsy, cholesterol, thyroid and similar. You can add more than one.' },
  { q: 'Does it cost anything?', a: 'No. Reminders and the ChekaMeds Club card are free for patients.' },
  { q: 'Will people see what medicine I take?', a: 'No. Our WhatsApp and SMS messages never name your medicine, so a message on your lock screen does not reveal it.' },
  { q: 'How do stamps work?', a: 'You get 1 stamp each time your pharmacy records a refill and 2 stamps when you collect on time. Each pharmacy sets its own reward, usually at 10 stamps. Text CARD to see your card.' },
  { q: 'How do I stop?', a: 'Reply STOP to any message and the reminders stop straight away.' },
];

export default function Refill() {
  useEffect(() => { const p = document.title; document.title = 'Refill reminders and ChekaMeds Club | ChekaMeds'; return () => { document.title = p; }; }, []);
  return (
    <div className="cms">
      <SiteHeader />
      <div className="cms-wrap" style={{ paddingTop: 140, paddingBottom: 80 }}>
        <RefillSection id="top" standalone />
        <section className="cms-section" style={{ paddingTop: 72 }}>
          <div className="cms-head"><h2 className="cms-h2">Questions</h2></div>
          <div className="cms-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {faq.map((f) => (
              <div key={f.q} className="cms-card">
                <h3 style={{ fontSize: 19, fontWeight: 500, marginBottom: 8 }}>{f.q}</h3>
                <p style={{ color: 'rgba(255,255,255,.7)', lineHeight: 1.55 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
