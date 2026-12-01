import mark from '@/assets/chekameds-mark.webp';

/* ChekaMeds Club card, drawn to look like a real premium membership card:
   card proportions (85.6 x 54), guilloche pattern, foil sheen, embossed text,
   ink stamps and a back card peeking out behind it. Pure CSS/SVG, no images
   beyond the brand mark. The member shown is a made-up example. */

const STAMPS = 10;
const DONE = 6;

function Guilloche() {
  const lines = Array.from({ length: 18 }, (_, i) => {
    const a = 10 + i * 2.2;
    const d = `M -20 ${120 + i * 6} C 80 ${120 + i * 6 - a}, 160 ${120 + i * 6 + a}, 260 ${120 + i * 6} S 440 ${120 + i * 6 - a}, 540 ${120 + i * 6}`;
    return <path key={i} d={d} />;
  });
  return (
    <svg className="cc-gl" viewBox="0 0 520 330" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="1">{lines}</g>
      <g fill="none" stroke="rgba(94,234,168,.10)" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx="470" cy="40" r={30 + i * 18} />)}
      </g>
    </svg>
  );
}

function Stamp({ on, n }: { on: boolean; n: number }) {
  if (!on) return <span className="cc-st cc-st-off">{n}</span>;
  const rot = [-12, 8, -4, 14, -9, 5, -15, 10, -6, 12][n - 1];
  return (
    <span className="cc-st cc-st-on" style={{ transform: `rotate(${rot}deg)` }}>
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" /></svg>
    </span>
  );
}

export default function ClubCard() {
  return (
    <div className="cc-wrap" aria-label={`Example ChekaMeds Club card with ${DONE} of ${STAMPS} stamps`} role="img">
      <style>{`
        .cc-wrap{position:relative;width:calc(100% - 40px);max-width:420px;aspect-ratio:1.586;justify-self:end;perspective:1400px;margin:34px 30px 56px 0}
        .cc-card{position:absolute;inset:0;border-radius:22px;overflow:hidden;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
        .cc-back{transform:translate(18px,-16px) rotate(5deg) rotateY(-12deg);background:linear-gradient(145deg,#d9b25a,#a7802e 55%,#6e521a);box-shadow:0 30px 60px -20px rgba(0,0,0,.6);filter:saturate(.9) brightness(.85)}
        .cc-back .cc-mag{position:absolute;left:0;right:0;top:16%;height:17%;background:linear-gradient(#111,#262626 50%,#0d0d0d)}
        .cc-back .cc-sig{position:absolute;left:7%;top:44%;width:56%;height:14%;border-radius:4px;background:repeating-linear-gradient(135deg,#f6efe0 0 6px,#efe4cc 6px 12px)}
        .cc-back .cc-bt{position:absolute;left:7%;bottom:10%;font:600 10px/1.4 Inter,system-ui,sans-serif;color:rgba(30,20,0,.75);letter-spacing:.04em}
        .cc-front{transform:rotateY(-14deg) rotateX(7deg) rotateZ(-2deg);
          background:
            radial-gradient(120% 90% at 0% 0%,#1f8a63 0%,rgba(31,138,99,0) 55%),
            radial-gradient(90% 120% at 100% 100%,#0a2a4a 0%,rgba(10,42,74,0) 60%),
            linear-gradient(135deg,#0f5a43 0%,#0b3b3a 40%,#0a2034 75%,#0b1326 100%);
          box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 -1px 0 rgba(0,0,0,.4) inset,0 40px 70px -24px rgba(0,0,0,.75),0 18px 40px -18px rgba(94,234,168,.45);
          color:#fff}
        .cc-wrap:hover .cc-front{transform:rotateY(-4deg) rotateX(2deg) rotateZ(0)}
        .cc-gl{position:absolute;inset:0;width:100%;height:100%}
        .cc-noise{position:absolute;inset:0;opacity:.18;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
        .cc-foil{position:absolute;inset:-40%;background:conic-gradient(from 200deg at 60% 40%,rgba(255,255,255,0) 0deg,rgba(160,255,220,.18) 40deg,rgba(255,220,140,.16) 80deg,rgba(150,180,255,.14) 120deg,rgba(255,255,255,0) 170deg);mix-blend-mode:screen;transform:rotate(-8deg);transition:transform .8s}
        .cc-wrap:hover .cc-foil{transform:rotate(10deg) translateX(6%)}
        .cc-glare{position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.22) 0%,rgba(255,255,255,.04) 28%,rgba(255,255,255,0) 45%)}
        .cc-in{position:absolute;inset:0;padding:6.5% 7%;display:flex;flex-direction:column}
        .cc-top{display:flex;align-items:center;justify-content:space-between}
        .cc-brand{display:flex;align-items:center;gap:9px}
        .cc-brand img{width:30px;height:30px;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,.4)}
        .cc-brand b{display:block;font:700 15px/1 Inter,system-ui,sans-serif;letter-spacing:.01em}
        .cc-brand small{display:block;font:600 8.5px/1.4 Inter,system-ui,sans-serif;letter-spacing:.28em;color:#ffd77a;margin-top:3px}
        .cc-tier{font:700 9px/1 Inter,system-ui,sans-serif;letter-spacing:.22em;padding:6px 9px;border-radius:999px;color:#2a1d00;background:linear-gradient(135deg,#ffe7a3,#e8b10b 55%,#b07f06);box-shadow:0 1px 0 rgba(255,255,255,.6) inset}
        .cc-mid{display:flex;align-items:center;gap:14px;margin-top:7%}
        .cc-chip{width:44px;height:34px;border-radius:7px;flex:none;position:relative;background:linear-gradient(135deg,#fbe6a4,#d8ac46 45%,#f5d989 70%,#b58a2c);box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 2px 4px rgba(0,0,0,.35)}
        .cc-chip:before{content:'';position:absolute;inset:7px 9px;border:1.2px solid rgba(110,80,10,.55);border-radius:4px}
        .cc-chip:after{content:'';position:absolute;left:50%;top:4px;bottom:4px;border-left:1.2px solid rgba(110,80,10,.5)}
        .cc-stamps{display:grid;grid-template-columns:repeat(5,minmax(0,28px));gap:7px;flex:none;margin-left:auto}
        .cc-st{aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font:600 10px/1 Inter,system-ui,sans-serif}
        .cc-st-off{border:1.3px dashed rgba(255,255,255,.32);color:rgba(255,255,255,.45)}
        .cc-st-on{color:#e9fff5;background:radial-gradient(circle at 35% 30%,#7af0bd,#2fbf86 55%,#1b8a60);box-shadow:0 0 0 2px rgba(122,240,189,.35),0 3px 8px rgba(0,0,0,.35),0 0 14px rgba(94,234,168,.45)}
        .cc-num{margin-top:auto;font:600 clamp(15px,4.3vw,19px)/1 'Courier New',ui-monospace,monospace;letter-spacing:.16em;color:#eaf7f1;text-shadow:0 1px 0 rgba(255,255,255,.35),0 -1px 0 rgba(0,0,0,.6),0 2px 3px rgba(0,0,0,.45)}
        .cc-bot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px}
        .cc-lbl{font:600 7.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:.2em;color:rgba(255,255,255,.55);text-transform:uppercase}
        .cc-val{font:600 12px/1.3 Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.4)}
        .cc-prog{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(255,255,255,.08)}
        .cc-prog i{display:block;height:100%;width:${(DONE / STAMPS) * 100}%;background:linear-gradient(90deg,#5eeaa8,#ffd77a)}
        .cc-cap{position:absolute;left:0;right:0;bottom:-44px;text-align:center;font-size:12.5px;color:rgba(255,255,255,.55)}
        @media(max-width:900px){.cc-wrap{justify-self:center;margin:26px auto 40px}}
        @media(max-width:520px){.cc-wrap{width:calc(100% - 26px);margin:30px 20px 60px 6px}.cc-stamps{grid-template-columns:repeat(5,minmax(0,21px));gap:5px}.cc-st{font-size:8.5px}.cc-st-on svg{width:11px;height:11px}.cc-chip{width:36px;height:28px}.cc-mid{margin-top:4%}.cc-back{transform:translate(12px,-12px) rotate(4deg) rotateY(-12deg)}.cc-val{font-size:10.5px}.cc-brand b{font-size:13.5px}}
        @media(prefers-reduced-motion:reduce){.cc-card,.cc-foil{transition:none}}
      `}</style>

      <div className="cc-card cc-back" aria-hidden="true">
        <div className="cc-mag" />
        <div className="cc-sig" />
        <div className="cc-bt">TEXT CARD TO 71 424 486 · CHEKAMEDS.CO.BW</div>
      </div>

      <div className="cc-card cc-front">
        <Guilloche />
        <div className="cc-noise" />
        <div className="cc-foil" />
        <div className="cc-glare" />
        <div className="cc-in">
          <div className="cc-top">
            <div className="cc-brand"><img src={mark} alt="" /><div><b>ChekaMeds</b><small>CLUB</small></div></div>
            <span className="cc-tier">MEMBER</span>
          </div>
          <div className="cc-mid">
            <span className="cc-chip" aria-hidden="true" />
            <div className="cc-stamps" aria-hidden="true">
              {Array.from({ length: STAMPS }, (_, i) => <Stamp key={i} on={i < DONE} n={i + 1} />)}
            </div>
          </div>
          <div className="cc-num">CM 2611 0140</div>
          <div className="cc-bot">
            <div><div className="cc-lbl">Member</div><div className="cc-val">K. Mosweu</div></div>
            <div style={{ textAlign: 'center' }}><div className="cc-lbl">Stamps</div><div className="cc-val">{DONE} / {STAMPS}</div></div>
            <div style={{ textAlign: 'right' }}><div className="cc-lbl">Home pharmacy</div><div className="cc-val">Pulse G-West</div></div>
          </div>
        </div>
        <div className="cc-prog"><i /></div>
      </div>
      <div className="cc-cap">Example card. Your WhatsApp number is your card: text CARD to see yours.</div>
    </div>
  );
}
