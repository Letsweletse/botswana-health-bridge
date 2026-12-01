import { CheckCheck, ChevronLeft, Mic, Phone, Plus, Video, Signal, Wifi, BatteryFull, BadgeCheck } from 'lucide-react';
import logoMark from '@/assets/chekameds-mark.webp';

/* A realistic WhatsApp phone showing the real REFILL flow. The wording mirrors the
   messages sent by the refill function (start message and reminder). The example
   never names a medicine, because the real messages never do. */

export default function RefillPhone() {
  return (
    <figure className="rp-fig">
      <style>{`
        .rp-fig{margin:0;display:flex;flex-direction:column;align-items:center;gap:14px}
        .rp-phone{position:relative;width:100%;max-width:318px;padding:10px;border-radius:44px;background:linear-gradient(145deg,#2d363c,#0b0f12 40%,#1c2328);box-shadow:0 0 0 1.5px #3b454b,0 0 0 3px #090c0e,0 44px 70px -26px rgba(0,0,0,.8),0 20px 40px -20px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.08)}
        .rp-phone:before{content:'';position:absolute;right:-4px;top:118px;width:4px;height:62px;border-radius:0 3px 3px 0;background:#2d363c}
        .rp-phone:after{content:'';position:absolute;left:-4px;top:92px;width:4px;height:38px;border-radius:3px 0 0 3px;background:#2d363c}
        .rp-screen{position:relative;border-radius:35px;overflow:hidden;background:#0b141a;display:flex;flex-direction:column;height:640px}
        .rp-notch{position:absolute;top:9px;left:50%;transform:translateX(-50%);width:86px;height:24px;border-radius:14px;background:#000;z-index:3}
        .rp-status{display:flex;justify-content:space-between;align-items:center;padding:12px 22px 6px;background:#1f2c34;color:#e9edef;font:600 .72rem Inter,system-ui,sans-serif}
        .rp-status span{display:flex;gap:5px;align-items:center}
        .rp-head{display:flex;align-items:center;gap:8px;padding:6px 12px 9px;background:#1f2c34;color:#aebac1}
        .rp-av{width:34px;height:34px;border-radius:50%;overflow:hidden;flex:none;background:#fff;display:grid;place-items:center}
        .rp-av img{width:26px;height:26px;border-radius:6px}
        .rp-who{flex:1;min-width:0}
        .rp-who b{display:flex;align-items:center;gap:4px;font:500 .93rem/1.1 Inter,system-ui,sans-serif;color:#e9edef}
        .rp-who small{display:block;font:400 .68rem/1.3 Inter,system-ui,sans-serif;color:#8696a0}
        .rp-ico{display:flex;gap:16px}
        .rp-body{flex:1;overflow:hidden;padding:10px 9px 6px;display:flex;flex-direction:column;justify-content:flex-end;gap:5px;background-color:#0b141a;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' fill='none' stroke='white' stroke-opacity='.045' stroke-width='1.3' stroke-linecap='round'><circle cx='18' cy='20' r='5'/><path d='M62 14l8 8M70 14l-8 8'/><path d='M96 30c4-6 8 6 12 0'/><rect x='14' y='64' width='11' height='11' rx='3'/><path d='M60 70h14M67 63v14'/><circle cx='98' cy='88' r='4'/><path d='M30 104c4-6 8 6 12 0'/></svg>");background-size:120px 120px}
        .rp-date{align-self:center;margin:2px 0 4px;padding:4px 10px;border-radius:7px;background:#182229;color:#8696a0;font:500 .64rem Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase}
        .rp-m{position:relative;max-width:88%;padding:6px 8px 5px 9px;border-radius:9px;font:400 .76rem/1.36 Inter,system-ui,sans-serif;color:#e9edef;box-shadow:0 1px .5px rgba(0,0,0,.35);white-space:pre-line}
        .rp-m b{font-weight:700}
        .rp-m i{font-style:italic;color:#8696a0}
        .rp-in{align-self:flex-start;background:#202c33;border-top-left-radius:2px}
        .rp-in:before{content:'';position:absolute;top:0;left:-6px;border:6px solid transparent;border-top-color:#202c33;border-right-color:#202c33}
        .rp-out{align-self:flex-end;background:#005c4b;border-top-right-radius:2px}
        .rp-out:before{content:'';position:absolute;top:0;right:-6px;border:6px solid transparent;border-top-color:#005c4b;border-left-color:#005c4b}
        .rp-t{display:flex;justify-content:flex-end;align-items:center;gap:3px;margin-top:1px;font-size:.58rem;color:rgba(233,237,239,.55)}
        .rp-bar{display:flex;align-items:center;gap:7px;padding:6px 8px 16px;background:#0b141a;color:#8696a0}
        .rp-field{flex:1;background:#202c33;border-radius:22px;padding:8px 14px;font:400 .76rem Inter,system-ui,sans-serif;color:#8696a0}
        .rp-mic{width:36px;height:36px;border-radius:50%;background:#00a884;display:grid;place-items:center;color:#0b141a}
        .rp-cap{font-size:12.5px;color:rgba(255,255,255,.7);text-align:center;max-width:300px;line-height:1.4}
        @media(max-width:520px){.rp-screen{height:620px}}
      `}</style>

      <div className="rp-phone">
        <div className="rp-screen">
          <span className="rp-notch" aria-hidden="true" />
          <div className="rp-status" aria-hidden="true">
            <span>9:41</span>
            <span><Signal size={13} /><Wifi size={13} /><BatteryFull size={16} /></span>
          </div>
          <div className="rp-head" aria-hidden="true">
            <ChevronLeft size={22} />
            <div className="rp-av"><img src={logoMark} alt="" width="26" height="26" /></div>
            <div className="rp-who"><b>ChekaMeds <BadgeCheck size={14} color="#00a884" /></b><small>Business account</small></div>
            <div className="rp-ico"><Video size={19} /><Phone size={18} /></div>
          </div>

          <div className="rp-body" role="img" aria-label="Example WhatsApp chat: a patient sends REFILL, then later receives a refill reminder listing pharmacies that report stock">
            <div className="rp-date">Today</div>
            <div className="rp-m rp-out">REFILL<div className="rp-t">08:02 <CheckCheck size={13} color="#53bdeb" /></div></div>
            <div className="rp-m rp-in">{'💊 '}<b>Free refill reminders</b>{' 🔔\n'}<b>Step 1 of 4</b>{'\n🏥 Which pharmacy do you usually collect from?'}<div className="rp-t">08:02</div></div>
            <div className="rp-m rp-out">Pulse G-West<div className="rp-t">08:03 <CheckCheck size={13} color="#53bdeb" /></div></div>
            <div className="rp-date">Fri 11 Dec</div>
            <div className="rp-m rp-in">{'🔔 '}<b>Refill reminder</b>{'\nHi! Your regular refill is due around '}<b>Tue 15 Dec</b>{'.\n\n✅ In stock now:\n1️⃣  '}<b>Pulse G-West</b>{'\n2️⃣  '}<b>Pulse Pharmacy Goodhope</b>{'\n\n👉 Reply '}<b>1</b>{'–'}<b>2</b>{' to see details and reserve.\n🎟️ Collect on time to earn '}<b>2 Club stamps</b>{'.\n\n'}<i>Reply STOP to stop these reminders.</i><div className="rp-t">07:30</div></div>
          </div>

          <div className="rp-bar" aria-hidden="true">
            <Plus size={22} /><div className="rp-field">Message</div><span className="rp-mic"><Mic size={18} /></span>
          </div>
        </div>
      </div>
      <figcaption className="rp-cap">Example chat. Reminders never name your medicine.</figcaption>
    </figure>
  );
}
