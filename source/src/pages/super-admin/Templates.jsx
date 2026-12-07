import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Outreach templates
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.row{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #EEF2F6;font-size:13px}";

export default class Templates extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, lint: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', draft = 'background:#FEF3C7;color:#92400E';
    const T = (name, channel, state, ver, subject, body, lint, bad) => ({ name, channel, state, ss: state === 'Approved' ? ok : draft, ver, subject, hasSubject: !!subject, body, lint, bad });
    const items = [
      T('Parent: items needed', 'Email', 'Approved', 'v3 · approved by compliance 20 Dec 2026', '[clinic_name] needs [item_count] items from you', 'Hi [first_name],\nThanks for starting with [clinic_name]. We need [item_count] items from you before we can move to the next step. It takes about 5 minutes.\n[secure_link]\nYou’ll be asked for your child’s date of birth to open it. The link works for 7 days.\nQuestions? Call [clinic_phone].', 'No health details found. Ready to use.', false),
      T('Parent: items needed', 'Text', 'Approved', 'v3 · approved 20 Dec 2026', '', '[clinic_name]: we need [item_count] items to continue. Secure checklist: [secure_link] (date of birth needed to open). Reply STOP to opt out.', 'No health details found. Ready to use.', false),
      T('Parent: reminder', 'Text', 'Approved', 'v2 · approved 20 Dec 2026', '', '[clinic_name]: [item_count] items still needed. [secure_link]', 'No health details found. Ready to use.', false),
      T('Parent: items needed (Spanish)', 'Email', 'Approved', 'v3 · approved 20 Dec 2026', '[clinic_name] necesita [item_count] documentos', 'Hola [first_name],\nGracias por elegir [clinic_name]. Necesitamos [item_count] documentos antes del siguiente paso. Toma unos 5 minutos.\n[secure_link]\nPara abrirlo, le pediremos la fecha de nacimiento de su hijo o hija. El enlace funciona por 7 días.', 'No health details found. Ready to use.', false),
      T('Parent: approval reminder (draft)', 'Text', 'Draft', 'v1 · draft by Divyansh, 3 Jan 2027', '', '[clinic_name]: [first_name]’s ABA therapy approval with Medicaid ends in [days_left] days. Please upload the new form.', 'Blocked: "ABA", "therapy" and "Medicaid" are health details. Suggested: "[clinic_name]: we need 1 item from you. [secure_link]"', true),
      T('Doctor follow-up call script', 'Voice', 'Approved', 'v2.1 · approved 18 Dec 2026', '', 'Hello, this is an automated assistant calling for [clinic_name]. This call is recorded. Am I speaking with [practice_name]?\nI’m following up on a form we faxed for the doctor to sign. Could I speak with whoever handles forms and faxes?\n(After the office is confirmed) The patient’s first name is [child_first_name], date of birth [dob]. The case code on the cover is [case_code].\nDid you receive it? If not, I can send it again now.', 'Patient details appear only after the office is confirmed. Ready to use.', false),
      T('Voicemail', 'Voice', 'Approved', 'v2 · approved 18 Dec 2026', '', 'Hello, this is an automated assistant calling for [clinic_name] about a form we faxed for the doctor. Please call [clinic_phone]. Thank you.', 'No health details found. Ready to use.', false),
      T('Payer status call script', 'Voice', 'Draft', 'v0.3 · draft, not live', '', 'This is an automated assistant calling for [clinic_name], NPI [clinic_npi], about prior authorization request [payer_reference] received on [received_date]. Can you tell me the status and the decision date?', 'Allowed: this call goes to the payer under the clinic’s authority. Not yet approved for live use.', false),
      T('Records request to evaluator', 'Fax', 'Approved', 'v1 · approved 15 Dec 2026', 'Records request', 'Please send the complete diagnostic evaluation report, all pages, for the patient named on the attached release. Fax to [clinic_fax] with this cover sheet on top. Case code [case_code].', 'Fax to a covered provider with a signed release: minimum necessary wording. Ready to use.', false)
    ];
    const i = this.state.sel, t = items[i];
    const list = items.map((x, k) => ({ ...x, pick: () => this.setState({ sel: k, lint: 0 }), style: 'display:flex;flex-direction:column;gap:6px;align-items:flex-start;width:100%;padding:10px;border-radius:10px;font:inherit;cursor:pointer;' + (k === i ? 'border:1px solid #0B5FA5;background:#F0F6FD' : 'border:1px solid #E1E7EF;background:#FFFFFF') }));
    return { items: list, t, lint: () => { this.setState({ lint: 1 }); this.t = setTimeout(() => this.setState({ lint: 2 }), 900); }, linting: this.state.lint === 1, linted: this.state.lint === 2, lintBg: t.bad ? '#FEF3F2' : '#ECFDF3', lintFg: t.bad ? '#991B1B' : '#166534',
      banned: ['autism', 'ABA', 'therapy', 'behavior', 'diagnosis', 'evaluation', 'Medicaid', 'authorization', 'treatment', 'BCBA', 'F84', '97153'] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"templates"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Outreach templates"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Platform-wide wording for parent messages, doctor faxes and call scripts. Clinics can change sender names and language, not the rules below."}
              </p>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 18px; align-items: flex-start")}>
              <section className={"card"} aria-labelledby={"ls"} style={css("flex: 1 1 280px; max-width: 340px; padding: 14px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"ls"} style={css("margin: 0 0 4px; font-size: 15px")}>
                  {"Templates · 9"}
                </h2>
                {(v.items || []).map((L1_i, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} onClick={L1_i?.pick} style={css(L1_i?.style)}>
                      <span style={css("font-size: 13px; font-weight: 600; text-align: left")}>
                        {s(L1_i?.name)}
                      </span>
                      <span style={css("display: flex; gap: 6px; flex-wrap: wrap")}>
                        <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                          {s(L1_i?.channel)}
                        </span>
                        <span className={"pill"} style={css(L1_i?.ss)}>
                          {s(L1_i?.state)}
                        </span>
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </section>
              <section className={"card"} aria-labelledby={"ed"} style={css("flex: 999 1 520px; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 14px")}>
                <div style={css("display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center")}>
                  <h2 id={"ed"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.t?.name)}
                  </h2>
                  <span className={"src"}>
                    {s(v.t?.ver)}
                  </span>
                </div>
                {truthy(v.t?.hasSubject) && (
                  <>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-size: 12px; font-weight: 600; color: #475569")}>
                        {"Subject"}
                      </span>
                      <p style={css("margin: 0; padding: 10px 12px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px")}>
                        {s(v.t?.subject)}
                      </p>
                    </div>
                  </>
                )}
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <span style={css("font-size: 12px; font-weight: 600; color: #475569")}>
                    {"Body"}
                  </span>
                  <p style={css("margin: 0; padding: 12px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px; line-height: 1.55; white-space: pre-line")}>
                    {s(v.t?.body)}
                  </p>
                </div>
                <span className={"src"}>
                  {"Fields in square brackets are filled for each message. Allowed: [first_name], [item_count], [secure_link], [clinic_name], [clinic_phone], [days_left]."}
                </span>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                  <button type={"button"} className={"btnp"} onClick={v.lint}>
                    {"Check for health details"}
                  </button>
                  <button type={"button"} className={"btn"}>
                    {"Edit"}
                  </button>
                  <button type={"button"} className={"btn"}>
                    {"Send a test to me"}
                  </button>
                </div>
                {truthy(v.linting) && (
                  <>
                    <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                      {"Checking the wording against the health-details list..."}
                    </div>
                  </>
                )}
                {truthy(v.linted) && (
                  <>
                    <div style={css(`padding: 10px 12px; border-radius: 8px; background: ${s(v.lintBg)}; color: ${s(v.lintFg)}; font-size: 13px`)}>
                      {s(v.t?.lint)}
                    </div>
                  </>
                )}
              </section>
            </div>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"rl"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 4px")}>
                <h2 id={"rl"} style={css("margin: 0 0 6px; font-size: 17px")}>
                  {"Sending rules"}
                </h2>
                <div className={"row"}>
                  <span>
                    {"Quiet hours"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Only 9 am to 8 pm in the family's time zone"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Parent reminders"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Day 2 text, day 4 email, day 5 staff call task"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Secure link"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Opens with child's date of birth; expires in 7 days"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Failed date-of-birth tries"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Locks after 5; staff resend"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Languages"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"English, Spanish"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"AI calls"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Business lines only, 9:30 am to 4 pm office time, says it is automated and recorded"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Texts"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Only with consent from intake; STOP honored at once"}
                  </span>
                </div>
              </section>
              <section className={"card"} aria-labelledby={"hd"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"hd"} style={css("margin: 0; font-size: 17px")}>
                  {"Words never allowed in email, text or voicemail"}
                </h2>
                <div style={css("display: flex; flex-wrap: wrap; gap: 6px")}>
                  {(v.banned || []).map((L2_b, i2) => (
                    <React.Fragment key={i2}>
                      <span className={"pill"} style={css("background: #FEF3F2; color: #991B1B")}>
                        {s(L2_b)}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
                <span className={"src"}>
                  {"Plus any payer or plan name, any diagnosis or procedure code, and the child's full name. The check runs on every save and on every message before it sends."}
                </span>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
