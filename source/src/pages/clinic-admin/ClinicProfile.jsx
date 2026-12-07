import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Clinic profile
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:14px}";

export default class ClinicProfile extends DCLogic {
  constructor(props) { super(props); this.state = { v: 0, f: 0, saved: false }; }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); }
  renderVals() {
    const verify = () => { this.setState({ v: 1 }); this.t1 = setTimeout(() => this.setState({ v: 2 }), 1100); };
    const testFax = () => { this.setState({ f: 1 }); this.t2 = setTimeout(() => this.setState({ f: 2 }), 1600); };
    return { verify, checking: this.state.v === 1, checked: this.state.v === 2, testFax, faxing: this.state.f === 1, faxed: this.state.f === 2, save: () => this.setState({ saved: true }), saved: this.state.saved };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"profile"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Clinic profile"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"These details fill every form, fax cover and payer request. Change them here once."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.save}>
                {"Save changes"}
              </button>
            </header>
            {truthy(v.saved) && (
              <>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                  {"Saved. Packets not yet sent will use the new details; anything already sent is unchanged."}
                </div>
              </>
            )}
            <section className={"card"} aria-labelledby={"org"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
              <h2 id={"org"} style={css("margin: 0; font-size: 17px")}>
                {"Organization"}
              </h2>
              <div className={"grid"}>
                <label className={"fld"}>
                  {"Legal name"}
                  <input defaultValue={"Bright Steps ABA PLLC"} />
                </label>
                <label className={"fld"}>
                  {"Name families see"}
                  <input defaultValue={"Bright Steps ABA"} />
                </label>
                <div className={"fld"}>
                  <label htmlFor={"npi"}>
                    {"Group NPI"}
                  </label>
                  <div style={css("display: flex; gap: 8px")}>
                    <input id={"npi"} className={"mono"} defaultValue={"1234567893"} style={css("flex: 1; min-width: 0")} />
                    <button type={"button"} className={"btn"} onClick={v.verify}>
                      {"Verify"}
                    </button>
                  </div>
                </div>
                <label className={"fld"}>
                  {"Tax ID"}
                  <input className={"mono"} defaultValue={"00-0000000"} />
                </label>
                <label className={"fld"}>
                  {"Taxonomy"}
                  <input defaultValue={"103K00000X · Behavior analyst"} />
                </label>
                <label className={"fld"}>
                  {"Texas Medicaid provider ID (TPI)"}
                  <input defaultValue={""} placeholder={"[From your TMHP enrolment]"} />
                </label>
                <label className={"fld"}>
                  {"Main phone"}
                  <input defaultValue={"(713) 555-0110"} />
                </label>
                <label className={"fld"}>
                  {"Time zone"}
                  <select>
                    <option>
                      {"Central Time (Houston)"}
                    </option>
                    <option>
                      {"Eastern Time"}
                    </option>
                    <option>
                      {"Pacific Time"}
                    </option>
                  </select>
                </label>
              </div>
              {truthy(v.checking) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Looking up NPI 1234567893 in the NPPES NPI Registry (live)..."}
                  </div>
                </>
              )}
              {truthy(v.checked) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Matches: organization NPI, Bright Steps ABA PLLC, taxonomy 103K00000X, Houston TX. Source: NPPES, checked just now."}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"loc"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center")}>
                <h2 id={"loc"} style={css("margin: 0; font-size: 17px")}>
                  {"Locations"}
                </h2>
                <button type={"button"} className={"btn"} style={css("height: 36px; font-size: 13px")}>
                  {"Add location"}
                </button>
              </div>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Location"}
                      </th>
                      <th>
                        {"Address"}
                      </th>
                      <th>
                        {"Phone"}
                      </th>
                      <th>
                        {"Inbound fax"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                      <th>
                        {"Children"}
                      </th>
                      <th>
                        {"Payers told about this site"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Houston (main)"}
                      </td>
                      <td>
                        {"100 Example Blvd, Houston, TX 77000"}
                      </td>
                      <td>
                        {"(713) 555-0110"}
                      </td>
                      <td className={"mono"}>
                        {"(713) 555-0100"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"Live"}
                        </span>
                      </td>
                      <td>
                        {"46"}
                      </td>
                      <td>
                        {"8 of 8"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Katy"}
                      </td>
                      <td>
                        {"200 Example Pkwy, Katy, TX 77000"}
                      </td>
                      <td>
                        {"(713) 555-0170"}
                      </td>
                      <td className={"mono"}>
                        {"(713) 555-0177"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #FEF3C7; color: #92400E")}>
                          {"Opens 1 Feb 2027"}
                        </span>
                      </td>
                      <td>
                        {"0"}
                      </td>
                      <td>
                        {"0 of 6 · target 25 Jan"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Each payer request carries the service location where therapy happens. Telling payers about a new site is done in their portals or enrolment forms; the platform tracks it."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"in"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"in"} style={css("margin: 0; font-size: 17px")}>
                {"How documents reach you"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Channel"}
                      </th>
                      <th>
                        {"Address"}
                      </th>
                      <th>
                        {"Routes to"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                      <th>
                        {"This month"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Fax line 1"}
                      </td>
                      <td className={"mono"}>
                        {"(713) 555-0100"}
                      </td>
                      <td>
                        {"Houston inbox"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"Live since 3 Dec 2026"}
                        </span>
                      </td>
                      <td>
                        {"412 pages"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Fax line 2"}
                      </td>
                      <td className={"mono"}>
                        {"(713) 555-0177"}
                      </td>
                      <td>
                        {"Katy inbox"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #E0F2FE; color: #075985")}>
                          {"Reserved 4 Jan · live 25 Jan"}
                        </span>
                      </td>
                      <td>
                        {"-"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Old fax number"}
                      </td>
                      <td className={"mono"}>
                        {"(713) 555-0199"}
                      </td>
                      <td>
                        {"Forwarded by your phone company to line 1"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                          {"Forwarding"}
                        </span>
                      </td>
                      <td>
                        {"37 pages"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Email inbox"}
                      </td>
                      <td className={"mono"}>
                        {"brightsteps@inbox.abaauth.example"}
                      </td>
                      <td>
                        {"Houston inbox, attachments only"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"Live"}
                        </span>
                      </td>
                      <td>
                        {"11 files"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Referral web form"}
                      </td>
                      <td className={"mono"}>
                        {"brightsteps.example/refer"}
                      </td>
                      <td>
                        {"New referral, English or Spanish"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"Live"}
                        </span>
                      </td>
                      <td>
                        {"6 forms"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Parent uploads"}
                      </td>
                      <td>
                        {"Secure link on each checklist"}
                      </td>
                      <td>
                        {"The child's case"}
                      </td>
                      <td>
                        <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                          {"Live"}
                        </span>
                      </td>
                      <td>
                        {"58 files"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btn"} onClick={v.testFax}>
                  {"Send a test fax to line 1"}
                </button>
                <button type={"button"} className={"btn"}>
                  {"Copy web form embed code"}
                </button>
              </div>
              {truthy(v.faxing) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Sending a one-page test to (713) 555-0100 through the fax API (sandbox) and waiting for it to arrive..."}
                  </div>
                </>
              )}
              {truthy(v.faxed) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Arrived in 38 seconds, read by document AI and filed in the review queue as \"Test page\". Source: fax API (sandbox)."}
                  </div>
                </>
              )}
              <span className={"src"}>
                {"Numbers are provisioned by Citrusbug through the fax API under its BAA. Ask for a new line from Data and privacy › support, or from your Citrusbug contact."}
              </span>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"cv"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                <h2 id={"cv"} style={css("margin: 0; font-size: 17px")}>
                  {"Fax cover and letterhead"}
                </h2>
                <label className={"fld"}>
                  {"Header line"}
                  <input defaultValue={"Bright Steps ABA · 100 Example Blvd, Houston, TX 77000 · Phone (713) 555-0110 · Fax (713) 555-0100"} />
                </label>
                <label className={"fld"}>
                  {"Default \"attention\" for replies"}
                  <select>
                    <option>
                      {"Priya Shah, Authorization Coordinator"}
                    </option>
                    <option>
                      {"Ana Torres, Intake Coordinator"}
                    </option>
                  </select>
                </label>
                <div className={"fld"}>
                  <span>
                    {"Logo"}
                  </span>
                  <div style={css("height: 64px; border: 1px dashed #94A3B8; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 400; color: #475569")}>
                    {"[Your logo, PNG or SVG] · Upload"}
                  </div>
                </div>
                <span className={"src"}>
                  {"The confidentiality notice and minimum-necessary wording are set by the platform and can't be removed."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"pv"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"pv"} style={css("margin: 0; font-size: 17px")}>
                  {"Cover sheet preview"}
                </h2>
                <div style={css("border: 1px solid #CBD5E1; border-radius: 6px; padding: 16px; font-size: 12px; line-height: 1.5; display: flex; flex-direction: column; gap: 8px; background: #FFFFFF")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 8px")}>
                    <strong style={css("font-size: 14px")}>
                      {"Bright Steps ABA"}
                    </strong>
                    <span className={"mono"}>
                      {"BS-C-000462 · page 1 of 6"}
                    </span>
                  </div>
                  <span style={css("color: #334155")}>
                    {"100 Example Blvd, Houston, TX 77000 · Phone (713) 555-0110 · Fax (713) 555-0100"}
                  </span>
                  <div style={css("border-top: 1px solid #E1E7EF; padding-top: 8px; display: grid; grid-template-columns: 90px 1fr; gap: 4px")}>
                    <span style={css("font-weight: 600")}>
                      {"To"}
                    </span>
                    <span>
                      {"Utilization Review"}
                    </span>
                    <span style={css("font-weight: 600")}>
                      {"From"}
                    </span>
                    <span>
                      {"Priya Shah, Authorization Coordinator"}
                    </span>
                    <span style={css("font-weight: 600")}>
                      {"About"}
                    </span>
                    <span>
                      {"Prior authorization request, see attached"}
                    </span>
                  </div>
                  <div aria-label={"Case barcode"} role={"img"} style={css("height: 34px; background: repeating-linear-gradient(90deg, #0F172A 0 2px, #FFFFFF 2px 4px, #0F172A 4px 5px, #FFFFFF 5px 8px); border-radius: 2px")}></div>
                  <span style={css("color: #475569")}>
                    {"This fax may contain protected health information meant only for the recipient. If you got it by mistake, call (713) 555-0110 and destroy it."}
                  </span>
                </div>
                <span className={"src"}>
                  {"Every outbound page carries the case barcode, so replies match the right child automatically."}
                </span>
              </section>
            </div>
            <section className={"card"} aria-labelledby={"hr"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"hr"} style={css("margin: 0; font-size: 17px")}>
                {"Office hours and closed days"}
              </h2>
              <div className={"grid"}>
                <label className={"fld"}>
                  {"Open"}
                  <select>
                    <option>
                      {"Monday to Friday"}
                    </option>
                    <option>
                      {"Monday to Saturday"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"From"}
                  <input defaultValue={"8:00 am"} />
                </label>
                <label className={"fld"}>
                  {"To"}
                  <input defaultValue={"5:00 pm"} />
                </label>
                <label className={"fld"}>
                  {"Closed days in 2027"}
                  <input defaultValue={"1 Jan, 18 Jan, 31 May, 5 Jul, 6 Sep, 25 Nov, 24 Dec"} />
                </label>
              </div>
              <span className={"src"}>
                {"Used for due dates, reminder timing and the callback hours given in messages. AI calls to doctors follow the doctor's office hours, not yours."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
