import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Authorization desk
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:11px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld select,.fld input,.fld textarea{min-height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:8px 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF;box-sizing:border-box}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class AuthDesk extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', sel: 0, busy: false, done: '' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const urg = 'background:#FEE2E2;color:#991B1B', high = 'background:#FEF3C7;color:#92400E', norm = 'background:#EEF2F6;color:#334155';
    const doc = (o) => ({ cat: 'doc', type: 'Doctor follow-up', script: ['Ask for the person who handles forms and faxes.', 'Confirm the case code printed on the cover sheet.', 'Confirm the fax number to send to and the number to fax back to: (713) 555-0100.', 'Ask for a date and write it below.'], action: 'Re-fax now', loading: 'Sending 3 pages via fax API (live)...', ...o });
    const pay = (o) => ({ cat: 'pay', type: 'Payer status call', script: ['Give the clinic NPI 1234567893 and Tax ID, then the member ID and date of birth.', 'Quote the reference number and the date the request was received.', 'Standard requests to this plan must be decided within 7 calendar days (CMS-0057-F). Ask for the decision or the date it will be made.', 'If decided, ask for the authorization number, units, dates and how the letter will be sent.'], action: 'Check status in portal', loading: 'Opening Bayou Kids provider portal with the delegated login (staff-assisted)...', ...o });
    const items = [
      doc({ pri: 'Urgent', ps: urg, clinic: 'Bright Steps ABA', child: 'Mason T. · DOB 06/30/2020', why: 'Fax failed twice; AI call 2 asked for a person', due: 'Today 2:00 pm', owner: 'Meera S.', title: 'Get the CCP form signed for initial treatment', context: 'Current approval ends 12 Jan 2027', phone: 'Heights Family Pediatrics · (713) 555-0400',
        history: [{ when: '30 Dec, 9:12 am', what: 'Fax to (713) 555-0401 failed (busy, 3 tries)', src: 'fax API' }, { when: '31 Dec, 9:40 am', what: 'Fax failed again; number marked Unverified', src: 'fax API' }, { when: '2 Jan, 10:05 am', what: 'AI call 1: voicemail left', src: 'voice agent' }, { when: '4 Jan, 9:31 am', what: 'AI call 2: NEEDS_HUMAN, front desk asked for a person', src: 'voice agent transcript' }] }),
      pay({ pri: 'Urgent', ps: urg, clinic: 'Bright Steps ABA', child: 'Sofia G. · DOB 11/02/2019', why: 'No decision 13 days after sending (UM-2026-119002)', due: 'Today 4:00 pm', owner: 'Unassigned', title: 'Chase a late decision: initial treatment', context: 'Sent by fax 22 Dec 2026', phone: 'Bayou Kids Health Plan UM line · (713) 555-0301',
        history: [{ when: '22 Dec, 3:10 pm', what: 'Packet faxed, 21 pages, delivered', src: 'fax API' }, { when: '29 Dec', what: '7-day clock passed with no letter', src: 'decision clock' }, { when: '30 Dec', what: 'AI status call: hold time over 20 minutes, ended', src: 'voice agent' }] }),
      pay({ pri: 'High', ps: high, clinic: 'Bright Steps ABA', child: 'Leo B. · DOB 03/18/2021', why: 'No decision 11 days after sending (UM-2026-119140)', due: 'Tomorrow', owner: 'Unassigned', title: 'Chase a late decision: 90-day extension', context: 'Sent by fax 24 Dec 2026', phone: 'Bayou Kids Health Plan UM line · (713) 555-0301',
        history: [{ when: '24 Dec, 11:02 am', what: 'Extension packet faxed, 16 pages, delivered', src: 'fax API' }, { when: '31 Dec', what: '7-day clock passed with no letter', src: 'decision clock' }] }),
      doc({ pri: 'Normal', ps: norm, clinic: 'Bright Steps ABA', child: 'Aria K. · DOB 08/09/2021', why: 'Two AI calls ended in voicemail', due: 'Tomorrow', owner: 'Meera S.', title: 'Get the CCP form signed for the assessment', context: 'Request not yet sent', phone: 'Northside Pediatrics · (713) 555-0420',
        history: [{ when: '28 Dec', what: 'Fax delivered', src: 'fax API' }, { when: '30 Dec', what: 'AI call 1: VOICEMAIL', src: 'voice agent' }, { when: '31 Dec', what: 'AI call 2: VOICEMAIL', src: 'voice agent' }] }),
      doc({ pri: 'Normal', ps: norm, clinic: 'Bright Steps ABA', child: 'Ivy M. · DOB 01/27/2022', why: 'Evaluator office asked for a person', due: '6 Jan', owner: 'Ravi P.', title: 'Get the full evaluation report (11 pages)', context: 'Parent uploaded pages 1 to 2 only', phone: 'Gulf Coast Developmental Center · (713) 555-0450', action: 'Re-send records request', loading: 'Sending records request with signed release via fax API (live)...',
        history: [{ when: '29 Dec', what: 'Records request faxed with release', src: 'fax API' }, { when: '31 Dec', what: 'AI call: NEEDS_HUMAN, office wants to confirm the release', src: 'voice agent transcript' }] }),
      doc({ pri: 'Normal', ps: norm, clinic: 'Bright Steps ABA', child: 'Liam O. · DOB 07/22/2020', why: 'Promised date 30 Dec passed', due: '6 Jan', owner: 'Ravi P.', title: 'Get the physician referral letter', context: 'Commercial plan, assessment request waiting', phone: 'Heights Family Pediatrics · (713) 555-0400',
        history: [{ when: '22 Dec', what: 'Referral request faxed and delivered', src: 'fax API' }, { when: '28 Dec', what: 'AI call: RECEIVED_PENDING, signing by 30 Dec', src: 'voice agent' }, { when: '31 Dec', what: 'No letter back; task created', src: 'escalation rule' }] }),
      { cat: 'portal', type: 'Portal submission', pri: 'Normal', ps: norm, clinic: 'Bright Steps ABA', child: 'Jade P. · DOB 05/05/2020', why: 'Clinic asked the desk to submit', due: '7 Jan', owner: 'Meera S.', title: 'Submit the assessment request in Provider Express', context: 'UnitedHealthcare / Optum commercial · packet approved 3 Jan', phone: 'providerexpress.com · delegated login: Meera S.',
        script: ['Log in with your own named login under the clinic account.', 'Auths, then Auth Request, then ABA Assessment or Treatment.', 'Paste each field from the packet using the copy buttons on the case.', 'Upload the confirmation page to the case.'], action: 'Open copy-ready fields', loading: 'Preparing copy-ready fields from the packet...',
        history: [{ when: '3 Jan', what: 'Packet approved by coordinator', src: 'case' }, { when: '3 Jan', what: 'Rulebook channel: Provider Express portal', src: 'rulebook, UnitedHealthcare / Optum commercial' }] }
    ];
    const defs = [['all', 'All 7'], ['doc', 'Doctor follow-up 4'], ['pay', 'Payer status calls 2'], ['portal', 'Portal 1']];
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: this.state.tab === k ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer' }));
    const rows = items.map((r, i) => ({ ...r, pick: () => this.setState({ sel: i, done: '', busy: false }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' })).filter((r) => this.state.tab === 'all' || r.cat === this.state.tab);
    const refax = () => { this.setState({ busy: true, done: '' }); this.t = setTimeout(() => this.setState({ busy: false, done: 'Done. Delivery receipt saved to the case.' }), 1300); };
    const resolve = () => this.setState({ done: 'Task closed. Outcome written to the case timeline and audit log.' });
    return { tabs, rows, sel: items[this.state.sel], refax, resolve, busy: this.state.busy, doneMsg: this.state.done, noop: (e) => e && e.preventDefault && e.preventDefault() };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"desk"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Authorization desk"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Only what automation could not finish. The desk works under each clinic's delegation and sees the minimum needed for the task."}
                </p>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <span className={"pill"} style={css("background: #FEE2E2; color: #991B1B")}>
                  {"2 urgent"}
                </span>
                <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                  {"Target: first touch within 4 business hours"}
                </span>
              </div>
            </header>
            <section aria-label={"Desk numbers"} style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 12px")}>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Open items"}
                </div>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {"7"}
                </div>
                <div className={"src"}>
                  {"Source: escalation queue"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Resolved, last 7 days"}
                </div>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {"23"}
                </div>
                <div className={"src"}>
                  {"Source: escalation queue"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Median time to first touch"}
                </div>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {"1.6 h"}
                </div>
                <div className={"src"}>
                  {"Source: task timestamps"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Solved on the first manual call"}
                </div>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {"61%"}
                </div>
                <div className={"src"}>
                  {"Source: call outcomes logged by the desk"}
                </div>
              </div>
            </section>
            <div role={"tablist"} aria-label={"Filter queue"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"Priority"}
                    </th>
                    <th>
                      {"Task"}
                    </th>
                    <th>
                      {"Clinic"}
                    </th>
                    <th>
                      {"Child"}
                    </th>
                    <th>
                      {"Why it came to the desk"}
                    </th>
                    <th>
                      {"Due"}
                    </th>
                    <th>
                      {"Owner"}
                    </th>
                    <th>
                      <span style={css("position: absolute; left: -9999px")}>
                        {"Open"}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L2_r, i2) => (
                    <React.Fragment key={i2}>
                      <tr style={css(L2_r?.rowStyle)}>
                        <td>
                          <span className={"pill"} style={css(L2_r?.ps)}>
                            {s(L2_r?.pri)}
                          </span>
                        </td>
                        <td style={css("font-weight: 600")}>
                          {s(L2_r?.type)}
                        </td>
                        <td>
                          {s(L2_r?.clinic)}
                        </td>
                        <td>
                          {s(L2_r?.child)}
                        </td>
                        <td style={css("color: #334155")}>
                          {s(L2_r?.why)}
                        </td>
                        <td>
                          {s(L2_r?.due)}
                        </td>
                        <td>
                          {s(L2_r?.owner)}
                        </td>
                        <td>
                          <button type={"button"} className={"btn"} onClick={L2_r?.pick} style={css("height: 32px; font-size: 13px")}>
                            {"Open"}
                          </button>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </section>
            <section className={"card"} aria-labelledby={"it"} style={css("padding: 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 20px")}>
              <div style={css("display: flex; flex-direction: column; gap: 12px")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <span className={"pill"} style={css(`${s(v.sel?.ps)}; align-self: flex-start`)}>
                    {s(v.sel?.pri)}{" · "}{s(v.sel?.type)}
                  </span>
                  <h2 id={"it"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.sel?.title)}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.sel?.child)}{" · "}{s(v.sel?.clinic)}{" · "}{s(v.sel?.context)}
                  </span>
                </div>
                <h3 style={css("margin: 4px 0 0; font-size: 14px")}>
                  {"What already happened"}
                </h3>
                <ol style={css("margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 13px")}>
                  {(v.sel?.history || []).map((L3_h, i3) => (
                    <React.Fragment key={i3}>
                      <li>
                        <span style={css("font-weight: 600")}>
                          {s(L3_h?.when)}
                        </span>
                        {" · "}{s(L3_h?.what)}{" "}
                        <span className={"src"}>
                          {"("}{s(L3_h?.src)}{")"}
                        </span>
                      </li>
                    </React.Fragment>
                  ))}
                </ol>
                <h3 style={css("margin: 4px 0 0; font-size: 14px")}>
                  {"Call guide"}
                </h3>
                <div style={css("padding: 12px; background: #F8FAFC; border-radius: 8px; font-size: 13px; display: flex; flex-direction: column; gap: 6px")}>
                  {(v.sel?.script || []).map((L4_s, i4) => (
                    <React.Fragment key={i4}>
                      <span>
                        {s(L4_s)}
                      </span>
                    </React.Fragment>
                  ))}
                  <span style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: #334155")}>
                    {s(v.sel?.phone)}
                  </span>
                </div>
              </div>
              <form style={css("display: flex; flex-direction: column; gap: 12px")} onSubmit={(e) => { e.preventDefault(); if (typeof v.noop === 'function') v.noop(e); }}>
                <h3 style={css("margin: 0; font-size: 14px")}>
                  {"Log this call"}
                </h3>
                <label className={"fld"}>
                  {"Outcome"}
                  <select>
                    <option>
                      {"Received, signing date given"}
                    </option>
                    <option>
                      {"Not received, re-faxed"}
                    </option>
                    <option>
                      {"Wrong number, corrected"}
                    </option>
                    <option>
                      {"Decision given by phone"}
                    </option>
                    <option>
                      {"Left voicemail"}
                    </option>
                    <option>
                      {"No answer"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"Date promised or decision date"}
                  <input type={"date"} defaultValue={"2027-01-05"} />
                </label>
                <label className={"fld"}>
                  {"Reference or contact name"}
                  <input defaultValue={"Spoke with front desk"} />
                </label>
                <label className={"fld"}>
                  {"Notes"}
                  <textarea rows={"3"} defaultValue={"Office confirms new fax number. Re-sending now."} />
                </label>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                  <button type={"button"} className={"btn"} onClick={v.refax}>
                    {s(v.sel?.action)}
                  </button>
                  <button type={"button"} className={"btnp"} onClick={v.resolve}>
                    {"Save and close task"}
                  </button>
                </div>
                {truthy(v.busy) && (
                  <>
                    <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                      {s(v.sel?.loading)}
                    </div>
                  </>
                )}
                {truthy(v.doneMsg) && (
                  <>
                    <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                      {s(v.doneMsg)}
                    </div>
                  </>
                )}
                <span className={"src"}>
                  {"Every call, fax and note is written to the case timeline and the audit log."}
                </span>
              </form>
            </section>
          </main>
        </div>
      </>
    );
  }
}
