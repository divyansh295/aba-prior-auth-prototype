import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Rulebook
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mx td{text-align:center;padding:8px 6px}";

export default class Rulebook extends DCLogic {
  constructor(props) { super(props); this.state = { wave: 'tx', status: 'all' }; }
  renderVals() {
    const S = { V: ['Verified', 'background:#DCFCE7;color:#166534'], F: ['Found in source', 'background:#E0F2FE;color:#075985'], R: ['Needs review', 'background:#FEF3C7;color:#92400E'], U: ['Unknown', 'background:#FEE2E2;color:#991B1B'] };
    const fields = ['Channel', 'Form', 'Signature', 'Documents', 'Auth length', 'Hour limits', 'Decision time', 'Appeals'];
    const mrow = (name, lob, codes) => { const cells = codes.split('').map((c, i) => ({ code: c, style: S[c][1], title: fields[i] + ': ' + S[c][0] })); const n = codes.split('').filter((c) => c === 'V' || c === 'F').length; return { name, lob, cells, pct: Math.round((n / 8) * 100) + '%' }; };
    const matrix = [
      mrow('Community Health Choice', 'Medicaid', 'VVVVFFRF'), mrow('Texas Children’s Health Plan', 'Medicaid', 'UVVFFFFF'), mrow('Superior HealthPlan', 'Medicaid', 'RRVFFFFF'), mrow('UHC Community Plan of Texas', 'Medicaid', 'UVVFFFFF'),
      mrow('BCBS of Texas', 'Medicaid', 'VVVVRFFF'), mrow('BCBS of Texas', 'Commercial', 'FFFFFFUF'), mrow('UnitedHealthcare / Optum', 'Commercial', 'FFFFFUFF'), mrow('Aetna', 'Commercial', 'FFUFUUUF')
    ];
    const r = (id, w, payer, req, rule, val, st, checked, srcName) => ({ id, w, payer, req, rule, val, status: S[st][0], style: S[st][1], checked, srcName });
    const all = [
      r('TX-001', 'tx', 'All Texas Medicaid plans', 'Evaluation, treatment', 'Request form', 'CCP Prior Authorization Request Form (TMHP F00012)', 'V', 'Two-person check · 14 Dec', 'TCHP ABA page'),
      r('TX-002', 'tx', 'All Texas Medicaid plans', 'Initial treatment', 'Physician signature', 'Required; covers the full 180 days', 'V', 'Two-person check · 14 Dec', 'TCHP alert, Apr 2025'),
      r('TX-003', 'tx', 'All Texas Medicaid plans', '90-day extension', 'Physician signature', 'Not required for dates of service from 1 Apr 2025', 'V', 'Two-person check · 14 Dec', 'TCHP alert, Apr 2025'),
      r('TX-004', 'tx', 'All Texas Medicaid plans', 'Evaluation; 180-day recert', 'Physician signature', 'Not confirmed. Blocks 3 packets', 'U', 'Call task open', 'TMPPM 2.3.11'),
      r('TX-005', 'tx', 'All Texas Medicaid plans', 'Over 3 years from diagnosis', 'Diagnosis age', 'Severity re-assessment needed', 'F', 'AI draft · 12 Dec', 'TCHP guideline 2025'),
      r('TX-007', 'tx', 'Community Health Choice', 'All ABA', 'Submission channel', 'Fax 713-576-0931 with CCP form', 'V', 'Call ref CHC-55120 · 15 Dec', 'CHC quick reference 2022'),
      r('TX-008', 'tx', 'Community Health Choice', 'All ABA', 'Decision time', '3 business days (2022 source)', 'R', 'In review queue', 'CHC quick reference 2022'),
      r('TX-011', 'tx', 'BCBS of Texas · Medicaid', 'Initial, continued', 'Form and channel', 'Initial/Continued Treatment Plan Template; fax 1-888-530-9809', 'V', 'Two-person check · 16 Dec', 'BCBSTX form 03/2024'),
      r('TX-014', 'tx', 'BCBS of Texas · Medicaid', '180-day extension', 'Re-evaluation timing', 'Within 60 days of the request (2022 source)', 'R', 'In review queue', 'BCBSTX news 2022'),
      r('TX-015', 'tx', 'Superior HealthPlan', 'Evaluation, treatment', 'Required templates', 'Initial Evaluation Template; Initial/Continued Treatment Plan', 'R', 'In review queue', 'Superior orientation 2021'),
      r('TX-017', 'tx', 'Texas Children’s Health Plan', 'All ABA', 'Submission channel', 'Not confirmed', 'U', 'Call task open', 'TCHP ABA page'),
      r('TX-018', 'tx', 'UHC Community Plan of Texas', 'All ABA', 'Submission channel', 'Not confirmed', 'U', 'Call task open', 'Optum TX criteria'),
      r('FL-004', 'fl', 'Sunshine Health', 'All BA', 'Submission channel', 'Portal or Availity; fax 1-844-208-9113', 'R', 'Source changed 2 Jan', 'Sunshine BA guide'),
      r('FL-005', 'fl', 'Sunshine Health', 'New requests', 'PCP acknowledgement form', 'Required from 1 Aug 2026', 'F', 'AI draft · 18 Dec', 'Sunshine BA guide'),
      r('FL-006', 'fl', 'Sunshine Health', 'All BA', 'Authorization length', 'Up to 6 months', 'R', 'Source changed 2 Jan', 'Sunshine BA guide'),
      r('FL-012', 'fl', 'UHC Community Plan of Florida', 'All BA', 'Submission channel', 'Provider Express portal only', 'F', 'AI draft · 18 Dec', 'Optum FL quick reference'),
      r('CA-002', 'ca', 'Anthem Blue Cross · Medi-Cal', 'All ABA', 'Channel and form', 'Availity preferred; ASD treatment plan request form', 'F', 'AI draft · 19 Dec', 'Anthem CA form'),
      r('CA-005', 'ca', 'Health Net · Medi-Cal', 'Initial treatment', 'Assessment age', 'No more than 2 months before start', 'F', 'AI draft · 19 Dec', 'Health Net CA.CP.BH.104'),
      r('ALL-001', 'all', 'All Medicaid (EPSDT)', 'All', 'Hour limits', 'Soft limits only; never block, ask for justification', 'V', 'Two-person check · 11 Dec', 'MACPAC EPSDT'),
      r('ALL-002', 'all', 'Payers under CMS-0057-F', 'All', 'Decision deadline', '72 hours urgent, 7 calendar days standard', 'V', 'Two-person check · 11 Dec', 'CMS FAQ'),
      r('ALL-005', 'all', 'All payers', 'All', 'Code set', '2027 codes from 1 Jan 2027; 0362T and 0373T deleted', 'V', 'Two-person check · 11 Dec', 'AMA CPT 2027')
    ];
    const defs = [['tx', 'Texas · wave 1'], ['fl', 'Florida · wave 2'], ['ca', 'California · wave 3'], ['all', 'All-state baseline']];
    const names = { tx: 'Texas', fl: 'Florida', ca: 'California', all: 'all-state baseline' };
    const stats = { tx: [['Rule sets', '8', 'Wave 1 payers'], ['Rules', '96', '64 critical fields'], ['Verified or found', '81%', 'All fields'], ['In review', '4', 'Plus 2 Florida re-checks'], ['Unknown', '8', 'Call tasks open']], fl: [['Rule sets', '6', 'Starts Jul 2027'], ['Starter rules', '15', 'From 03 starter data'], ['Re-verify', '2', 'Source changed 2 Jan'], ['Unknown', '3', 'Not researched yet'], ['Critical verified', '0%', 'Not started']], ca: [['Rule sets', '6', 'Starts Sep 2027'], ['Starter rules', '7', 'From 03 starter data'], ['Re-verify', '0', ''], ['Unknown', '1', 'Commercial plans'], ['Critical verified', '0%', 'Not started']], all: [['Baseline rules', '6', 'Apply to every state'], ['Verified', '6', ''], ['Next review', '1 Mar 2027', 'CMS and AMA updates'], ['Stale', '0', 'Older than 180 days'], ['Code set', '2027', 'In force']] };
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.wave === k ? 'true' : 'false', pick: () => this.setState({ wave: k }), style: this.state.wave === k ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer' }));
    const rules = all.filter((x) => x.w === this.state.wave && (this.state.status === 'all' || x.status === this.state.status));
    return { tabs, matrix, rules, empty: rules.length === 0, showMatrix: this.state.wave === 'tx', waveName: names[this.state.wave], stats: stats[this.state.wave].map(([k, v, n]) => ({ k, v, n })), pickStatus: (e) => this.setState({ status: e.target.value }) };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"rulebook"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Rulebook"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Policy rules by state, payer, plan, request type and code, each with its source and status. A child's own benefits never live here."}
                </p>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btn"}>
                  {"Import starter CSV"}
                </button>
                <A href={"RuleReview.dc.html"} className={"btnp"} style={css("display: inline-flex; align-items: center; text-decoration: none")}>
                  {"Review queue (6)"}
                </A>
              </div>
            </header>
            <div role={"tablist"} aria-label={"Wave"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section aria-label={"Rulebook numbers"} style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 12px")}>
              {(v.stats || []).map((L2_s, i2) => (
                <React.Fragment key={i2}>
                  <div className={"card"} style={css("padding: 14px; display: flex; flex-direction: column; gap: 4px")}>
                    <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                      {s(L2_s?.k)}
                    </span>
                    <span style={css("font-size: 24px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                      {s(L2_s?.v)}
                    </span>
                    <span className={"src"}>
                      {s(L2_s?.n)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </section>
            {truthy(v.showMatrix) && (
              <>
                <section className={"card"} aria-labelledby={"mx"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center")}>
                    <h2 id={"mx"} style={css("margin: 0; font-size: 17px")}>
                      {"Critical fields by payer · Texas wave 1"}
                    </h2>
                    <div style={css("display: flex; gap: 8px; flex-wrap: wrap; font-size: 12px")}>
                      <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                        {"V Verified"}
                      </span>
                      <span className={"pill"} style={css("background: #E0F2FE; color: #075985")}>
                        {"F Found in source"}
                      </span>
                      <span className={"pill"} style={css("background: #FEF3C7; color: #92400E")}>
                        {"R Needs review"}
                      </span>
                      <span className={"pill"} style={css("background: #FEE2E2; color: #991B1B")}>
                        {"U Unknown"}
                      </span>
                    </div>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb mx"}>
                      <thead>
                        <tr>
                          <th style={css("text-align: left")}>
                            {"Payer"}
                          </th>
                          <th>
                            {"Channel"}
                          </th>
                          <th>
                            {"Form"}
                          </th>
                          <th>
                            {"Signature"}
                          </th>
                          <th>
                            {"Documents"}
                          </th>
                          <th>
                            {"Auth length"}
                          </th>
                          <th>
                            {"Hour limits"}
                          </th>
                          <th>
                            {"Decision time"}
                          </th>
                          <th>
                            {"Appeals"}
                          </th>
                          <th>
                            {"Done"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.matrix || []).map((L3_m, i3) => (
                          <React.Fragment key={i3}>
                            <tr>
                              <td style={css("text-align: left; font-weight: 600")}>
                                {s(L3_m?.name)}{" "}
                                <span className={"src"}>
                                  {s(L3_m?.lob)}
                                </span>
                              </td>
                              {(L3_m?.cells || []).map((L4_c, i4) => (
                                <React.Fragment key={i4}>
                                  <td>
                                    <span className={"pill"} style={css(L4_c?.style)} title={L4_c?.title}>
                                      {s(L4_c?.code)}
                                    </span>
                                  </td>
                                </React.Fragment>
                              ))}
                              <td style={css("font-weight: 700")}>
                                {s(L3_m?.pct)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <span className={"src"}>
                    {"Wave goes live only when every critical field (channel, form, signature, documents) is Verified. Unknown cells already have a payer call task."}
                  </span>
                </section>
              </>
            )}
            <section className={"card"} aria-labelledby={"rl"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center")}>
                <h2 id={"rl"} style={css("margin: 0; font-size: 17px")}>
                  {"Rules · "}{s(v.waveName)}
                </h2>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>
                  <label htmlFor={"st"} style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                    {"Status"}
                  </label>
                  <select id={"st"} onChange={v.pickStatus} style={css("height: 36px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 0 8px; font: inherit; font-size: 13px")}>
                    <option value={"all"}>
                      {"All"}
                    </option>
                    <option value={"Verified"}>
                      {"Verified"}
                    </option>
                    <option value={"Found in source"}>
                      {"Found in source"}
                    </option>
                    <option value={"Needs review"}>
                      {"Needs review"}
                    </option>
                    <option value={"Unknown"}>
                      {"Unknown"}
                    </option>
                  </select>
                </div>
              </div>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"ID"}
                      </th>
                      <th>
                        {"Payer · line"}
                      </th>
                      <th>
                        {"Request type"}
                      </th>
                      <th>
                        {"Rule"}
                      </th>
                      <th>
                        {"Value"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                      <th>
                        {"Checked"}
                      </th>
                      <th>
                        {"Source"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.rules || []).map((L5_r, i5) => (
                      <React.Fragment key={i5}>
                        <tr>
                          <td style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px; white-space: nowrap")}>
                            {s(L5_r?.id)}
                          </td>
                          <td style={css("font-weight: 600")}>
                            {s(L5_r?.payer)}
                          </td>
                          <td>
                            {s(L5_r?.req)}
                          </td>
                          <td>
                            {s(L5_r?.rule)}
                          </td>
                          <td style={css("max-width: 320px; color: #334155")}>
                            {s(L5_r?.val)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L5_r?.style)}>
                              {s(L5_r?.status)}
                            </span>
                          </td>
                          <td style={css("white-space: nowrap; color: #334155")}>
                            {s(L5_r?.checked)}
                          </td>
                          <td>
                            <A href={"Sources.dc.html"} style={css("font-size: 12px")}>
                              {s(L5_r?.srcName)}
                            </A>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              {truthy(v.empty) && (
                <>
                  <p style={css("margin: 0 0 10px; font-size: 13px; color: #334155")}>
                    {"No rules with this status in this wave."}
                  </p>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"fl"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"fl"} style={css("margin: 0; font-size: 17px")}>
                {"Flags from clinics"}
              </h2>
              <div style={css("display: flex; flex-direction: column; gap: 8px; font-size: 13px")}>
                <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: baseline; padding: 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                  <span style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                    {"TX-007"}
                  </span>
                  <span style={css("flex: 1; min-width: 240px")}>
                    {"Community Health Choice now also accepts ABA requests through its provider portal, per the plan's provider relations rep."}
                  </span>
                  <span className={"src"}>
                    {"Flagged by Priya S., Bright Steps ABA, 3 Jan 2027"}
                  </span>
                  <A href={"RuleReview.dc.html"} style={css("font-weight: 600")}>
                    {"Triage"}
                  </A>
                </div>
                <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: baseline; padding: 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                  <span style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                    {"TX-011"}
                  </span>
                  <span style={css("flex: 1; min-width: 240px")}>
                    {"BCBSTX returned a request saying the 2024 template was replaced in November 2026."}
                  </span>
                  <span className={"src"}>
                    {"Flagged by Jordan L., Bright Steps ABA, 30 Dec 2026"}
                  </span>
                  <A href={"Forms.dc.html"} style={css("font-weight: 600")}>
                    {"Check form"}
                  </A>
                </div>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
