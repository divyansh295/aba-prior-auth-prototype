import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Calls
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld select,.fld input,.fld textarea{min-height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:8px 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class CoordCalls extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, log: false, saved: false }; }
  renderVals() {
    const ai = 'background:#EDE9FE;color:#5B21B6', desk = 'background:#FEF3C7;color:#92400E';
    const L = (who, t) => ({ who, t, c: who === 'AI' ? '#5B21B6' : who === 'Desk' ? '#92400E' : '#0F172A' });
    const C = (w, by, to, child, code, out, len, title, meta, lines, after) => ({ w, by, to, child, code, out, len, title, meta, lines, after, bs: by === 'AI call' ? ai : desk });
    const calls = [
      C('Today 9:50', 'Desk call', 'Northside Pediatrics', 'Liam O.', 'CALLBACK', 'Office manager checking with Dr. Rahman', '4 min', 'Desk call · Northside Pediatrics', 'Meera S., Citrusbug desk · 4 Jan 9:50 am · logged by hand', [L('Desk', 'Calling from Bright Steps ABA about a referral form for Liam, date of birth July 22, 2020, case code BS-C-000471.'), L('Office', 'Our office manager will check with Dr. Rahman and call you back.'), L('Desk', 'Thank you. Please fax it to 713 555 0100 or email it back.')], 'Note: the signed referral had already come by email at 7:31 am and was waiting in Priya’s inbox. Filing it closes this task.'),
      C('Today 9:35', 'Desk call', 'Gulfgate Children’s Clinic', 'Aria K.', 'RESENT', 'Fax machine was out of paper; re-sent 9:40', '6 min', 'Desk call · Gulfgate Children’s Clinic', 'Meera S. · 4 Jan 9:35 am', [L('Desk', 'Following up on a form for Dr. Reyes to sign for Aria, case code BS-C-000483.'), L('Office', 'Our fax ran out of paper over the holidays. Can you send it again?'), L('Desk', 'Sending it now.')], 'Re-sent at 9:40 am; delivered. The desk will check on 6 Jan.'),
      C('Today 9:20', 'AI call', 'Bayou Pediatrics', 'Benjamin K.', 'PROMISED_DATE', 'Will sign this morning', '2 min 14 s', 'AI call · Bayou Pediatrics', 'Retell AI (live) · 4 Jan 9:20 am · script v2.1 · recorded with notice', [L('AI', 'Hello, this is an automated assistant calling for Bright Steps ABA. This call is recorded. Am I speaking with Bayou Pediatrics?'), L('Office', 'Yes, front desk.'), L('AI', 'I’m following up on a form we faxed on December 30th for Dr. Nguyen to sign. Could I speak with whoever handles forms and faxes?'), L('Office', 'That’s me.'), L('AI', 'The patient’s first name is Benjamin, date of birth May 30th, 2021. The case code on the cover is BS-C-000495. Has Dr. Nguyen been able to sign it?'), L('Office', 'It’s on her desk. She’ll sign it this morning and we’ll fax it back.'), L('AI', 'Thank you. If you need anything, please call Priya at 713 555 0110. Goodbye.')], 'Outcome PROMISED_DATE (today). The signed form arrived at 9:58 am, matched by barcode, and is in your inbox for a signature check.'),
      C('Today 9:10', 'Desk call', 'Bayou Kids Health Plan UM', 'Sofia G.', 'PAYER_PROMISED', 'Reviewer will decide by 6 Jan', '18 min', 'Desk call · Bayou Kids UM (713) 555-0301', 'Meera S. · 4 Jan 9:10 am', [L('Desk', 'Status of UM-2026-119002, sent 22 December, past the 7-day decision time.'), L('Payer', 'It’s with a reviewer. Expect a decision by January 6th.'), L('Desk', 'Thank you. Could I have your name and a call reference?'), L('Payer', 'Dana, reference 4471.')], 'Logged with the payer’s name and reference. If nothing by 6 Jan, the desk calls again and asks for a supervisor.'),
      C('2 Jan 10:02', 'Desk call', 'Westside Family Medicine', 'Mason T.', 'NEW_NUMBER', 'Gave a new fax number', '5 min', 'Desk call · Westside Family Medicine', 'Meera S. · 2 Jan 10:02 am', [L('Desk', 'Two faxes to 713 555 0251 failed. Is there a new fax number?'), L('Office', 'We changed lines. Use 713 555 0262.')], 'Directory: (713) 555-0262 added as a Lead; old number already Unverified. Re-fax waits for your approval.'),
      C('2 Jan 9:31', 'AI call', 'Westside Family Medicine', 'Mason T.', 'WANTS_PERSON', 'Office asked for a person', '1 min 05 s', 'AI call · Westside Family Medicine', 'Retell AI (live) · call 2', [L('AI', 'Hello, this is an automated assistant calling for Bright Steps ABA. This call is recorded...'), L('Office', 'Can I talk to a real person about this?'), L('AI', 'Of course. Someone from our team will call you back today.')], 'Escalated to the desk at once, as the rules say.'),
      C('31 Dec 10:15', 'AI call', 'Bayou Pediatrics', 'Ella F.', 'PROMISED_DATE', 'Will sign by 6 Jan', '1 min 50 s', 'AI call · Bayou Pediatrics', 'Retell AI (live) · call 1', [L('Office', 'Dr. Nguyen is out until the 5th; she’ll sign it by the 6th.')], 'AI call 2 booked for 6 Jan at 10 am if nothing arrives.'),
      C('31 Dec 11:02', 'AI call', 'Gulfgate Children’s Clinic', 'Aria K.', 'VOICEMAIL', 'Voicemail, no patient details left', '0 min 40 s', 'AI call · Gulfgate', 'Retell AI (live) · call 2', [L('AI', 'Hello, this is an automated assistant calling for Bright Steps ABA about a form we faxed for the doctor. Please call Priya at 713 555 0110. Thank you.')], 'Second call without a result: sent to the desk.'),
      C('30 Dec 2:40', 'AI call', 'Kids Development Center', 'Ivy M.', 'WANTS_PERSON', 'Records department asked for a person', '1 min 12 s', 'AI call · Kids Development Center', 'Retell AI (live) · call 1', [L('Office', 'Records requests have to go through our records coordinator. Can someone call her?')], 'Escalated to the desk at once.')
    ];
    const rows = calls.map((c, i) => ({ ...c, pick: () => this.setState({ sel: i }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' }));
    return { calls: rows, s: calls[this.state.sel], showLog: this.state.log, toggleLog: () => this.setState({ log: !this.state.log, saved: false }), saveLog: () => this.setState({ saved: true }), saved: this.state.saved };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"calls"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Calls"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"AI follow-up calls to doctors' offices, calls by the Citrusbug desk, and your own calls. Every call ends with an outcome on the case."}
                </p>
              </div>
              <button type={"button"} className={"btn"} onClick={v.toggleLog}>
                {"Log a call you made"}
              </button>
            </header>
            {truthy(v.showLog) && (
              <>
                <section className={"card"} aria-labelledby={"lg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #9CC3EA")}>
                  <h2 id={"lg"} style={css("margin: 0; font-size: 17px")}>
                    {"Log a call"}
                  </h2>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 12px")}>
                    <label className={"fld"}>
                      {"Case"}
                      <select>
                        <option>
                          {"Liam O. · BS-C-000471"}
                        </option>
                        <option>
                          {"Owen R. · BS-C-000412"}
                        </option>
                        <option>
                          {"Sofia G. · BS-C-000455"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Who you called"}
                      <select>
                        <option>
                          {"Family"}
                        </option>
                        <option>
                          {"Doctor’s office"}
                        </option>
                        <option>
                          {"Payer"}
                        </option>
                        <option>
                          {"Evaluator"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Outcome"}
                      <select>
                        <option>
                          {"Reached, promised a date"}
                        </option>
                        <option>
                          {"Reached, item sent now"}
                        </option>
                        <option>
                          {"Voicemail"}
                        </option>
                        <option>
                          {"Wrong number"}
                        </option>
                        <option>
                          {"Asked to call back"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Number dialled"}
                      <input defaultValue={"(713) 555-0164"} />
                    </label>
                  </div>
                  <label className={"fld"}>
                    {"Note"}
                    <textarea rows={"2"} />
                  </label>
                  <div style={css("display: flex; gap: 8px")}>
                    <button type={"button"} className={"btnp"} onClick={v.saveLog}>
                      {"Save to the case"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.toggleLog}>
                      {"Cancel"}
                    </button>
                  </div>
                  {truthy(v.saved) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Saved on the case. A wrong number also marks it Unverified in the directory."}
                      </div>
                    </>
                  )}
                </section>
              </>
            )}
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 12px")}>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                  {"61"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"AI calls in the last 30 days"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700; color: #166534")}>
                  {"64%"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"ended with a promise or the form sent"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                  {"11"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"sent to the desk; 7 open"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700; color: #B42318")}>
                  {"2"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"your call tasks, 1 overdue"}
                </div>
              </div>
            </div>
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"When"}
                    </th>
                    <th>
                      {"By"}
                    </th>
                    <th>
                      {"To"}
                    </th>
                    <th>
                      {"Child"}
                    </th>
                    <th>
                      {"Outcome"}
                    </th>
                    <th>
                      {"Length"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.calls || []).map((L1_c, i1) => (
                    <React.Fragment key={i1}>
                      <tr style={css(L1_c?.rowStyle)}>
                        <td style={css("white-space: nowrap")}>
                          <button type={"button"} onClick={L1_c?.pick} style={css("background: none; border: 0; padding: 0; font: inherit; font-weight: 600; color: #0B5FA5; cursor: pointer; text-decoration: underline")}>
                            {s(L1_c?.w)}
                          </button>
                        </td>
                        <td>
                          <span className={"pill"} style={css(L1_c?.bs)}>
                            {s(L1_c?.by)}
                          </span>
                        </td>
                        <td>
                          {s(L1_c?.to)}
                        </td>
                        <td>
                          {s(L1_c?.child)}
                        </td>
                        <td>
                          <span className={"mono"} style={css("font-size: 12px; font-weight: 600")}>
                            {s(L1_c?.code)}
                          </span>
                          <div style={css("font-size: 12px; color: #334155")}>
                            {s(L1_c?.out)}
                          </div>
                        </td>
                        <td>
                          {s(L1_c?.len)}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              <div className={"src"} style={css("padding: 10px 12px")}>
                {"AI calls by Retell AI (live) under a BAA, to office business lines only, with the approved script. Recordings kept 30 days; transcripts stay on the case."}
              </div>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 16px; align-items: start")}>
              <section className={"card"} aria-labelledby={"tr"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"tr"} style={css("margin: 0; font-size: 17px")}>
                  {s(v.s?.title)}
                </h2>
                <span style={css("font-size: 13px; color: #334155")}>
                  {s(v.s?.meta)}
                </span>
                {(v.s?.lines || []).map((L2_l, i2) => (
                  <React.Fragment key={i2}>
                    <div style={css("display: grid; grid-template-columns: 70px 1fr; gap: 10px; font-size: 13px; line-height: 1.5")}>
                      <span style={css(`font-weight: 700; color: ${s(L2_l?.c)}`)}>
                        {s(L2_l?.who)}
                      </span>
                      <span>
                        {s(L2_l?.t)}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px")}>
                  {s(v.s?.after)}
                </div>
              </section>
              <section className={"card"} aria-labelledby={"tk"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"tk"} style={css("margin: 0; font-size: 17px")}>
                  {"Your call tasks"}
                </h2>
                <div style={css("padding: 10px 12px; border: 1px solid #F3B8B2; border-radius: 8px; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                  <span style={css("flex: 1 1 240px")}>
                    <strong>
                      {"Liam O.’s mother"}
                    </strong>
                    {" · evaluation pages 3 to 11 · overdue since 3 Jan"}
                  </span>
                  <A href={"CoordFamilies.dc.html"} className={"btn"} style={css("height: 34px; font-size: 13px")}>
                    {"Call guide"}
                  </A>
                </div>
                <div style={css("padding: 10px 12px; border: 1px solid #E1E7EF; border-radius: 8px; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                  <span style={css("flex: 1 1 240px")}>
                    <strong>
                      {"Owen R.’s guardian"}
                    </strong>
                    {" · coverage inactive · today"}
                  </span>
                  <A href={"CoordFamilies.dc.html"} className={"btn"} style={css("height: 34px; font-size: 13px")}>
                    {"Call guide"}
                  </A>
                </div>
                <h3 style={css("margin: 6px 0 0; font-size: 15px")}>
                  {"What sends a call to the desk"}
                </h3>
                <span style={css("font-size: 13px; color: #334155")}>
                  {"Two AI calls without a result, a promised date that passes, or an office asking for a person. Payer status calls start the business day after a decision clock passes. Your clinic sends these to the Citrusbug desk (Sending approvals)."}
                </span>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
