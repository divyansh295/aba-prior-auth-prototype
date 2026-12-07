import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Families
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld select,.fld textarea{min-height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:8px 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class CoordFamilies extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, logged: false, m: 0, notice: '' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const E = (w, t) => ({ w, t });
    const PI = (t, s) => ({ t, s, c: s === 'Done' ? '#166534' : '#B42318', dot: 'width:10px;height:10px;border-radius:999px;flex:0 0 auto;background:' + (s === 'Done' ? '#16A34A' : '#F59E0B') });
    const fams = [
      { child: 'Liam O.', code: 'BS-C-000471', contact: 'Gabriela Ortiz (mother)', phone: '(713) 555-0164', lang: 'English', link: 'Opened · 8 of 9 done', ls: warn, need: 'Evaluation report pages 3 to 11', next: 'Day-5 call (overdue since 3 Jan)', nextStyle: 'color:#B42318;font-weight:700', owner: 'Priya Shah', nowBg: '#FEF3F2',
        now: 'Uploaded pages 1, 2 and 12 of the evaluation on 29 Dec. The text and email reminders brought nothing, so the plan now is a staff call.', tl: [E('29 Dec', 'Uploaded 3 pages of the evaluation; completeness check flagged pages 3 to 11'), E('31 Dec', 'Reminder text sent (day 2)'), E('2 Jan', 'Reminder email sent (day 4); not opened'), E('3 Jan', 'Day-5 call task created for you')],
        call: true, script: ['Introduce yourself from Bright Steps ABA and confirm you are speaking with Gabriela.', 'Say the evaluation report she uploaded is missing pages 3 to 11, and the plan needs the whole report.', 'Ask if she has the full copy, or if Bright Steps may request it from the evaluator (the release she signed covers Northside, not the evaluator).', 'Offer to resend the link now; it opens with Liam’s date of birth.'], msg: '',
        portalHello: 'Hi Gabriela', portalTitle: 'Liam’s checklist: 1 item left', portal: [PI('Evaluation report, all pages', 'Needed'), PI('Insurance card', 'Done'), PI('Consents', 'Done')] },
      { child: 'Owen R.', code: 'BS-C-000412', contact: 'Denise R. (grandmother, guardian)', phone: '(713) 555-0119', lang: 'English', link: 'No link open', ls: neutral, need: 'New coverage details', next: 'Call today', nextStyle: 'font-weight:700', owner: 'Priya Shah', nowBg: '#FEF3F2',
        now: 'The 1 Jan re-check through Availity shows Community Health Choice inactive from 1 Jan. Sessions are on hold until coverage is sorted.', tl: [E('1 Jan', 'Monthly re-check: plan inactive'), E('1 Jan', 'Sessions put on hold; BCBA and billing told'), E('2 Jan', 'Text: "Please call Bright Steps about Owen’s sign-up." (no health details)')],
        call: true, script: ['Confirm you are speaking with Denise, Owen’s guardian.', 'Explain that Owen’s Medicaid plan shows as ended on 1 January, and therapy is paused until it is active again.', 'Ask whether she received a renewal letter from Texas Medicaid, or if Owen moved to a new plan.', 'Offer to send a secure link for a photo of any new card.'], msg: '',
        portalHello: 'Hi Denise', portalTitle: 'Nothing open in the link', portal: [PI('New insurance card, if any', 'Needed')] },
      { child: 'Sofia G.', code: 'BS-C-000455', contact: 'Marisol G. (mother)', phone: '(713) 555-0141', lang: 'Spanish', link: 'No link open', ls: neutral, need: 'Nothing; payer is late', next: 'Send a status update today', nextStyle: 'font-weight:700', owner: 'Priya Shah', nowBg: '#FFF7E8',
        now: 'The plan’s 7-day clock passed on 29 Dec. The Citrusbug desk is calling the plan today. The family hasn’t heard from us since 22 Dec.', tl: [E('22 Dec', 'Request sent; family told it was sent'), E('29 Dec', 'Decision clock passed'), E('30 Dec', 'Desk payer status call started')],
        call: false, script: [], msg: 'Bright Steps ABA: una actualización sobre la solicitud de Sofía. Seguimos en contacto con el plan y le avisaremos en cuanto tengamos respuesta. No necesita hacer nada. Preguntas: (713) 555-0110.',
        portalHello: 'Hola Marisol', portalTitle: 'Nada pendiente', portal: [PI('Documentos', 'Done'), PI('Consentimientos', 'Done')] },
      { child: 'Zara H.', code: 'BS-C-000398', contact: 'Imani H. (mother)', phone: '(713) 555-0136', lang: 'English', link: 'Opened · card uploaded', ls: ok, need: 'None from the family', next: 'Your coverage check (8 Jan)', nextStyle: '', owner: 'Priya Shah', nowBg: '#ECFDF3',
        now: 'Uploaded both sides of the new employer card at 6:50 am. Nothing else needed from the family right now.', tl: [E('1 Jan', 'Text asking for a photo of any new card'), E('Today 6:50', 'Card uploaded through the link')], call: false, script: [], msg: '',
        portalHello: 'Hi Imani', portalTitle: 'All done, thank you', portal: [PI('New insurance card', 'Done')] },
      { child: 'Mateo G.', code: 'BS-C-000501', contact: 'Lucía G. (mother)', phone: '(713) 555-0172', lang: 'Spanish', link: 'Opened · 4 of 9 done', ls: info, need: 'Sections 5 to 9, card back', next: 'Text reminder 5 Jan', nextStyle: '', owner: 'Ana Torres', nowBg: '#F8FAFC',
        now: 'Started the Spanish full intake yesterday evening and stopped at section 5. The day-2 reminder goes out tomorrow at 9 am.', tl: [E('3 Jan', 'Link sent in Spanish'), E('3 Jan, 7:40 pm', 'Opened; sections 1 to 4 done')], call: false, script: [], msg: '',
        portalHello: 'Hola Lucía', portalTitle: 'Lista de Mateo: 6 pendientes', portal: [PI('Servicios actuales y escuela', 'Needed'), PI('Foto de la tarjeta, reverso', 'Needed'), PI('Consentimientos', 'Needed')] }
    ];
    const rows = fams.map((f, i) => ({ ...f, pick: () => this.setState({ sel: i, logged: false, m: 0, notice: '' }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' }));
    const s = fams[this.state.sel];
    const sendMsg = () => { this.setState({ m: 1 }); this.t = setTimeout(() => this.setState({ m: 2 }), 1000); };
    return { rows, s, log: () => this.setState({ logged: true }), logged: this.state.logged, logTime: '10:34 am', sendMsg, msgSending: this.state.m === 1, msgSent: this.state.m === 2,
      remind: () => this.setState({ notice: 'Reminder sent by text at 10:35 am (inside quiet hours). Next scheduled reminder moved back one day.' }), resend: () => this.setState({ notice: 'New link sent; the old one stops working. Expires 11 Jan.' }), notice: this.state.notice };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"families"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Families"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Secure links, reminders and calls for families with something open. Texts and emails never carry health details; the link opens with the child's date of birth."}
              </p>
            </header>
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"Child"}
                    </th>
                    <th>
                      {"Contact"}
                    </th>
                    <th>
                      {"Secure link"}
                    </th>
                    <th>
                      {"Still needed"}
                    </th>
                    <th>
                      {"Next step"}
                    </th>
                    <th>
                      {"Owner"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L1_f, i1) => (
                    <React.Fragment key={i1}>
                      <tr style={css(L1_f?.rowStyle)}>
                        <td>
                          <button type={"button"} onClick={L1_f?.pick} style={css("background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: #0B5FA5; cursor: pointer; text-decoration: underline")}>
                            {s(L1_f?.child)}
                          </button>
                          <div className={"mono"} style={css("font-size: 11px; color: #475569")}>
                            {s(L1_f?.code)}
                          </div>
                        </td>
                        <td>
                          {s(L1_f?.contact)}
                          <div style={css("font-size: 12px; color: #475569")}>
                            {s(L1_f?.lang)}
                          </div>
                        </td>
                        <td>
                          <span className={"pill"} style={css(L1_f?.ls)}>
                            {s(L1_f?.link)}
                          </span>
                        </td>
                        <td>
                          {s(L1_f?.need)}
                        </td>
                        <td style={css(L1_f?.nextStyle)}>
                          {s(L1_f?.next)}
                        </td>
                        <td style={css("white-space: nowrap")}>
                          {s(L1_f?.owner)}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              <div className={"src"} style={css("padding: 10px 12px")}>
                {"Source: parent links and the reminder schedule (text day 2, email day 4, staff call day 5; quiet hours 9 am to 7 pm, no Sundays)."}
              </div>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 16px; align-items: start")}>
              <section className={"card"} aria-labelledby={"dt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                <h2 id={"dt"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {s(v.s?.child)}{" · "}{s(v.s?.contact)}
                </h2>
                <div style={css(`padding: 10px 12px; border-radius: 8px; background: ${s(v.s?.nowBg)}; font-size: 13px`)}>
                  {s(v.s?.now)}
                </div>
                <h3 style={css("margin: 4px 0 0; font-size: 15px")}>
                  {"What has happened"}
                </h3>
                {(v.s?.tl || []).map((L2_e, i2) => (
                  <React.Fragment key={i2}>
                    <div style={css("display: grid; grid-template-columns: 90px 1fr; gap: 10px; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #EEF2F6")}>
                      <span style={css("color: #475569")}>
                        {s(L2_e?.w)}
                      </span>
                      <span>
                        {s(L2_e?.t)}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
                {truthy(v.s?.call) && (
                  <>
                    <div style={css("border: 1px solid #E1E7EF; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 8px")}>
                      <h3 style={css("margin: 0; font-size: 15px")}>
                        {"Call guide · "}{s(v.s?.phone)}
                      </h3>
                      {(v.s?.script || []).map((L3_l, i3) => (
                        <React.Fragment key={i3}>
                          <div style={css("font-size: 13px; display: flex; gap: 8px")}>
                            <span style={css("color: #0B5FA5; font-weight: 700")}>
                              {"›"}
                            </span>
                            <span>
                              {s(L3_l)}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px")}>
                        <label className={"fld"}>
                          {"Outcome"}
                          <select>
                            <option>
                              {"Reached the parent"}
                            </option>
                            <option>
                              {"Left a voicemail (no health details)"}
                            </option>
                            <option>
                              {"Wrong number"}
                            </option>
                            <option>
                              {"Asked to call back"}
                            </option>
                            <option>
                              {"Parent asked us to stop texting"}
                            </option>
                          </select>
                        </label>
                        <label className={"fld"}>
                          {"Promised date"}
                          <select>
                            <option>
                              {"No date"}
                            </option>
                            <option>
                              {"Today"}
                            </option>
                            <option>
                              {"Tomorrow"}
                            </option>
                            <option>
                              {"This week"}
                            </option>
                          </select>
                        </label>
                      </div>
                      <label className={"fld"}>
                        {"Note"}
                        <textarea rows={"2"} />
                      </label>
                      <div>
                        <button type={"button"} className={"btnp"} onClick={v.log}>
                          {"Log the call"}
                        </button>
                      </div>
                      {truthy(v.logged) && (
                        <>
                          <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                            {"Logged on the case at "}{s(v.logTime)}{". The call task is closed; if a date was promised, a check is set for that day."}
                          </div>
                        </>
                      )}
                    </div>
                  </>
                )}
                {truthy(v.s?.msg) && (
                  <>
                    <div style={css("border: 1px solid #E1E7EF; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 8px")}>
                      <h3 style={css("margin: 0; font-size: 15px")}>
                        {"Message to send"}
                      </h3>
                      <p style={css("margin: 0; font-size: 14px; line-height: 1.5; padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                        {s(v.s?.msg)}
                      </p>
                      <span className={"src"}>
                        {"Template \"Status update, no action\" v2 · approved by Citrusbug compliance · text and email"}
                      </span>
                      <div>
                        <button type={"button"} className={"btnp"} onClick={v.sendMsg}>
                          {"Send now"}
                        </button>
                      </div>
                      {truthy(v.msgSending) && (
                        <>
                          <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                            {"Checking quiet hours (9 am to 7 pm) and sending through the email and SMS provider (live)..."}
                          </div>
                        </>
                      )}
                      {truthy(v.msgSent) && (
                        <>
                          <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                            {"Sent at 10:33 am by text and email. Logged on the case."}
                          </div>
                        </>
                      )}
                    </div>
                  </>
                )}
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                  <button type={"button"} className={"btn"} onClick={v.remind}>
                    {"Send a reminder now"}
                  </button>
                  <button type={"button"} className={"btn"} onClick={v.resend}>
                    {"Send a new link"}
                  </button>
                </div>
                {truthy(v.notice) && (
                  <>
                    <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                      {s(v.notice)}
                    </div>
                  </>
                )}
              </section>
              <section className={"card"} aria-labelledby={"pp"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px; align-items: center")}>
                <h2 id={"pp"} style={css("margin: 0; font-size: 17px; align-self: flex-start")}>
                  {"What the family sees"}
                </h2>
                <div style={css("width: 300px; max-width: 100%; border: 10px solid #0F172A; border-radius: 34px; overflow: hidden; background: #FFFFFF")}>
                  <div style={css("background: #0B5FA5; color: #FFFFFF; padding: 14px 16px; display: flex; flex-direction: column; gap: 2px")}>
                    <strong style={css("font-size: 15px")}>
                      {"Bright Steps ABA"}
                    </strong>
                    <span style={css("font-size: 12px")}>
                      {s(v.s?.portalHello)}
                    </span>
                  </div>
                  <div style={css("padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; font-size: 13px")}>
                    <span style={css("font-weight: 600")}>
                      {s(v.s?.portalTitle)}
                    </span>
                    {(v.s?.portal || []).map((L4_p, i4) => (
                      <React.Fragment key={i4}>
                        <div style={css("display: flex; gap: 8px; align-items: center; padding: 10px; border: 1px solid #E1E7EF; border-radius: 10px")}>
                          <span style={css(L4_p?.dot)}></span>
                          <span style={css("flex: 1")}>
                            {s(L4_p?.t)}
                          </span>
                          <span style={css(`font-size: 12px; font-weight: 600; color: ${s(L4_p?.c)}`)}>
                            {s(L4_p?.s)}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    <span style={css("font-size: 12px; color: #475569")}>
                      {"Questions? Call (713) 555-0110."}
                    </span>
                  </div>
                </div>
                <span className={"src"}>
                  {"The family's full panel comes with the parent view. Opened by date of birth; expires after 7 days; locks after 5 wrong tries."}
                </span>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
