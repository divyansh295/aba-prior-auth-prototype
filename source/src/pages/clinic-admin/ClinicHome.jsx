import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Clinic home
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.kpi{padding:16px;display:flex;flex-direction:column;gap:6px}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:30px;font-weight:700;line-height:1.1}\n.kl{font-size:13px;font-weight:600;color:#334155}\n.bar{height:10px;border-radius:999px;background:#EEF2F6;overflow:hidden}\n.bf{height:10px;border-radius:999px;background:#2F7BD9}";

export default class ClinicHome extends DCLogic {
  constructor(props) { super(props); this.state = { win: 30, count: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const mine = [
      { kind: 'Packet', ks: info, title: 'Noah W. · initial treatment packet, Bayou Kids Health Plan (demo payer)', why: '30 hours a week. Your rule: you approve any treatment request at 30 hours a week or more. Priya approved; Jordan Lee signed the plan.', due: 'Send by 5 Jan', href: 'ClinicCases.dc.html', cta: 'Review packet' },
      { kind: 'Appeal', ks: bad, title: 'Ruby A. · appeal letter, Texas Children’s Health Plan', why: 'Denied for clinical criteria on 28 Dec. Jordan Lee signed the appeal draft. Your rule: you approve every appeal.', due: 'Appeal due 27 Jan', href: 'ClinicCases.dc.html', cta: 'Review appeal' },
      { kind: 'Access', ks: warn, title: 'Support access request · Ravi P., Citrusbug support (US)', why: 'One case, BS-C-000488, for 1 hour: the decision letter parser read 52 units where the letter says 520.', due: 'Asked 8:55 am', href: 'ClinicPrivacy.dc.html', cta: 'Approve or decline' },
      { kind: 'Licence', ks: warn, title: 'Marcus Bell · Texas LBA licence ends 31 Jan 2027', why: 'He is the rendering BCBA on 17 cases. Upload the renewed licence or the plans and requests in February will be blocked.', due: '27 days left', href: 'ClinicProviders.dc.html', cta: 'Open provider' },
      { kind: 'Setup', ks: neutral, title: 'Katy location · add the service location with 6 payers', why: 'Fax line (713) 555-0177 is reserved. First sessions are booked from 1 Feb.', due: 'Before 25 Jan', href: 'ClinicSetup.dc.html', cta: 'Open checklist' }
    ];
    const kpis = [
      { label: 'Open cases', v: '46', sub: '38 with a request in progress', src: 'Source: case data', color: '#0F172A' },
      { label: 'Approvals ending', v: '6 · 11', sub: 'in 30 days · in 60 days', src: 'Source: authorization ledger', color: '#0F172A' },
      { label: 'Units used, 97153', v: '63%', sub: '10,006 of 15,860 approved units', src: 'Source: CSV import, 2 Jan', color: '#0F172A' },
      { label: 'Referral to first session', v: '41 days', sub: 'median; 63 before the platform', src: 'Source: case data; baseline from onboarding', color: '#166534' },
      { label: 'Days waiting on doctors', v: '6', sub: 'median business days; 6 forms out now', src: 'Source: fax receipts, call logs', color: '#0F172A' },
      { label: 'Decisions past the clock', v: '2', sub: 'Bayou Kids Health Plan; desk is calling', src: 'Source: request clocks', color: '#B42318' }
    ];
    const st = [['New referral', 3], ['Short intake', 2], ['Coverage checked', 2], ['Collecting documents', 7], ['Waiting on physician', 5], ['Packet ready', 2], ['Submitted', 5], ['More information requested', 2], ['Decision received', 1], ['Assessment in progress', 3], ['Plan in review', 3], ['Active approval', 8], ['Renewal due', 3]];
    const stages = st.map(([name, n]) => ({ name, n, bs: 'display:block;width:' + Math.round((n / 8) * 100) + '%;background:' + (name === 'Waiting on physician' || name === 'More information requested' ? '#E8912D' : name === 'Active approval' ? '#2E9D5B' : '#2F7BD9') }));
    const E = (child, payer, ends, state, ss) => ({ child, payer, ends, state, ss });
    const e30 = [
      E('Ethan C.', 'Bayou Kids (demo)', '16 Jan 2027', 'Reply due today', bad),
      E('Owen R.', 'Community Health Choice', '22 Jan 2027', 'Coverage inactive', bad),
      E('Harper J.', 'Superior HealthPlan', '27 Jan 2027', 'Report to sign', warn),
      E('Zara H.', 'BCBS of Texas, Medicaid', '30 Jan 2027', 'New primary plan', bad),
      E('Elijah W.', 'UnitedHealthcare / Optum', '1 Feb 2027', 'Collecting data', warn),
      E('Grace L.', 'Texas Children’s Health Plan', '3 Feb 2027', 'Started today', neutral)
    ];
    const e60 = e30.concat([
      E('Lucas D.', 'Bayou Kids (demo)', '8 Feb 2027', 'Starts 9 Jan', neutral),
      E('Nora V.', 'Superior HealthPlan', '12 Feb 2027', 'More info due 11 Jan', bad),
      E('Mila K.', 'Community Health Choice', '15 Feb 2027', 'Starts 16 Jan', neutral),
      E('Henry B.', 'BCBS of Texas, Medicaid', '22 Feb 2027', 'Starts 23 Jan', neutral),
      E('Sophie T.', 'UnitedHealthcare / Optum', '28 Feb 2027', 'Starts 29 Jan', neutral)
    ]);
    const pill = (on) => on ? 'height:32px;padding:0 12px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:32px;padding:0 12px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const win = [[30, '30 days · 6'], [60, '60 days · 11']].map(([k, l]) => ({ label: l, on: this.state.win === k ? 'true' : 'false', pick: () => this.setState({ win: k }), style: pill(this.state.win === k) }));
    const U = (code, name, used, appr) => ({ code, name, used: used.toLocaleString('en-US'), appr: appr.toLocaleString('en-US'), pct: Math.round((used / appr) * 100) + '%', bs: 'display:block;width:' + Math.round((used / appr) * 100) + '%' });
    const units = [U('97153', 'Treatment by technician', 10006, 15860), U('97155', 'Protocol direction and analysis', 986, 1420), U('97156', 'Caregiver training with analysis', 188, 312), U('97151', 'Assessment', 216, 288)];
    const P = (n, s, d, a, pa, mi, dn, t, c) => ({ n, s, d, a, pa, mi, dn, t, c, cs: c > 0 ? 'color:#B42318;font-weight:700' : '' });
    const payers = [
      P('Bayou Kids Health Plan (demo payer)', 11, 7, 4, 1, 1, 1, 6, 2),
      P('Community Health Choice', 5, 3, 3, 0, 0, 0, 5, 0),
      P('Superior HealthPlan', 4, 3, 1, 1, 1, 0, 7, 0),
      P('BCBS of Texas, Medicaid', 3, 2, 2, 0, 0, 0, 4, 0),
      P('Texas Children’s Health Plan', 2, 1, 0, 0, 0, 1, 6, 0),
      P('UnitedHealthcare / Optum', 2, 1, 1, 0, 0, 0, 9, 0),
      P('Example Blue PPO (demo payer)', 1, 0, 0, 0, 0, 0, '-', 0),
      P('BCBS of Texas, commercial', 1, 0, 0, 0, 0, 0, '-', 0)
    ];
    const docs = [
      { n: 'Bayou Pediatrics · Dr. Lisa Nguyen', o: 2, w: '3 and 5 days', s: 'Both faxes delivered; AI call 1 done, office promised 6 Jan' },
      { n: 'Northside Pediatrics · Dr. Aisha Rahman', o: 1, w: '13 days', s: 'Promised 30 Dec, passed. Citrusbug desk calling (Liam O.)' },
      { n: 'Westside Family Medicine', o: 1, w: '9 days', s: 'Fax failed twice; number now Unverified. Desk calling (Mason T.)' },
      { n: 'Gulfgate Children’s Clinic', o: 1, w: '6 days', s: 'Two AI calls reached voicemail. Desk calling (Aria K.)' }
    ];
    const T = (n, r, o, od, a) => ({ n, r, o, od, a, os: od > 0 ? 'color:#B42318;font-weight:700' : '' });
    const team = [
      T('Priya Shah', 'Authorization coordinator', 24, 2, '3 packets and faxes'),
      T('Ana Torres', 'Intake coordinator', 14, 1, '-'),
      T('Jordan Lee', 'BCBA', 9, 0, '2 plans or reports'),
      T('Marcus Bell', 'BCBA', 7, 1, '1 plan'),
      T('Dana Brooks', 'Billing', 2, 1, 'Units import due today'),
      T('Kavya R. (you)', 'Clinic admin', 5, 0, '3 approvals'),
      T('Citrusbug authorization desk', 'Escalations only', 7, 0, '4 doctor calls, 2 payer calls, 1 portal')
    ];
    const refresh = () => { this.setState({ count: 1 }); this.t = setTimeout(() => this.setState({ count: 2 }), 1100); };
    return { mine, kpis, stages, win, ending: this.state.win === 30 ? e30 : e60, units, payers, docs, team, refresh, counting: this.state.count === 1, counted: this.state.count === 2 ? '10:12 am (just now)' : '8:05 am' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"home"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Good morning, Kavya"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Bright Steps ABA · all locations · Monday 4 January 2027. Numbers come from your case records, last counted at "}{s(v.counted)}{"."}
                </p>
              </div>
              <button type={"button"} className={"btn"} onClick={v.refresh}>
                {"Recount now"}
              </button>
            </header>
            {truthy(v.counting) && (
              <>
                <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                  {"Recounting from case records, the authorization ledger and the 1 Jan coverage re-check..."}
                </div>
              </>
            )}
            <section className={"card"} aria-labelledby={"wy"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px; border-color: #F5C77E")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: baseline")}>
                <h2 id={"wy"} style={css("margin: 0; font-size: 17px")}>
                  {"Waiting for you · 5"}
                </h2>
                <span className={"src"}>
                  {"Items you must approve or decide, from your sending approvals and settings"}
                </span>
              </div>
              {(v.mine || []).map((L1_m, i1) => (
                <React.Fragment key={i1}>
                  <div style={css("display: flex; gap: 12px; align-items: center; flex-wrap: wrap; padding: 10px 12px; border: 1px solid #EEF2F6; border-radius: 10px")}>
                    <span className={"pill"} style={css(L1_m?.ks)}>
                      {s(L1_m?.kind)}
                    </span>
                    <div style={css("flex: 1 1 320px; display: flex; flex-direction: column; gap: 2px")}>
                      <span style={css("font-size: 14px; font-weight: 600")}>
                        {s(L1_m?.title)}
                      </span>
                      <span style={css("font-size: 12px; color: #475569")}>
                        {s(L1_m?.why)}
                      </span>
                    </div>
                    <span style={css("font-size: 12px; color: #334155; white-space: nowrap")}>
                      {s(L1_m?.due)}
                    </span>
                    <A href={L1_m?.href} className={"btn"} style={css("height: 36px; font-size: 13px")}>
                      {s(L1_m?.cta)}
                    </A>
                  </div>
                </React.Fragment>
              ))}
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 12px")}>
              {(v.kpis || []).map((L2_k, i2) => (
                <React.Fragment key={i2}>
                  <div className={"card kpi"}>
                    <span className={"kl"}>
                      {s(L2_k?.label)}
                    </span>
                    <span className={"kv"} style={css(`color: ${s(L2_k?.color)}`)}>
                      {s(L2_k?.v)}
                    </span>
                    <span style={css("font-size: 12px; color: #334155")}>
                      {s(L2_k?.sub)}
                    </span>
                    <span className={"src"}>
                      {s(L2_k?.src)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"st"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                <div style={css("display: flex; justify-content: space-between; gap: 8px; align-items: baseline")}>
                  <h2 id={"st"} style={css("margin: 0; font-size: 17px")}>
                    {"Cases by stage · 46 open"}
                  </h2>
                  <A href={"ClinicCases.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                    {"All cases"}
                  </A>
                </div>
                {(v.stages || []).map((L3_s, i3) => (
                  <React.Fragment key={i3}>
                    <A href={"ClinicCases.dc.html"} style={css("display: grid; grid-template-columns: 190px 1fr 32px; gap: 10px; align-items: center; text-decoration: none; color: #0F172A; font-size: 13px; padding: 3px 0")}>
                      <span>
                        {s(L3_s?.name)}
                      </span>
                      <span className={"bar"}>
                        <span className={"bf"} style={css(L3_s?.bs)}></span>
                      </span>
                      <span style={css("font-weight: 700; text-align: right")}>
                        {s(L3_s?.n)}
                      </span>
                    </A>
                  </React.Fragment>
                ))}
                <span className={"src"}>
                  {"Source: case status on each child's case. Closed cases are not counted."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"ap"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <div style={css("display: flex; justify-content: space-between; gap: 8px; align-items: center; flex-wrap: wrap")}>
                  <h2 id={"ap"} style={css("margin: 0; font-size: 17px")}>
                    {"Approvals ending"}
                  </h2>
                  <div role={"tablist"} aria-label={"Ending within"} style={css("display: flex; gap: 6px")}>
                    {(v.win || []).map((L4_t, i4) => (
                      <React.Fragment key={i4}>
                        <button type={"button"} role={"tab"} aria-selected={L4_t?.on} onClick={L4_t?.pick} style={css(L4_t?.style)}>
                          {s(L4_t?.label)}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div style={css("overflow-x: auto")}>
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
                          {"Ends"}
                        </th>
                        <th>
                          {"Renewal"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.ending || []).map((L5_e, i5) => (
                        <React.Fragment key={i5}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L5_e?.child)}
                            </td>
                            <td>
                              {s(L5_e?.payer)}
                            </td>
                            <td style={css("white-space: nowrap")}>
                              {s(L5_e?.ends)}
                            </td>
                            <td>
                              <span className={"pill"} style={css(L5_e?.ss)}>
                                {s(L5_e?.state)}
                              </span>
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
                <span className={"src"}>
                  {"Source: authorization ledger. Renewal start dates come from the payer rulebook (30 days before the end unless the payer says otherwise)."}
                </span>
                <A href={"ClinicApprovals.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                  {"Open approvals and renewals"}
                </A>
              </section>
            </div>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"un"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"un"} style={css("margin: 0; font-size: 17px")}>
                  {"Units used against approved · 24 active approvals"}
                </h2>
                {(v.units || []).map((L6_u, i6) => (
                  <React.Fragment key={i6}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px; font-size: 13px")}>
                      <div style={css("display: flex; justify-content: space-between; gap: 8px")}>
                        <span>
                          <span style={css("font-family: 'IBM Plex Mono', monospace; font-weight: 600")}>
                            {s(L6_u?.code)}
                          </span>
                          {" "}{s(L6_u?.name)}
                        </span>
                        <span style={css("font-weight: 600")}>
                          {s(L6_u?.used)}{" of "}{s(L6_u?.appr)}{" · "}{s(L6_u?.pct)}
                        </span>
                      </div>
                      <span className={"bar"}>
                        <span className={"bf"} style={css(L6_u?.bs)}></span>
                      </span>
                    </div>
                  </React.Fragment>
                ))}
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
                  {"3 children will run out of 97153 units before their approval ends at the current pace, and 1 is using under 55%. Payers look at both at renewal."}
                </div>
                <span className={"src"}>
                  {"Source: units used from the CentralReach CSV import of 2 Jan 2027 (sessions to 31 Dec), against approved units in the ledger."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"cv"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"cv"} style={css("margin: 0; font-size: 17px")}>
                  {"Monthly coverage re-check"}
                </h2>
                <div style={css("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; font-size: 13px")}>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"44"}
                    </div>
                    <div>
                      {"children checked"}
                    </div>
                  </div>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"42"}
                    </div>
                    <div>
                      {"no change"}
                    </div>
                  </div>
                  <div style={css("padding: 10px; background: #FEF3F2; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700; color: #B42318")}>
                      {"2"}
                    </div>
                    <div>
                      {"changed"}
                    </div>
                  </div>
                </div>
                <div style={css("font-size: 13px; display: flex; flex-direction: column; gap: 6px")}>
                  <div style={css("padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                    <strong>
                      {"Owen R."}
                    </strong>
                    {" · Community Health Choice shows inactive from 1 Jan 2027. Sessions on hold; Priya is calling the family today."}
                  </div>
                  <div style={css("padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                    <strong>
                      {"Zara H."}
                    </strong>
                    {" · New other coverage: an employer plan now pays first. Medicaid becomes secondary; renewal goes to the new plan."}
                  </div>
                </div>
                <span className={"src"}>
                  {"Source: Availity eligibility (live), service types BD then MH, run 1 Jan 2027 at 6:00 am. 2 children were skipped: no member ID on file. Next run 1 Feb, plus 30 days before each renewal."}
                </span>
              </section>
            </div>
            <section className={"card"} aria-labelledby={"dn"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; align-items: baseline")}>
                <h2 id={"dn"} style={css("margin: 0; font-size: 17px")}>
                  {"Decisions and turnaround by payer · since go-live on 10 Dec 2026"}
                </h2>
                <A href={"ClinicReports.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                  {"Full report"}
                </A>
              </div>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Payer"}
                      </th>
                      <th>
                        {"Sent"}
                      </th>
                      <th>
                        {"Decided"}
                      </th>
                      <th>
                        {"Approved"}
                      </th>
                      <th>
                        {"Partly approved"}
                      </th>
                      <th>
                        {"More info"}
                      </th>
                      <th>
                        {"Denied"}
                      </th>
                      <th>
                        {"Median days to decision"}
                      </th>
                      <th>
                        {"Past the clock"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.payers || []).map((L7_p, i7) => (
                      <React.Fragment key={i7}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L7_p?.n)}
                          </td>
                          <td>
                            {s(L7_p?.s)}
                          </td>
                          <td>
                            {s(L7_p?.d)}
                          </td>
                          <td>
                            {s(L7_p?.a)}
                          </td>
                          <td>
                            {s(L7_p?.pa)}
                          </td>
                          <td>
                            {s(L7_p?.mi)}
                          </td>
                          <td>
                            {s(L7_p?.dn)}
                          </td>
                          <td>
                            {s(L7_p?.t)}
                          </td>
                          <td>
                            <span style={css(L7_p?.cs)}>
                              {s(L7_p?.c)}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                    <tr>
                      <td style={css("font-weight: 700")}>
                        {"All payers"}
                      </td>
                      <td style={css("font-weight: 700")}>
                        {"29"}
                      </td>
                      <td style={css("font-weight: 700")}>
                        {"17"}
                      </td>
                      <td style={css("font-weight: 700")}>
                        {"11"}
                      </td>
                      <td style={css("font-weight: 700")}>
                        {"2"}
                      </td>
                      <td style={css("font-weight: 700")}>
                        {"2"}
                      </td>
                      <td style={css("font-weight: 700")}>
                        {"2"}
                      </td>
                      <td style={css("font-weight: 700")}>
                        {"6"}
                      </td>
                      <td style={css("font-weight: 700; color: #B42318")}>
                        {"2"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Source: decisions read from payer letters and portal screenshots, confirmed by your coordinators. Clock: 7 calendar days for standard requests to plans covered by the federal rule; the plan's own turnaround otherwise."}
              </span>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"dr"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"dr"} style={css("margin: 0; font-size: 17px")}>
                  {"Waiting on doctors · 5 forms out"}
                </h2>
                <div style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Practice"}
                        </th>
                        <th>
                          {"Open"}
                        </th>
                        <th>
                          {"Waiting"}
                        </th>
                        <th>
                          {"Where it stands"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.docs || []).map((L8_d, i8) => (
                        <React.Fragment key={i8}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L8_d?.n)}
                            </td>
                            <td>
                              {s(L8_d?.o)}
                            </td>
                            <td style={css("white-space: nowrap")}>
                              {s(L8_d?.w)}
                            </td>
                            <td style={css("color: #334155")}>
                              {s(L8_d?.s)}
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
                <span className={"src"} style={css("padding-bottom: 10px")}>
                  {"Source: fax delivery receipts, AI call outcomes and desk logs. Median for forms returned since go-live: 6 business days."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"tw"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
                <div style={css("display: flex; justify-content: space-between; gap: 8px; align-items: baseline")}>
                  <h2 id={"tw"} style={css("margin: 0; font-size: 17px")}>
                    {"Team workload"}
                  </h2>
                  <A href={"ClinicTeam.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                    {"Team and roles"}
                  </A>
                </div>
                <div style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Person"}
                        </th>
                        <th>
                          {"Role"}
                        </th>
                        <th>
                          {"Open items"}
                        </th>
                        <th>
                          {"Overdue"}
                        </th>
                        <th>
                          {"To approve or sign"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.team || []).map((L9_t, i9) => (
                        <React.Fragment key={i9}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L9_t?.n)}
                            </td>
                            <td>
                              {s(L9_t?.r)}
                            </td>
                            <td>
                              {s(L9_t?.o)}
                            </td>
                            <td>
                              <span style={css(L9_t?.os)}>
                                {s(L9_t?.od)}
                              </span>
                            </td>
                            <td>
                              {s(L9_t?.a)}
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
                <span className={"src"} style={css("padding-bottom: 10px")}>
                  {"Source: work queues. The Citrusbug desk only works cases escalated under your delegation."}
                </span>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
