import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import BcbaNav from '../../components/BcbaNav.jsx';

// Assessments
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp:hover{color:#FFFFFF;background:#08467A}\n.mono{font-family:'IBM Plex Mono',monospace}\n.kv{display:grid;grid-template-columns:minmax(140px,220px) 1fr;gap:6px 12px;font-size:13px}\n.kv span:nth-child(odd){color:#475569}";

export default class BcbaAssessment extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 0, rq: 0, probe: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', bad = 'background:#FEE2E2;color:#991B1B', info = 'background:#DBEAFE;color:#1E40AF', warn = 'background:#FEF3C7;color:#92400E';
    const parts = [
      { label: 'Vineland-3', title: 'Vineland-3, comprehensive parent interview', src: 'Hannah R. (mother) · 21 Dec 2026 · read from the score report, page 2', cols: ['Domain', 'Standard score', 'Percentile', 'Adaptive level'],
        rows: [['Communication', '61', '<1', 'Low'], ['Daily Living Skills', '70', '2', 'Moderately low'], ['Socialization', '60', '<1', 'Low'], ['Motor', '82', '12', 'Moderately low'], ['Adaptive Behavior Composite', '64', '1', 'Low']],
        note: 'Subdomains (v-scale): receptive 8, expressive 6, interpersonal relationships 6, play and leisure 7, coping 8, personal 8, domestic 10, community 9, fine motor 11, gross motor 12. Largest needs: expressive language and relationships.' },
      { label: 'VB-MAPP', title: 'VB-MAPP milestones, barriers and transition', src: 'Direct testing by you · 22 and 28 Dec 2026', cols: ['Measure', 'Score', 'Possible', 'Notes'],
        rows: [['Level 1 milestones', '32', '45', 'Gaps in echoic, independent play, social behavior'], ['Level 2 milestones', '6', '60', 'Mand 1, tact 1.5, listener 2, others 0 to 0.5'], ['Level 3 milestones', '0', '65', 'Not tested'], ['Barriers', '31', '96', 'Behavior problems 3, impaired mands 3, self-stimulation 3, prompt dependency 2'], ['Transition', '26', '90', 'Lowest: social skills, group instruction, toileting']],
        note: 'Milestones total 38 of 170. Barriers are high for a child this age, mostly behavior and mands, which supports a comprehensive program.' },
      { label: 'Behavior assessment', title: 'Functional behavior assessment', src: '28 and 29 Dec 2026 · 4 hours of observation, ABC data and parent interview', cols: ['Behavior', 'How often', 'Likely function', 'Risk'],
        rows: [['Head hitting (hand to head, any force)', '9 a day at home, 4 a day in clinic', 'Automatic; escape from demands', 'Safety: redness, no injury seen'], ['Darting away from the adult', '3 a week in stores and parking lots', 'Access to preferred places', 'Safety: traffic'], ['Crying and dropping at transitions', '5 a day, 6 minutes each', 'Escape; access to preferred items', 'Not a safety risk']],
        note: 'Two safety behaviors need crisis steps in the plan: head hitting and darting away.' },
      { label: 'Parent interview', title: 'Parent interview, recorded with consent', src: 'Hannah R. · 21 Dec 2026 · 38 minutes · transcript summarised by AI, checked by you', cols: ['Topic', 'What the parent said'],
        rows: [['Priorities', 'Asking for things with words; staying safe in parking lots; fewer head hits when tired'], ['Schedule', 'Pre-K 8:00 to 11:30 am on weekdays under an IEP signed 2 Dec 2026; free afternoons'], ['Home', 'Mother, father and a 7-year-old brother; English at home'], ['Sleep and eating', 'Wakes once a night; eats 6 to 8 foods'], ['Toileting', 'In pull-ups; no requests yet, parent tracks accidents loosely']],
        note: 'The recording itself is deleted after 30 days, as your clinic set. The summary stays on the case.' },
      { label: 'Intake answers', title: 'From the family’s secure link', src: 'Completed 9 Dec 2026, sections 1 to 9', cols: ['Item', 'Answer'],
        rows: [['Diagnosis', 'F84.0, comprehensive evaluation 14 Oct 2026 by a licensed psychologist (ADOS-2 Module 1)'], ['Severity (DSM-5)', 'Level 2 social communication; Level 2 restricted and repetitive behavior'], ['Other services', 'Speech therapy 1 hour a week since November'], ['Hearing and vision', 'Screens passed, Sep 2026'], ['Medication', 'None']],
        note: 'Evaluation is under 3 years old, so no new severity assessment is needed for this plan.' }
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabs = parts.map((p, i) => ({ label: p.label, on: this.state.tab === i ? 'true' : 'false', pick: () => this.setState({ tab: i }), style: pill(this.state.tab === i) }));
    const F = (n, w, s) => ({ n, w, s, ss: s === 'Read' || s === 'Attached' ? ok : s === 'Summarised' ? info : warn });
    const files = [F('Vineland-3 score report (PDF, 9 pages)', '30 Dec', 'Read'), F('VB-MAPP scoring forms (PDF, 6 pages)', '30 Dec', 'Read'), F('FBA data sheets and ABC log', '29 Dec', 'Read'), F('Parent interview transcript', '21 Dec', 'Summarised'), F('Diagnostic evaluation, 14 Oct 2026', '9 Dec', 'Attached')];
    const C = (s, t) => ({ s, t, ss: s === 'Passed' ? ok : bad });
    const probe = this.state.probe;
    const checks = [C('Passed', 'Age at testing worked out: 4 years 9 months.'), C('Passed', 'Vineland-3 and VB-MAPP are within 60 days of the plan date.'), C('Passed', 'All Vineland-3 domains and the composite are present.'), C('Passed', 'The behavior assessment covers each target behavior (3 of 3) with a function.'), C('Passed', 'Score reports are attached as files for payers that ask for them.'), C('Passed', 'Diagnostic evaluation is under 3 years old (14 Oct 2026).'), C(probe ? 'Passed' : 'Missing', probe ? 'Toileting baseline: 0 requests in 12 opportunities (probe added just now).' : 'No baseline for toileting requests: the plan has a toileting goal, but no probe was recorded.')];
    const signRq = () => { this.setState({ rq: 1 }); this.t = setTimeout(() => this.setState({ rq: 2 }), 1100); };
    const rq = this.state.rq;
    return { tabs, p: parts[this.state.tab], files, checks, signRq, rqIdle: rq === 0, rqWorking: rq === 1, rqDone: rq === 2, rqState: rq === 2 ? 'Signed' : 'To sign', rqPill: rq === 2 ? ok : info, probe: () => this.setState({ probe: true }), probeLabel: probe ? 'Baseline added' : 'Add the toileting probe from Camila’s 29 Dec sheet', probeNote: probe ? 'The plan draft picks this up as goal 7’s baseline.' : 'Camila R. (RBT) logged 12 opportunities on 29 Dec; it was never entered.' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BcbaNav active={"assessments"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Assessments"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Assessment requests to sign, and assessment results turned into structured data the plan drafter uses."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"rq"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #9CC3EA")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"rq"} style={css("margin: 0; font-size: 17px")}>
                    {"To sign: Emma S. · assessment request"}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"Case "}
                    <span className={"mono"}>
                      {"BS-C-000503"}
                    </span>
                    {" · Bayou Kids Health Plan (demo) STAR · Texas CCP form, provider section"}
                  </span>
                </div>
                <span className={"pill"} style={css(v.rqPill)}>
                  {s(v.rqState)}
                </span>
              </div>
              <div className={"kv"}>
                <span>
                  {"Rendering BCBA"}
                </span>
                <span>
                  {"Jordan Lee, BCBA, LBA · NPI 1987654328"}
                </span>
                <span>
                  {"Service"}
                </span>
                <span>
                  {"97151 · 32 units (8 hours) over 4 sessions"}
                </span>
                <span>
                  {"Dates"}
                </span>
                <span>
                  {"11 Jan to 10 Feb 2027"}
                </span>
                <span>
                  {"Planned tools"}
                </span>
                <span>
                  {"Vineland-3 parent interview, VB-MAPP, functional behavior assessment"}
                </span>
                <span>
                  {"Setting"}
                </span>
                <span>
                  {"Home and clinic"}
                </span>
              </div>
              {truthy(v.rqIdle) && (
                <>
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btnp"} onClick={v.signRq}>
                      {"Sign the provider section"}
                    </button>
                    <button type={"button"} className={"btn"}>
                      {"Change the plan for the assessment"}
                    </button>
                  </div>
                </>
              )}
              {truthy(v.rqWorking) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Checking your licence (valid to 31 Aug 2027) and credentialing with the plan, then adding your signature..."}
                  </div>
                </>
              )}
              {truthy(v.rqDone) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Signed at 10:42 am. Priya sends the request when the family finishes the secure link and the evaluation report arrives."}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"as"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"as"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {"Isla R. · assessment results"}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"Case "}
                    <span className={"mono"}>
                      {"BS-C-000481"}
                    </span>
                    {" · DOB 03/27/2022, 4 years 9 months at testing · approval PA-2026-000701 (97151, 32 units, 14 Dec to 13 Jan) · sessions 21, 22, 28 and 29 Dec"}
                  </span>
                </div>
                <A href={"BcbaPlan.dc.html"} className={"btnp"}>
                  {"Open the plan draft"}
                </A>
              </div>
              <div role={"tablist"} aria-label={"Assessment parts"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                {(v.tabs || []).map((L1_t, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                      {s(L1_t?.label)}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 16px")}>
                <div style={css("display: flex; flex-direction: column; gap: 8px; min-width: 0")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap")}>
                    <strong style={css("font-size: 15px")}>
                      {s(v.p?.title)}
                    </strong>
                    <span className={"src"}>
                      {s(v.p?.src)}
                    </span>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          {(v.p?.cols || []).map((L2_h, i2) => (
                            <React.Fragment key={i2}>
                              <th>
                                {s(L2_h)}
                              </th>
                            </React.Fragment>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {(v.p?.rows || []).map((L3_r, i3) => (
                          <React.Fragment key={i3}>
                            <tr>
                              {(L3_r || []).map((L4_cell, i4) => (
                                <React.Fragment key={i4}>
                                  <td>
                                    {s(L4_cell)}
                                  </td>
                                </React.Fragment>
                              ))}
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.p?.note)}
                  </span>
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  <strong style={css("font-size: 15px")}>
                    {"Files"}
                  </strong>
                  {(v.files || []).map((L5_f, i5) => (
                    <React.Fragment key={i5}>
                      <div style={css("display: flex; gap: 8px; align-items: center; font-size: 13px; padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px; flex-wrap: wrap")}>
                        <span style={css("flex: 1 1 200px; font-weight: 600")}>
                          {s(L5_f?.n)}
                        </span>
                        <span style={css("color: #475569")}>
                          {s(L5_f?.w)}
                        </span>
                        <span className={"pill"} style={css(L5_f?.ss)}>
                          {s(L5_f?.s)}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  <button type={"button"} className={"btn"} style={css("align-self: flex-start")}>
                    {"Upload a score report"}
                  </button>
                  <span className={"src"}>
                    {"Score reports are read by document AI into the table on the left; you can change any value. The files themselves go to payers that ask for full scoring reports."}
                  </span>
                </div>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"ck"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
              <h2 id={"ck"} style={css("margin: 0; font-size: 17px")}>
                {"Checks before drafting"}
              </h2>
              {(v.checks || []).map((L6_c, i6) => (
                <React.Fragment key={i6}>
                  <div style={css("display: flex; gap: 10px; align-items: flex-start; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #EEF2F6")}>
                    <span className={"pill"} style={css(L6_c?.ss)}>
                      {s(L6_c?.s)}
                    </span>
                    <span style={css("flex: 1")}>
                      {s(L6_c?.t)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center; padding-top: 6px")}>
                <button type={"button"} className={"btn"} onClick={v.probe}>
                  {s(v.probeLabel)}
                </button>
                <span style={css("font-size: 12px; color: #475569")}>
                  {s(v.probeNote)}
                </span>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
