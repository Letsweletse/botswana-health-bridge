import { useEffect } from 'react';
import { ArrowUpRight, FileText, Lock, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';

/* Pay tab: card payments through PayPal links, plus how to pay an invoice. */

const PLAN_URL = 'https://www.paypal.com/ncp/payment/PLB-SWE7FCU5EPNB';
const WA_LINK = 'https://wa.me/26771424486?text=' + encodeURIComponent('Hi ChekaMeds, I have a question about a payment.');

export default function Pay() {
  useEffect(() => {
    const prev = document.title;
    document.title = 'Pay | ChekaMeds';
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="cms cm-pay">
      <style>{`
        .cm-pay{--bg:#080a19;--panel:rgba(255,255,255,.04);--line:rgba(255,255,255,.08);--ink:#fff;--mute:rgba(255,255,255,.62);--g:#5eeaa8;--gold:#fbbf5a;
          background:var(--bg);color:var(--ink);font-family:Inter,system-ui,sans-serif;min-height:100vh;overflow-x:hidden}
        .cm-pay *{box-sizing:border-box}
        .cm-pay-w{width:min(1080px,calc(100% - 48px));margin:0 auto;padding:48px 0 96px}
        .cm-pay h1,.cm-pay h2,.cm-pay h3{margin:0;font-weight:400;letter-spacing:-.02em}
        .cm-pay h1{font-size:clamp(2.2rem,4.6vw,3.4rem);line-height:1.02}
        .cm-pay-lead{color:#b3c7bc;font-size:1.08rem;line-height:1.6;max-width:620px;margin:16px 0 0}
        .cm-pay-sec{display:inline-flex;align-items:center;gap:8px;margin-top:18px;font-size:.85rem;color:var(--mute)}
        .cm-pay-sec svg{color:var(--g)}
        .cm-pay-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:40px}
        .cm-pay-card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:28px;display:flex;flex-direction:column}
        .cm-pay-card.hl{border-color:rgba(94,234,168,.45)}
        .cm-pay-tag{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--g)}
        .cm-pay-card h2{font-size:1.5rem;margin-top:8px}
        .cm-pay-price{font-size:2.4rem;margin:16px 0 4px;white-space:nowrap}
        .cm-pay-price small{font-size:1rem;color:var(--mute)}
        .cm-pay-card p{color:#b3c7bc;line-height:1.6;margin:10px 0 22px;flex:1}
        .cm-pay-card ul{margin:0 0 22px;padding-left:18px;color:#c8d9cf;line-height:1.7}
        .cm-pay-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 22px;border-radius:12px;font-weight:700;text-decoration:none;font-size:1rem}
        .cm-pay-btn.p{background:var(--gold);color:#1d1400}
        .cm-pay-btn.g{border:1px solid rgba(211,255,232,.25);color:#eaf5ef}
        .cm-pay-btn:focus-visible{outline:2px solid var(--g);outline-offset:2px}
        .cm-pay-fine{font-size:.82rem;color:var(--mute);margin-top:28px;line-height:1.6}
        @media(max-width:760px){.cm-pay-grid{grid-template-columns:1fr}.cm-pay-w{width:calc(100% - 32px);padding-top:28px}}
      `}</style>
      <SiteHeader />
      <div className="cm-pay-w">
        <h1>Pay ChekaMeds</h1>
        <p className="cm-pay-lead">Pay your pharmacy plan or a ChekaMeds invoice. Card payments are processed securely by PayPal, in US dollars.</p>
        <div className="cm-pay-sec"><Lock size={15} /> Secure checkout by PayPal · Visa and Mastercard accepted</div>

        <div className="cm-pay-grid">
          <article className="cm-pay-card hl">
            <span className="cm-pay-tag">For pharmacies</span>
            <h2>Pharmacy Plan</h2>
            <div className="cm-pay-price">US$30 <small>/ month</small></div>
            <p>Your pharmacy shows up when customers search for medicine on ChekaMeds, on the web and on WhatsApp. At checkout, enter your pharmacy name and branch.</p>
            <a className="cm-pay-btn p" href={PLAN_URL} target="_blank" rel="noopener noreferrer">Pay now <ArrowUpRight size={17} /></a>
          </article>

          <article className="cm-pay-card">
            <span className="cm-pay-tag">Have an invoice?</span>
            <h2>Pay an invoice</h2>
            <ul>
              <li><b>By card:</b> use the <b>Pay online</b> link in your ChekaMeds invoice email. The amount and invoice number are filled in for you.</li>
              <li><b>By bank transfer (Pula):</b> use the bank details on your invoice and quote the invoice number. Send the proof of payment to info@chekameds.co.bw.</li>
            </ul>
            <a className="cm-pay-btn g" href={WA_LINK} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> Questions? WhatsApp 71 424 486</a>
          </article>
        </div>

        <p className="cm-pay-fine"><FileText size={13} style={{ verticalAlign: '-2px' }} /> ChekaMeds is operated by IBLIM Enterprise (Pty) Ltd, Gaborone, Botswana. Keep your PayPal receipt as proof of payment. Need a receipt or a different amount? Email info@chekameds.co.bw.</p>
      </div>
    </div>
  );
}
