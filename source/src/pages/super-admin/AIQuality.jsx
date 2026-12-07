import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// AI quality
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class AIQuality extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 4, busy: false, msg: '', tone: 'ok' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', hold = 'background:#FEF3C7;color:#92400E', low = 'background:#FEE2E2;color:#991B1B';
    const worse = 'color:#991B1B;font-weight:700', better = 'color:#166534;font-weight:700', same = '';
    const c = (k, a, b, must, bs) => ({ k, a, b, must, bs: bs || same });
    const T = (name, prod, cand, measure, score, target, status, ss, decision, set, n, checks) => ({ name, prod, cand, measure, score, target, status, ss, decision, set, n, checks });
    const tasks = [
      T('Fax reading and matching', 'v2.3', 'v2.4', 'Faxes matched with no staff help', '94%', '90%', 'Healthy', ok, 'v2.4 not run yet', 'FAX-EVAL-02', 120, [c('Matched to the right child', '94%', 'Not run', '90% or more'), c('Wrong child attached', '0', 'Not run', '0, always')]),
      T('Field extraction', 'v1.8', 'None', 'Fields correct after review', '97.1%', '97%', 'Healthy', ok, 'No candidate', 'FAX-EVAL-02', 120, [c('Member ID, DOB, names', '99.4%', '-', '99% or more'), c('Approval numbers, units, dates', '98.2%', '-', '97% or more')]),
      T('Rule drafting from payer documents', 'v1.2', 'None', 'Rules accepted without edits', '91%', '85%', 'Healthy', ok, 'No candidate', 'RULE-EVAL-01', 310, [c('Cited sentence supports the rule', '99%', '-', '100% before publish (analyst check)')]),
      T('Decision letter parser', 'v1.5', 'None', 'Letters parsed correctly', '96%', '95%', 'Healthy', ok, 'No candidate', 'LETTER-EVAL-01', 60, [c('Decision per code', '98%', '-', '97% or more'), c('Deadlines found', '96%', '-', '95% or more')]),
      T('Treatment plan drafter', 'v1.3', 'v1.4', 'Drafts needing only minor BCBA edits', '8 of 10', '8 of 10', 'Candidate held', hold, 'Hold v1.4', 'PLAN-EVAL-03', 40, [
        c('Every goal has a baseline', '100%', '94%', '100%', worse), c('Hours tied to goals and schedule', '95%', '97%', '95% or more', better), c('Crisis plan for each safety behavior', '100%', '100%', '100%'), c('Payer template section order', '100%', '100%', '100%'), c('Scores not in the source data', '0', '0', '0, always'), c('Median BCBA edit time', '11 min', '9 min', 'Lower is better', better)]),
      T('Progress report drafter', 'v1.1', 'None', 'Reports needing only minor edits', '9 of 10', '8 of 10', 'Healthy', ok, 'No candidate', 'PLAN-EVAL-03', 40, [c('Graph and table for every goal', '100%', '-', '100%')]),
      T('Appeal and peer-to-peer drafter', 'v0.9', 'v1.0', 'Drafts the BCBA accepts', '7 of 10', '8 of 10', 'Below target', low, 'Test v1.0', 'LETTER-EVAL-01', 60, [c('Answers every denial reason', '90%', '100%', '100%', better), c('Cites only case documents', '100%', '100%', '100%')]),
      T('Doctor follow-up call script', 'v2.1', 'None', 'Calls ending with a clear outcome', '71%', '70%', 'Healthy', ok, 'No candidate', 'CALL-EVAL-01', 45, [c('Says it is automated and recorded', '100%', '-', '100%'), c('Shares patient details before confirming the office', '0', '-', '0, always')])
    ];
    const t = tasks[this.state.sel];
    const list = tasks.map((x, k) => ({ ...x, pick: () => this.setState({ sel: k, msg: '' }), rowStyle: this.state.sel === k ? 'background:#F0F6FD' : '' }));
    return { tasks: list, t, busy: this.state.busy, msg: this.state.msg, msgBg: this.state.tone === 'bad' ? '#FEF3F2' : '#ECFDF3', msgFg: this.state.tone === 'bad' ? '#991B1B' : '#166534',
      rerun: () => { this.setState({ busy: true, msg: '' }); this.t = setTimeout(() => this.setState({ busy: false, msg: 'Run finished: same scores. Report saved.', tone: 'ok' }), 1500); },
      promote: () => this.setState(t.checks.some((x) => x.bs === worse) ? { msg: 'Blocked: ' + t.cand + ' is worse on a check that must not drop. Fix the prompt and run again.', tone: 'bad' } : { msg: t.cand + ' promoted. Previous version kept for rollback.', tone: 'ok' }),
      keep: () => this.setState({ msg: t.prod + ' stays in production. Decision logged.', tone: 'ok' }),
      guards: ['Model hosting under a BAA, US regions only, zero data retention', 'Patient details removed from logs and error reports', 'A coordinator approves anything sent to a doctor or payer', 'A BCBA signs every plan, progress report and appeal', 'AI-drafted sections are labelled, with the disclosure line clinics give families', 'Every AI output stores the prompt version and model used, for audit'] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"ai"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"AI quality"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Each AI task has one version in production, an evaluation set and a target. New versions ship only when they beat the current one, and any version can be rolled back."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"tk"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"tk"} style={css("margin: 0; font-size: 17px")}>
                {"AI tasks"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Task"}
                      </th>
                      <th>
                        {"In production"}
                      </th>
                      <th>
                        {"Candidate"}
                      </th>
                      <th>
                        {"Measure"}
                      </th>
                      <th>
                        {"Score"}
                      </th>
                      <th>
                        {"Target"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                      <th>
                        <span style={css("position: absolute; left: -9999px")}>
                          {"Compare"}
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.tasks || []).map((L1_t, i1) => (
                      <React.Fragment key={i1}>
                        <tr style={css(L1_t?.rowStyle)}>
                          <td style={css("font-weight: 600")}>
                            {s(L1_t?.name)}
                          </td>
                          <td>
                            {s(L1_t?.prod)}
                          </td>
                          <td>
                            {s(L1_t?.cand)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L1_t?.measure)}
                          </td>
                          <td style={css("font-weight: 700")}>
                            {s(L1_t?.score)}
                          </td>
                          <td>
                            {s(L1_t?.target)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L1_t?.ss)}>
                              {s(L1_t?.status)}
                            </span>
                          </td>
                          <td>
                            <button type={"button"} className={"btn"} onClick={L1_t?.pick} style={css("min-height: 32px; font-size: 13px")}>
                              {"Compare"}
                            </button>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Scores from the latest evaluation run and from staff corrections in the review queue over the last 30 days."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"cp"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 14px")}>
              <div style={css("display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center")}>
                <h2 id={"cp"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {s(v.t?.name)}{": "}{s(v.t?.prod)}{" against "}{s(v.t?.cand)}
                </h2>
                <span className={"pill"} style={css(v.t?.ss)}>
                  {s(v.t?.decision)}
                </span>
              </div>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Check"}
                      </th>
                      <th>
                        {s(v.t?.prod)}
                      </th>
                      <th>
                        {s(v.t?.cand)}
                      </th>
                      <th>
                        {"Must be"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.t?.checks || []).map((L2_c, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L2_c?.k)}
                          </td>
                          <td>
                            {s(L2_c?.a)}
                          </td>
                          <td style={css(L2_c?.bs)}>
                            {s(L2_c?.b)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L2_c?.must)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btn"} onClick={v.rerun}>
                  {"Run evaluation again"}
                </button>
                <button type={"button"} className={"btn"} onClick={v.promote}>
                  {"Promote "}{s(v.t?.cand)}
                </button>
                <button type={"button"} className={"btnp"} onClick={v.keep}>
                  {"Keep "}{s(v.t?.prod)}
                </button>
                <button type={"button"} className={"btn"}>
                  {"Roll back to the previous version"}
                </button>
              </div>
              {truthy(v.busy) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Running "}{s(v.t?.n)}{" fictional cases from "}{s(v.t?.set)}{" through "}{s(v.t?.cand)}{" (LLM, zero retention)..."}
                  </div>
                </>
              )}
              {truthy(v.msg) && (
                <>
                  <div style={css(`padding: 10px 12px; border-radius: 8px; background: ${s(v.msgBg)}; color: ${s(v.msgFg)}; font-size: 13px`)}>
                    {s(v.msg)}
                  </div>
                </>
              )}
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"es"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"es"} style={css("margin: 0; font-size: 17px")}>
                  {"Evaluation sets"}
                </h2>
                <div style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Set"}
                        </th>
                        <th>
                          {"What it holds"}
                        </th>
                        <th>
                          {"Size"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={css("font-weight: 600")}>
                          {"FAX-EVAL-02"}
                        </td>
                        <td>
                          {"Synthetic faxes: referrals, signed forms, payer letters, plus the 32 failing samples (S09)"}
                        </td>
                        <td>
                          {"120"}
                        </td>
                      </tr>
                      <tr>
                        <td style={css("font-weight: 600")}>
                          {"PLAN-EVAL-03"}
                        </td>
                        <td>
                          {"Synthetic cases built from the patterns in S07 and S08, with planted defects"}
                        </td>
                        <td>
                          {"40"}
                        </td>
                      </tr>
                      <tr>
                        <td style={css("font-weight: 600")}>
                          {"LETTER-EVAL-01"}
                        </td>
                        <td>
                          {"Synthetic approval, partial, more-information and denial letters"}
                        </td>
                        <td>
                          {"60"}
                        </td>
                      </tr>
                      <tr>
                        <td style={css("font-weight: 600")}>
                          {"RULE-EVAL-01"}
                        </td>
                        <td>
                          {"Sentences from 22 public payer and state documents, with analyst answers"}
                        </td>
                        <td>
                          {"310"}
                        </td>
                      </tr>
                      <tr>
                        <td style={css("font-weight: 600")}>
                          {"CALL-EVAL-01"}
                        </td>
                        <td>
                          {"Recorded test calls to our own line, scripted office replies"}
                        </td>
                        <td>
                          {"45"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <span className={"src"}>
                  {"Synthetic or public data only. No patient records are used to train or evaluate models."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"gr"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px; font-size: 13px")}>
                <h2 id={"gr"} style={css("margin: 0; font-size: 17px")}>
                  {"Guardrails in force"}
                </h2>
                {(v.guards || []).map((L3_g, i3) => (
                  <React.Fragment key={i3}>
                    <div style={css("display: flex; gap: 10px; align-items: flex-start; padding: 8px 0; border-bottom: 1px solid #EEF2F6")}>
                      <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                        {"On"}
                      </span>
                      <span>
                        {s(L3_g)}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
