import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import BillNav from '../../components/BillNav.jsx';

// Fix and enter units
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp:hover{background:#08467A}\n.btnp[disabled]{background:#94A3B8;border-color:#94A3B8;cursor:not-allowed}\n.mono{font-family:'IBM Plex Mono',monospace}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF;min-width:0}\n.ck{display:flex;gap:10px;align-items:flex-start;font-size:13px;padding:6px 0;border-bottom:1px solid #EEF2F6}\n.ic{flex:0 0 22px;height:22px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}";

export default class BillEntry extends DCLogic {
  constructor(props) { super(props); this.state = { fix: '', kid: 0, code: '97153', date: '2026-12-30', units: '8', why: 'Entered late in CentralReach', adj: {}, added: [], saved: '' }; }
  renderVals() {
    const KD = (label, child, num, start, end, dates, left, cov) => ({ label, child, num, start, end, dates, left, cov });
    const list = [
      KD('Ethan C. · PA-2026-000612', 'Ethan C.', 'PA-2026-000612', '2026-10-19', '2027-01-16', '19 Oct to 16 Jan', { '97153': 78, '97155': 12, '97156': 6 }),
      KD('Owen R. · CHC-PA-77120', 'Owen R.', 'CHC-PA-77120', '2026-10-24', '2027-01-22', '24 Oct to 22 Jan', { '97153': 170 }, 'owen'),
      KD('Harper J. · SHP-2026-55821', 'Harper J.', 'SHP-2026-55821', '2026-10-29', '2027-01-27', '29 Oct to 27 Jan', { '97153': 288, '97155': 29, '97156': 22 }),
      KD('Zara H. · BTX-M-30318', 'Zara H.', 'BTX-M-30318', '2026-11-01', '2027-01-30', '1 Nov to 30 Jan', { '97153': 310 }, 'zara'),
      KD('Elijah W. · A26-118842', 'Elijah W.', 'A26-118842', '2026-08-03', '2027-02-01', '3 Aug to 1 Feb', { '97153': 486, '97155': 32 }),
      KD('Grace L. · TCHP-26-40981', 'Grace L.', 'TCHP-26-40981', '2026-11-05', '2027-02-03', '5 Nov to 3 Feb', { '97153': 224 }),
      KD('Lucas D. · PA-2026-000655', 'Lucas D.', 'PA-2026-000655', '2026-11-10', '2027-02-08', '10 Nov to 8 Feb', { '97153': 450 }),
      KD('Nora V. · SHP-2026-56102', 'Nora V.', 'SHP-2026-56102', '2026-11-14', '2027-02-12', '14 Nov to 12 Feb', { '97153': 480 }),
      KD('Mila K. · CHC-PA-77544', 'Mila K.', 'CHC-PA-77544', '2026-11-17', '2027-02-15', '17 Nov to 15 Feb', { '97153': 780 }),
      KD('Henry B. · BTX-M-30671', 'Henry B.', 'BTX-M-30671', '2026-11-24', '2027-02-22', '24 Nov to 22 Feb', { '97153': 456 }),
      KD('Sophie T. · A26-121907', 'Sophie T.', 'A26-121907', '2026-09-01', '2027-02-28', '1 Sep to 28 Feb', { '97153': 900 }),
      KD('Samuel O. · CHC-PA-77306', 'Samuel O.', 'CHC-PA-77306', '2026-09-10', '2027-03-09', '10 Sep to 9 Mar', { '97153': 300 }),
      KD('Theo M. · PA-2026-000718', 'Theo M.', 'PA-2026-000718', '2026-12-22', '2027-03-21', '22 Dec to 21 Mar', { '97153': 932, '97155': 96, '97156': 48 })
    ];
    const kids = list.map((k, i) => ({ i: String(i), label: k.label }));
    const st = this.state;
    const k = list[st.kid];
    const adjKey = st.kid + ':' + st.code;
    const henryAdj = st.fix === 'matched' ? 16 : 0;
    const baseLeft = k.left[st.code];
    const left = baseLeft == null ? null : baseLeft - (st.adj[adjKey] || 0) - (st.kid === 9 && st.code === '97153' ? henryAdj : 0);
    const u = parseInt(st.units, 10);
    const C = (lvl, t) => ({ t, icon: lvl === 'ok' ? '✓' : lvl === 'warn' ? '!' : '✕', sr: lvl === 'ok' ? 'Passes: ' : lvl === 'warn' ? 'Warning: ' : 'Problem: ', lvl, is: lvl === 'ok' ? 'background:#DCFCE7;color:#166534' : lvl === 'warn' ? 'background:#FEF3C7;color:#92400E' : 'background:#FEE2E2;color:#991B1B' });
    const checks = [];
    const d = st.date || '';
    if (!d) checks.push(C('bad', 'Enter the session date.'));
    else if (d > '2027-01-04') checks.push(C('bad', 'The session date is in the future.'));
    else if (d < k.start || d > k.end) checks.push(C('bad', 'Outside ' + k.num + ' (' + k.dates + '). A session outside the approval can’t be billed to it.'));
    else checks.push(C('ok', 'Inside ' + k.num + ', ' + k.dates + '.'));
    if (left == null) checks.push(C('bad', st.code + ' isn’t on ' + k.num + '. Check the code in CentralReach.'));
    else checks.push(C('ok', st.code + ' is on the approval.'));
    if (isNaN(u) || u === 0) checks.push(C('bad', 'Enter the units. Use a minus sign to take units off.'));
    else if (Math.abs(u) > 32) checks.push(C('bad', 'More than 32 units (8 hours) for one session. Check the number.'));
    else if (left != null && u > left) checks.push(C('bad', 'Only ' + left + ' units of ' + st.code + ' left on this approval.'));
    else if (left != null) checks.push(C('ok', u > 0 ? (left - u) + ' units of ' + st.code + ' left after this.' : 'Takes ' + Math.abs(u) + ' units off; ' + (left - u) + ' left after this.'));
    if (d >= '2027-01-01' && k.cov === 'owen') checks.push(C('warn', 'Coverage inactive from 1 Jan. The units are recorded, and the claim must be held.'));
    else if (d >= '2027-01-01' && k.cov === 'zara') checks.push(C('warn', 'The employer plan pays first from 1 Jan. Hold the claim until it can go to the employer plan.'));
    else checks.push(C('ok', 'Coverage active on that date.'));
    const blocked = checks.some((c) => c.lvl === 'bad');
    const warned = checks.some((c) => c.lvl === 'warn');
    const fmt = (iso) => { const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; const p = iso.split('-'); return parseInt(p[2], 10) + ' ' + m[parseInt(p[1], 10) - 1]; };
    const save = () => {
      if (blocked) return;
      const adj = { ...st.adj, [adjKey]: (st.adj[adjKey] || 0) + u };
      const row = { w: 'Just now', c: k.child, num: k.num, code: st.code, d: fmt(d), u: (u > 0 ? '+' : '−') + Math.abs(u), why: st.why };
      this.setState({ adj, added: [row].concat(st.added), saved: 'Saved and logged. ' + k.child + ' has ' + (left - u) + ' units of ' + st.code + ' left on ' + k.num + '.' + (warned ? ' The claim is on hold.' : '') });
    };
    const entries = st.added.concat([
      { w: '22 Dec, 3:20 pm', c: 'Elijah W.', num: 'A26-118842', code: '97153', d: '18 Dec', u: '−4', why: 'Changed after the export' },
      { w: '21 Dec, 11:10 am', c: 'Sophie T.', num: 'A26-121907', code: '97153', d: '17 Dec', u: '+8', why: 'Entered late in CentralReach' }
    ]);
    const fixMsgs = { matched: 'Matched 2 rows to Henry B. BTX-M-30671 now shows 340 of 780 units of 97153. Logged.', sent: 'Sent to Priya to check the case. The 2 rows stay unmatched until she answers.' };
    return { kids, checks, blocked, saveHint: blocked ? 'Fix the problems above to save.' : warned ? 'Saves with a hold on the claim.' : 'Saves to units used and logs it.',
      setKid: (e) => this.setState({ kid: parseInt(e.target.value, 10), saved: '' }), setCode: (e) => this.setState({ code: e.target.value, saved: '' }), setDate: (e) => this.setState({ date: e.target.value, saved: '' }), setUnits: (e) => this.setState({ units: e.target.value, saved: '' }), setWhy: (e) => this.setState({ why: e.target.value }),
      save, savedMsg: st.saved, entries,
      fixCount: st.fix === 'matched' ? 0 : 2, fixOpen: !st.fix, fixMsg: fixMsgs[st.fix] || '', fixMsgStyle: st.fix === 'matched' ? 'background:#ECFDF3;color:#166534' : 'background:#F0F6FD;color:#0B4A84',
      fixState: st.fix === 'matched' ? 'Matched' : st.fix === 'sent' ? 'With Priya' : 'Birth date differs', fixPill: st.fix === 'matched' ? 'background:#DCFCE7;color:#166534' : st.fix === 'sent' ? 'background:#DBEAFE;color:#1E40AF' : 'background:#FEF3C7;color:#92400E',
      match: () => this.setState({ fix: 'matched' }), send: () => this.setState({ fix: 'sent' }) };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BillNav active={"entry"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Fix and enter units"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px; max-width: 820px")}>
                {"Match rows an import couldn't place, and enter or correct units by hand when a session changed in CentralReach after the export. Every entry is checked against the approval and logged under your name."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"fx"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"fx"} style={css("margin: 0; font-size: 17px")}>
                    {"Rows waiting for a fix · "}{s(v.fixCount)}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"Henry B. · "}
                    <span className={"mono"}>
                      {"BS-C-000447"}
                    </span>
                    {" · BCBS of Texas, Medicaid · from your import of 2 Jan"}
                  </span>
                </div>
                <span className={"pill"} style={css(v.fixPill)}>
                  {s(v.fixState)}
                </span>
              </div>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Row"}
                      </th>
                      <th>
                        {"Session"}
                      </th>
                      <th>
                        {"Code"}
                      </th>
                      <th>
                        {"Units"}
                      </th>
                      <th>
                        {"Birth date in file"}
                      </th>
                      <th>
                        {"Member ID"}
                      </th>
                      <th>
                        {"Approval in file"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={"mono"}>
                        {"512"}
                      </td>
                      <td>
                        {"29 Dec 2026"}
                      </td>
                      <td className={"mono"}>
                        {"97153"}
                      </td>
                      <td>
                        {"8"}
                      </td>
                      <td className={"mono"} style={css("color: #B42318; font-weight: 600")}>
                        {"01/27/2022"}
                      </td>
                      <td className={"mono"}>
                        {"900000104"}
                      </td>
                      <td className={"mono"}>
                        {"BTX-M-30671"}
                      </td>
                    </tr>
                    <tr>
                      <td className={"mono"}>
                        {"513"}
                      </td>
                      <td>
                        {"30 Dec 2026"}
                      </td>
                      <td className={"mono"}>
                        {"97153"}
                      </td>
                      <td>
                        {"8"}
                      </td>
                      <td className={"mono"} style={css("color: #B42318; font-weight: 600")}>
                        {"01/27/2022"}
                      </td>
                      <td className={"mono"}>
                        {"900000104"}
                      </td>
                      <td className={"mono"}>
                        {"BTX-M-30671"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px; line-height: 1.55")}>
                {"The member ID and approval number match Henry B., but the birth date doesn't: the case, the Medicaid card and the 1 Jan eligibility response all give "}
                <strong>
                  {"01/22/2022"}
                </strong>
                {". CentralReach most likely has a typo. Correct it there so next week's rows match on their own, then match these 2 rows here. Rows 77 and 78 in this week's file have the same birth date."}
              </div>
              {truthy(v.fixOpen) && (
                <>
                  <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btnp"} onClick={v.match}>
                      {"I fixed CentralReach · match the 2 rows"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.send}>
                      {"Not Henry B.? Ask Priya"}
                    </button>
                  </div>
                </>
              )}
              {truthy(v.fixMsg) && (
                <>
                  <div role={"status"} style={css(`padding: 10px 12px; border-radius: 8px; font-size: 13px; font-weight: 600; ${s(v.fixMsgStyle)}`)}>
                    {s(v.fixMsg)}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"en"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h2 id={"en"} style={css("margin: 0; font-size: 17px")}>
                  {"Enter or correct units"}
                </h2>
                <span style={css("font-size: 13px; color: #334155")}>
                  {"For a session entered late in CentralReach, or changed after it was exported. Use a minus sign to take units off."}
                </span>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); if (typeof v.save === 'function') v.save(e); }} style={css("display: flex; flex-direction: column; gap: 14px")}>
                <div style={css("display: flex; flex-wrap: wrap; gap: 12px")}>
                  <label className={"fld"} style={css("flex: 2 1 250px")}>
                    {"Child and approval"}
                    <select onChange={v.setKid}>
                      {(v.kids || []).map((L1_k, i1) => (
                        <React.Fragment key={i1}>
                          <option value={L1_k?.i}>
                            {s(L1_k?.label)}
                          </option>
                        </React.Fragment>
                      ))}
                    </select>
                  </label>
                  <label className={"fld"} style={css("flex: 1 1 150px")}>
                    {"Code"}
                    <select onChange={v.setCode}>
                      <option value={"97153"}>
                        {"97153 technician"}
                      </option>
                      <option value={"97155"}>
                        {"97155 direction"}
                      </option>
                      <option value={"97156"}>
                        {"97156 caregiver"}
                      </option>
                    </select>
                  </label>
                  <label className={"fld"} style={css("flex: 1 1 150px")}>
                    {"Session date"}
                    <input type={"date"} defaultValue={"2026-12-30"} min={"2026-08-01"} max={"2027-03-31"} onChange={v.setDate} />
                  </label>
                  <label className={"fld"} style={css("flex: 1 1 110px")}>
                    {"Units, + or -"}
                    <input type={"number"} defaultValue={"8"} step={"1"} onChange={v.setUnits} />
                  </label>
                  <label className={"fld"} style={css("flex: 1 1 190px")}>
                    {"Why"}
                    <select onChange={v.setWhy}>
                      <option value={"Entered late in CentralReach"}>
                        {"Entered late"}
                      </option>
                      <option value={"Changed after the export"}>
                        {"Changed after export"}
                      </option>
                      <option value={"Cancelled after the export"}>
                        {"Cancelled after export"}
                      </option>
                    </select>
                  </label>
                </div>
                <div aria-live={"polite"} style={css("display: flex; flex-direction: column")}>
                  <h3 style={css("margin: 0 0 4px; font-size: 15px")}>
                    {"Checks"}
                  </h3>
                  {(v.checks || []).map((L2_c, i2) => (
                    <React.Fragment key={i2}>
                      <div className={"ck"}>
                        <span className={"ic"} style={css(L2_c?.is)} aria-hidden={"true"}>
                          {s(L2_c?.icon)}
                        </span>
                        <span>
                          <span style={css("position: absolute; left: -9999px")}>
                            {s(L2_c?.sr)}
                          </span>
                          {s(L2_c?.t)}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                  <button type={"submit"} className={"btnp"} disabled={v.blocked}>
                    {"Save entry"}
                  </button>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {s(v.saveHint)}
                  </span>
                </div>
              </form>
              {truthy(v.savedMsg) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px; font-weight: 600")}>
                    {s(v.savedMsg)}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"rc"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"rc"} style={css("margin: 0; font-size: 17px")}>
                {"Your recent entries"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"When"}
                      </th>
                      <th>
                        {"Child"}
                      </th>
                      <th>
                        {"Approval"}
                      </th>
                      <th>
                        {"Code"}
                      </th>
                      <th>
                        {"Session"}
                      </th>
                      <th>
                        {"Units"}
                      </th>
                      <th>
                        {"Why"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.entries || []).map((L3_e, i3) => (
                      <React.Fragment key={i3}>
                        <tr>
                          <td style={css("white-space: nowrap")}>
                            {s(L3_e?.w)}
                          </td>
                          <td style={css("font-weight: 600")}>
                            {s(L3_e?.c)}
                          </td>
                          <td className={"mono"}>
                            {s(L3_e?.num)}
                          </td>
                          <td className={"mono"}>
                            {s(L3_e?.code)}
                          </td>
                          <td style={css("white-space: nowrap")}>
                            {s(L3_e?.d)}
                          </td>
                          <td style={css("font-weight: 600")}>
                            {s(L3_e?.u)}
                          </td>
                          <td>
                            {s(L3_e?.why)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Source: activity log, your own entries. Hand entries are added to units used straight away and show in the ledger with a note."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
