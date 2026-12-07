import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import BcbaNav from '../../components/BcbaNav.jsx';

// Payer requests
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.chip{font-size:11px;font-weight:500;color:#075985;background:#E0F2FE;border-radius:4px;padding:1px 6px;white-space:nowrap}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:38px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.letter{border:1px solid #CBD5E1;border-radius:6px;padding:14px;font-size:12px;line-height:1.6;background:#FFFFFF;display:flex;flex-direction:column;gap:4px}";

export default class BcbaPayer extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 0, n: -1 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabs = ['More information · 1', 'Denials and appeals · 1', 'Partly approved · 1'].map((l, i) => ({ label: l, on: this.state.tab === i ? 'true' : 'false', pick: () => this.setState({ tab: i }), style: pill(this.state.tab === i) }));
    const NS = ['Building a graph and table for goals 2 and 4 from the session data...', 'Adding your signature and the AI disclosure...', 'Adding the attachment to Priya’s reply packet...'];
    const buildN = () => { const go = (k) => { this.setState({ n: k }); this.t = setTimeout(() => (k + 1 < NS.length ? go(k + 1) : this.setState({ n: 99 })), 800); }; go(0); };
    const n = this.state.n;
    return { tabs, t0: this.state.tab === 0, t1: this.state.tab === 1, t2: this.state.tab === 2, buildN, nIdle: n === -1, nWorking: n >= 0 && n < 99, nStep: NS[Math.max(0, Math.min(n, NS.length - 1))], nDone: n === 99, nState: n === 99 ? 'Signed, with Priya' : 'Due to Priya 8 Jan', nPill: n === 99 ? 'background:#DCFCE7;color:#166534' : 'background:#FEF3C7;color:#92400E', g2: '75% of steps', g4: '60% of opportunities' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BcbaNav active={"payer"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Payer requests"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"When a payer asks for more, cuts hours or denies a request, the clinical answer is yours. Drafts are built from the letter's reasons and your data; you edit and sign."}
              </p>
            </header>
            <div role={"tablist"} aria-label={"Request types"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {truthy(v.t0) && (
              <>
                <section className={"card"} aria-labelledby={"ri"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <h2 id={"ri"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                        {"Nora V. · more information asked"}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Case "}
                        <span className={"mono"}>
                          {"BS-C-000434"}
                        </span>
                        {" · Superior HealthPlan · request to raise 97153 from 20 to 25 hours a week · letter 1 Jan · reply due 11 Jan (Priya needs it by 8 Jan)"}
                      </span>
                    </div>
                    <span className={"pill"} style={css(v.nPill)}>
                      {s(v.nState)}
                    </span>
                  </div>
                  <div className={"letter"}>
                    <strong>
                      {"SUPERIOR HEALTHPLAN · REQUEST FOR ADDITIONAL INFORMATION"}
                    </strong>
                    <span>
                      {"Please send caregiver training data for goals 2 and 4, including the number of sessions and fidelity."}
                    </span>
                    <span>
                      {"Fax by 11 Jan 2027 with the reference number."}
                    </span>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Caregiver goal"}
                          </th>
                          <th>
                            {"Sessions since 14 Nov"}
                          </th>
                          <th>
                            {"Fidelity at start"}
                          </th>
                          <th>
                            {"Fidelity now"}
                          </th>
                          <th>
                            {"Target"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {"2. Uses a visual schedule for the morning routine"}
                          </td>
                          <td>
                            {"7"}
                          </td>
                          <td>
                            {"20% of steps"}
                          </td>
                          <td>
                            {s(v.g2)}
                          </td>
                          <td>
                            {"90% in 3 sessions in a row"}
                          </td>
                        </tr>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {"4. Prompts a request before giving an item"}
                          </td>
                          <td>
                            {"7"}
                          </td>
                          <td>
                            {"10% of opportunities"}
                          </td>
                          <td>
                            {s(v.g4)}
                          </td>
                          <td>
                            {"80% in 3 sessions in a row"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <span className={"src"}>
                    {"From 97156 session notes and fidelity checklists in the CSV import to 31 Dec."}
                  </span>
                  {truthy(v.nIdle) && (
                    <>
                      <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                        <button type={"button"} className={"btnp"} onClick={v.buildN}>
                          {"Build the attachment and sign"}
                        </button>
                        <button type={"button"} className={"btn"}>
                          {"Add a note to the payer"}
                        </button>
                      </div>
                    </>
                  )}
                  {truthy(v.nWorking) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {s(v.nStep)}
                      </div>
                    </>
                  )}
                  {truthy(v.nDone) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Signed at 10:55 am. A 3-page attachment (a graph and table per goal, session count, fidelity checklist) is in Priya's reply packet. She faxes it with the reference number."}
                      </div>
                    </>
                  )}
                </section>
              </>
            )}
            {truthy(v.t1) && (
              <>
                <section className={"card"} aria-labelledby={"dn"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <h2 id={"dn"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                        {"Ruby A. · denied, appeal signed"}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Case "}
                        <span className={"mono"}>
                          {"BS-C-000468"}
                        </span>
                        {" · Texas Children's Health Plan · treatment request for 25 hours a week · denied 28 Dec · appeal due 27 Jan"}
                      </span>
                    </div>
                    <span className={"pill"} style={css("background: #FEF3C7; color: #92400E")}>
                      {"With Kavya for approval"}
                    </span>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Payer's reason"}
                          </th>
                          <th>
                            {"What the appeal says"}
                          </th>
                          <th>
                            {"Evidence attached"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {"Hours requested are not tied to treatment goals"}
                          </td>
                          <td>
                            {"The 25 hours are split by goal: 9 on communication, 7 on safety and behavior, 5 on play, 4 on daily living. Ruby is in school until 12 pm, so sessions run 1 to 6 pm."}
                          </td>
                          <td>
                            {"Plan v2, sections 9 and 14; school schedule"}
                          </td>
                        </tr>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {"Caregiver goals are not measurable"}
                          </td>
                          <td>
                            {"Both caregiver goals are rewritten with observable steps, a fidelity checklist and an 80% target over 3 sessions in a row, with baselines."}
                          </td>
                          <td>
                            {"Plan v2, section 11; fidelity checklist"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={"letter"}>
                    <strong>
                      {"Appeal of adverse benefit determination · drafted with AI assistance, reviewed and signed by the BCBA"}
                    </strong>
                    <span>
                      {"We ask you to reverse the 28 December 2026 decision and approve ABA treatment as requested. The plan has been revised to answer both reasons: each hour of 97153 is now linked to a goal and to Ruby's school schedule, and both caregiver goals now have observable steps, a fidelity measure, a baseline and a target."}
                    </span>
                    <span>
                      {"Signed: Jordan Lee, BCBA, LBA · 3 Jan 2027"}
                    </span>
                  </div>
                  <h3 style={css("margin: 4px 0 0; font-size: 15px")}>
                    {"Peer-to-peer"}
                  </h3>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"You asked for a slot on 29 Dec (window: 5 business days, to 4 Jan). The plan offered none, so the appeal goes in writing. The prep sheet you would have used is kept on the case."}
                  </span>
                  <span className={"src"}>
                    {"The family got a plain-language notice of their appeal and fair hearing rights on 29 Dec. Once Kavya approves, Priya faxes the appeal and its clock starts."}
                  </span>
                </section>
              </>
            )}
            {truthy(v.t2) && (
              <>
                <section className={"card"} aria-labelledby={"pa"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <h2 id={"pa"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                        {"Theo M. · partly approved"}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Case "}
                        <span className={"mono"}>
                          {"BS-C-000437"}
                        </span>
                        {" · Bayou Kids Health Plan (demo) · 97153 approved at 20 of 25 hours a week · letter 22 Dec"}
                      </span>
                    </div>
                    <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                      {"Closed: accepted 23 Dec"}
                    </span>
                  </div>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 10px")}>
                    <div style={css("display: flex; flex-direction: column; gap: 6px; padding: 12px; border-radius: 10px; border: 2px solid #0B5FA5; background: #F0F6FD")}>
                      <strong style={css("font-size: 14px")}>
                        {"Accept and schedule"}
                      </strong>
                      <span style={css("font-size: 12px; color: #334155")}>
                        {"Schedule 20 hours; keep the 5 missing hours for the renewal if data supports it."}
                      </span>
                      <span className={"pill"} style={css("background: #DCFCE7; color: #166534; align-self: flex-start")}>
                        {"Your choice"}
                      </span>
                    </div>
                    <div style={css("display: flex; flex-direction: column; gap: 6px; padding: 12px; border-radius: 10px; border: 1px solid #E1E7EF")}>
                      <strong style={css("font-size: 14px")}>
                        {"Ask for a revision"}
                      </strong>
                      <span style={css("font-size: 12px; color: #334155")}>
                        {"Send more evidence for the missing hours."}
                      </span>
                    </div>
                    <div style={css("display: flex; flex-direction: column; gap: 6px; padding: 12px; border-radius: 10px; border: 1px solid #E1E7EF")}>
                      <strong style={css("font-size: 14px")}>
                        {"Peer-to-peer, then appeal the gap"}
                      </strong>
                      <span style={css("font-size: 12px; color: #334155")}>
                        {"Argue for the 5 hours a week."}
                      </span>
                    </div>
                  </div>
                  <span className={"src"}>
                    {"Your choice set the schedule to 20 hours a week and a note for the renewal report."}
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
