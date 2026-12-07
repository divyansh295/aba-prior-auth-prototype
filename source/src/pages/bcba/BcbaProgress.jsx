import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import BcbaNav from '../../components/BcbaNav.jsx';

// Progress reports
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.chip{font-size:11px;font-weight:500;color:#075985;background:#E0F2FE;border-radius:4px;padding:1px 6px;white-space:nowrap}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:38px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.graphs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px,100%),1fr));gap:12px}";

export default class BcbaProgress extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, signed: [], step: -1, imp: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#DBEAFE;color:#1E40AF', neutral = 'background:#EEF2F6;color:#334155';
    const graph = (name, vals, target, lowerIsBetter, unit, status) => {
      const max = Math.max(target, ...vals) * 1.1 || 1;
      const xs = (i) => Math.round(8 + (i * 244) / Math.max(vals.length - 1, 1));
      const ys = (v) => Math.round(88 - (v / max) * 80);
      const dots = vals.map((v, i) => ({ x: xs(i), y: ys(v) }));
      return { name, status, ss: status === 'Met' ? ok : status === 'Progressing' ? info : warn, pts: dots.map((d) => d.x + ',' + d.y).join(' '), dots, ty: ys(target), base: vals[0] + unit, now: vals[vals.length - 1] + unit, target: target + unit, aria: name + ': from ' + vals[0] + unit + ' to ' + vals[vals.length - 1] + unit + ', target ' + target + unit };
    };
    const P = (t, src, ai) => ({ t, src, style: ai ? 'padding:10px 12px;border-left:3px solid #A78BFA;background:#FAF8FF;border-radius:0 8px 8px 0' : 'padding:10px 12px;border-left:3px solid #CBD5E1;border-radius:0 8px 8px 0' });
    const reports = [
      { label: 'Harper J. · to sign', child: 'Harper J.', code: 'BS-C-000488', payer: 'Superior HealthPlan', num: 'SHP-2026-55821', ends: '27 Jan', dataNote: 'session data to 31 Dec (import of 2 Jan)', state: 'Drafted, to sign', ss: info, needsData: false, hasDraft: true,
        goals: [graph('1. Follows 2-step instructions', [30, 40, 48, 55, 62, 70, 76, 82, 85], 80, false, '%', 'Met'), graph('2. Waits for a turn', [20, 30, 38, 50, 58, 66, 75, 85, 95], 120, false, ' s', 'Progressing'), graph('3. Uses 3-word requests', [2, 3, 4, 5, 6, 7, 8, 10, 11], 15, false, '/h', 'Progressing'), graph('4. Hits peers (per day)', [5, 4, 4, 3, 3, 2, 2, 1, 1], 0, true, '', 'Progressing'), graph('5. Dresses with one prompt', [25, 35, 42, 50, 58, 66, 72, 78, 80], 80, false, '%', 'Met'), graph('6. Caregiver uses first-then card', [10, 15, 25, 35, 40, 48, 55, 60, 65], 90, false, '%', 'Progressing')],
        paras: [P('Harper met 2 of 6 goals in this approval (following 2-step instructions and dressing with one prompt) and is progressing on the other 4. Hitting peers fell from 5 a day to 1. Caregiver fidelity on the first-then card rose from 10% to 65% of steps.', ['Session data to 31 Dec', 'Signed plan, Oct 2026'], true), P('Sessions ran above plan in December (about 112 units a week against 100) because school was out and the family asked for extra morning sessions. Superior approved 520 more units on 2 Jan to cover this. For the next 90 days we ask for 25 hours a week again, with the 2 met goals replaced by new targets in turn-taking with peers and toileting at school.', ['Units ledger', 'Approval letter, 2 Jan', 'Parent request, 14 Dec'], true)],
        signedText: 'Signed at 10:47 am. Priya builds the renewal packet; it must reach Superior by 14 Jan.', note: '' },
      { label: 'Elijah W. · data needed', child: 'Elijah W.', code: 'BS-C-000452', payer: 'UnitedHealthcare / Optum', num: 'A26-118842', ends: '1 Feb', dataNote: 'goal data only to 15 Dec', state: 'Waiting for data', ss: warn, needsData: true, hasDraft: false,
        goals: [graph('1. Asks for help with words', [3, 5, 6, 8, 9, 11, 12], 15, false, '/h', 'Progressing'), graph('2. Tolerates "no" without crying', [20, 30, 40, 45, 55, 60, 64], 80, false, '%', 'Progressing'), graph('3. Answers "wh" questions', [10, 15, 25, 35, 45, 50, 55], 80, false, '%', 'Slower than planned')],
        paras: [], signedText: '', note: 'The draft is made once the data is in. The request goes through the desk in the UHC portal by 20 Jan.' },
      { label: 'Lucas D. · from 9 Jan', child: 'Lucas D.', code: 'BS-C-000431', payer: 'Bayou Kids Health Plan (demo)', num: 'PA-2026-000655', ends: '8 Feb', dataNote: 'session data to 31 Dec', state: 'Draft on 9 Jan', ss: neutral, needsData: false, hasDraft: false,
        goals: [graph('1. Requests a break with a card', [1, 2, 4, 5, 7, 8, 9, 10], 12, false, '/day', 'Progressing'), graph('2. Elopement from the table', [6, 5, 5, 4, 3, 3, 2, 2], 0, true, '/day', 'Progressing')],
        paras: [], signedText: '', note: 'The renewal starts on 9 Jan, when the draft is made automatically. Bayou Kids asks for a graph per goal on extensions, so every goal gets one.' },
      { label: 'Ethan C. · sent', child: 'Ethan C.', code: 'BS-C-000457', payer: 'Bayou Kids Health Plan (demo)', num: 'PA-2026-000612', ends: '16 Jan', dataNote: 'session data to 18 Dec', state: 'Signed 30 Dec', ss: ok, needsData: false, hasDraft: true,
        goals: [graph('3. Asks for items with words', [5, 6, 7, 8, 9, 9, 11, 12, 14, 14], 30, false, '/h', 'Slower than planned'), graph('5. Asks to use the toilet', [20, 20, 25, 25, 30, 30, 35, 40, 45, 45], 80, false, '%', 'Slower than planned')],
        paras: [P('Signed version v2 answers the plan’s request UM-2026-118734: a graph and table for each of the 7 goals, caregiver data for goal 6, and the reason for 15 to 20 hours a week. Priya faxes it today.', ['Request for more information, 21 Dec'], false)], signedText: '', note: '' }
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabs = reports.map((r, i) => ({ label: r.label, on: this.state.sel === i ? 'true' : 'false', pick: () => this.setState({ sel: i, step: -1 }), style: pill(this.state.sel === i) }));
    const r0 = reports[this.state.sel];
    const isSigned = this.state.signed.indexOf(this.state.sel) >= 0;
    const r = { ...r0, state: isSigned ? 'Signed' : r0.state, ss: isSigned ? ok : r0.ss };
    const SS = ['Checking every goal has a graph and a data table...', 'Adding your signature and the AI disclosure...', 'Sending the signed report to Priya’s renewal packet...'];
    const sign = () => { const go = (k) => { this.setState({ step: k }); this.t = setTimeout(() => (k + 1 < SS.length ? go(k + 1) : this.setState({ step: 99, signed: this.state.signed.concat([this.state.sel]) })), 800); }; go(0); };
    const IS = ['Reading the CSV: 1,860 rows...', 'Matching goals to Elijah’s signed plan...', 'Rebuilding graphs and drafting the summary...'];
    const importData = () => { const go = (k) => { this.setState({ imp: k + 1 }); this.t = setTimeout(() => (k + 1 < IS.length ? go(k + 1) : this.setState({ imp: 99 })), 800); }; go(0); };
    const st = this.state.step;
    return { tabs, r, sign, canSign: this.state.sel === 0 && !isSigned && st === -1, signing: st >= 0 && st < 99, signStep: SS[Math.max(0, Math.min(st, SS.length - 1))], signedNow: this.state.sel === 0 && isSigned, importData, importing: this.state.imp > 0 && this.state.imp < 99, importStep: IS[Math.max(0, Math.min(this.state.imp - 1, IS.length - 1))], imported: this.state.imp === 99 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BcbaNav active={"progress"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Progress reports"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Renewal reports built from session data: a graph and table per goal, a drafted summary and the reason for the hours asked. You edit and sign; the coordinator sends."}
              </p>
            </header>
            <div role={"tablist"} aria-label={"Reports"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} aria-labelledby={"rp"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"rp"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.r?.child)}{" · renewal progress report"}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"Case "}
                    <span className={"mono"}>
                      {s(v.r?.code)}
                    </span>
                    {" · "}{s(v.r?.payer)}{" · approval "}
                    <span className={"mono"}>
                      {s(v.r?.num)}
                    </span>
                    {" ends "}{s(v.r?.ends)}{" · "}{s(v.r?.dataNote)}
                  </span>
                </div>
                <span className={"pill"} style={css(v.r?.ss)}>
                  {s(v.r?.state)}
                </span>
              </div>
              {truthy(v.r?.needsData) && (
                <>
                  <div style={css("padding: 12px; border-radius: 10px; border: 1px dashed #94A3B8; background: #F8FAFC; display: flex; flex-direction: column; gap: 8px")}>
                    <span style={css("font-size: 14px; font-weight: 600")}>
                      {"Goal data stops at 15 Dec in the platform."}
                    </span>
                    <span style={css("font-size: 13px; color: #334155")}>
                      {"Export Elijah's goal data from CentralReach (goal, date, value) and upload it here. The graphs and the draft are rebuilt from it."}
                    </span>
                    <div>
                      <button type={"button"} className={"btnp"} onClick={v.importData}>
                        {"Upload goal data CSV"}
                      </button>
                    </div>
                    {truthy(v.importing) && (
                      <>
                        <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                          {s(v.importStep)}
                        </div>
                      </>
                    )}
                    {truthy(v.imported) && (
                      <>
                        <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                          {"Imported 1,860 rows to 31 Dec. 8 goals updated; the drafted report is ready for you. (Prototype: the graphs below show the data up to 15 Dec.)"}
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
              <div className={"graphs"}>
                {(v.r?.goals || []).map((L2_g, i2) => (
                  <React.Fragment key={i2}>
                    <div style={css("border: 1px solid #E1E7EF; border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 6px")}>
                      <div style={css("display: flex; justify-content: space-between; gap: 8px; align-items: flex-start")}>
                        <strong style={css("font-size: 13px")}>
                          {s(L2_g?.name)}
                        </strong>
                        <span className={"pill"} style={css(L2_g?.ss)}>
                          {s(L2_g?.status)}
                        </span>
                      </div>
                      <svg viewBox={"0 0 260 96"} role={"img"} aria-label={L2_g?.aria} style={css("width: 100%; height: 96px")}>
                        <line x1={"0"} x2={"260"} y1={L2_g?.ty} y2={L2_g?.ty} stroke={"#16A34A"} strokeWidth={"1.5"} strokeDasharray={"4 4"}></line>
                        <polyline points={L2_g?.pts} fill={"none"} stroke={"#2F7BD9"} strokeWidth={"2.5"} strokeLinejoin={"round"} strokeLinecap={"round"}></polyline>
                        {(L2_g?.dots || []).map((L3_d, i3) => (
                          <React.Fragment key={i3}>
                            <circle cx={L3_d?.x} cy={L3_d?.y} r={"3"} fill={"#2F7BD9"}></circle>
                          </React.Fragment>
                        ))}
                      </svg>
                      <span style={css("font-size: 12px; color: #334155")}>
                        {"Baseline "}{s(L2_g?.base)}{" · now "}{s(L2_g?.now)}{" · target "}{s(L2_g?.target)}{" "}
                        <span style={css("color: #166534")}>
                          {"(dashed line)"}
                        </span>
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <span className={"src"}>
                {"One point per week from imported session data. A data table for each goal goes with the report as an attachment."}
              </span>
              {truthy(v.r?.hasDraft) && (
                <>
                  <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                    <h3 style={css("margin: 4px 0 0; font-size: 15px")}>
                      {"Summary and hours"}
                    </h3>
                    {(v.r?.paras || []).map((L4_p, i4) => (
                      <React.Fragment key={i4}>
                        <div style={css(L4_p?.style)}>
                          <p style={css("margin: 0; font-size: 14px; line-height: 1.6")}>
                            {s(L4_p?.t)}
                          </p>
                          <div style={css("display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px")}>
                            {(L4_p?.src || []).map((L5_c, i5) => (
                              <React.Fragment key={i5}>
                                <span className={"chip"}>
                                  {s(L5_c)}
                                </span>
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </>
              )}
              {truthy(v.canSign) && (
                <>
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btnp"} onClick={v.sign}>
                      {"Accept and sign the report"}
                    </button>
                    <button type={"button"} className={"btn"}>
                      {"Edit the summary"}
                    </button>
                    <button type={"button"} className={"btn"}>
                      {"Redraft the summary"}
                    </button>
                  </div>
                </>
              )}
              {truthy(v.signing) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {s(v.signStep)}
                  </div>
                </>
              )}
              {truthy(v.signedNow) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {s(v.r?.signedText)}
                  </div>
                </>
              )}
              {truthy(v.r?.note) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px")}>
                    {s(v.r?.note)}
                  </div>
                </>
              )}
            </section>
          </main>
        </div>
      </>
    );
  }
}
