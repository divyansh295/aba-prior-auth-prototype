import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Data and privacy
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #EEF2F6;font-size:13px;flex-wrap:wrap;align-items:center}\n.sel{height:36px;border:1px solid #CBD5E1;border-radius:8px;padding:0 8px;font:inherit;font-size:13px;color:#0F172A;background:#FFFFFF;max-width:100%}";

export default class ClinicPrivacy extends DCLogic {
  constructor(props) { super(props); this.state = { a: 0, ex: 0 }; }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); }
  renderVals() {
    const approve = () => { this.setState({ a: 1 }); this.t1 = setTimeout(() => this.setState({ a: 2 }), 1000); };
    const exportRec = () => { this.setState({ ex: 1 }); this.t2 = setTimeout(() => this.setState({ ex: 2 }), 1500); };
    return { idle: this.state.a === 0, approve, opening: this.state.a === 1, approved: this.state.a === 2, decline: () => this.setState({ a: 3 }), declined: this.state.a === 3, endNow: () => this.setState({ a: 0 }), exportRec, building: this.state.ex === 1, built: this.state.ex === 2 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"privacy"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Data and privacy"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Who at Citrusbug can see your data and when, what your agreement allows, how long records are kept, and how to export a child's full record."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"sa"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #F5C77E")}>
              <h2 id={"sa"} style={css("margin: 0; font-size: 17px")}>
                {"Support access request · waiting for you"}
              </h2>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px; font-size: 13px")}>
                <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                  <div style={css("color: #475569; font-size: 12px")}>
                    {"Who"}
                  </div>
                  <div style={css("font-weight: 600")}>
                    {"Ravi P., Citrusbug support"}
                  </div>
                  <div>
                    {"Works in the US"}
                  </div>
                </div>
                <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                  <div style={css("color: #475569; font-size: 12px")}>
                    {"What they would see"}
                  </div>
                  <div style={css("font-weight: 600")}>
                    {"One case: "}
                    <span className={"mono"}>
                      {"BS-C-000488"}
                    </span>
                  </div>
                  <div>
                    {"Harper J.'s documents and approvals only"}
                  </div>
                </div>
                <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                  <div style={css("color: #475569; font-size: 12px")}>
                    {"Why"}
                  </div>
                  <div style={css("font-weight: 600")}>
                    {"Letter reading error"}
                  </div>
                  <div>
                    {"The decision letter parser read 52 units where the letter says 520"}
                  </div>
                </div>
                <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                  <div style={css("color: #475569; font-size: 12px")}>
                    {"How long"}
                  </div>
                  <div style={css("font-weight: 600")}>
                    {"1 hour from approval"}
                  </div>
                  <div>
                    {"Asked today at 8:55 am"}
                  </div>
                </div>
              </div>
              {truthy(v.idle) && (
                <>
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>
                    <button type={"button"} className={"btnp"} onClick={v.approve}>
                      {"Approve for 1 hour"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.decline}>
                      {"Decline"}
                    </button>
                    <span style={css("font-size: 12px; color: #475569")}>
                      {"Or fix it yourself: Priya can correct the units on the approval and the parser learns from the correction."}
                    </span>
                  </div>
                </>
              )}
              {truthy(v.opening) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Opening a 1-hour session for Ravi P., limited to case BS-C-000488..."}
                  </div>
                </>
              )}
              {truthy(v.approved) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Approved by Kavya R. Access ends at 11:22 am on its own, or when you end it. Every page Ravi opens is in the activity log. "}
                    <button type={"button"} className={"btn"} onClick={v.endNow} style={css("height: 30px; font-size: 12px; margin-left: 6px")}>
                      {"End now"}
                    </button>
                  </div>
                </>
              )}
              {truthy(v.declined) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #991B1B; font-size: 13px")}>
                    {"Declined. Ravi P. is told without any case details; Priya gets a task to correct the units by hand."}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"ss"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ss"} style={css("margin: 0; font-size: 17px")}>
                {"Citrusbug access to your clinic"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Person"}
                      </th>
                      <th>
                        {"Access"}
                      </th>
                      <th>
                        {"Why"}
                      </th>
                      <th>
                        {"Approved by"}
                      </th>
                      <th>
                        {"When"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                      <th>
                        <span style={css("position: absolute; left: -9999px")}>
                          {"Action"}
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Meera S. and the desk team"}
                      </td>
                      <td>
                        {"Escalated tasks only"}
                      </td>
                      <td>
                        {"Standing delegation for the authorization desk"}
                      </td>
                      <td>
                        {"Kavya R., 3 Dec 2026"}
                      </td>
                      <td>
                        {"Until revoked"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"Active"}
                        </span>
                      </td>
                      <td>
                        <button type={"button"} className={"btn"} style={css("height: 32px; font-size: 13px; color: #B42318; border-color: #F3B8B2")}>
                          {"Revoke"}
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Divyansh"}
                      </td>
                      <td>
                        {"Clinic settings only, no patient data"}
                      </td>
                      <td>
                        {"Add second fax line"}
                      </td>
                      <td>
                        {"Kavya R."}
                      </td>
                      <td>
                        {"4 Jan, 9:00 to 10:00 am"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                          {"Ended"}
                        </span>
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Ravi P."}
                      </td>
                      <td>
                        {"One case: "}
                        <span className={"mono"}>
                          {"BS-C-000398"}
                        </span>
                      </td>
                      <td>
                        {"Check a payer letter the parser misread"}
                      </td>
                      <td>
                        {"Kavya R."}
                      </td>
                      <td>
                        {"30 Dec, 2:10 to 3:10 pm"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                          {"Ended"}
                        </span>
                      </td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Citrusbug staff outside the US never see patient data; they work on synthetic data and, with your approval, on settings only."}
              </span>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"ba"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 2px")}>
                <h2 id={"ba"} style={css("margin: 0 0 6px; font-size: 17px")}>
                  {"Your agreement and data-use choices"}
                </h2>
                <div className={"row"}>
                  <span>
                    {"Business associate agreement"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Signed 2 Dec 2026 · renews 2 Dec 2027"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Removing names and IDs to make data anonymous (Safe Harbor)"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Allowed"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Pooled payer decision counts with other clinics"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Opted in"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"AI model training on your records"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Never (platform rule)"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Access from outside the US"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Not allowed"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Sale of data"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Never"}
                  </span>
                </div>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap; padding-top: 10px")}>
                  <button type={"button"} className={"btn"} style={css("height: 36px; font-size: 13px")}>
                    {"View signed BAA (PDF)"}
                  </button>
                  <button type={"button"} className={"btn"} style={css("height: 36px; font-size: 13px")}>
                    {"Ask for an amendment"}
                  </button>
                </div>
                <span className={"src"} style={css("padding-top: 8px")}>
                  {"Choices change only by a signed amendment. Opting out of pooled counts takes effect within 30 days."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"rt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 2px")}>
                <h2 id={"rt"} style={css("margin: 0 0 6px; font-size: 17px")}>
                  {"How long records are kept"}
                </h2>
                <div className={"row"}>
                  <span>
                    {"Closed cases"}
                  </span>
                  <select className={"sel"}>
                    <option>
                      {"7 years after closing, or until age 21 if later"}
                    </option>
                    <option>
                      {"10 years after closing"}
                    </option>
                    <option>
                      {"7 years after closing"}
                    </option>
                  </select>
                </div>
                <div className={"row"}>
                  <span>
                    {"Call recordings (transcripts stay with the case)"}
                  </span>
                  <select className={"sel"}>
                    <option>
                      {"30 days"}
                    </option>
                    <option>
                      {"90 days"}
                    </option>
                    <option>
                      {"1 year"}
                    </option>
                  </select>
                </div>
                <div className={"row"}>
                  <span>
                    {"Activity log"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"6 years at least (platform)"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Uploaded CSV files"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Deleted once read"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Delete a closed case early"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Clinic admin, with a reason; runs after 7 days"}
                  </span>
                </div>
                <span className={"src"} style={css("padding-top: 8px")}>
                  {"Pick the period your state and payer contracts require; your compliance adviser should confirm it. Citrusbug can't advise on which rule applies to you."}
                </span>
              </section>
            </div>
            <section className={"card"} aria-labelledby={"ex"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"ex"} style={css("margin: 0; font-size: 17px")}>
                {"Export a child's full record"}
              </h2>
              <span style={css("font-size: 13px; color: #334155")}>
                {"For a family's request for their records, a transfer to another provider, or an audit. Includes every document, form, message, call transcript, payer decision, approval and the record of where AI was used."}
              </span>
              <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end")}>
                <label className={"fld"} style={css("flex: 1 1 260px")}>
                  {"Child"}
                  <select>
                    <option>
                      {"Ethan C. · BS-C-000457"}
                    </option>
                    <option>
                      {"Noah W. · BS-C-000462"}
                    </option>
                    <option>
                      {"Liam O. · BS-C-000471"}
                    </option>
                  </select>
                </label>
                <label className={"fld"} style={css("flex: 0 1 220px")}>
                  {"Format"}
                  <select>
                    <option>
                      {"PDF bundle and CSV files (ZIP)"}
                    </option>
                    <option>
                      {"PDF bundle only"}
                    </option>
                  </select>
                </label>
                <button type={"button"} className={"btnp"} onClick={v.exportRec}>
                  {"Build export"}
                </button>
              </div>
              {truthy(v.building) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Building Ethan C.'s record: 48 documents, 31 messages, 6 call transcripts, 4 payer decisions, 2 approvals, AI use record..."}
                  </div>
                </>
              )}
              {truthy(v.built) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    <span className={"mono"}>
                      {"Ethan_C_BS-C-000457_record.zip"}
                    </span>
                    {" is ready (23 MB). The download link works for 24 hours, for you only, and the download is logged."}
                  </div>
                </>
              )}
              <span className={"src"}>
                {"Leaving the platform? Ask Citrusbug for a full clinic export; it is delivered within 30 days under your BAA."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"wh"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"wh"} style={css("margin: 0; font-size: 17px")}>
                {"Where your data goes"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Service"}
                      </th>
                      <th>
                        {"What it handles for you"}
                      </th>
                      <th>
                        {"Agreement with Citrusbug"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Cloud hosting, document AI and AI models"}
                      </td>
                      <td>
                        {"Storage, reading documents, drafts; US regions; the AI keeps nothing"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"BAA active"}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Fax service"}
                      </td>
                      <td>
                        {"Your fax lines in and out"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #FEF3C7; color: #92400E")}>
                          {"BAA active · renewal due 25 Jan"}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Email and text provider"}
                      </td>
                      <td>
                        {"Messages to families and staff notices"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"BAA active"}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Retell AI"}
                      </td>
                      <td>
                        {"Follow-up calls to doctors' offices, recordings and transcripts"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"BAA active"}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Availity"}
                      </td>
                      <td>
                        {"Coverage checks (live); electronic requests in testing"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"BAA active"}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Stedi"}
                      </td>
                      <td>
                        {"Test mode only, with fictional data"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                          {"No patient data sent"}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"All data, backups and logs stay in the US. Source: Citrusbug's BAA register."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
