import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Plan and usage
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #EEF2F6;font-size:13px;flex-wrap:wrap}";

export default class ClinicPlan extends DCLogic {
  constructor(props) { super(props); this.state = { asked: false }; }
  renderVals() {
    const U = (k, v, m, s) => ({ k, v, m, s });
    const usage = [
      U('Requests sent to payers', '29', '10 fax, 4 portal in the last 7 days', 'Submission router'),
      U('Fax pages', '412', 'In and out, all lines', 'Fax API'),
      U('AI call minutes', '138', '61 calls to doctors’ offices', 'Retell AI'),
      U('Coverage checks', '83', 'Intake checks plus the 1 Jan monthly re-check', 'Availity (live)'),
      U('Messages to families', '214', '131 texts, 83 emails', 'Email and text provider'),
      U('Documents read', '377', 'Faxes, uploads and emails', 'Document AI'),
      U('Plans and reports drafted', '12', '9 plans, 3 progress reports', 'Plan drafter'),
      U('Desk escalations', '11', '7 open now', 'Citrusbug desk'),
      U('Storage', '3.2 GB', 'Documents and recordings', 'Cloud hosting')
    ];
    return { usage, ask: () => this.setState({ asked: true }), asked: this.state.asked };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"plan"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Plan and usage"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Your plan, how much of it you use, and who gets the invoices."}
              </p>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"pl"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                <div style={css("display: flex; justify-content: space-between; gap: 10px; align-items: baseline; flex-wrap: wrap")}>
                  <h2 id={"pl"} style={css("margin: 0; font-size: 17px")}>
                    {"Pilot plan"}
                  </h2>
                  <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                    {"Active since 2 Dec 2026"}
                  </span>
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                  <div style={css("display: flex; justify-content: space-between; font-size: 13px")}>
                    <span>
                      {"Active children"}
                    </span>
                    <span style={css("font-weight: 600")}>
                      {"46 of 60"}
                    </span>
                  </div>
                  <div style={css("height: 12px; border-radius: 999px; background: #EEF2F6; overflow: hidden")}>
                    <div style={css("height: 12px; width: 77%; background: #2F7BD9; border-radius: 999px")}></div>
                  </div>
                  <span className={"src"}>
                    {"A child counts while their case is open. Katy will add about 12 in February."}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Price"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"[Set in your pilot agreement]"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Next plan up"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Growth, up to 250 active children"}
                  </span>
                </div>
                <div className={"row"}>
                  <span>
                    {"Authorization desk"}
                  </span>
                  <span style={css("font-weight: 600")}>
                    {"Included for escalations only"}
                  </span>
                </div>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
                  {"With Katy you may pass 60 children by March. Moving to Growth keeps everything as it is."}
                </div>
                <div>
                  <button type={"button"} className={"btn"} onClick={v.ask}>
                    {"Talk to Citrusbug about Growth"}
                  </button>
                </div>
                {truthy(v.asked) && (
                  <>
                    <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                      {"Sent to your Citrusbug contact. They'll reply by email within 1 business day."}
                    </div>
                  </>
                )}
              </section>
              <section className={"card"} aria-labelledby={"bl"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                <h2 id={"bl"} style={css("margin: 0; font-size: 17px")}>
                  {"Billing contact"}
                </h2>
                <label className={"fld"}>
                  {"Name"}
                  <input defaultValue={"Kavya R."} />
                </label>
                <label className={"fld"}>
                  {"Invoices go to"}
                  <input defaultValue={"accounts@brightsteps.example"} />
                </label>
                <span className={"src"}>
                  {"Invoices show counts only, never children's details."}
                </span>
                <h3 style={css("margin: 6px 0 0; font-size: 15px")}>
                  {"Invoices"}
                </h3>
                <span style={css("font-size: 13px; color: #334155")}>
                  {"Invoices appear here once billing starts under your pilot agreement."}
                </span>
              </section>
            </div>
            <section className={"card"} aria-labelledby={"us"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"us"} style={css("margin: 0; font-size: 17px")}>
                {"Usage · last 30 days (5 Dec 2026 to 3 Jan 2027)"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"What"}
                      </th>
                      <th>
                        {"Used"}
                      </th>
                      <th>
                        {"What it means"}
                      </th>
                      <th>
                        {"Counted by"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.usage || []).map((L1_u, i1) => (
                      <React.Fragment key={i1}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L1_u?.k)}
                          </td>
                          <td style={css("font-weight: 700")}>
                            {s(L1_u?.v)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L1_u?.m)}
                          </td>
                          <td className={"src"} style={css("font-size: 12px")}>
                            {s(L1_u?.s)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Same numbers Citrusbug sees for your clinic. Nothing here includes patient details."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
