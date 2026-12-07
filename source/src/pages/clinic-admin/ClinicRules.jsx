import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Sending approvals
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.sel{height:36px;border:1px solid #CBD5E1;border-radius:8px;padding:0 8px;font:inherit;font-size:13px;color:#0F172A;background:#FFFFFF;max-width:100%}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.lock{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:#334155}\n.mx td,.mx th{text-align:center}\n.mx td:first-child,.mx th:first-child{text-align:left}\n.opt{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid #E1E7EF;border-radius:10px;font-size:13px;cursor:pointer}";

export default class ClinicRules extends DCLogic {
  constructor(props) { super(props); this.state = { lv: 30, esc: 'desk', sv: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const R = (what, base, extra) => ({ what, base, extra });
    const rules = [
      R('Fax to a doctor for a signature', 'Coordinator approves the pre-filled form', 'None'),
      R('Records request to an evaluator', 'Coordinator approves; signed release attached', 'None'),
      R('Assessment request to a payer', 'Coordinator approves the packet', 'None'),
      R('Reply to a request for more information', 'Coordinator approves; BCBA signs clinical parts', 'None'),
      R('Appeal letter', 'BCBA signs', 'Clinic admin, always'),
      R('Peer-to-peer booking', 'BCBA confirms the slot', 'None'),
      R('Portal submission by the Citrusbug desk', 'Coordinator approves the packet first', 'None'),
      R('Messages to families', 'Approved templates only; no health details', 'None (first message to each family goes without review)'),
      R('AI follow-up calls to doctors’ offices', 'Approved script; business lines; office hours', 'On'),
      R('AI status calls to payers', 'Not available yet: script in compliance review', '-')
    ];
    const pill = (on) => on ? 'height:30px;padding:0 10px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:12px;font-weight:600;cursor:pointer' : 'height:30px;padding:0 10px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:12px;font-weight:600;cursor:pointer';
    const counts = { 25: 4, 30: 1, 35: 0, 0: 0 };
    const levels = [[25, '25+ a week'], [30, '30+ a week'], [35, '35+ a week'], [0, 'Never']].map(([k, l]) => ({ label: l, on: this.state.lv === k ? 'true' : 'false', pick: () => this.setState({ lv: k, sv: 0 }), style: pill(this.state.lv === k) }));
    const lv = this.state.lv;
    const levelNote = lv === 0 ? 'Treatment requests go out after the coordinator and BCBA alone.' : 'Requests in progress that would need you: ' + counts[lv] + (lv === 30 ? ' (Noah W., 30 hours, waiting now).' : lv === 25 ? ' (Noah W. now; Harper J., Elijah W. and Sophie T. when their renewals are ready).' : '.');
    const escDefs = [['desk', 'Send to the Citrusbug authorization desk', 'Meera S. and team call the office, log every call on the case, and hand it back once the form is in. Uses your standing delegation.'], ['own', 'Send to my own call queue', 'Your coordinators get a call task with the call guide and the history. Citrusbug is not involved.']];
    const esc = escDefs.map(([k, t, d]) => { const on = this.state.esc === k; return { t, d, on: on ? 'true' : 'false', pick: () => this.setState({ esc: k, sv: 0 }), style: on ? 'border:2px solid #0B5FA5;background:#F0F6FD;font:inherit;color:#0F172A' : 'border:1px solid #E1E7EF;background:#FFFFFF;font:inherit;color:#0F172A', dot: 'flex:0 0 auto;width:16px;height:16px;margin-top:2px;border-radius:999px;box-sizing:border-box;' + (on ? 'border:5px solid #0B5FA5;background:#FFFFFF' : 'border:2px solid #94A3B8;background:#FFFFFF') }; });
    const N = (e, a, c, b, f) => ({ e, a, c, b, f });
    const notes = [
      N('New referral arrives', 'Daily summary', 'In app and email', '-', '-'),
      N('Coverage inactive or changed', 'In app and email', 'In app and email', 'In app', 'In app'),
      N('Something waits for your approval', 'In app and email', 'In app and email', 'In app and email', '-'),
      N('Doctor form returned', '-', 'In app', 'In app', '-'),
      N('Payer decision received', 'Daily summary', 'In app and email', 'In app', 'In app'),
      N('Denial or request for more information', 'In app and email', 'In app and email', 'In app and email', '-'),
      N('Approval ends in 30 days', 'Weekly summary', 'In app', 'In app', 'In app'),
      N('Case sent to the Citrusbug desk', 'Daily summary', 'In app', '-', '-'),
      N('Units running out early', 'Weekly summary', 'In app', 'In app', 'In app'),
      N('Support access requested by Citrusbug', 'In app and email', '-', '-', '-')
    ];
    const save = () => { this.setState({ sv: 1 }); this.t = setTimeout(() => this.setState({ sv: 2 }), 1000); };
    const impact = lv === 30 ? 'No waiting packet changes: Noah W. still needs you.' : lv === 25 ? 'Harper J., Elijah W. and Sophie T. will also wait for you when their renewals are ready.' : 'Noah W.’s packet no longer needs you and goes back to Priya to send.';
    return { rules, levels, levelNote, esc, notes, save, saving: this.state.sv === 1, saved: this.state.sv === 2, impact };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"rules"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Sending approvals"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Who must approve each thing before it leaves the clinic, what happens when follow-up fails, and who hears about what. Platform steps are locked; you can add to them, never remove them."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.save}>
                {"Save rules"}
              </button>
            </header>
            {truthy(v.saving) && (
              <>
                <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                  {"Saving, then re-checking packets that are waiting against the new rules..."}
                </div>
              </>
            )}
            {truthy(v.saved) && (
              <>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                  {"Saved. "}{s(v.impact)}{" The change is in the activity log."}
                </div>
              </>
            )}
            <section className={"card"} aria-labelledby={"ap"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ap"} style={css("margin: 0; font-size: 17px")}>
                {"Before anything is sent"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"What goes out"}
                      </th>
                      <th>
                        {"Always needed (platform)"}
                      </th>
                      <th>
                        {"Also needed (your choice)"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.rules || []).map((L1_r, i1) => (
                      <React.Fragment key={i1}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L1_r?.what)}
                          </td>
                          <td>
                            <span className={"lock"}>
                              <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                <rect x={"5"} y={"11"} width={"14"} height={"10"} rx={"2"}></rect>
                                <path d={"M8 11V7a4 4 0 0 1 8 0v4"}></path>
                              </svg>
                              {s(L1_r?.base)}
                            </span>
                          </td>
                          <td>
                            {s(L1_r?.extra)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Treatment or renewal request"}
                      </td>
                      <td>
                        <span className={"lock"}>
                          <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                            <rect x={"5"} y={"11"} width={"14"} height={"10"} rx={"2"}></rect>
                            <path d={"M8 11V7a4 4 0 0 1 8 0v4"}></path>
                          </svg>
                          {"Coordinator approves; BCBA signs the plan"}
                        </span>
                      </td>
                      <td>
                        <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                          <label style={css("display: flex; gap: 8px; align-items: center; flex-wrap: wrap")}>
                            {"Clinic admin when hours are "}
                            <span role={"radiogroup"} aria-label={"Hours threshold"} style={css("display: inline-flex; gap: 4px")}>
                              {(v.levels || []).map((L2_l, i2) => (
                                <React.Fragment key={i2}>
                                  <button type={"button"} role={"radio"} aria-checked={L2_l?.on} onClick={L2_l?.pick} style={css(L2_l?.style)}>
                                    {s(L2_l?.label)}
                                  </button>
                                </React.Fragment>
                              ))}
                            </span>
                          </label>
                          <span style={css("font-size: 12px; color: #334155")}>
                            {s(v.levelNote)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Every approval is recorded with the person, time and the version of the packet they saw. If the packet changes after approval, it needs approval again."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"fu"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"fu"} style={css("margin: 0; font-size: 17px")}>
                {"When follow-up fails"}
              </h2>
              <span style={css("font-size: 13px; color: #334155")}>
                {"After 2 AI calls to a doctor's office with no result, a passed promise date, or an office asking for a person:"}
              </span>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 10px")} role={"radiogroup"} aria-label={"Escalation"}>
                {(v.esc || []).map((L3_e, i3) => (
                  <React.Fragment key={i3}>
                    <button type={"button"} role={"radio"} aria-checked={L3_e?.on} onClick={L3_e?.pick} className={"opt"} style={css(L3_e?.style)}>
                      <span style={css(L3_e?.dot)}></span>
                      <span style={css("display: flex; flex-direction: column; gap: 3px; text-align: left")}>
                        <span style={css("font-weight: 600")}>
                          {s(L3_e?.t)}
                        </span>
                        <span style={css("color: #334155")}>
                          {s(L3_e?.d)}
                        </span>
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <span className={"src"}>
                {"Platform rules either way: marked urgent when an approval ends within 10 business days; payer status calls start the business day after a decision clock passes."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"tm"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"tm"} style={css("margin: 0; font-size: 17px")}>
                {"Timing"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"What"}
                      </th>
                      <th>
                        {"Platform default"}
                      </th>
                      <th>
                        {"Yours"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Renewal work starts"}
                      </td>
                      <td>
                        {"The payer's rulebook date; 30 days before the end if the payer gives none"}
                      </td>
                      <td>
                        <select className={"sel"}>
                          <option>
                            {"Same as the payer rule"}
                          </option>
                          <option>
                            {"7 days earlier"}
                          </option>
                          <option>
                            {"14 days earlier"}
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Monthly coverage re-check"}
                      </td>
                      <td>
                        {"1st of the month, plus 30 days before each renewal"}
                      </td>
                      <td>
                        <select className={"sel"}>
                          <option>
                            {"1st of the month"}
                          </option>
                          <option>
                            {"15th of the month"}
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Parent reminders for missing items"}
                      </td>
                      <td>
                        {"Text on day 2, email on day 4, staff call task on day 5"}
                      </td>
                      <td>
                        <select className={"sel"}>
                          <option>
                            {"Same as platform"}
                          </option>
                          <option>
                            {"Text day 3, email day 5, call day 6"}
                          </option>
                          <option>
                            {"Email only on day 3, call day 5"}
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"AI follow-up call after a delivered fax"}
                      </td>
                      <td>
                        {"Next business day, then 2 business days later"}
                      </td>
                      <td>
                        <select className={"sel"}>
                          <option>
                            {"Same as platform"}
                          </option>
                          <option>
                            {"2 business days, then 2 more"}
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Units import reminder"}
                      </td>
                      <td>
                        {"Weekly"}
                      </td>
                      <td>
                        <select className={"sel"}>
                          <option>
                            {"Mondays, to Dana Brooks"}
                          </option>
                          <option>
                            {"Fridays, to Dana Brooks"}
                          </option>
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"You can make reminders gentler or later than the platform, not more frequent. Quiet hours for families are set in Messages and calls."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"nt"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"nt"} style={css("margin: 0; font-size: 17px")}>
                {"Staff notifications"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb mx"}>
                  <thead>
                    <tr>
                      <th>
                        {"Event"}
                      </th>
                      <th>
                        {"Clinic admin"}
                      </th>
                      <th>
                        {"Coordinator"}
                      </th>
                      <th>
                        {"BCBA"}
                      </th>
                      <th>
                        {"Billing"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.notes || []).map((L4_n, i4) => (
                      <React.Fragment key={i4}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L4_n?.e)}
                          </td>
                          <td>
                            {s(L4_n?.a)}
                          </td>
                          <td>
                            {s(L4_n?.c)}
                          </td>
                          <td>
                            {s(L4_n?.b)}
                          </td>
                          <td>
                            {s(L4_n?.f)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Emails say only that something is waiting, with a sign-in link; they never name a child or a payer. Each person can turn off emails for themselves, not in-app alerts."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
