import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Test a case
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class RuleTest extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, ran: true, step: -1 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', miss = 'background:#FEE2E2;color:#991B1B', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985';
    const q = (what, rule, state, note, owner) => ({ what, rule, state, note, owner, ss: state === 'Present' || state === 'Not needed' || state === 'Valid' ? ok : state === 'Missing' || state === 'Blocked' ? miss : state === 'Learned' ? info : warn });
    const lv = (level, name, found, hit) => ({ level, name, found, bg: hit ? '#F0F6FD' : '#FFFFFF' });
    const cases = [
      { child: 'Ethan C. · Texas Medicaid', plan: 'Bayou Kids Health Plan (demo payer) · STAR', req: '90-day extension · 17 Jan to 16 Apr 2027', rv: 'Texas baseline v4, ALL v3', verdict: 'Ready to build packet', vs: ok,
        path: [lv('1. Plan', 'Bayou Kids Health Plan', 'No plan rules (demo payer)', false), lv('2. Payer in state', 'Bayou Kids · Texas', 'No rules', false), lv('3. Payer family', 'None', 'Not part of a family', false), lv('4. State baseline', 'Texas Medicaid', '9 rules applied', true)],
        reqs: [q('CCP form, extension', 'TX-001', 'Present', 'Pre-filled', 'Coordinator'), q('Physician signature', 'TX-003', 'Not needed', 'Extension since 1 Apr 2025', '-'), q('Progress graph and table per goal', 'Learned', 'Learned', 'From this plan’s request UM-2026-118734; awaiting analyst approval', 'BCBA'), q('Diagnosis under 3 years old', 'TX-005', 'Present', 'Evaluation 20 Aug 2026', '-'), q('Codes valid for dates of service', 'ALL-005', 'Valid', '97153, 97155, 97156 (2027 set)', '-'), q('Hours above usual levels', 'ALL-001', 'Not needed', '20 h a week, soft limit not reached', 'BCBA')],
        channel: 'Fax to the plan’s UM line (baseline default; no portal rule for this plan)', clock: '7 calendar days, standard (ALL-002)', renew: '17 Mar 2027, 30 days before end (platform default)' },
      { child: 'Noah W. · Texas Medicaid', plan: 'Bayou Kids Health Plan (demo payer) · STAR Kids', req: 'Initial treatment · 4 Jan to 3 Apr 2027', rv: 'Texas baseline v4, ALL v3', verdict: 'Ready, with a justification', vs: warn,
        path: [lv('1. Plan', 'Bayou Kids Health Plan', 'No plan rules (demo payer)', false), lv('2. Payer in state', 'Bayou Kids · Texas', 'No rules', false), lv('3. Payer family', 'None', 'Not part of a family', false), lv('4. State baseline', 'Texas Medicaid', '9 rules applied', true)],
        reqs: [q('CCP form, initial treatment', 'TX-001', 'Present', 'Signed 10 Dec 2026', '-'), q('Physician signature, covers 180 days', 'TX-002', 'Present', 'Dr. Lisa Nguyen', '-'), q('Baseline for every goal', 'Plan check', 'Present', '11 of 11 after revision', 'BCBA'), q('Hours above usual levels', 'ALL-001', 'Needed', '30 h a week: soft limit, add justification', 'BCBA'), q('Codes valid for dates of service', 'ALL-005', 'Valid', '2027 set', '-')],
        channel: 'Fax (baseline default)', clock: '7 calendar days, standard (ALL-002)', renew: '4 Mar 2027' },
      { child: 'Liam O. · Commercial', plan: 'Example Blue PPO (demo payer) · fully insured', req: 'Assessment · 4 Jan to 2 Feb 2027', rv: 'ALL v3 only', verdict: 'Blocked: payer rules Unknown', vs: miss,
        path: [lv('1. Plan', 'Example Blue PPO', 'No rules', false), lv('2. Payer in state', 'Example Blue · Texas', 'No rules', false), lv('3. Payer family', 'None', 'Not part of a family', false), lv('4. State baseline', 'Not Medicaid', 'Baseline does not apply', false)],
        reqs: [q('Authorization required?', 'IsAuthRequired', 'Present', 'Required, from Availity IsAuthRequired (mock)', '-'), q('Payer form and channel', 'none', 'Blocked', 'Unknown: payer verification task created', 'Rulebook analyst'), q('Physician referral', 'none', 'Present', 'Dr. Aisha Rahman, 24 Nov 2026', '-'), q('Full evaluation report', 'Plan check', 'Missing', 'Pages 1 to 2 of 11', 'Parent')],
        channel: 'Availity 278 (sandbox) once the payer rule confirms it', clock: 'Plan’s own turnaround (not covered by CMS-0057-F)', renew: 'Not yet' },
      { child: 'Mia T. · Florida Medicaid', plan: 'Sunshine Health · SMMC', req: 'Initial treatment · 11 Jan to 10 Jul 2027', rv: 'Florida starter v1, ALL v3', verdict: 'Blocked: 1 missing, 1 rule in review', vs: miss,
        path: [lv('1. Plan', 'Sunshine Health · Medicaid', '8 rules applied', true), lv('2. Payer in state', 'Sunshine · Florida', 'Same as plan', false), lv('3. Payer family', 'Centene', '0 shared rules yet', false), lv('4. State baseline', 'Florida Medicaid', '3 rules applied', true)],
        reqs: [q('Vineland-3 and BASC-3 PRQ reports', 'FL-008', 'Present', 'Uploaded 14 Nov 2026', '-'), q('PCP acknowledgement form', 'FL-005', 'Missing', 'Required for new requests since 1 Aug 2026', 'PCP office'), q('Plan signed by parent', 'FL-008', 'Present', 'E-signed 15 Nov 2026', '-'), q('Comprehensive diagnostic evaluation', 'FL-003', 'Present', '', '-'), q('Submission channel', 'FL-004', 'Blocked', 'In review after source change', 'Rulebook analyst'), q('Hours above usual levels', 'FL-002', 'Not needed', '25 h a week, under 40', '-')],
        channel: 'Waiting: FL-004 in review', clock: '5 calendar days (FL-007)', renew: '10 Jun 2027' }
    ];
    const s = cases[this.state.sel];
    const steps = ['Resolving payer: plan, payer in state, payer family, state baseline...', 'Applying payer rulebook for the request type and dates of service...', 'Checking the 2027 code set and fee-schedule flags...', 'Asking Availity IsAuthRequired (mock) where the payer allows it...'];
    const run = () => { this.setState({ ran: false, step: 0 }); const go = (k) => { this.t = setTimeout(() => (k + 1 < steps.length ? (this.setState({ step: k + 1 }), go(k + 1)) : this.setState({ ran: true, step: -1 })), 650); }; go(0); };
    const list = cases.map((c, k) => ({ ...c, pick: () => this.setState({ sel: k, ran: false, step: -1 }), style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;padding:12px;border-radius:10px;font:inherit;cursor:pointer;text-align:left;' + (k === this.state.sel ? 'border:1px solid #0B5FA5;background:#F0F6FD' : 'border:1px solid #E1E7EF;background:#FFFFFF') }));
    return { cases: list, c: s, run, running: this.state.step >= 0, stepLabel: steps[Math.max(this.state.step, 0)], ran: this.state.ran };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"test"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Test a case"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Run a sample case through the rulebook to see which rules apply, why, and what the product would ask for. Uses fictional cases only."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"pk"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"pk"} style={css("margin: 0; font-size: 16px")}>
                {"Sample case"}
              </h2>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 10px")}>
                {(v.cases || []).map((L1_c, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} onClick={L1_c?.pick} style={css(L1_c?.style)}>
                      <span style={css("font-weight: 700; font-size: 14px")}>
                        {s(L1_c?.child)}
                      </span>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {s(L1_c?.plan)}
                      </span>
                      <span style={css("font-size: 12px; color: #334155")}>
                        {s(L1_c?.req)}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div style={css("display: flex; gap: 10px; align-items: center; flex-wrap: wrap")}>
                <button type={"button"} className={"btnp"} onClick={v.run}>
                  {"Run rules"}
                </button>
                <span className={"src"}>
                  {"Rulebook version in force for the dates of service: "}{s(v.c?.rv)}
                </span>
              </div>
              {truthy(v.running) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {s(v.stepLabel)}
                  </div>
                </>
              )}
            </section>
            {truthy(v.ran) && (
              <>
                <section className={"card"} aria-labelledby={"rs"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 16px")}>
                  <div style={css("display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center")}>
                    <h2 id={"rs"} style={css("margin: 0; font-size: 18px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                      {"Result: "}{s(v.c?.child)}
                    </h2>
                    <span className={"pill"} style={css(v.c?.vs)}>
                      {s(v.c?.verdict)}
                    </span>
                  </div>
                  <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                    <h3 style={css("margin: 0; font-size: 14px")}>
                      {"How the rules were found"}
                    </h3>
                    <div style={css("display: flex; flex-wrap: wrap; gap: 8px; align-items: stretch")}>
                      {(v.c?.path || []).map((L2_p, i2) => (
                        <React.Fragment key={i2}>
                          <div style={css(`flex: 1 1 200px; padding: 10px; border-radius: 8px; border: 1px solid #E1E7EF; display: flex; flex-direction: column; gap: 4px; background: ${s(L2_p?.bg)}`)}>
                            <span style={css("font-size: 12px; font-weight: 600; color: #475569")}>
                              {s(L2_p?.level)}
                            </span>
                            <span style={css("font-size: 13px; font-weight: 600")}>
                              {s(L2_p?.name)}
                            </span>
                            <span style={css("font-size: 12px; color: #334155")}>
                              {s(L2_p?.found)}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <span className={"src"}>
                      {"The most specific Verified rule wins: plan, then payer in this state, then payer family, then the state Medicaid baseline."}
                    </span>
                  </div>
                  <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                    <h3 style={css("margin: 0; font-size: 14px")}>
                      {"What the completeness check would ask for"}
                    </h3>
                    <div style={css("overflow-x: auto")}>
                      <table className={"tb"}>
                        <thead>
                          <tr>
                            <th>
                              {"Requirement"}
                            </th>
                            <th>
                              {"Rule"}
                            </th>
                            <th>
                              {"In this case"}
                            </th>
                            <th>
                              {"Owner if missing"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {(v.c?.reqs || []).map((L3_r, i3) => (
                            <React.Fragment key={i3}>
                              <tr>
                                <td style={css("font-weight: 600")}>
                                  {s(L3_r?.what)}
                                </td>
                                <td style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                                  {s(L3_r?.rule)}
                                </td>
                                <td>
                                  <span className={"pill"} style={css(L3_r?.ss)}>
                                    {s(L3_r?.state)}
                                  </span>
                                  {" "}
                                  <span style={css("color: #334155")}>
                                    {s(L3_r?.note)}
                                  </span>
                                </td>
                                <td>
                                  {s(L3_r?.owner)}
                                </td>
                              </tr>
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 10px; font-size: 13px")}>
                    <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"Channel the router picks"}
                      </span>
                      <span>
                        {s(v.c?.channel)}
                      </span>
                    </div>
                    <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"Decision clock"}
                      </span>
                      <span>
                        {s(v.c?.clock)}
                      </span>
                    </div>
                    <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"Next renewal starts"}
                      </span>
                      <span>
                        {s(v.c?.renew)}
                      </span>
                    </div>
                  </div>
                </section>
              </>
            )}
          </main>
        </div>
      </>
    );
  }
}
