import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Reports
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.bar{display:block;height:12px;border-radius:999px;background:#EEF2F6;overflow:hidden}";

export default class ClinicReports extends DCLogic {
  constructor(props) { super(props); this.state = { r: 0, ex: 0, sch: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const defs = [['Decisions by payer', '17 decisions on 29 requests'], ['Reasons payers gave', '2 denials, 2 asks, 2 cuts'], ['Referral to first session', 'Median 41 days'], ['Doctor turnaround', '5 practices'], ['Units used by payer', '13 treatment approvals'], ['Team activity', '6 people']];
    const reports = defs.map(([name, sub], i) => ({ name, sub, on: this.state.r === i ? 'true' : 'false', pick: () => this.setState({ r: i, ex: 0 }), style: 'display:flex;flex-direction:column;gap:2px;align-items:flex-start;text-align:left;padding:10px 12px;border-radius:8px;font:inherit;font-size:14px;cursor:pointer;' + (this.state.r === i ? 'border:1px solid #0B5FA5;background:#F0F6FD;color:#0F172A' : 'border:1px solid transparent;background:#FFFFFF;color:#0F172A') }));
    const seg = (n, t, c) => 'display:block;height:14px;width:' + (t ? (n / t) * 100 : 0) + '%;background:' + c;
    const M = (n, a, p, i, d) => { const t = a + p + i + d; return { n, t, a: seg(a, t, '#2E7D4F'), p: seg(p, t, '#7FB89A'), i: seg(i, t, '#E8912D'), d: seg(d, t, '#B42318') }; };
    const mix = [M('Bayou Kids (demo)', 4, 1, 1, 1), M('Community Health Choice', 3, 0, 0, 0), M('Superior HealthPlan', 1, 1, 1, 0), M('BCBS of Texas, Medicaid', 2, 0, 0, 0), M('Texas Children’s', 0, 0, 0, 1), M('UnitedHealthcare / Optum', 1, 0, 0, 0)];
    const B = (n, s, d, f, ur, ua, m, l) => ({ n, s, d, f, ur, ua, m, l });
    const byPayer = [
      B('Bayou Kids Health Plan (demo payer)', 11, 7, 4, '7,904', '5,982', '6', '13 days (open)'),
      B('Community Health Choice', 5, 3, 3, '2,208', '2,208', '5', '7 days'),
      B('Superior HealthPlan', 4, 3, 1, '3,016', '2,834', '7', '9 days'),
      B('BCBS of Texas, Medicaid', 3, 2, 2, '1,846', '1,846', '4', '6 days'),
      B('Texas Children’s Health Plan', 2, 1, 0, '1,300', '0', '6', '6 days'),
      B('UnitedHealthcare / Optum', 2, 1, 1, '416', '416', '9', '9 days'),
      B('Example Blue PPO (demo payer)', 1, 0, 0, '-', '-', '-', 'Not sent yet'),
      B('BCBS of Texas, commercial', 1, 0, 0, '-', '-', '-', '3 days (open)')
    ];
    const cats = [{ n: 4, k: 'Clinical criteria', d: '2 denials, 2 partial approvals' }, { n: 2, k: 'Missing document', d: 'Both asks for more information' }, { n: 0, k: 'Wrong form or code', d: 'None since go-live' }, { n: 0, k: 'Evaluator credential', d: 'None since go-live' }];
    const bad = 'background:#FEE2E2;color:#991B1B', warn = 'background:#FEF3C7;color:#92400E', part = 'background:#E0F2FE;color:#075985';
    const R = (w, o, os, r, t, fix) => ({ w, o, os, r, t, fix });
    const reasons = [
      R('15 Dec · Bayou Kids', 'Denied', bad, 'No baseline for 5 goals; 30 hours not justified; caregiver goals not measurable', 'Clinical criteria', 'New request with baselines and an hours reason (Noah W.)'),
      R('21 Dec · Bayou Kids', 'More information', warn, 'Graph and table for each goal; caregiver data for goal 6; reason for 15 to 20 hours', 'Missing document', 'Reply due 4 Jan; rule suggestion sent to the rulebook team'),
      R('22 Dec · Bayou Kids', 'Partly approved', part, '97153 approved at 20 of 25 hours a week', 'Clinical criteria', 'BCBA accepted and scheduled'),
      R('23 Dec · Superior', 'Partly approved', part, '97156 approved at 2 of 4 units a week', 'Clinical criteria', 'BCBA accepted'),
      R('28 Dec · Texas Children’s', 'Denied', bad, 'Hours not tied to goals; caregiver goals not measurable', 'Clinical criteria', 'Appeal signed; waiting for your approval (Ruby A.)'),
      R('1 Jan · Superior', 'More information', warn, 'Caregiver training data for goals 2 and 4', 'Missing document', 'Due 11 Jan (Nora V.)')
    ];
    const P = (n, d) => ({ n, d, bs: 'display:block;height:12px;border-radius:999px;background:#2F7BD9;width:' + Math.round((d / 14) * 100) + '%' });
    const phases = [P('Referral to short intake', 1), P('Coverage result', 0), P('Full intake by the parent link', 6), P('Documents and physician signature', 14), P('Payer decision on the assessment', 6), P('Assessment to signed plan', 9), P('Payer decision on treatment', 5)];
    const ok = 'background:#DCFCE7;color:#166534', unv = 'background:#FEE2E2;color:#991B1B', lead = 'background:#EEF2F6;color:#334155';
    const D = (n, s, r, m, c, e, f) => ({ n, s, r, m, c, e, f, fs: f === 'Verified' ? ok : f === 'Unverified' ? unv : lead });
    const docs = [D('Bayou Pediatrics', 6, 4, '4', 5, 0, 'Verified'), D('Northside Pediatrics', 2, 1, '11', 3, 1, 'Verified'), D('Westside Family Medicine', 2, 1, '9', 2, 1, 'Unverified'), D('Gulfgate Children’s Clinic', 2, 1, '7', 4, 1, 'Verified'), D('Kids Development Center (evaluator)', 1, 0, '-', 2, 1, 'Lead')];
    const U = (n, c, a, u, o) => { const pct = Math.round((u / a) * 100); return { n, c, a: a.toLocaleString('en-US'), u: u.toLocaleString('en-US'), p: pct + '%', bs: 'display:block;height:8px;border-radius:999px;background:#2F7BD9;width:' + pct + '%', o }; };
    const use = [U('Bayou Kids Health Plan (demo)', 3, 2860, 1400, '1 early'), U('Community Health Choice', 3, 2600, 1350, '1 under-used, 1 on hold'), U('Superior HealthPlan', 2, 2340, 1572, '1 early'), U('BCBS of Texas, Medicaid', 2, 1716, 950, '-'), U('Texas Children’s Health Plan', 1, 624, 400, '-'), U('UnitedHealthcare / Optum', 2, 5720, 4334, '1 early')];
    const S = (n, c, f, p, g, h) => ({ n, c, f, p, g, h });
    const staff = [S('Priya Shah', 31, 14, 9, '-', '3.5'), S('Ana Torres', 18, 2, 0, '-', '5'), S('Jordan Lee', 21, '-', '-', 11, '18'), S('Marcus Bell', 17, '-', '-', 6, '26'), S('Dana Brooks', 4, '-', '-', '-', '-'), S('Kavya R.', 6, 0, 3, '-', '7')];
    const exportCsv = () => { this.setState({ ex: 1 }); this.t = setTimeout(() => this.setState({ ex: 2 }), 1000); };
    const r = this.state.r;
    return { reports, r0: r === 0, r1: r === 1, r2: r === 2, r3: r === 3, r4: r === 4, r5: r === 5, mix, byPayer, cats, reasons, phases, docs, use, staff, exportCsv, exporting: this.state.ex === 1, exported: this.state.ex === 2, reportName: defs[r][0].toLowerCase().split(' ').join('-'), schedule: () => this.setState({ sch: true }), scheduled: this.state.sch };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"reports"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Reports"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"How requests, payers, doctors and your team are doing. Reports count cases; they show no names unless you export with names."}
                </p>
              </div>
              <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end")}>
                <label className={"fld"}>
                  {"Period"}
                  <select>
                    <option>
                      {"Since go-live · 10 Dec 2026 to 3 Jan 2027"}
                    </option>
                    <option>
                      {"Last 30 days"}
                    </option>
                    <option>
                      {"Last 90 days"}
                    </option>
                    <option>
                      {"Custom dates"}
                    </option>
                  </select>
                </label>
                <button type={"button"} className={"btn"} onClick={v.exportCsv}>
                  {"Download CSV"}
                </button>
                <button type={"button"} className={"btn"} onClick={v.schedule}>
                  {"Email me weekly"}
                </button>
              </div>
            </header>
            {truthy(v.exporting) && (
              <>
                <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                  {"Building the CSV from case data, without child names..."}
                </div>
              </>
            )}
            {truthy(v.exported) && (
              <>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                  {s(v.reportName)}{".csv is ready (counts only, no names). The download is written to the activity log."}
                </div>
              </>
            )}
            {truthy(v.scheduled) && (
              <>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                  {"Every Monday at 7 am you'll get an email with a sign-in link to these reports. The email itself holds no numbers about children."}
                </div>
              </>
            )}
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
              <nav aria-label={"Reports"} className={"card"} style={css("flex: 1 1 220px; max-width: 280px; padding: 10px; display: flex; flex-direction: column; gap: 4px")}>
                {(v.reports || []).map((L1_r, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} onClick={L1_r?.pick} aria-pressed={L1_r?.on} style={css(L1_r?.style)}>
                      <span style={css("font-weight: 600")}>
                        {s(L1_r?.name)}
                      </span>
                      <span style={css("font-size: 12px; color: #475569")}>
                        {s(L1_r?.sub)}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </nav>
              <div style={css("flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 16px")}>
                {truthy(v.r0) && (
                  <>
                    <section className={"card"} aria-labelledby={"h0"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"h0"} style={css("margin: 0; font-size: 17px")}>
                        {"Decisions by payer"}
                      </h2>
                      <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                        {(v.mix || []).map((L2_m, i2) => (
                          <React.Fragment key={i2}>
                            <div style={css("display: grid; grid-template-columns: minmax(140px, 220px) 1fr 70px; gap: 10px; align-items: center; font-size: 13px")}>
                              <span>
                                {s(L2_m?.n)}
                              </span>
                              <span style={css("display: flex; height: 14px; border-radius: 4px; overflow: hidden; background: #EEF2F6")}>
                                <span style={css(L2_m?.a)}></span>
                                <span style={css(L2_m?.p)}></span>
                                <span style={css(L2_m?.i)}></span>
                                <span style={css(L2_m?.d)}></span>
                              </span>
                              <span style={css("text-align: right; font-weight: 600")}>
                                {s(L2_m?.t)}{" decided"}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                        <div style={css("display: flex; gap: 14px; flex-wrap: wrap; font-size: 12px; color: #334155")}>
                          <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                            <span style={css("width: 10px; height: 10px; background: #2E7D4F; border-radius: 2px; display: inline-block")}></span>
                            {"Approved"}
                          </span>
                          <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                            <span style={css("width: 10px; height: 10px; background: #7FB89A; border-radius: 2px; display: inline-block")}></span>
                            {"Partly approved"}
                          </span>
                          <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                            <span style={css("width: 10px; height: 10px; background: #E8912D; border-radius: 2px; display: inline-block")}></span>
                            {"More information"}
                          </span>
                          <span style={css("display: inline-flex; gap: 6px; align-items: center")}>
                            <span style={css("width: 10px; height: 10px; background: #B42318; border-radius: 2px; display: inline-block")}></span>
                            {"Denied"}
                          </span>
                        </div>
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
                                {"Approved in full"}
                              </th>
                              <th>
                                {"Units requested"}
                              </th>
                              <th>
                                {"Units approved"}
                              </th>
                              <th>
                                {"Median days"}
                              </th>
                              <th>
                                {"Longest wait"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(v.byPayer || []).map((L3_p, i3) => (
                              <React.Fragment key={i3}>
                                <tr>
                                  <td style={css("font-weight: 600")}>
                                    {s(L3_p?.n)}
                                  </td>
                                  <td>
                                    {s(L3_p?.s)}
                                  </td>
                                  <td>
                                    {s(L3_p?.d)}
                                  </td>
                                  <td>
                                    {s(L3_p?.f)}
                                  </td>
                                  <td>
                                    {s(L3_p?.ur)}
                                  </td>
                                  <td>
                                    {s(L3_p?.ua)}
                                  </td>
                                  <td>
                                    {s(L3_p?.m)}
                                  </td>
                                  <td>
                                    {s(L3_p?.l)}
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <span className={"src"} style={css("padding-bottom: 10px")}>
                        {"Source: decisions read from payer letters and portal confirmations, checked by your coordinators. Units requested and approved count every code on decided requests."}
                      </span>
                    </section>
                  </>
                )}
                {truthy(v.r1) && (
                  <>
                    <section className={"card"} aria-labelledby={"h1"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"h1"} style={css("margin: 0; font-size: 17px")}>
                        {"Reasons payers gave · 6 letters"}
                      </h2>
                      <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr)); gap: 10px")}>
                        {(v.cats || []).map((L4_c, i4) => (
                          <React.Fragment key={i4}>
                            <div style={css("padding: 12px; border-radius: 10px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                              <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 24px; font-weight: 700")}>
                                {s(L4_c?.n)}
                              </span>
                              <span style={css("font-size: 13px; font-weight: 600")}>
                                {s(L4_c?.k)}
                              </span>
                              <span style={css("font-size: 12px; color: #334155")}>
                                {s(L4_c?.d)}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <div style={css("overflow-x: auto")}>
                        <table className={"tb"}>
                          <thead>
                            <tr>
                              <th>
                                {"Letter"}
                              </th>
                              <th>
                                {"Outcome"}
                              </th>
                              <th>
                                {"Reason in the payer's words, summarized"}
                              </th>
                              <th>
                                {"Type"}
                              </th>
                              <th>
                                {"What changed"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(v.reasons || []).map((L5_r, i5) => (
                              <React.Fragment key={i5}>
                                <tr>
                                  <td style={css("white-space: nowrap")}>
                                    {s(L5_r?.w)}
                                  </td>
                                  <td>
                                    <span className={"pill"} style={css(L5_r?.os)}>
                                      {s(L5_r?.o)}
                                    </span>
                                  </td>
                                  <td>
                                    {s(L5_r?.r)}
                                  </td>
                                  <td>
                                    {s(L5_r?.t)}
                                  </td>
                                  <td style={css("color: #334155")}>
                                    {s(L5_r?.fix)}
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
                        {"Pattern: both denials named caregiver goals that could not be measured. The plan check now blocks signing until each caregiver goal has a baseline, a target and a fidelity measure."}
                      </div>
                      <span className={"src"} style={css("padding-bottom: 10px")}>
                        {"Source: structured reasons from payer letters. Reasons are shared with the Citrusbug rulebook team as counts only, under your pooled statistics choice."}
                      </span>
                    </section>
                  </>
                )}
                {truthy(v.r2) && (
                  <>
                    <section className={"card"} aria-labelledby={"h2"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"h2"} style={css("margin: 0; font-size: 17px")}>
                        {"Referral to first session"}
                      </h2>
                      <div style={css("display: flex; gap: 24px; flex-wrap: wrap")}>
                        <div style={css("display: flex; flex-direction: column")}>
                          <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 34px; font-weight: 700; color: #166534")}>
                            {"41 days"}
                          </span>
                          <span style={css("font-size: 13px; color: #334155")}>
                            {"median, 4 children who started since go-live"}
                          </span>
                        </div>
                        <div style={css("display: flex; flex-direction: column")}>
                          <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 34px; font-weight: 700; color: #475569")}>
                            {"63 days"}
                          </span>
                          <span style={css("font-size: 13px; color: #334155")}>
                            {"your estimate before the platform (entered at onboarding)"}
                          </span>
                        </div>
                      </div>
                      <h3 style={css("margin: 6px 0 0; font-size: 15px")}>
                        {"Where the days go (median)"}
                      </h3>
                      {(v.phases || []).map((L6_p, i6) => (
                        <React.Fragment key={i6}>
                          <div style={css("display: grid; grid-template-columns: minmax(160px, 260px) 1fr 64px; gap: 10px; align-items: center; font-size: 13px")}>
                            <span>
                              {s(L6_p?.n)}
                            </span>
                            <span className={"bar"}>
                              <span style={css(L6_p?.bs)}></span>
                            </span>
                            <span style={css("text-align: right; font-weight: 600")}>
                              {s(L6_p?.d)}{" days"}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      <span className={"src"}>
                        {"Source: case status history. Small numbers: 4 children so far, so read it as a direction, not a result. Documents and physician signatures take the most time."}
                      </span>
                    </section>
                  </>
                )}
                {truthy(v.r3) && (
                  <>
                    <section className={"card"} aria-labelledby={"h3"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"h3"} style={css("margin: 0; font-size: 17px")}>
                        {"Doctor and evaluator turnaround"}
                      </h2>
                      <div style={css("overflow-x: auto")}>
                        <table className={"tb"}>
                          <thead>
                            <tr>
                              <th>
                                {"Practice"}
                              </th>
                              <th>
                                {"Forms or requests sent"}
                              </th>
                              <th>
                                {"Returned"}
                              </th>
                              <th>
                                {"Median business days"}
                              </th>
                              <th>
                                {"AI calls"}
                              </th>
                              <th>
                                {"Sent to the desk"}
                              </th>
                              <th>
                                {"Fax number"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(v.docs || []).map((L7_d, i7) => (
                              <React.Fragment key={i7}>
                                <tr>
                                  <td style={css("font-weight: 600")}>
                                    {s(L7_d?.n)}
                                  </td>
                                  <td>
                                    {s(L7_d?.s)}
                                  </td>
                                  <td>
                                    {s(L7_d?.r)}
                                  </td>
                                  <td>
                                    {s(L7_d?.m)}
                                  </td>
                                  <td>
                                    {s(L7_d?.c)}
                                  </td>
                                  <td>
                                    {s(L7_d?.e)}
                                  </td>
                                  <td>
                                    <span className={"pill"} style={css(L7_d?.fs)}>
                                      {s(L7_d?.f)}
                                    </span>
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <span className={"src"} style={css("padding-bottom: 10px")}>
                        {"Source: fax receipts (fax API), AI call outcomes (Retell AI), desk logs and the shared doctor directory. Which doctor treats which child stays in your case data only."}
                      </span>
                    </section>
                  </>
                )}
                {truthy(v.r4) && (
                  <>
                    <section className={"card"} aria-labelledby={"h4"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"h4"} style={css("margin: 0; font-size: 17px")}>
                        {"Units used by payer · 97153, active approvals"}
                      </h2>
                      <div style={css("overflow-x: auto")}>
                        <table className={"tb"}>
                          <thead>
                            <tr>
                              <th>
                                {"Payer"}
                              </th>
                              <th>
                                {"Active approvals"}
                              </th>
                              <th>
                                {"Approved"}
                              </th>
                              <th>
                                {"Used to 31 Dec"}
                              </th>
                              <th>
                                {"Used"}
                              </th>
                              <th>
                                {"Off pace"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(v.use || []).map((L8_u, i8) => (
                              <React.Fragment key={i8}>
                                <tr>
                                  <td style={css("font-weight: 600")}>
                                    {s(L8_u?.n)}
                                  </td>
                                  <td>
                                    {s(L8_u?.c)}
                                  </td>
                                  <td>
                                    {s(L8_u?.a)}
                                  </td>
                                  <td>
                                    {s(L8_u?.u)}
                                  </td>
                                  <td style={css("min-width: 140px")}>
                                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                                      <span>
                                        {s(L8_u?.p)}
                                      </span>
                                      <span className={"bar"} style={css("height: 8px")}>
                                        <span style={css(L8_u?.bs)}></span>
                                      </span>
                                    </div>
                                  </td>
                                  <td>
                                    {s(L8_u?.o)}
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <span className={"src"} style={css("padding-bottom: 10px")}>
                        {"Source: authorization ledger and the CentralReach CSV import of 2 Jan 2027. 13 treatment approvals; assessment approvals are not counted here."}
                      </span>
                    </section>
                  </>
                )}
                {truthy(v.r5) && (
                  <>
                    <section className={"card"} aria-labelledby={"h5"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"h5"} style={css("margin: 0; font-size: 17px")}>
                        {"Team activity"}
                      </h2>
                      <div style={css("overflow-x: auto")}>
                        <table className={"tb"}>
                          <thead>
                            <tr>
                              <th>
                                {"Person"}
                              </th>
                              <th>
                                {"Cases worked"}
                              </th>
                              <th>
                                {"Faxes approved"}
                              </th>
                              <th>
                                {"Packets approved"}
                              </th>
                              <th>
                                {"Plans and reports signed"}
                              </th>
                              <th>
                                {"Median hours to approve"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(v.staff || []).map((L9_s, i9) => (
                              <React.Fragment key={i9}>
                                <tr>
                                  <td style={css("font-weight: 600")}>
                                    {s(L9_s?.n)}
                                  </td>
                                  <td>
                                    {s(L9_s?.c)}
                                  </td>
                                  <td>
                                    {s(L9_s?.f)}
                                  </td>
                                  <td>
                                    {s(L9_s?.p)}
                                  </td>
                                  <td>
                                    {s(L9_s?.g)}
                                  </td>
                                  <td>
                                    {s(L9_s?.h)}
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <span className={"src"} style={css("padding-bottom: 10px")}>
                        {"Source: activity log. Meant for planning workload, not for rating people."}
                      </span>
                    </section>
                  </>
                )}
              </div>
            </div>
          </main>
        </div>
      </>
    );
  }
}
