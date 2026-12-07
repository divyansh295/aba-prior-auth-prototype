import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import BillNav from '../../components/BillNav.jsx';

// Approval ledger
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.tb tbody tr{cursor:pointer}\n.tb tbody tr:hover{background:#F8FAFC}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btns{height:30px;padding:0 10px;border-radius:7px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap}\n.mono{font-family:'IBM Plex Mono',monospace}\n.bar{display:block;height:6px;border-radius:999px;background:#EEF2F6;overflow:hidden;width:90px}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.row{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #EEF2F6;font-size:13px}\n.row span:first-child{color:#475569}\n.row span:last-child{text-align:right;font-weight:600}";

export default class BillLedger extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', sel: 0, q: '', copied: '' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', bad = 'background:#FEE2E2;color:#991B1B', neutral = 'background:#EEF2F6;color:#334155';
    const n = (x) => x.toLocaleString('en-US');
    const K = (code, a, u, p, r) => ({ code, a: n(a), u: n(u), l: n(a - u), p: n(p) + ' units', r: typeof r === 'number' ? n(r) + ' units' : r, ar: a, ur: u });
    const L = [
      { child: 'Ethan C.', code: 'BS-C-000457', payer: 'Bayou Kids Health Plan (demo)', plan: 'STAR', member: '900000001', num: 'PA-2026-000612', s: '10/19/2026', e: '01/16/2027', dates: '19 Oct 2026 to 16 Jan 2027', short: '19 Oct to 16 Jan', bcba: 'Jordan Lee', codes: [K('97153', 780, 702, 60, 66), K('97155', 78, 66, 6, 6), K('97156', 26, 20, 2, 2)], pace: '7 days early', f: ['early', '30'], paceText: 'At 66 units a week, 97153 runs out about 9 Jan, 7 days before the approval ends. No claim should go past 780 units on this approval; the extension asks for 20 hours a week from 17 Jan.', cov: 'Active · checked 17 Dec 2026', cr: 'Checked at go-live, 9 Dec', crShort: 'Matches', renew: 'Extension sent 18 Dec; reply to the payer goes today', href: 'BillHolds.dc.html', cta: 'See the warning' },
      { child: 'Owen R.', code: 'BS-C-000412', payer: 'Community Health Choice', plan: 'STAR', member: '900000052', num: 'CHC-PA-77120', s: '10/24/2026', e: '01/22/2027', dates: '24 Oct 2026 to 22 Jan 2027', short: '24 Oct to 22 Jan', bcba: 'Marcus Bell', codes: [K('97153', 780, 610, 60, '0 since 1 Jan')], pace: 'On hold', f: ['cov', '30'], paceText: 'Coverage shows inactive from 1 Jan, so sessions are on hold. Hold any claim for a session from 1 Jan until coverage is sorted.', cov: 'Inactive from 1 Jan 2027 (monthly re-check)', cr: 'Checked at go-live, 9 Dec', crShort: 'Hold claims', renew: 'Paused until coverage is found', href: 'BillHolds.dc.html', cta: 'See the hold' },
      { child: 'Harper J.', code: 'BS-C-000488', payer: 'Superior HealthPlan', plan: 'STAR', member: '900000098', num: 'SHP-2026-55821', s: '10/29/2026', e: '01/27/2027', dates: '29 Oct 2026 to 27 Jan 2027', short: '29 Oct to 27 Jan', bcba: 'Jordan Lee', codes: [K('97153', 1300, 1012, 100, 112), K('97155', 130, 101, 10, 10), K('97156', 52, 30, 4, 3)], pace: '9 days early', f: ['early', '30'], paceText: 'At 112 units a week, 97153 runs out about 18 Jan, 9 days early. Superior approved 520 more units on 2 Jan for 2 to 27 Jan; once Priya confirms the letter and you add them, the warning clears.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live; 520 units to add', crShort: 'Units to add', renew: 'Progress report to sign by 7 Jan; Priya sends by 14 Jan', href: 'BillChanges.dc.html', cta: 'Add the 520 units' },
      { child: 'Zara H.', code: 'BS-C-000398', payer: 'BCBS of Texas, Medicaid', plan: 'STAR', member: '900000061', num: 'BTX-M-30318', s: '11/01/2026', e: '01/30/2027', dates: '1 Nov 2026 to 30 Jan 2027', short: '1 Nov to 30 Jan', bcba: 'Marcus Bell', codes: [K('97153', 936, 626, 72, 71)], pace: 'On pace', f: ['cov', '30'], paceText: 'On pace to use the approval by the end date. From 1 Jan an employer plan pays first and Medicaid last, so hold claims until they can go to the employer plan.', cov: 'Medicaid active; employer plan primary from 1 Jan', cr: 'Checked at go-live; payer order to update', crShort: 'Payer order', renew: 'Goes to the employer plan; Priya checks its rules by 8 Jan', href: 'BillHolds.dc.html', cta: 'See the hold' },
      { child: 'Elijah W.', code: 'BS-C-000452', payer: 'UnitedHealthcare / Optum', plan: 'Employer plan', member: 'U00000377 01', num: 'A26-118842', s: '08/03/2026', e: '02/01/2027', dates: '3 Aug 2026 to 1 Feb 2027', short: '3 Aug to 1 Feb', bcba: 'Jordan Lee', codes: [K('97153', 3120, 2634, 120, 126), K('97155', 312, 280, 12, 12)], pace: '5 days early', f: ['early', '30'], paceText: 'At 126 units a week, 97153 runs out about 27 Jan, 5 days early. The renewal request goes by 20 Jan.', cov: 'Active · checked 1 Jan 2027', cr: 'Loaded at go-live, 9 Dec', crShort: 'Matches', renew: 'Started 2 Jan; request goes by 20 Jan', href: 'BillHolds.dc.html', cta: 'See the warning' },
      { child: 'Grace L.', code: 'BS-C-000449', payer: 'Texas Children’s Health Plan', plan: 'STAR', member: '900000115', num: 'TCHP-26-40981', s: '11/05/2026', e: '02/03/2027', dates: '5 Nov 2026 to 3 Feb 2027', short: '5 Nov to 3 Feb', bcba: 'Marcus Bell', codes: [K('97153', 624, 400, 48, 48)], pace: 'On pace', f: ['30'], paceText: 'On pace.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live, 9 Dec', crShort: 'Matches', renew: 'Started today' },
      { child: 'Lucas D.', code: 'BS-C-000431', payer: 'Bayou Kids Health Plan (demo)', plan: 'STAR', member: '900000023', num: 'PA-2026-000655', s: '11/10/2026', e: '02/08/2027', dates: '10 Nov 2026 to 8 Feb 2027', short: '10 Nov to 8 Feb', bcba: 'Jordan Lee', codes: [K('97153', 1040, 590, 80, 80)], pace: 'On pace', f: [], paceText: 'On pace.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live, 9 Dec', crShort: 'Matches', renew: 'Starts 9 Jan' },
      { child: 'Nora V.', code: 'BS-C-000434', payer: 'Superior HealthPlan', plan: 'STAR', member: '900000036', num: 'SHP-2026-56102', s: '11/14/2026', e: '02/12/2027', dates: '14 Nov 2026 to 12 Feb 2027', short: '14 Nov to 12 Feb', bcba: 'Jordan Lee', codes: [K('97153', 1040, 560, 80, 79)], pace: 'On pace', f: [], paceText: 'On pace. A request to raise hours to 25 a week waits on more information; if it is approved, the new units show up in New and changed.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live, 9 Dec', crShort: 'Matches', renew: 'Starts 13 Jan' },
      { child: 'Mila K.', code: 'BS-C-000441', payer: 'Community Health Choice', plan: 'STAR', member: '900000089', num: 'CHC-PA-77544', s: '11/17/2026', e: '02/15/2027', dates: '17 Nov 2026 to 15 Feb 2027', short: '17 Nov to 15 Feb', bcba: 'Marcus Bell', codes: [K('97153', 1040, 260, 80, 38)], pace: 'Under-used', f: ['under'], paceText: 'Using 52% of the planned hours, mostly cancellations. Nothing to hold; payers ask about low use at renewal, so Priya asked Marcus for the reason.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live, 9 Dec', crShort: 'Matches', renew: 'Starts 16 Jan' },
      { child: 'Henry B.', code: 'BS-C-000447', payer: 'BCBS of Texas, Medicaid', plan: 'STAR', member: '900000104', num: 'BTX-M-30671', s: '11/24/2026', e: '02/22/2027', dates: '24 Nov 2026 to 22 Feb 2027', short: '24 Nov to 22 Feb', bcba: 'Marcus Bell', codes: [K('97153', 780, 324, 60, 60)], pace: 'On pace', f: [], paceText: 'On pace. 2 rows from the 2 Jan import (16 units on 29 and 30 Dec) are waiting for a birth date fix, so units used read 16 low until they match.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live, 9 Dec', crShort: '2 rows to match', renew: 'Starts 23 Jan', href: 'BillEntry.dc.html', cta: 'Fix the 2 rows' },
      { child: 'Sophie T.', code: 'BS-C-000439', payer: 'UnitedHealthcare / Optum', plan: 'Employer plan', member: 'U00000391 01', num: 'A26-121907', s: '09/01/2026', e: '02/28/2027', dates: '1 Sep 2026 to 28 Feb 2027', short: '1 Sep to 28 Feb', bcba: 'Jordan Lee', codes: [K('97153', 2600, 1700, 100, 99)], pace: 'On pace', f: [], paceText: 'On pace.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live, 9 Dec', crShort: 'Matches', renew: 'Starts 29 Jan' },
      { child: 'Samuel O.', code: 'BS-C-000426', payer: 'Community Health Choice', plan: 'STAR', member: '900000047', num: 'CHC-PA-77306', s: '09/10/2026', e: '03/09/2027', dates: '10 Sep 2026 to 9 Mar 2027', short: '10 Sep to 9 Mar', bcba: 'Marcus Bell', codes: [K('97153', 780, 480, 30, 30)], pace: 'On pace', f: [], paceText: 'On pace. A focused programme at 7.5 hours a week.', cov: 'Active · checked 1 Jan 2027', cr: 'Checked at go-live, 9 Dec', crShort: 'Matches', renew: 'Starts 7 Feb' },
      { child: 'Theo M.', code: 'BS-C-000437', payer: 'Bayou Kids Health Plan (demo)', plan: 'STAR', member: '900000072', num: 'PA-2026-000718', s: '12/22/2026', e: '03/21/2027', dates: '22 Dec 2026 to 21 Mar 2027', short: '22 Dec to 21 Mar', bcba: 'Jordan Lee', codes: [K('97153', 1040, 108, 80, '76 since 22 Dec'), K('97155', 104, 8, 8, '8 since 22 Dec'), K('97156', 52, 4, 4, '4 since 22 Dec')], pace: 'On pace', f: [], paceText: 'Partly approved: 20 of the 25 hours a week asked for. On pace for 20 hours.', cov: 'Active · checked 1 Jan 2027', cr: 'Entered by you, 23 Dec', crShort: 'Entered 23 Dec', renew: 'Starts 19 Feb' }
    ];
    const ps = (p) => p === 'On pace' ? ok : p === 'On hold' ? neutral : p === 'Under-used' ? warn : bad;
    const all = L.map((o, i) => {
      const t = o.codes[0]; const pct = Math.round((t.ur / t.ar) * 100);
      return { ...o, i, usedText: t.u + ' of ' + t.a, left: t.l, ps: ps(o.pace), bs: 'display:block;height:6px;border-radius:999px;width:' + pct + '%;background:' + (o.pace.indexOf('early') >= 0 ? '#D9480F' : o.pace === 'Under-used' ? '#B76E00' : o.pace === 'On hold' ? '#94A3B8' : '#2F7BD9'),
        paceBox: o.pace === 'On pace' ? 'background:#F8FAFC;color:#334155' : o.pace === 'On hold' || o.f.indexOf('cov') >= 0 ? 'background:#FEF3F2;color:#7A271A' : 'background:#FFF7E8;color:#7A4B00', hasLink: !!o.href };
    });
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const defs = [['all', 'All · 13'], ['early', 'Running out early · 3'], ['cov', 'Coverage changed · 2'], ['30', 'Ending in 30 days · 6'], ['under', 'Under-used · 1']];
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const q = this.state.q.trim().toLowerCase();
    const rows = all.filter((r) => (this.state.tab === 'all' || r.f.indexOf(this.state.tab) >= 0) && (!q || (r.child + ' ' + r.num + ' ' + r.payer).toLowerCase().indexOf(q) >= 0))
      .map((r) => ({ ...r, pick: () => { this.setState({ sel: r.i, copied: '' }); setTimeout(() => { const el = document.getElementById('dt'); if (el && el.getBoundingClientRect().top > window.innerHeight - 120) el.scrollIntoView({ block: 'start' }); }, 0); }, sel: this.state.sel === r.i ? 'true' : 'false', rowStyle: this.state.sel === r.i ? 'background:#F0F6FD' : '' }));
    const s = all[this.state.sel];
    const copyText = (key, text) => () => {
      try { if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {}); } catch (e) { /* clipboard not available */ }
      clearTimeout(this.t);
      this.setState({ copied: key });
      this.t = setTimeout(() => this.setState({ copied: '' }), 1800);
    };
    const F = (k, v) => ({ k, v, copy: copyText(k, v), label: this.state.copied === k ? 'Copied' : 'Copy', aria: 'Copy ' + k.toLowerCase() });
    const fields = [F('Authorization #', s.num), F('Member ID', s.member), F('Start date', s.s), F('End date', s.e)].concat(s.codes.map((c) => F(c.code + ' units', c.a.replace(',', ''))));
    const notes = { all: '', early: 'Showing the 3 that run out before the end date at the current pace.', cov: 'Showing the 2 with a coverage change from the 1 Jan re-check.', '30': 'Showing the 6 that end by 3 Feb.', under: 'Showing the 1 using under 55% of planned hours.' };
    return { tabs, rows, empty: rows.length === 0, s, fields, note: notes[this.state.tab], search: (e) => this.setState({ q: e.target.value }) };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BillNav active={"ledger"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Approval ledger"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px; max-width: 760px")}>
                  {"Every active treatment approval, with the numbers claims need. Units used come from your weekly CentralReach import and are current to 31 Dec 2026."}
                </p>
              </div>
              <A href={"BillReport.dc.html"} className={"btn"}>
                {"Units report and export"}
              </A>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div role={"tablist"} aria-label={"Filter"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                {(v.tabs || []).map((L1_t, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                      {s(L1_t?.label)}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <label className={"fld"} style={css("flex: 0 1 280px")}>
                {"Find a child or approval number"}
                <input defaultValue={""} placeholder={"e.g. Harper or SHP-2026"} onInput={v.search} />
              </label>
            </div>
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"Child"}
                    </th>
                    <th>
                      {"Payer"}
                    </th>
                    <th>
                      {"Approval number"}
                    </th>
                    <th>
                      {"Dates"}
                    </th>
                    <th>
                      {"97153 used"}
                    </th>
                    <th>
                      {"Left"}
                    </th>
                    <th>
                      {"Pace"}
                    </th>
                    <th>
                      {"In CentralReach"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L2_r, i2) => (
                    <React.Fragment key={i2}>
                      <tr onClick={L2_r?.pick} style={css(L2_r?.rowStyle)}>
                        <td style={css("white-space: nowrap")}>
                          <button type={"button"} onClick={L2_r?.pick} aria-pressed={L2_r?.sel} style={css("border: 0; background: none; padding: 0; font: inherit; font-weight: 700; color: #0B5FA5; cursor: pointer; text-align: left")}>
                            {s(L2_r?.child)}
                          </button>
                          <div className={"mono"} style={css("font-size: 11px; color: #475569")}>
                            {s(L2_r?.code)}
                          </div>
                        </td>
                        <td>
                          {s(L2_r?.payer)}
                        </td>
                        <td className={"mono"} style={css("white-space: nowrap")}>
                          {s(L2_r?.num)}
                        </td>
                        <td style={css("white-space: nowrap")}>
                          {s(L2_r?.short)}
                        </td>
                        <td style={css("min-width: 130px")}>
                          <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                            <span>
                              {s(L2_r?.usedText)}
                            </span>
                            <span className={"bar"}>
                              <span style={css(L2_r?.bs)}></span>
                            </span>
                          </div>
                        </td>
                        <td>
                          {s(L2_r?.left)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L2_r?.ps)}>
                            {s(L2_r?.pace)}
                          </span>
                        </td>
                        <td style={css("color: #334155")}>
                          {s(L2_r?.crShort)}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              {truthy(v.empty) && (
                <>
                  <div style={css("padding: 16px 14px; font-size: 14px; color: #475569")}>
                    {"No approvals match. Clear the search or pick another filter."}
                  </div>
                </>
              )}
              <div className={"src"} style={css("padding: 10px 12px")}>
                {s(v.note)}{" 13 active treatment approvals · 97153: 10,006 of 15,860 units used (63%) · 5,854 left. Source: authorization ledger; units from the CentralReach CSV import of 2 Jan 2027."}
              </div>
            </section>
            <section className={"card"} aria-labelledby={"dt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"dt"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.s?.child)}{" · "}
                    <span className={"mono"}>
                      {s(v.s?.num)}
                    </span>
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"Case "}
                    <span className={"mono"}>
                      {s(v.s?.code)}
                    </span>
                    {" · "}{s(v.s?.payer)}{" · "}{s(v.s?.plan)}{" · BCBA "}{s(v.s?.bcba)}
                  </span>
                </div>
                <span className={"pill"} style={css(v.s?.ps)}>
                  {s(v.s?.pace)}
                </span>
              </div>
              <div style={css(`padding: 10px 12px; border-radius: 8px; font-size: 13px; ${s(v.s?.paceBox)}`)}>
                {s(v.s?.paceText)}
              </div>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Code"}
                      </th>
                      <th>
                        {"Approved"}
                      </th>
                      <th>
                        {"Used to 31 Dec"}
                      </th>
                      <th>
                        {"Left"}
                      </th>
                      <th>
                        {"Planned a week"}
                      </th>
                      <th>
                        {"Last 4 weeks, a week"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.s?.codes || []).map((L3_k, i3) => (
                      <React.Fragment key={i3}>
                        <tr style={css("cursor: default")}>
                          <td className={"mono"} style={css("font-weight: 600")}>
                            {s(L3_k?.code)}
                          </td>
                          <td>
                            {s(L3_k?.a)}
                          </td>
                          <td>
                            {s(L3_k?.u)}
                          </td>
                          <td style={css("font-weight: 600")}>
                            {s(L3_k?.l)}
                          </td>
                          <td>
                            {s(L3_k?.p)}
                          </td>
                          <td>
                            {s(L3_k?.r)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 16px")}>
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  <h3 style={css("margin: 0; font-size: 15px")}>
                    {"For CentralReach and claims"}
                  </h3>
                  {(v.fields || []).map((L4_f, i4) => (
                    <React.Fragment key={i4}>
                      <div style={css("display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 0; border-bottom: 1px solid #EEF2F6; font-size: 13px")}>
                        <span style={css("color: #475569; flex: 0 0 120px")}>
                          {s(L4_f?.k)}
                        </span>
                        <span className={"mono"} style={css("flex: 1; font-weight: 600")}>
                          {s(L4_f?.v)}
                        </span>
                        <button type={"button"} className={"btns"} onClick={L4_f?.copy} aria-label={L4_f?.aria}>
                          {s(L4_f?.label)}
                        </button>
                      </div>
                    </React.Fragment>
                  ))}
                  <span className={"src"}>
                    {"Dates in the MM/DD/YYYY format CentralReach uses. Copy puts the value on your clipboard; nothing is sent anywhere."}
                  </span>
                </div>
                <div style={css("display: flex; flex-direction: column")}>
                  <h3 style={css("margin: 0 0 4px; font-size: 15px")}>
                    {"Status"}
                  </h3>
                  <div className={"row"}>
                    <span>
                      {"Dates"}
                    </span>
                    <span>
                      {s(v.s?.dates)}
                    </span>
                  </div>
                  <div className={"row"}>
                    <span>
                      {"Coverage"}
                    </span>
                    <span>
                      {s(v.s?.cov)}
                    </span>
                  </div>
                  <div className={"row"}>
                    <span>
                      {"In CentralReach"}
                    </span>
                    <span>
                      {s(v.s?.cr)}
                    </span>
                  </div>
                  <div className={"row"}>
                    <span>
                      {"Renewal"}
                    </span>
                    <span>
                      {s(v.s?.renew)}
                    </span>
                  </div>
                  {truthy(v.s?.hasLink) && (
                    <>
                      <A href={v.s?.href} className={"btn"} style={css("margin-top: 12px; align-self: flex-start")}>
                        {s(v.s?.cta)}
                      </A>
                    </>
                  )}
                </div>
              </div>
              <span className={"src"}>
                {"Billing sees approval numbers, dates, units and coverage only. Plans, reports and clinical letter text stay with the coordinator and BCBA."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
