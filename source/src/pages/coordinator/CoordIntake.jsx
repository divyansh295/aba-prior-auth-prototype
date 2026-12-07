import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// New referral
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.chip{font-size:11px;font-weight:500;color:#075985;background:#E0F2FE;border-radius:4px;padding:1px 6px;align-self:flex-start}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:14px}\n.status{padding:10px 12px;border-radius:8px;font-size:13px}";

export default class CoordIntake extends DCLogic {
  constructor(props) { super(props); this.state = { c: -1, l: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const C = ['Sending the eligibility request (270) to Availity (live), service type BD...', 'The BD response has no ABA detail; asking again with service type MH...', 'Reading the response (271) and checking the payer rulebook...'];
    const c = this.state.c;
    const checked = c === 99;
    const st = (n, label, state, on, done) => ({ n, label, state, style: 'display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:10px;' + (done ? 'background:#ECFDF3;color:#166534;border:1px solid #BBF7D0' : on ? 'background:#F0F6FD;color:#0B4A80;border:2px solid #0B5FA5' : 'background:#FFFFFF;color:#475569;border:1px solid #E1E7EF') });
    const steps = [st('Step 1', 'Short intake', 'Done by Ana · 9:12 am', false, true), st('Step 2', 'Coverage', checked ? 'Covered' : 'Check now', !checked, checked), st('Step 3', 'First request', checked ? 'Assessment (97151)' : 'After coverage', false, checked), st('Step 4', 'Family link', this.state.l === 2 ? 'Sent 10:24 am' : 'Not sent', checked && this.state.l !== 2, this.state.l === 2)];
    const B = (k, v, s) => ({ k, v, s, ss: s.indexOf('271') >= 0 ? info : s.indexOf('Rulebook') >= 0 ? ok : neutral });
    const benefits = [
      B('Status', 'Active', 'Availity 271'),
      B('Eligible through', '31 Jan 2027 (Medicaid renews monthly)', 'Availity 271'),
      B('Plan', 'Bayou Kids Health Plan · Medicaid STAR managed care', 'Availity 271'),
      B('Service type BD (behavioral)', 'No ABA detail returned', 'Availity 271'),
      B('Service type MH (mental health)', 'Active coverage', 'Availity 271'),
      B('Copay, deductible, out-of-pocket', 'None', 'Availity 271'),
      B('Primary care doctor', 'Lisa Nguyen MD', 'Availity 271'),
      B('Other coverage', 'None found', 'Availity 271'),
      B('In network', 'Yes, Bright Steps is in network', 'Your payer list'),
      B('Prior authorization for ABA', 'Required for assessment and treatment', 'Rulebook · Texas Medicaid baseline v4')
    ];
    const R = (k, w, s, why) => ({ k, w, s, why, ss: s === 'Have it' ? ok : s === 'Ready to send' ? info : s === 'Asked' ? warn : neutral });
    const reqs = [
      R('Physician referral, signed', 'Dr. Lisa Nguyen', 'Have it', 'Page 2 of the referral fax, signed 22 Dec 2026.'),
      R('Diagnostic evaluation report', 'Kids Development Center', 'Asked', 'The plan needs the full report from a qualified evaluator, not just the diagnosis code. Sent with the signed release.'),
      R('Insurance card, both sides', 'Parent', 'Asked', 'The fax copy is the front only.'),
      R('Consents, including release of information', 'Parent', 'Asked', 'Signed in the secure link.'),
      R('Texas CCP request form for the assessment', 'You (pre-filled)', 'Ready to send', 'Filled from the intake. Any physician-only section is left blank and marked.'),
      R('BCBA named on the request', 'Clinic', 'Have it', 'Jordan Lee, BCBA, LBA, credentialed with this plan.')
    ];
    const check = () => { const go = (k) => { this.setState({ c: k }); this.t = setTimeout(() => (k + 1 < C.length ? go(k + 1) : this.setState({ c: 99 })), 850); }; go(0); };
    const send = () => { this.setState({ l: 1 }); this.t = setTimeout(() => this.setState({ l: 2 }), 1100); };
    return { steps, check, checkLabel: checked ? 'Check again' : 'Check coverage', checking: c >= 0 && c < 99, checkStep: C[Math.max(0, Math.min(c, C.length - 1))], notChecked: c === -1, checked, benefits, reqs, send, sendLabel: this.state.l === 2 ? 'Sent' : 'Send the link', sending: this.state.l === 1, sent: this.state.l === 2 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"intake"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"New referral · Emma S."}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Case "}
                  <span className={"mono"}>
                    {"BS-C-000503"}
                  </span>
                  {", started by Ana Torres from the Bayou Pediatrics referral fax at 7:52 am. Short intake, coverage, first request, then the family's secure link."}
                </p>
              </div>
              <A href={"CoordInbox.dc.html"} className={"btn"} style={css("display: inline-flex; align-items: center; text-decoration: none")}>
                {"Open the referral fax"}
              </A>
            </header>
            <ol aria-label={"Steps"} style={css("list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 8px")}>
              {(v.steps || []).map((L1_s, i1) => (
                <React.Fragment key={i1}>
                  <li style={css(L1_s?.style)}>
                    <span style={css("font-size: 12px; font-weight: 700")}>
                      {s(L1_s?.n)}
                    </span>
                    <span style={css("font-size: 14px; font-weight: 600")}>
                      {s(L1_s?.label)}
                    </span>
                    <span style={css("font-size: 12px")}>
                      {s(L1_s?.state)}
                    </span>
                  </li>
                </React.Fragment>
              ))}
            </ol>
            <section className={"card"} aria-labelledby={"si"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: baseline")}>
                <h2 id={"si"} style={css("margin: 0; font-size: 17px")}>
                  {"Short intake"}
                </h2>
                <span className={"src"}>
                  {"Blue tags show where each answer came from. Change anything that's wrong."}
                </span>
              </div>
              <div className={"grid"}>
                <label className={"fld"}>
                  {"Child's legal name"}
                  <input defaultValue={"Emma Rose Sullivan"} />
                  <span className={"chip"}>
                    {"Referral fax, page 1"}
                  </span>
                </label>
                <label className={"fld"}>
                  {"Date of birth"}
                  <input defaultValue={"02/14/2023"} />
                  <span className={"chip"}>
                    {"Referral fax, page 1"}
                  </span>
                </label>
                <label className={"fld"}>
                  {"Parent or guardian"}
                  <input defaultValue={"Rachel Sullivan (mother)"} />
                  <span className={"chip"}>
                    {"Referral fax, page 1"}
                  </span>
                </label>
                <label className={"fld"}>
                  {"Mobile"}
                  <input defaultValue={"(713) 555-0187"} />
                  <span className={"chip"}>
                    {"Referral fax, page 1"}
                  </span>
                </label>
                <label className={"fld"}>
                  {"Email"}
                  <input defaultValue={"rachel.s@example.com"} />
                  <span className={"chip"}>
                    {"Ana, by phone"}
                  </span>
                </label>
                <label className={"fld"}>
                  {"Family's language"}
                  <select>
                    <option>
                      {"English"}
                    </option>
                    <option>
                      {"Spanish"}
                    </option>
                  </select>
                  <span className={"chip"}>
                    {"Ana, by phone"}
                  </span>
                </label>
                <label className={"fld"}>
                  {"Referring doctor"}
                  <input defaultValue={"Dr. Lisa Nguyen, Bayou Pediatrics"} />
                  <span className={"chip"}>
                    {"Doctor directory · fax Verified"}
                  </span>
                </label>
                <label className={"fld"}>
                  {"Diagnosis on the referral"}
                  <input defaultValue={"F84.0 Autism spectrum disorder"} />
                  <span className={"chip"}>
                    {"Referral fax, page 2"}
                  </span>
                </label>
              </div>
              <h3 style={css("margin: 4px 0 0; font-size: 15px")}>
                {"Insurance card"}
              </h3>
              <div style={css("display: flex; gap: 14px; flex-wrap: wrap; align-items: flex-start")}>
                <div aria-label={"Card copy from the referral fax"} role={"img"} style={css("flex: 0 0 240px; height: 140px; border: 1px solid #CBD5E1; border-radius: 10px; background: #F8FAFC; padding: 12px; display: flex; flex-direction: column; gap: 6px; font-size: 11px; color: #334155")}>
                  <strong style={css("font-size: 12px; color: #0F172A")}>
                    {"BAYOU KIDS HEALTH PLAN · STAR"}
                  </strong>
                  <span>
                    {"Member: EMMA R SULLIVAN"}
                  </span>
                  <span>
                    {"Medicaid ID 900000123"}
                  </span>
                  <span>
                    {"PCP: Lisa Nguyen MD"}
                  </span>
                  <span>
                    {"Member services (713) 555-0310"}
                  </span>
                </div>
                <div style={css("flex: 1 1 300px; display: flex; flex-direction: column; gap: 6px")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Read from the card"}
                        </th>
                        <th>
                          {"Value"}
                        </th>
                        <th>
                          {"Confidence"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {"Payer"}
                        </td>
                        <td style={css("font-weight: 600")}>
                          {"Bayou Kids Health Plan (demo payer)"}
                        </td>
                        <td style={css("color: #166534; font-weight: 600")}>
                          {"0.98"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Program"}
                        </td>
                        <td style={css("font-weight: 600")}>
                          {"Medicaid STAR"}
                        </td>
                        <td style={css("color: #166534; font-weight: 600")}>
                          {"0.97"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Member ID"}
                        </td>
                        <td style={css("font-weight: 600")} className={"mono"}>
                          {"900000123"}
                        </td>
                        <td style={css("color: #166534; font-weight: 600")}>
                          {"0.96"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Name on card"}
                        </td>
                        <td style={css("font-weight: 600")}>
                          {"EMMA R SULLIVAN"}
                        </td>
                        <td style={css("color: #166534; font-weight: 600")}>
                          {"0.99"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <span className={"src"}>
                    {"Card copy on page 4 of the referral fax, read by document AI. The family will add a phone photo of both sides in the link."}
                  </span>
                </div>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"cv"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center")}>
                <h2 id={"cv"} style={css("margin: 0; font-size: 17px")}>
                  {"Coverage"}
                </h2>
                <button type={"button"} className={"btnp"} onClick={v.check}>
                  {s(v.checkLabel)}
                </button>
              </div>
              {truthy(v.checking) && (
                <>
                  <div role={"status"} className={"status"} style={css("background: #EAF2FB; color: #0B4A80")}>
                    {s(v.checkStep)}
                  </div>
                </>
              )}
              {truthy(v.notChecked) && (
                <>
                  <div className={"status"} style={css("background: #F8FAFC; color: #334155")}>
                    {"Not checked yet. The check sends the child's name, birth date and member ID to the plan through Availity and reads back the benefits."}
                  </div>
                </>
              )}
              {truthy(v.checked) && (
                <>
                  <div style={css("display: flex; flex-direction: column; gap: 12px")}>
                    <div className={"status"} style={css("background: #ECFDF3; color: #166534; font-weight: 600")}>
                      {"Covered: active Medicaid STAR. Prior authorization needed for ABA."}
                    </div>
                    <div style={css("overflow-x: auto")}>
                      <table className={"tb"}>
                        <thead>
                          <tr>
                            <th>
                              {"Item"}
                            </th>
                            <th>
                              {"Value"}
                            </th>
                            <th>
                              {"Source"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {(v.benefits || []).map((L2_b, i2) => (
                            <React.Fragment key={i2}>
                              <tr>
                                <td style={css("color: #475569")}>
                                  {s(L2_b?.k)}
                                </td>
                                <td style={css("font-weight: 600")}>
                                  {s(L2_b?.v)}
                                </td>
                                <td>
                                  <span className={"pill"} style={css(L2_b?.ss)}>
                                    {s(L2_b?.s)}
                                  </span>
                                </td>
                              </tr>
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 10px")}>
                      <div className={"status"} style={css("background: #F8FAFC")}>
                        <strong>
                          {"Who pays first:"}
                        </strong>
                        {" Bayou Kids Health Plan only. No other coverage in the response, and Medicaid always pays last."}
                      </div>
                      <div className={"status"} style={css("background: #F8FAFC")}>
                        <strong>
                          {"Family cost estimate:"}
                        </strong>
                        {" $0. Medicaid STAR has no copay or deductible for ABA."}
                      </div>
                    </div>
                    <span className={"src"}>
                      {"Response saved on the case as an eligibility record (like sample S01), checked 4 Jan 2027 at 10:21 am. Next re-check: 1 Feb."}
                    </span>
                  </div>
                </>
              )}
            </section>
            {truthy(v.checked) && (
              <>
                <section className={"card"} aria-labelledby={"fr"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                    <h2 id={"fr"} style={css("margin: 0; font-size: 17px")}>
                      {"First request: assessment (97151) to Bayou Kids Health Plan"}
                    </h2>
                    <span style={css("font-size: 13px; color: #334155")}>
                      {"Picked by the rulebook: Texas Medicaid baseline v4 (demo rules for this payer). Sent by fax to (713) 555-0300. Decision clock: 7 calendar days."}
                    </span>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Needed"}
                          </th>
                          <th>
                            {"Who provides it"}
                          </th>
                          <th>
                            {"Status"}
                          </th>
                          <th>
                            {"Why, in plain words"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.reqs || []).map((L3_r, i3) => (
                          <React.Fragment key={i3}>
                            <tr>
                              <td style={css("font-weight: 600")}>
                                {s(L3_r?.k)}
                              </td>
                              <td>
                                {s(L3_r?.w)}
                              </td>
                              <td>
                                <span className={"pill"} style={css(L3_r?.ss)}>
                                  {s(L3_r?.s)}
                                </span>
                              </td>
                              <td style={css("color: #334155")}>
                                {s(L3_r?.why)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <span className={"src"}>
                    {"The checklist re-runs every time a document, answer or rule changes."}
                  </span>
                </section>
                <section className={"card"} aria-labelledby={"ln"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <h2 id={"ln"} style={css("margin: 0; font-size: 17px")}>
                    {"Send the family's secure link"}
                  </h2>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 16px")}>
                    <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                      <div style={css("border: 1px solid #CBD5E1; border-radius: 12px; padding: 14px; background: #F8FAFC; font-size: 14px; line-height: 1.5")}>
                        <span style={css("font-size: 12px; color: #475569; display: block; margin-bottom: 6px")}>
                          {"Text to (713) 555-0187"}
                        </span>
                        {"Bright Steps ABA: welcome! Please finish Emma's sign-up (about 15 minutes). Secure link: https://brightsteps.example/s/4Fq8W (date of birth needed to open). Reply STOP to opt out."}
                      </div>
                      <span className={"src"}>
                        {"An email with the same link goes to rachel.s@example.com. No health details in either."}
                      </span>
                    </div>
                    <div style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px")}>
                      <strong>
                        {"What the family fills in"}
                      </strong>
                      <span>
                        {"1. Child · 2. Guardians · 3. Insurance (primary, secondary, tertiary) · 4. Doctors and diagnosis · 5. Current services and school · 6. Concerns · 7. Scheduling · 8. Documents · 9. Consents"}
                      </span>
                      <strong style={css("margin-top: 6px")}>
                        {"Uploads asked for"}
                      </strong>
                      <span>
                        {"Card photo, both sides · diagnostic evaluation report, if they have it"}
                      </span>
                      <strong style={css("margin-top: 6px")}>
                        {"Consents signed in the link"}
                      </strong>
                      <span>
                        {"Privacy notice · release of information to Dr. Nguyen and Kids Development Center · consent to assess and treat · texts and email · financial policy · AI disclosure"}
                      </span>
                    </div>
                  </div>
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btnp"} onClick={v.send}>
                      {s(v.sendLabel)}
                    </button>
                    <button type={"button"} className={"btn"}>
                      {"Preview the link as the family"}
                    </button>
                  </div>
                  {truthy(v.sending) && (
                    <>
                      <div role={"status"} className={"status"} style={css("background: #EAF2FB; color: #0B4A80")}>
                        {"Sending the text and email through the email and SMS provider (live)..."}
                      </div>
                    </>
                  )}
                  {truthy(v.sent) && (
                    <>
                      <div className={"status"} style={css("background: #ECFDF3; color: #166534")}>
                        {"Sent at 10:24 am. The link opens with Emma's date of birth, expires 11 Jan and locks after 5 wrong tries. Reminders: text on day 2, email on day 4, a call task for Ana on day 5. Records request to Kids Development Center goes out when the release is signed."}
                      </div>
                    </>
                  )}
                </section>
              </>
            )}
          </main>
        </div>
      </>
    );
  }
}
