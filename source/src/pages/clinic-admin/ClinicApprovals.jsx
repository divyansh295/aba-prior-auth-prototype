import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Approvals and renewals
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.kpi{padding:14px 16px;display:flex;flex-direction:column;gap:4px}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:26px;font-weight:700}\n.bar{display:block;height:8px;border-radius:999px;background:#EEF2F6;overflow:hidden;min-width:90px}\n.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}";

export default class ClinicApprovals extends DCLogic {
  constructor(props) { super(props); this.state = { tab: '30', sel: 0, day: 4, add: false, chk: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const n = (x) => x.toLocaleString('en-US');
    const K = (code, a, u, p, r) => ({ code, a: n(a), u: n(u), l: n(a - u), p, r });
    const A = (o) => { const pct = Math.round((o.u / o.a) * 100); return { ...o, used: n(o.u), appr: n(o.a), pct: pct + '%', bs: 'display:block;height:8px;border-radius:999px;width:' + pct + '%;background:' + (o.pace.indexOf('early') >= 0 ? '#D9480F' : o.pace === 'Under-used' ? '#B76E00' : '#2F7BD9'), ps: o.pace === 'On pace' ? ok : o.pace === 'On hold' ? neutral : o.pace === 'Under-used' ? warn : bad, paceBg: o.pace === 'On pace' ? '#F8FAFC' : '#FFF7E8' }; };
    const all = [
      A({ child: 'Ethan C.', payer: 'Bayou Kids (demo) · STAR', num: 'PA-2026-000612', dates: '19 Oct 2026 to 16 Jan 2027', a: 780, u: 702, pace: '7 days early', rstart: '17 Dec 2026', state: 'Reply due today', ss: bad, w: 30, bcba: 'Jordan Lee', codes: [K('97153', 780, 702, '15 h (60 units)', '66 units'), K('97155', 78, 66, '6 units', '6 units'), K('97156', 26, 20, '2 units', '2 units')], paceText: 'At 66 units a week, 97153 runs out about 9 Jan, 7 days before the approval ends. The extension asks for 20 hours a week from 17 Jan.', cov: 'Active, checked 17 Dec 2026 for the renewal', renew: 'Extension sent 18 Dec; the payer asked for more on 21 Dec; reply due today', rule: 'renewal starts 30 days before the end (platform default)' }),
      A({ child: 'Owen R.', payer: 'Community Health Choice', num: 'CHC-PA-77120', dates: '24 Oct 2026 to 22 Jan 2027', a: 780, u: 610, pace: 'On hold', rstart: '23 Dec 2026', state: 'Coverage inactive', ss: bad, w: 30, bcba: 'Marcus Bell', codes: [K('97153', 780, 610, '15 h (60 units)', '0 since 1 Jan')], paceText: 'Sessions on hold since 1 Jan: the plan shows inactive.', cov: 'Inactive from 1 Jan 2027 (monthly re-check)', renew: 'Paused until new coverage is found', rule: 'Community Health Choice, verified 1 Dec 2026' }),
      A({ child: 'Harper J.', payer: 'Superior HealthPlan', num: 'SHP-2026-55821', dates: '29 Oct 2026 to 27 Jan 2027', a: 1300, u: 1012, pace: '9 days early', rstart: '28 Dec 2026', state: 'Report to sign', ss: warn, w: 30, bcba: 'Jordan Lee', codes: [K('97153', 1300, 1012, '25 h (100 units)', '112 units'), K('97155', 130, 101, '10 units', '10 units'), K('97156', 52, 30, '4 units', '3 units')], paceText: 'At 112 units a week, 97153 runs out about 18 Jan, 9 days early. Ask the BCBA whether to slow sessions or request more units.', cov: 'Active, checked 1 Jan 2027', renew: 'Progress report drafted from session data; Jordan Lee to sign by 7 Jan', rule: 'Superior HealthPlan, TX-014 in review; Texas baseline applied' }),
      A({ child: 'Zara H.', payer: 'BCBS of Texas, Medicaid', num: 'BTX-M-30318', dates: '1 Nov 2026 to 30 Jan 2027', a: 936, u: 626, pace: 'On pace', rstart: '31 Dec 2026', state: 'New primary plan', ss: bad, w: 30, bcba: 'Marcus Bell', codes: [K('97153', 936, 626, '18 h (72 units)', '71 units')], paceText: 'On pace to use the approval by the end date.', cov: 'Medicaid active; employer plan found as primary on 1 Jan', renew: 'Goes to the employer plan first; Medicaid pays last', rule: 'BCBSTX Medicaid, verified' }),
      A({ child: 'Elijah W.', payer: 'UnitedHealthcare / Optum', num: 'A26-118842', dates: '3 Aug 2026 to 1 Feb 2027', a: 3120, u: 2634, pace: '5 days early', rstart: '2 Jan 2027', state: 'Collecting data', ss: warn, w: 30, bcba: 'Jordan Lee', codes: [K('97153', 3120, 2634, '30 h (120 units)', '126 units'), K('97155', 312, 280, '12 units', '12 units')], paceText: 'At 126 units a week, 97153 runs out about 27 Jan, 5 days early.', cov: 'Active, checked 1 Jan 2027', renew: 'Renewal task created 2 Jan; session data import needed for the progress report', rule: 'UHC commercial, found in source' }),
      A({ child: 'Grace L.', payer: 'Texas Children’s Health Plan', num: 'TCHP-26-40981', dates: '5 Nov 2026 to 3 Feb 2027', a: 624, u: 400, pace: 'On pace', rstart: '4 Jan 2027', state: 'Started today', ss: neutral, w: 30, bcba: 'Marcus Bell', codes: [K('97153', 624, 400, '12 h (48 units)', '48 units')], paceText: 'On pace.', cov: 'Active, checked 1 Jan 2027', renew: 'Renewal task created this morning for Priya', rule: 'Texas Children’s in review; Texas baseline applied' }),
      A({ child: 'Lucas D.', payer: 'Bayou Kids (demo) · STAR', num: 'PA-2026-000655', dates: '10 Nov 2026 to 8 Feb 2027', a: 1040, u: 590, pace: 'On pace', rstart: '9 Jan 2027', state: 'Starts 9 Jan', ss: neutral, w: 60, bcba: 'Jordan Lee', codes: [K('97153', 1040, 590, '20 h (80 units)', '80 units')], paceText: 'On pace.', cov: 'Active, checked 1 Jan 2027', renew: 'Starts 9 Jan', rule: 'Texas Medicaid baseline v4' }),
      A({ child: 'Nora V.', payer: 'Superior HealthPlan', num: 'SHP-2026-56102', dates: '14 Nov 2026 to 12 Feb 2027', a: 1040, u: 560, pace: 'On pace', rstart: '13 Jan 2027', state: 'More info due 11 Jan', ss: bad, w: 60, bcba: 'Jordan Lee', codes: [K('97153', 1040, 560, '20 h (80 units)', '79 units')], paceText: 'On pace. A request to raise hours to 25 a week is waiting on more information.', cov: 'Active, checked 1 Jan 2027', renew: 'Starts 13 Jan', rule: 'Superior HealthPlan, TX-014 in review' }),
      A({ child: 'Mila K.', payer: 'Community Health Choice', num: 'CHC-PA-77544', dates: '17 Nov 2026 to 15 Feb 2027', a: 1040, u: 260, pace: 'Under-used', rstart: '16 Jan 2027', state: 'Starts 16 Jan', ss: neutral, w: 60, bcba: 'Marcus Bell', codes: [K('97153', 1040, 260, '20 h (80 units)', '38 units')], paceText: 'Using 52% of the planned hours, mostly cancellations. Payers ask about low use at renewal; note the reason in the progress report.', cov: 'Active, checked 1 Jan 2027', renew: 'Starts 16 Jan', rule: 'Community Health Choice, verified 1 Dec 2026' }),
      A({ child: 'Henry B.', payer: 'BCBS of Texas, Medicaid', num: 'BTX-M-30671', dates: '24 Nov 2026 to 22 Feb 2027', a: 780, u: 324, pace: 'On pace', rstart: '23 Jan 2027', state: 'Starts 23 Jan', ss: neutral, w: 60, bcba: 'Marcus Bell', codes: [K('97153', 780, 324, '15 h (60 units)', '60 units')], paceText: 'On pace.', cov: 'Active, checked 1 Jan 2027', renew: 'Starts 23 Jan', rule: 'BCBSTX Medicaid, verified' }),
      A({ child: 'Sophie T.', payer: 'UnitedHealthcare / Optum', num: 'A26-121907', dates: '1 Sep 2026 to 28 Feb 2027', a: 2600, u: 1700, pace: 'On pace', rstart: '29 Jan 2027', state: 'Starts 29 Jan', ss: neutral, w: 60, bcba: 'Jordan Lee', codes: [K('97153', 2600, 1700, '25 h (100 units)', '99 units')], paceText: 'On pace.', cov: 'Active, checked 1 Jan 2027', renew: 'Starts 29 Jan', rule: 'UHC commercial, found in source' })
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabDefs = [['30', 'Ending in 30 days · 6'], ['60', 'Ending in 60 days · 11'], ['cal', 'Renewal calendar'], ['cov', 'Coverage re-checks']];
    const tabs = tabDefs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const lim = this.state.tab === '30' ? 30 : 60;
    const rows = all.map((r, i) => ({ ...r, pick: () => this.setState({ sel: i }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' })).filter((r) => r.w <= lim);
    const s = all[this.state.sel];
    const colors = { end: '#B42318', start: '#0B5FA5', due: '#B76E00', chk: '#2E7D4F' };
    const kinds = { end: 'Ends', start: 'Renewal', due: 'Deadline', chk: 'Re-check' };
    const evs = {
      1: [['chk', 'Monthly coverage re-check, 46 children (Availity, live)']],
      4: [['due', 'Ethan C.: reply to the payer’s request for more information'], ['start', 'Grace L.: renewal task created'], ['due', 'Weekly units import (Dana Brooks)']],
      5: [['due', 'Noah W.: send the new treatment request']],
      9: [['start', 'Lucas D.: renewal starts']],
      11: [['due', 'Nora V.: reply to the payer’s request for more information'], ['due', 'Weekly units import']],
      13: [['start', 'Nora V.: renewal starts']],
      16: [['end', 'Ethan C.: approval PA-2026-000612 ends'], ['start', 'Mila K.: renewal starts']],
      18: [['due', 'Weekly units import']],
      22: [['end', 'Owen R.: approval ends (coverage inactive)']],
      23: [['start', 'Henry B.: renewal starts']],
      25: [['due', 'Weekly units import'], ['due', 'Katy location: add the service location with payers']],
      27: [['end', 'Harper J.: approval ends'], ['due', 'Ruby A.: appeal deadline']],
      29: [['start', 'Sophie T.: renewal starts']],
      30: [['end', 'Zara H.: approval ends']],
      31: [['due', 'Marcus Bell: Texas LBA licence ends']]
    };
    const mkEv = (k, text) => ({ kind: kinds[k], text, short: text.split(':')[0], dot: 'display:block;font-size:11px;font-weight:600;color:#FFFFFF;background:' + colors[k] + ';border-radius:4px;padding:1px 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%' });
    const days = [];
    for (let i = 0; i < 42; i++) {
      const d = i - 4; const inM = d >= 1 && d <= 31; const label = inM ? d : (d < 1 ? 27 + i : d - 31);
      const list = inM && evs[d] ? evs[d].map(([k, t]) => mkEv(k, t)) : [];
      const on = inM && this.state.day === d;
      days.push({ n: label, ev: list.slice(0, 2), aria: inM ? (d + ' January, ' + list.length + ' items') : 'Outside January', pick: () => inM && this.setState({ day: d }), style: 'display:flex;flex-direction:column;gap:3px;align-items:stretch;text-align:left;min-height:76px;padding:6px;border-radius:8px;font:inherit;cursor:pointer;min-width:0;' + (on ? 'border:2px solid #0B5FA5;background:#F0F6FD;' : 'border:1px solid #E1E7EF;background:' + (inM ? '#FFFFFF' : '#F8FAFC') + ';') + (inM ? 'color:#0F172A' : 'color:#94A3B8') + (d === 4 ? ';box-shadow:inset 0 0 0 1px #F2A33A' : '') });
    }
    const dayEv = (evs[this.state.day] || []).map(([k, t]) => mkEv(k, t));
    const recheck = () => { this.setState({ chk: 1 }); this.t = setTimeout(() => this.setState({ chk: 2 }), 1300); };
    return { tabs, rows, s, isList: this.state.tab === '30' || this.state.tab === '60', isCal: this.state.tab === 'cal', isCov: this.state.tab === 'cov', note: this.state.tab === '30' ? 'Showing the 6 approvals ending by 3 Feb.' : 'Showing the 11 approvals ending by 5 Mar; 13 more end later.',
      days, dayEv, dayEmpty: dayEv.length === 0, dayTitle: this.state.day + ' January 2027' + (this.state.day === 4 ? ' (today)' : ''),
      showAdd: this.state.add, toggleAdd: () => this.setState({ add: !this.state.add }), recheck, checking: this.state.chk === 1, checked: this.state.chk === 2 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"approvals"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Approvals and renewals"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Every active approval: units used against approved, the pace, coverage re-checks and when each renewal starts. Units come from your practice software's CSV export; nothing here connects to it."}
                </p>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <A href={"ClinicImports.dc.html"} className={"btn"}>
                  {"Import units used"}
                </A>
                <button type={"button"} className={"btn"} onClick={v.toggleAdd}>
                  {"Add an approval by hand"}
                </button>
              </div>
            </header>
            {truthy(v.showAdd) && (
              <>
                <section className={"card"} aria-labelledby={"ad"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #9CC3EA")}>
                  <h2 id={"ad"} style={css("margin: 0; font-size: 17px")}>
                    {"Add an approval by hand"}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"For an approval given by phone or seen only in a portal. Upload the letter later and the platform will compare it with what you typed."}
                  </span>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 12px")}>
                    <label className={"fld"}>
                      {"Child"}
                      <select>
                        <option>
                          {"Mila K. · BS-C-000441"}
                        </option>
                        <option>
                          {"Henry B. · BS-C-000447"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Approval number"}
                      <input defaultValue={""} placeholder={"As given by the payer"} />
                    </label>
                    <label className={"fld"}>
                      {"Code"}
                      <select>
                        <option>
                          {"97153"}
                        </option>
                        <option>
                          {"97155"}
                        </option>
                        <option>
                          {"97156"}
                        </option>
                        <option>
                          {"97151"}
                        </option>
                        <option>
                          {"97148"}
                        </option>
                        <option>
                          {"97149"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Units approved"}
                      <input defaultValue={""} placeholder={"e.g. 1040"} />
                    </label>
                    <label className={"fld"}>
                      {"Start date"}
                      <input defaultValue={""} placeholder={"MM/DD/YYYY"} />
                    </label>
                    <label className={"fld"}>
                      {"End date"}
                      <input defaultValue={""} placeholder={"MM/DD/YYYY"} />
                    </label>
                  </div>
                  <div style={css("display: flex; gap: 8px")}>
                    <button type={"button"} className={"btnp"} onClick={v.toggleAdd}>
                      {"Save to ledger"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.toggleAdd}>
                      {"Cancel"}
                    </button>
                  </div>
                </section>
              </>
            )}
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 12px")}>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Active approvals"}
                </span>
                <span className={"kv"}>
                  {"24"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"for 19 children"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Ending in 30 days"}
                </span>
                <span className={"kv"}>
                  {"6"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"5 more in 31 to 60 days"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Off pace"}
                </span>
                <span className={"kv"} style={css("color: #B42318")}>
                  {"4"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"3 running out early, 1 under-used"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Coverage changes"}
                </span>
                <span className={"kv"} style={css("color: #B42318")}>
                  {"2"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"from the 1 Jan re-check"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Units data as of"}
                </span>
                <span className={"kv"}>
                  {"31 Dec"}
                </span>
                <span style={css("font-size: 12px; color: #B42318")}>
                  {"Weekly import due today"}
                </span>
              </div>
            </div>
            <div role={"tablist"} aria-label={"View"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {truthy(v.isList) && (
              <>
                <section className={"card"} style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Child"}
                        </th>
                        <th>
                          {"Payer and approval"}
                        </th>
                        <th>
                          {"Dates"}
                        </th>
                        <th>
                          {"97153 used of approved"}
                        </th>
                        <th>
                          {"Pace"}
                        </th>
                        <th>
                          {"Renewal starts"}
                        </th>
                        <th>
                          {"Renewal status"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.rows || []).map((L2_r, i2) => (
                        <React.Fragment key={i2}>
                          <tr style={css(L2_r?.rowStyle)}>
                            <td>
                              <button type={"button"} onClick={L2_r?.pick} style={css("background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: #0B5FA5; cursor: pointer; text-decoration: underline")}>
                                {s(L2_r?.child)}
                              </button>
                            </td>
                            <td>
                              <div>
                                {s(L2_r?.payer)}
                              </div>
                              <div className={"mono"} style={css("font-size: 12px; color: #475569")}>
                                {s(L2_r?.num)}
                              </div>
                            </td>
                            <td style={css("white-space: nowrap")}>
                              {s(L2_r?.dates)}
                            </td>
                            <td style={css("min-width: 150px")}>
                              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                                <span>
                                  {s(L2_r?.used)}{" of "}{s(L2_r?.appr)}{" · "}{s(L2_r?.pct)}
                                </span>
                                <span className={"bar"}>
                                  <span style={css(L2_r?.bs)}></span>
                                </span>
                              </div>
                            </td>
                            <td>
                              <span className={"pill"} style={css(L2_r?.ps)}>
                                {s(L2_r?.pace)}
                              </span>
                            </td>
                            <td style={css("white-space: nowrap")}>
                              {s(L2_r?.rstart)}
                            </td>
                            <td>
                              <span className={"pill"} style={css(L2_r?.ss)}>
                                {s(L2_r?.state)}
                              </span>
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                  <div className={"src"} style={css("padding: 10px 12px")}>
                    {s(v.note)}{" Source: authorization ledger; units used from the CSV import of 2 Jan 2027; renewal start from each payer's rulebook entry."}
                  </div>
                </section>
                <section className={"card"} aria-labelledby={"dt"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 14px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <h2 id={"dt"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                        {s(v.s?.child)}{" · "}{s(v.s?.payer)}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Approval "}
                        <span className={"mono"}>
                          {s(v.s?.num)}
                        </span>
                        {" · "}{s(v.s?.dates)}{" · BCBA "}{s(v.s?.bcba)}
                      </span>
                    </div>
                    <A href={"ClinicCases.dc.html"} className={"btn"} style={css("height: 36px; font-size: 13px")}>
                      {"Open in cases"}
                    </A>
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
                            {"Actual a week, last 4 weeks"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.s?.codes || []).map((L3_c, i3) => (
                          <React.Fragment key={i3}>
                            <tr>
                              <td className={"mono"} style={css("font-weight: 600")}>
                                {s(L3_c?.code)}
                              </td>
                              <td>
                                {s(L3_c?.a)}
                              </td>
                              <td>
                                {s(L3_c?.u)}
                              </td>
                              <td>
                                {s(L3_c?.l)}
                              </td>
                              <td>
                                {s(L3_c?.p)}
                              </td>
                              <td>
                                {s(L3_c?.r)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 10px; font-size: 13px")}>
                    <div style={css(`padding: 12px; border-radius: 8px; background: ${s(v.s?.paceBg)}; display: flex; flex-direction: column; gap: 4px`)}>
                      <span style={css("font-weight: 600")}>
                        {"Pace"}
                      </span>
                      <span>
                        {s(v.s?.paceText)}
                      </span>
                      <span className={"src"}>
                        {"Projection from the last 4 weeks of imported sessions"}
                      </span>
                    </div>
                    <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"Coverage re-check"}
                      </span>
                      <span>
                        {s(v.s?.cov)}
                      </span>
                      <span className={"src"}>
                        {"Availity eligibility (live)"}
                      </span>
                    </div>
                    <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"Renewal"}
                      </span>
                      <span>
                        {s(v.s?.renew)}
                      </span>
                      <span className={"src"}>
                        {"Rulebook: "}{s(v.s?.rule)}
                      </span>
                    </div>
                  </div>
                </section>
              </>
            )}
            {truthy(v.isCal) && (
              <>
                <section className={"card"} aria-labelledby={"cl"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap")}>
                    <h2 id={"cl"} style={css("margin: 0; font-size: 17px")}>
                      {"Renewal calendar · January 2027"}
                    </h2>
                    <div style={css("display: flex; gap: 12px; flex-wrap: wrap; font-size: 12px; color: #334155")}>
                      <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                        <span style={css("width: 10px; height: 10px; border-radius: 3px; background: #B42318; display: inline-block")}></span>
                        {"Approval ends"}
                      </span>
                      <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                        <span style={css("width: 10px; height: 10px; border-radius: 3px; background: #0B5FA5; display: inline-block")}></span>
                        {"Renewal starts"}
                      </span>
                      <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                        <span style={css("width: 10px; height: 10px; border-radius: 3px; background: #B76E00; display: inline-block")}></span>
                        {"Deadline"}
                      </span>
                      <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                        <span style={css("width: 10px; height: 10px; border-radius: 3px; background: #2E7D4F; display: inline-block")}></span>
                        {"Coverage re-check"}
                      </span>
                    </div>
                  </div>
                  <div className={"cal"} aria-hidden={"true"} style={css("font-size: 12px; font-weight: 600; color: #475569")}>
                    <span>
                      {"Sun"}
                    </span>
                    <span>
                      {"Mon"}
                    </span>
                    <span>
                      {"Tue"}
                    </span>
                    <span>
                      {"Wed"}
                    </span>
                    <span>
                      {"Thu"}
                    </span>
                    <span>
                      {"Fri"}
                    </span>
                    <span>
                      {"Sat"}
                    </span>
                  </div>
                  <div className={"cal"}>
                    {(v.days || []).map((L4_d, i4) => (
                      <React.Fragment key={i4}>
                        <button type={"button"} onClick={L4_d?.pick} aria-label={L4_d?.aria} style={css(L4_d?.style)}>
                          <span style={css("font-size: 13px; font-weight: 700")}>
                            {s(L4_d?.n)}
                          </span>
                          {(L4_d?.ev || []).map((L5_e, i5) => (
                            <React.Fragment key={i5}>
                              <span style={css(L5_e?.dot)}>
                                {s(L5_e?.short)}
                              </span>
                            </React.Fragment>
                          ))}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <div style={css("padding: 12px; border-radius: 10px; border: 1px solid #E1E7EF; display: flex; flex-direction: column; gap: 6px")}>
                    <h3 style={css("margin: 0; font-size: 15px")}>
                      {s(v.dayTitle)}
                    </h3>
                    {(v.dayEv || []).map((L6_e, i6) => (
                      <React.Fragment key={i6}>
                        <div style={css("font-size: 13px; display: flex; gap: 8px; align-items: center")}>
                          <span style={css(L6_e?.dot)}>
                            {s(L6_e?.kind)}
                          </span>
                          <span>
                            {s(L6_e?.text)}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    {truthy(v.dayEmpty) && (
                      <>
                        <span style={css("font-size: 13px; color: #475569")}>
                          {"Nothing due on this day."}
                        </span>
                      </>
                    )}
                  </div>
                  <span className={"src"}>
                    {"Source: authorization ledger, renewal start rules, payer letters and the coverage re-check schedule. Renewal tasks are created on the start date and go to the coordinator's queue."}
                  </span>
                </section>
              </>
            )}
            {truthy(v.isCov) && (
              <>
                <section className={"card"} aria-labelledby={"rc"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center")}>
                    <h2 id={"rc"} style={css("margin: 0; font-size: 17px")}>
                      {"Coverage re-checks"}
                    </h2>
                    <button type={"button"} className={"btn"} onClick={v.recheck}>
                      {"Re-check the 2 changed children now"}
                    </button>
                  </div>
                  {truthy(v.checking) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {"Checking coverage through Availity (live), service type BD then MH, for Owen R. and Zara H...."}
                      </div>
                    </>
                  )}
                  {truthy(v.checked) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #991B1B; font-size: 13px")}>
                        {"No change: Owen R. still inactive; Zara H. still shows the employer plan as primary. Checked through Availity (live) just now."}
                      </div>
                    </>
                  )}
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Run"}
                          </th>
                          <th>
                            {"Why"}
                          </th>
                          <th>
                            {"Children"}
                          </th>
                          <th>
                            {"No change"}
                          </th>
                          <th>
                            {"Changed"}
                          </th>
                          <th>
                            {"Not run"}
                          </th>
                          <th>
                            {"Through"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={css("white-space: nowrap")}>
                            {"1 Jan 2027, 6:00 am"}
                          </td>
                          <td>
                            {"Monthly"}
                          </td>
                          <td>
                            {"46"}
                          </td>
                          <td>
                            {"42"}
                          </td>
                          <td style={css("color: #B42318; font-weight: 700")}>
                            {"2"}
                          </td>
                          <td>
                            {"2: no member ID on file"}
                          </td>
                          <td>
                            {"Availity (live)"}
                          </td>
                        </tr>
                        <tr>
                          <td style={css("white-space: nowrap")}>
                            {"17 Dec 2026, 6:00 am"}
                          </td>
                          <td>
                            {"30 days before Ethan C.'s renewal"}
                          </td>
                          <td>
                            {"1"}
                          </td>
                          <td>
                            {"1"}
                          </td>
                          <td>
                            {"0"}
                          </td>
                          <td>
                            {"0"}
                          </td>
                          <td>
                            {"Availity (live)"}
                          </td>
                        </tr>
                        <tr>
                          <td style={css("white-space: nowrap")}>
                            {"1 Dec 2026, 6:00 am"}
                          </td>
                          <td>
                            {"Monthly (pilot set-up)"}
                          </td>
                          <td>
                            {"31"}
                          </td>
                          <td>
                            {"30"}
                          </td>
                          <td>
                            {"1"}
                          </td>
                          <td>
                            {"0"}
                          </td>
                          <td>
                            {"Stedi (test mode)"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Child"}
                          </th>
                          <th>
                            {"What changed"}
                          </th>
                          <th>
                            {"What the platform did"}
                          </th>
                          <th>
                            {"Owner"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {"Owen R."}
                          </td>
                          <td>
                            {"Community Health Choice inactive from 1 Jan 2027"}
                          </td>
                          <td>
                            {"Put sessions on hold, told the coordinator, sent the family a \"please call us\" text with no health details"}
                          </td>
                          <td>
                            {"Priya Shah"}
                          </td>
                        </tr>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {"Zara H."}
                          </td>
                          <td>
                            {"Other coverage: employer plan is now primary; Medicaid pays last"}
                          </td>
                          <td>
                            {"Asked the family for the new card; renewal re-routed to the employer plan once its rules are known"}
                          </td>
                          <td>
                            {"Priya Shah"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <span className={"src"} style={css("padding-bottom: 10px")}>
                    {"Schedule: the 1st of every month for every active child, plus 30 days before each renewal. Change it in Sending approvals."}
                  </span>
                </section>
              </>
            )}
          </main>
        </div>
      </>
    );
  }
}
