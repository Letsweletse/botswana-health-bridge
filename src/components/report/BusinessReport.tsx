import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { C, CSS, Delta, Bars, Heat, fmtH, fmtN as n } from './PharmacyReport';

// Client logos shown on their own report (supplied by the client).
const LOGOS: Record<string, string> = { 'pulse pharmacy': '/brand/pulse-pharmacy.png' };

const pctOf = (rows: { n: number }[]) => { const t = Math.max(1, rows.reduce((a, r) => a + r.n, 0)); return rows.map((r) => Math.round((r.n / t) * 100)); };

/* ChekaMeds business engagement report (glass night): one report for a whole pharmacy business. */
const pc = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

export type BusinessData = {
  business: string; month: string; monthLabel: string; partial: boolean; daysCovered: number; prevMonthLabel: string; generatedAt: string;
  headline: { branches: number; listings: number; towns: number; shown: number; shownChange: number | null; people: number; shareOfVoice: number; nationalSearches: number; trackedSearches: number; taps: number; reserves: number; orders: number; lost: number; unmet: number; staleBranches: number; lastUpdateDays: number | null; joined?: string | null };
  league: { branch: string; town: string; shown: number; change: number | null; taps: number; reserves: number; listings: number; staleDays: number | null }[];
  daily: { day: number; label: string; searches: number; yours: number }[];
  heat: number[][]; peakDay: string | null; peakHour: number | null;
  origins: { name: string; n: number }[];
  drivers: { name: string; searches: number; branchesStocking: number; yourPrice: number | null; marketPrice: number | null; competitors: number }[];
  lostTop: { name: string; searches: number }[]; unmetTop: { name: string; searches: number }[];
  signals: { label: string; level: string; place: string; action: string }[]; recs: string[];
  searched?: { name: string; searches: number; change: number | null; showedYou: number; youStock: boolean; foundNowhere: number }[];
  sensitiveCount?: number;
  who?: { channelsYou: { name: string; n: number }[]; channelsAll: { name: string; n: number }[]; returningYou: number; returningAll: number; peopleAll: number; perPerson: number; afterHours: number; weekend: number };
  outlook?: { group: string; searches: number; change: number | null; showedYou: number; level: string; ratio: number | null; note: string; action: string; unnamed: boolean }[];
};

export default function BusinessReport({ data, months, onMonth }: { data: BusinessData; months?: { value: string; label: string }[]; onMonth?: (m: string) => void }) {
  const h = data.headline;
  const maxShown = Math.max(1, ...data.league.map((b) => b.shown));
  const one = h.branches === 1; const unit = one ? 'your pharmacy' : 'your branches';
  const joined = h.joined ? new Date(h.joined).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : null;
  return (
    <div className="gn">
      <style>{CSS + EXTRA}</style>
      <div className="gn-aurora" aria-hidden="true"><i /><i /><i /></div>

      <div className="bz-mobile-note">For the full report, open this link on a laptop or desktop screen.</div>
      <div className="gn-hero">
        <div>
          {LOGOS[data.business.toLowerCase()] && <div className="bz-logo"><img src={LOGOS[data.business.toLowerCase()]} alt={`${data.business} logo`} /></div>}
          <p className="gn-kicker">ChekaMeds · business engagement report{LOGOS[data.business.toLowerCase()] ? ` · prepared for ${data.business}` : ''}</p>
          <h1>{data.business}</h1>
          <p className="gn-sub">{data.monthLabel}{data.partial ? ` · first ${data.daysCovered} days` : ''} · {one ? data.league[0]?.town : `${h.branches} branches in ${h.towns} towns`} · {n(h.listings)} medicines listed · compared with {data.prevMonthLabel}</p>
        </div>
        {months && onMonth && (
          <label className="gn-month">Month
            <select value={data.month} onChange={(e) => onMonth(e.target.value)}>{months.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}</select>
          </label>
        )}
      </div>

      <section className="gn-kpis">
        <div className="gn-glass kpi hero"><span>Times {unit} appeared in search results</span><b>{n(h.shown)}</b>{joined ? <span className="gn-delta flat">on ChekaMeds since {joined}</span> : <Delta v={h.shownChange} vs={data.prevMonthLabel} />}</div>
        <div className="gn-glass kpi"><span>Share of searches that showed you</span><b>{h.shareOfVoice}%</b><em>of {n(h.trackedSearches)} searches with results logged on ChekaMeds</em></div>
        <div className="gn-glass kpi"><span>Searches that showed {unit}</span><b>{n(h.shown)}</b><em>{pc(h.shown, h.trackedSearches)}% of all {n(h.trackedSearches)} searches · made by {n(h.people)} {h.people === 1 ? 'person' : 'people'}{h.people ? ` (${(h.shown / h.people).toFixed(1)} each)` : ''}</em></div>
        <div className="gn-glass kpi hero2"><span>Customer actions</span><b>{n(h.taps + h.reserves + h.orders)}</b><em>{pc(h.taps + h.reserves + h.orders, h.shown)}% of searches that showed you · {n(h.taps)} tapped ({pc(h.taps, h.shown)}%) · {n(h.reserves)} reserved · {n(h.orders)} orders</em></div>
        <div className="gn-glass kpi warn"><span>Searches lost to other pharmacies</span><b>{n(h.lost)}</b><em>{pc(h.lost, h.lost + h.shown)}% of searches for medicines you list went to others</em></div>
        {one
          ? <div className={`gn-glass kpi ${h.staleBranches ? 'warn' : ''}`}><span>Stock last updated</span><b>{h.lastUpdateDays == null ? 'never' : h.lastUpdateDays === 0 ? 'today' : `${h.lastUpdateDays} days ago`}</b><em>{h.staleBranches ? 'older than 30 days: customers may see out-of-date stock' : 'fresh'}</em></div>
          : <div className={`gn-glass kpi ${h.staleBranches ? 'warn' : ''}`}><span>Branches with stock older than 30 days</span><b>{h.staleBranches} of {h.branches} ({pc(h.staleBranches, h.branches)}%)</b><em>{h.lastUpdateDays != null ? `latest update ${h.lastUpdateDays} days ago` : 'no updates yet'}</em></div>}
      </section>

      {data.recs.length > 0 && (
        <section className="gn-glass gn-card bz-recs">
          <div className="gn-card-h"><h2>What to do this month</h2><span className="gn-muted">Worked out from the numbers in this report</span></div>
          <ol>{data.recs.map((r, i) => <li key={i}><b>{i + 1}</b><span>{r}</span></li>)}</ol>
        </section>
      )}

      {!one && <section className="gn-glass gn-card">
        <div className="gn-card-h"><h2>Branch league</h2><span className="gn-muted">Ranked by how often each branch appeared in results</span></div>
        <div className="gn-table-wrap">
          <table className="gn-table">
            <thead><tr><th>#</th><th>Branch</th><th>Town</th><th>Appeared in results</th><th>Change</th><th>Tapped</th><th>Reserved</th><th>Medicines listed</th><th>Stock updated</th></tr></thead>
            <tbody>{data.league.map((b, i) => (
              <tr key={b.branch}>
                <td className="rk">{i + 1}</td><td><b>{b.branch}</b></td><td>{b.town}</td>
                <td><div className="bz-cell"><span className="bz-bar"><i style={{ width: `${(b.shown / maxShown) * 100}%` }} /></span><b>{b.shown}</b></div></td>
                <td><Delta v={b.change} /></td><td>{b.taps}</td><td>{b.reserves}</td><td>{n(b.listings)}</td>
                <td className={b.staleDays == null || b.staleDays > 14 ? 'gn-hi' : 'gn-lo'}>{b.staleDays == null ? 'never' : b.staleDays === 0 ? 'today' : `${b.staleDays} days ago`}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>}

      {data.searched && data.searched.length > 0 && (
        <section className="gn-glass gn-card">
          <div className="gn-card-h"><h2>What people searched on ChekaMeds</h2><span className="gn-muted">All of Botswana, most searched first, against your shelf</span></div>
          <div className="gn-table-wrap">
            <table className="gn-table">
              <thead><tr><th>#</th><th>Medicine</th><th>Searches</th><th>Change</th><th>Showed {unit}</th><th>On your shelf</th><th>Found nowhere</th></tr></thead>
              <tbody>{data.searched.map((m, i) => (
                <tr key={m.name}><td className="rk">{i + 1}</td><td><b>{m.name}</b></td><td>{m.searches}</td><td><Delta v={m.change} /></td>
                  <td><b style={{ color: m.showedYou ? '#f5d36b' : 'rgba(238,240,255,.4)' }}>{m.showedYou}</b></td>
                  <td><span className={`gn-chip ${m.youStock ? 'ok' : 'no'}`}>{m.youStock ? 'Yes' : 'Not listed'}</span></td>
                  <td className={m.foundNowhere >= 50 ? 'gn-hi' : ''}>{m.foundNowhere}%</td></tr>
              ))}</tbody>
            </table>
          </div>
          {!!data.sensitiveCount && <p className="gn-fine">A further {data.sensitiveCount} searches were for sexual and reproductive health medicines. These are counted but never named.</p>}
        </section>
      )}

      {data.who && (() => { const w = data.who!; const py = pctOf(w.channelsYou); const pa = pctOf(w.channelsAll); const col = [C.teal, C.violet, C.gold];
        return (
        <section className="gn-glass gn-card">
          <div className="gn-card-h"><h2>Who is searching</h2><span className="gn-muted">People who saw {unit}, compared with everyone on ChekaMeds</span></div>
          <div className="bz-who">
            <div>
              <h3>How they reach you</h3>
              <div className="bz-stackrow"><span>Your customers</span><div className="gn-stack">{w.channelsYou.map((c, i) => <i key={c.name} style={{ width: `${py[i]}%`, background: col[i % 3] }} title={`${c.name} ${py[i]}%`} />)}</div></div>
              <div className="bz-stackrow"><span>All of ChekaMeds</span><div className="gn-stack">{w.channelsAll.map((c, i) => <i key={c.name} style={{ width: `${pa[i]}%`, background: col[i % 3] }} title={`${c.name} ${pa[i]}%`} />)}</div></div>
              <div className="gn-legend" style={{ marginTop: 8 }}>{w.channelsAll.map((c, i) => <span key={c.name}><i style={{ background: col[i % 3] }} />{c.name} {pa[i]}%</span>)}</div>
              <div className="gn-callouts" style={{ marginTop: 16 }}>
                <div><b>{w.returningYou}%</b><span>returning customers (ChekaMeds average {w.returningAll}%)</span></div>
                <div><b>{w.perPerson}</b><span>searches per person that showed you</span></div>
                <div><b>{w.afterHours}%</b><span>outside 08:00–18:00</span></div>
                <div><b>{w.weekend}%</b><span>at weekends</span></div>
              </div>
            </div>
            <div>
              <h3>Where they were</h3>
              {data.origins.length ? <Bars rows={data.origins} color={C.violet} /> : <p className="gn-muted">No appearances yet this month.</p>}
            </div>
          </div>
          <p className="gn-fine">ChekaMeds does not collect age or gender. People are counted by phone number privately, and no number or name ever leaves ChekaMeds. "Town not given" means the person didn't share a town or location.</p>
        </section>
      ); })()}

      {data.outlook && data.outlook.length > 0 && (
        <section className="gn-glass gn-card">
          <div className="gn-card-h"><h2>Health outlook</h2><span className="gn-muted">What illnesses people searched for, and ChekaMeds Pulse's status for each</span></div>
          <div className="bz-outlook">
            {data.outlook.map((o) => (
              <div key={o.group} className={`bz-o ${o.level}`}>
                <div className="top"><b>{o.group}{o.unnamed ? ' *' : ''}</b><span className={`bz-lv ${o.level}`}>{o.level === 'alert' ? 'Alert' : o.level === 'watch' ? 'Watch' : 'Normal'}</span></div>
                <div className="nums"><span><b>{o.searches}</b> searches</span><Delta v={o.change} /><span><b>{o.showedYou}</b> showed you</span></div>
                {o.note && <p>{o.note}</p>}
                {o.action && <p className="act">Suggested: {o.action}</p>}
              </div>
            ))}
          </div>
          <p className="gn-fine">Pulse compares each illness group's searches with its own recent normal level, and adds weather where it matters (rain, heat, cold). Watch means "keep an eye on it"; alert means a strong, sustained rise. * Counted, never named.</p>
        </section>
      )}

      <section className="gn-glass gn-card">
        <div className="gn-card-h"><h2>Day by day</h2><div className="gn-legend"><span><i style={{ background: C.teal }} />All searches on ChekaMeds</span><span><i style={{ background: C.gold }} />Searches that showed {data.business}</span></div></div>
        <div style={{ height: 240 }}>
          <ResponsiveContainer>
            <AreaChart data={data.daily} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
              <defs>
                <linearGradient id="bzA" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.teal} stopOpacity={0.4} /><stop offset="100%" stopColor={C.teal} stopOpacity={0} /></linearGradient>
                <linearGradient id="bzB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.gold} stopOpacity={0.55} /><stop offset="100%" stopColor={C.gold} stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,.5)', fontSize: 11 }} axisLine={false} tickLine={false} interval={Math.ceil(data.daily.length / 10)} />
              <YAxis tick={{ fill: 'rgba(255,255,255,.5)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ background: 'rgba(14,16,38,.92)', border: '1px solid rgba(255,255,255,.14)', borderRadius: 12, color: '#fff' }} labelFormatter={(l) => `${data.monthLabel.split(' ')[0]} ${l}`} formatter={(v: number, k: string) => [v, k === 'searches' ? 'All searches' : `Showed ${data.business}`]} />
              <Area type="monotone" dataKey="searches" stroke={C.teal} strokeWidth={2} fill="url(#bzA)" />
              <Area type="monotone" dataKey="yours" stroke={C.gold} strokeWidth={2} fill="url(#bzB)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="gn-one">
        <div className="gn-glass gn-card">
          <div className="gn-card-h"><h2>When they saw you</h2></div>
          <div className="gn-callouts">
            {data.peakDay && <div><b>{data.peakDay}</b><span>busiest day</span></div>}
            {data.peakHour != null && <div><b>{fmtH(data.peakHour)}</b><span>busiest hour</span></div>}
          </div>
          <Heat heat={data.heat} />
        </div>
      </section>

      <section className="gn-glass gn-card">
        <div className="gn-card-h"><h2>Medicines that brought customers to you</h2><span className="gn-muted">Searches that showed {unit}</span></div>
        <div className="gn-table-wrap">
          <table className="gn-table">
            <thead><tr><th>Medicine</th><th>Searches</th><th>{one ? 'You stock it' : 'Your branches stocking'}</th><th>Other pharmacies stocking</th><th>Your price</th><th>Market price</th></tr></thead>
            <tbody>
              {data.drivers.map((d) => (
                <tr key={d.name}><td><b>{d.name}</b></td><td>{d.searches}</td><td>{one ? (d.branchesStocking ? 'Yes' : 'No') : `${d.branchesStocking} of ${h.branches}`}</td><td>{d.competitors}</td>
                  <td>{d.yourPrice != null ? `P${d.yourPrice.toFixed(2)}` : '–'}</td>
                  <td>{d.marketPrice != null ? <span className={d.yourPrice != null && d.yourPrice > d.marketPrice * 1.1 ? 'gn-hi' : d.yourPrice != null && d.yourPrice < d.marketPrice * 0.9 ? 'gn-lo' : ''}>P{d.marketPrice.toFixed(2)}</span> : <span className="gn-muted">–</span>}</td></tr>
              ))}
              {data.drivers.length === 0 && <tr><td colSpan={6} className="gn-muted">Not enough searches yet this month.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="gn-fine">Market price is the middle of the lowest prices listed by other pharmacies (not your branches), shown when at least 3 list one. Other pharmacies are never named.</p>
      </section>

      <section className="gn-two">
        <div className="gn-glass gn-card opp">
          <h2>Lost to other pharmacies</h2><p className="gn-muted">Medicines you list where results showed others, not you.</p>
          <ol>{data.lostTop.map((m) => <li key={m.name}><span>{m.name}</span><b>{m.searches}</b></li>)}</ol>
          {data.lostTop.length === 0 && <p className="gn-muted">None this month.</p>}
        </div>
        <div className="gn-glass gn-card opp">
          <h2>Demand nobody met</h2><p className="gn-muted">Searched, found at no pharmacy, and not on your list.</p>
          <ol>{data.unmetTop.map((m) => <li key={m.name}><span>{m.name}</span><b>{m.searches}</b></li>)}</ol>
          {data.unmetTop.length === 0 && <p className="gn-muted">None this month.</p>}
        </div>
      </section>

      <section className="gn-glass gn-card">
        <div className="gn-card-h"><h2>Health signals in your towns</h2><span className="gn-muted">from ChekaMeds Pulse</span></div>
        {data.signals.length ? data.signals.map((s, i) => <div key={i} className={`gn-signal ${s.level}`}><b>{s.label} · {s.place}</b><span>{s.action}</span></div>) : <p className="gn-muted">No unusual health signals right now.</p>}
      </section>

      <div className="gn-foot">
        Based on {n(h.nationalSearches)} medicine searches on ChekaMeds (WhatsApp and web) in {data.monthLabel}. Every medicine search is counted, including repeat searches; adverts and greetings are removed. "Appeared in results" counts searches whose results listed {unit}.
        This report contains no customer names, phone numbers or individual searches. © IBLIM Enterprises (Pty) Ltd.
      </div>
    </div>
  );
}

const EXTRA = `
.bz-logo{display:inline-flex;align-items:center;margin-bottom:16px}
.bz-logo img{height:52px;width:auto;display:block;border-radius:6px}
.bz-mobile-note{display:none;margin:-6px 0 16px;padding:10px 14px;border-radius:12px;background:rgba(232,177,11,.12);border:1px solid rgba(232,177,11,.3);font-size:.82rem;color:#f5d36b}
@media (max-width:760px){.bz-mobile-note{display:block}}
@media print{.bz-mobile-note{display:none}}
.bz-who{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:22px}
.bz-stackrow{display:grid;grid-template-columns:130px 1fr;gap:10px;align-items:center;margin:8px 0;font-size:.8rem;color:rgba(238,240,255,.65)}
.bz-outlook{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.bz-o{padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);display:grid;gap:8px;align-content:start}
.bz-o.watch{border-color:rgba(251,191,90,.45);background:rgba(251,191,90,.07)}.bz-o.alert{border-color:rgba(248,113,113,.5);background:rgba(248,113,113,.08)}
.bz-o .top{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:.9rem}
.bz-lv{font-size:.7rem;font-weight:700;padding:3px 8px;border-radius:999px;background:rgba(94,234,168,.12);color:#86efac}
.bz-lv.watch{background:rgba(251,191,90,.16);color:#fbbf5a}.bz-lv.alert{background:rgba(248,113,113,.16);color:#fca5a5}
.bz-o .nums{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:.8rem;color:rgba(238,240,255,.65)}.bz-o .nums b{color:#fff}
.bz-o p{margin:0;font-size:.8rem;color:rgba(238,240,255,.7);line-height:1.4}.bz-o p.act{color:#f5d36b}
@media (max-width:900px){.bz-who{grid-template-columns:1fr}}
.gn .kpi.hero2{background:linear-gradient(150deg,rgba(184,134,0,.26),rgba(125,108,242,.1));border-color:rgba(232,177,11,.35)}
.bz-recs ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.bz-recs li{display:grid;grid-template-columns:30px 1fr;gap:12px;align-items:start;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.045);font-size:.9rem;line-height:1.45}
.bz-recs li b{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#e8b10b,#f5d36b);color:#141a33;font-size:.85rem}
.bz-cell{display:flex;align-items:center;gap:10px;min-width:140px}.bz-bar{flex:1;height:8px;border-radius:999px;background:rgba(255,255,255,.07);overflow:hidden}.bz-bar i{display:block;height:100%;background:#b88600;border-radius:999px}
`;
