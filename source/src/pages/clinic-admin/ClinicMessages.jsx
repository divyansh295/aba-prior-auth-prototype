import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Messages and calls
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:14px}\n.row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #EEF2F6;font-size:13px;flex-wrap:wrap;align-items:center}\n.sel{height:36px;border:1px solid #CBD5E1;border-radius:8px;padding:0 8px;font:inherit;font-size:13px;color:#0F172A;background:#FFFFFF}";

export default class ClinicMessages extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 0, lint: 0, test: 0, saved: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const items = [
      { label: 'Parent text', tpl: 'Parent: items needed · text · v3', meta: 'Text from (713) 555-0112 · 9 am to 7 pm', hasSubject: false, subject: '', body: 'Bright Steps ABA: we need 3 items to continue. Secure checklist: https://brightsteps.example/s/7Kx2Q (date of birth needed to open). Reply STOP to opt out.', count: '155 characters · 1 text', bg: '#F8FAFC', kind: 'text' },
      { label: 'Parent email', tpl: 'Parent: items needed · email · v3', meta: 'From Bright Steps ABA <no-reply@brightsteps.example> · reply to intake@brightsteps.example', hasSubject: true, subject: 'Bright Steps ABA needs 3 items from you', body: 'Hi Maria,\nThanks for starting with Bright Steps ABA. We need 3 items from you before we can move to the next step. It takes about 5 minutes.\nhttps://brightsteps.example/s/7Kx2Q\nYou’ll be asked for your child’s date of birth to open it. The link works for 7 days.\nQuestions? Call (713) 555-0110.\nThe Bright Steps team', count: 'Email · link expires in 7 days · locks after 5 wrong tries', bg: '#FFFFFF', kind: 'email' },
      { label: 'Spanish email', tpl: 'Parent: items needed (Spanish) · email · v3', meta: 'From Bright Steps ABA <no-reply@brightsteps.example>', hasSubject: true, subject: 'Bright Steps ABA necesita 3 documentos', body: 'Hola Lucía,\nGracias por elegir Bright Steps ABA. Necesitamos 3 documentos antes del siguiente paso. Toma unos 5 minutos.\nhttps://brightsteps.example/s/9Rm4T\nPara abrirlo, le pediremos la fecha de nacimiento de su hijo o hija. El enlace funciona por 7 días.\nThe Bright Steps team', count: 'Email · Spanish', bg: '#FFFFFF', kind: 'email' },
      { label: 'Doctor call', tpl: 'Doctor follow-up call script · v2.1', meta: 'AI call to the office business line · recorded · says it is automated', hasSubject: false, subject: '', body: 'Hello, this is an automated assistant calling for Bright Steps ABA. This call is recorded. Am I speaking with Bayou Pediatrics?\nI’m following up on a form we faxed for the doctor to sign. Could I speak with whoever handles forms and faxes?\n(After the office is confirmed) The patient’s first name is Noah, date of birth February 3rd, 2020. The case code on the cover is BS-C-000462.', count: 'Patient details only after the office is confirmed', bg: '#F8FAFC', kind: 'call' },
      { label: 'Voicemail', tpl: 'Voicemail · v2', meta: 'Left only when no one answers', hasSubject: false, subject: '', body: 'Hello, this is an automated assistant calling for Bright Steps ABA about a form we faxed for the doctor. Please call Priya at 713 555 0110. Thank you.', count: 'No patient details', bg: '#F8FAFC', kind: 'call' }
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabs = items.map((x, i) => ({ label: x.label, on: this.state.tab === i ? 'true' : 'false', pick: () => this.setState({ tab: i, lint: 0, test: 0 }), style: pill(this.state.tab === i) }));
    const p = items[this.state.tab];
    const lint = () => { this.setState({ lint: 1, test: 0 }); this.t = setTimeout(() => this.setState({ lint: 2 }), 900); };
    const test = () => { this.setState({ test: 1, lint: 0 }); this.t = setTimeout(() => this.setState({ test: 2 }), 1300); };
    const testLabel = p.kind === 'call' ? 'Placing a test call to your mobile from the voice agent test number (Retell AI, test)...' : p.kind === 'text' ? 'Sending a test text through the email and SMS provider (test mode)...' : 'Sending a test email through the email and SMS provider (test mode)...';
    const testDone = p.kind === 'call' ? 'Test call placed to your mobile. The recording is kept for 30 days in the activity log.' : 'Sent to kavya.r@brightsteps.example and your mobile with sample values, marked TEST.';
    return { tabs, p, lint, linting: this.state.lint === 1, linted: this.state.lint === 2, test, testing: this.state.test === 1, tested: this.state.test === 2, testLabel, testDone, save: () => this.setState({ saved: true }), saved: this.state.saved };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"messages"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Messages and calls"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"How texts, emails and AI calls sound when they go out in your name. The wording comes from templates approved by Citrusbug compliance; you set the names, numbers, languages and hours."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.save}>
                {"Save"}
              </button>
            </header>
            {truthy(v.saved) && (
              <>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                  {"Saved. New messages use these settings; messages already sent are unchanged."}
                </div>
              </>
            )}
            <section className={"card"} aria-labelledby={"sd"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
              <h2 id={"sd"} style={css("margin: 0; font-size: 17px")}>
                {"Sender names and numbers"}
              </h2>
              <div className={"grid"}>
                <label className={"fld"}>
                  {"Email from name"}
                  <input defaultValue={"Bright Steps ABA"} />
                </label>
                <div className={"fld"}>
                  <span>
                    {"Email from address"}
                  </span>
                  <input defaultValue={"no-reply@brightsteps.example"} aria-label={"Email from address"} />
                  <span className={"src"} style={css("font-weight: 400")}>
                    {"Your domain verified for sending on 6 Dec 2026"}
                  </span>
                </div>
                <label className={"fld"}>
                  {"Replies go to"}
                  <input defaultValue={"intake@brightsteps.example"} />
                </label>
                <div className={"fld"}>
                  <span>
                    {"Text messages come from"}
                  </span>
                  <input defaultValue={"(713) 555-0112"} aria-label={"Text number"} />
                  <span className={"src"} style={css("font-weight: 400")}>
                    {"Registered for business texting, approved 7 Dec 2026"}
                  </span>
                </div>
                <label className={"fld"}>
                  {"Callback number in messages"}
                  <input defaultValue={"(713) 555-0110"} />
                </label>
                <label className={"fld"}>
                  {"Name the AI caller gives"}
                  <input defaultValue={"an automated assistant calling for Bright Steps ABA"} />
                </label>
                <label className={"fld"}>
                  {"Person doctors' offices should ask for"}
                  <select>
                    <option>
                      {"Priya"}
                    </option>
                    <option>
                      {"Ana"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"Sign-off on emails"}
                  <input defaultValue={"The Bright Steps team"} />
                </label>
              </div>
              <span className={"src"}>
                {"Messages never carry health details: no diagnosis, service, payer or full child name. The check runs on your sign-off too."}
              </span>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"lg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 2px")}>
                <h2 id={"lg"} style={css("margin: 0 0 6px; font-size: 17px")}>
                  {"Languages"}
                </h2>
                <div className={"row"}>
                  <span>
                    <strong>
                      {"English"}
                    </strong>
                    {" · default"}
                  </span>
                  <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                    {"On"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    <strong>
                      {"Spanish"}
                    </strong>
                    {" · used for 9 families now"}
                  </span>
                  <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                    {"On"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Other languages"}
                  </span>
                  <button type={"button"} className={"btn"} style={css("height: 34px; font-size: 13px")}>
                    {"Request a language"}
                  </button>
                </div>
                <span className={"src"} style={css("padding-top: 8px")}>
                  {"Each family gets messages and the secure link in the language chosen at intake. A new language needs translated templates and a compliance check by Citrusbug first."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"qh"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 2px")}>
                <h2 id={"qh"} style={css("margin: 0 0 6px; font-size: 17px")}>
                  {"Hours"}
                </h2>
                <div className={"row"}>
                  <span>
                    {"Texts and emails to families"}
                    <br />
                    <span className={"src"}>
                      {"Platform: 9 am to 8 pm, family's time zone"}
                    </span>
                  </span>
                  <select className={"sel"}>
                    <option>
                      {"9 am to 7 pm"}
                    </option>
                    <option>
                      {"9 am to 8 pm"}
                    </option>
                    <option>
                      {"10 am to 6 pm"}
                    </option>
                  </select>
                </div>
                <div className={"row"}>
                  <span>
                    {"Sundays"}
                  </span>
                  <select className={"sel"}>
                    <option>
                      {"No texts or emails"}
                    </option>
                    <option>
                      {"Same as weekdays"}
                    </option>
                  </select>
                </div>
                <div className={"row"}>
                  <span>
                    {"AI calls to doctors' offices"}
                    <br />
                    <span className={"src"}>
                      {"Platform: 9:30 am to 4 pm, office's time"}
                    </span>
                  </span>
                  <select className={"sel"}>
                    <option>
                      {"9:30 am to 4 pm, not 12 to 1 pm"}
                    </option>
                    <option>
                      {"9:30 am to 4 pm"}
                    </option>
                  </select>
                </div>
                <div className={"row"}>
                  <span>
                    {"Calls to one office in a day"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"At most 1 (platform)"}
                  </span>
                </div>
                <span className={"src"} style={css("padding-top: 8px")}>
                  {"You can narrow these hours, not widen them."}
                </span>
              </section>
            </div>
            <section className={"card"} aria-labelledby={"pv"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"pv"} style={css("margin: 0; font-size: 17px")}>
                {"Preview with your settings"}
              </h2>
              <div role={"tablist"} aria-label={"Template"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                {(v.tabs || []).map((L1_t, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                      {s(L1_t?.label)}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 16px; align-items: start")}>
                <div style={css(`border: 1px solid #CBD5E1; border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 8px; background: ${s(v.p?.bg)}`)}>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {s(v.p?.meta)}
                  </span>
                  {truthy(v.p?.hasSubject) && (
                    <>
                      <span style={css("font-size: 14px; font-weight: 700")}>
                        {s(v.p?.subject)}
                      </span>
                    </>
                  )}
                  <p style={css("margin: 0; font-size: 14px; line-height: 1.55; white-space: pre-line")}>
                    {s(v.p?.body)}
                  </p>
                  <span className={"src"}>
                    {s(v.p?.count)}
                  </span>
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                  <div style={css("font-size: 13px; padding: 12px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                    <span style={css("font-weight: 600")}>
                      {"Template"}
                    </span>
                    <span>
                      {s(v.p?.tpl)}
                    </span>
                    <span className={"src"}>
                      {"Approved by Citrusbug compliance · filled with your sender settings"}
                    </span>
                  </div>
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btn"} onClick={v.lint}>
                      {"Check for health details"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.test}>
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
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"No health details found, including your sign-off."}
                      </div>
                    </>
                  )}
                  {truthy(v.testing) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {s(v.testLabel)}
                      </div>
                    </>
                  )}
                  {truthy(v.tested) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {s(v.testDone)}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"ai"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ai"} style={css("margin: 0; font-size: 17px")}>
                {"Telling families about AI"}
              </h2>
              <p style={css("margin: 0; padding: 12px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px; line-height: 1.55")}>
                {"Bright Steps ABA uses software with artificial intelligence to read documents, draft paperwork and make reminder calls. A Bright Steps clinician reviews and signs every treatment document. You can ask us how AI was used for your child at any time."}
              </p>
              <span style={css("font-size: 13px; color: #334155")}>
                {"Shown in the consent step of the parent link (English and Spanish) and in the footer of every plan. Reviewed by you on 8 Dec 2026."}
              </span>
              <label className={"fld"}>
                {"Add a sentence of your own (optional)"}
                <input defaultValue={""} placeholder={"For example, who to call with questions"} />
              </label>
              <span className={"src"}>
                {"Base wording by Citrusbug for Texas disclosure rules; it can be added to but not shortened. The platform keeps a record of where AI was used for each child."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
