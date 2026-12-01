import { Link } from 'react-router-dom';
import { Activity, CloudSun, MapPin, PackageSearch, ShieldCheck, Users } from 'lucide-react';

/* ChekaMeds Pulse teaser for the home page. Details, method and limits live on /pulse. */

const signals = [
  { icon: PackageSearch, t: 'Shortages before shelves empty', b: 'Medicines people search for and cannot find, by town, so stock can move before patients are turned away.' },
  { icon: Activity, t: 'Outbreak signals, earlier', b: 'A rise in searches for ORS, antimalarials or inhalers shows up on ChekaMeds before it reaches routine clinic reports.' },
  { icon: CloudSun, t: 'Weather in the picture', b: 'Searches are read alongside heat and seasonal patterns, so a signal is not raised for what is simply normal for the time of year.' },
  { icon: MapPin, t: 'Town by town', b: 'Every alert names the place, the medicine group and the numbers behind it, plus who should check it.' },
];

const rows = [
  { town: 'Francistown', what: 'Antimalarials', lvl: 'Alert', c: '#ff4d5a' },
  { town: 'Maun', what: 'Oral rehydration salts', lvl: 'Watch', c: '#e8b10b' },
  { town: 'Gaborone', what: 'Asthma inhalers', lvl: 'Normal', c: '#5eeaa8' },
];

export default function PulseSection() {
  return (
    <section className="cms-section cm-pl" id="pulse">
      <style>{`
        .cm-pl-wrap{border-radius:33px;border:1px solid var(--line);background:radial-gradient(70% 90% at 100% 0%,rgba(255,77,90,.10),transparent 60%),rgba(255,255,255,.03);padding:48px}
        .cm-pl-top{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;margin-bottom:36px}
        .cm-pl .cms-h2 b{font-weight:400;color:#ff4d5a}
        .cm-pl-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
        .cm-pl-feed{border-radius:22px;background:#0c0f24;border:1px solid rgba(255,255,255,.1);padding:20px}
        .cm-pl-feed h4{font-size:13px;font-weight:500;color:rgba(255,255,255,.6);margin:0 0 12px;display:flex;justify-content:space-between}
        .cm-pl-row{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.07)}
        .cm-pl-row div{flex:1;min-width:0}
        .cm-pl-row b{display:block;font-weight:500;font-size:15px}
        .cm-pl-row small{color:rgba(255,255,255,.55);font-size:13px}
        .cm-pl-tag{font-size:12px;padding:5px 10px;border-radius:999px;font-weight:500}
        .cm-pl-note{font-size:11px;color:rgba(255,255,255,.4);margin:10px 0 0}
        .cm-pl-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
        .cm-pl-card{display:flex;flex-direction:column;gap:10px}
        .cm-pl-card svg{color:#ff8a93}
        .cm-pl-card h3{font-size:19px;font-weight:400;letter-spacing:-.01em;line-height:1.2}
        .cm-pl-card p{color:rgba(255,255,255,.68);line-height:1.5;font-size:.94rem}
        .cm-pl-who{display:flex;flex-wrap:wrap;gap:10px 24px;margin-top:26px;font-size:.88rem;color:var(--muted)}
        .cm-pl-who span{display:inline-flex;gap:8px;align-items:center}
        @media(max-width:1000px){.cm-pl-grid{grid-template-columns:1fr 1fr}}
        @media(max-width:900px){.cm-pl-top{grid-template-columns:1fr}.cm-pl-wrap{padding:28px 22px}}
        @media(max-width:560px){.cm-pl-grid{grid-template-columns:1fr}}
      `}</style>

      <div className="cm-pl-wrap">
        <div className="cm-pl-top">
          <div className="cms-head" style={{ marginBottom: 0 }}>
            <span className="cms-eyebrow"><i style={{ background: '#ff4d5a', boxShadow: '0 0 10px #ff4d5a' }} /> ChekaMeds Pulse · early warning</span>
            <h2 className="cms-h2">See the problem <b>before it happens.</b></h2>
            <p className="cms-sub">Every medicine search on ChekaMeds is a signal. Pulse turns them into weekly early warnings of shortages and outbreaks, town by town, for health authorities, medical stores and pharmacies. Aggregate data only: no names, no phone numbers.</p>
            <div className="cm-pl-acts">
              <Link to="/pulse" className="cms-btn cms-btn-p">Open Pulse</Link>
              <a href="mailto:info@chekameds.co.bw?subject=ChekaMeds%20Pulse%20bulletin" className="cms-btn cms-btn-g">Get the weekly bulletin</a>
            </div>
          </div>

          <div className="cm-pl-feed" aria-label="Example of the Pulse alert feed">
            <h4><span>Alert feed · this week</span><span>Example</span></h4>
            {rows.map((r) => (
              <div key={r.town} className="cm-pl-row">
                <MapPin size={16} style={{ color: 'rgba(255,255,255,.45)', flexShrink: 0 }} />
                <div><b>{r.town}</b><small>{r.what}</small></div>
                <span className="cm-pl-tag" style={{ color: r.c, background: `${r.c}1f`, border: `1px solid ${r.c}55` }}>{r.lvl}</span>
              </div>
            ))}
            <p className="cm-pl-note">Illustration only. Live alerts are on the Pulse page.</p>
          </div>
        </div>

        <div className="cm-pl-grid">
          {signals.map((s) => (
            <div key={s.t} className="cms-card cm-pl-card">
              <s.icon size={20} />
              <h3>{s.t}</h3>
              <p>{s.b}</p>
            </div>
          ))}
        </div>

        <div className="cm-pl-who">
          <span><Users size={15} /> Weekly bulletin already goes to the Ministry of Health and Central Medical Stores</span>
          <span><ShieldCheck size={15} /> Every alert is reviewed by a person</span>
        </div>
      </div>
    </section>
  );
}
