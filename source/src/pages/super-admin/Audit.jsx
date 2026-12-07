import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Audit and access
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld select,.fld input{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class Audit extends DCLogic {
  constructor(props) { super(props); this.state = { f: 'all', sent: false, exp: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const K = { Person: 'background:#E0F2FE;color:#075985', AI: 'background:#F3E8FF;color:#6B21A8', Integration: 'background:#EEF2F6;color:#334155', System: 'background:#FEF3C7;color:#92400E' };
    const e = (t, a, k, act, obj, c) => ({ t, a, k, ks: K[k], act, obj, c });
    const all = [
      e('4 Jan 10:31', 'System', 'System', 'Ran health checks', '9 integrations', 'All'),
      e('4 Jan 10:12', 'Divyansh', 'Person', 'Viewed', 'Overview dashboard', 'All'),
      e('4 Jan 10:00', 'Divyansh', 'Person', 'Support session ended', 'Clinic settings', 'Bright Steps ABA'),
      e('4 Jan 9:48', 'Divyansh', 'Person', 'Reserved fax number', '(713) 555-0177', 'Bright Steps ABA'),
      e('4 Jan 9:31', 'Voice agent v2.1', 'AI', 'Call outcome NEEDS_HUMAN', 'Case BS-C-000466, Heights Family Pediatrics', 'Bright Steps ABA'),
      e('4 Jan 9:31', 'Escalation rule', 'System', 'Created desk task', 'Mason T. doctor follow-up', 'Bright Steps ABA'),
      e('4 Jan 9:02', 'Plan drafter v1.3', 'AI', 'Drafted sections 5, 9, 10, 14', 'Case BS-C-000412 plan v2', 'Bright Steps ABA'),
      e('3 Jan 16:40', 'Ravi P.', 'Person', 'Published rule', 'TX-011 v2', 'All'),
      e('3 Jan 15:05', 'Meera S.', 'Person', 'Opened case under delegation', 'BS-C-000471 (portal task)', 'Bright Steps ABA'),
      e('3 Jan 11:20', 'Fax API', 'Integration', 'Delivered 3 pages', 'To (713) 555-0190', 'Bright Steps ABA'),
      e('2 Jan 02:14', 'Source monitor', 'System', 'Detected change', 'Sunshine Health BA guide', 'All'),
      e('2 Jan 02:00', 'Availity (live)', 'Integration', 'Monthly eligibility re-check, 46 children', '46 of 46 answered', 'Bright Steps ABA')
    ];
    const defs = [['all', 'All'], ['Person', 'People'], ['AI', 'AI'], ['Integration', 'Integrations'], ['System', 'System']];
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.f === k ? 'true' : 'false', pick: () => this.setState({ f: k }), style: this.state.f === k ? 'height:34px;padding:0 12px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:34px;padding:0 12px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer' }));
    return { tabs, rows: all.filter((x) => this.state.f === 'all' || x.k === this.state.f), request: () => this.setState({ sent: true }), sent: this.state.sent,
      exportLog: () => { this.setState({ exp: true }); this.t = setTimeout(() => this.setState({ exp: false }), 1400); }, exporting: this.state.exp };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"audit"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Audit and access"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Citrusbug staff see patient details only through a time-limited support session the clinic approves. Every view and change by people, AI and integrations is logged for 6 years."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"ra"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"ra"} style={css("margin: 0; font-size: 17px")}>
                {"Request support access"}
              </h2>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 12px")}>
                <label className={"fld"}>
                  {"Clinic"}
                  <select>
                    <option>
                      {"Bright Steps ABA"}
                    </option>
                    <option>
                      {"Lone Star Learning Center"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"Scope"}
                  <select>
                    <option>
                      {"Clinic settings only"}
                    </option>
                    <option>
                      {"One case (US staff only)"}
                    </option>
                    <option>
                      {"All cases (US staff, owner approval)"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"Duration"}
                  <select>
                    <option>
                      {"1 hour"}
                    </option>
                    <option>
                      {"4 hours"}
                    </option>
                    <option>
                      {"24 hours"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"Reason (required)"}
                  <input defaultValue={"Check fax line routing for the second location"} />
                </label>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btnp"} onClick={v.request}>
                  {"Send for clinic approval"}
                </button>
              </div>
              {truthy(v.sent) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Sent to Bright Steps ABA's clinic admin, Kavya R., for approval. Access starts only when she approves and ends on its own after 1 hour."}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"ss"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ss"} style={css("margin: 0; font-size: 17px")}>
                {"Support sessions"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Who"}
                      </th>
                      <th>
                        {"Clinic"}
                      </th>
                      <th>
                        {"Scope"}
                      </th>
                      <th>
                        {"Reason"}
                      </th>
                      <th>
                        {"Approved by"}
                      </th>
                      <th>
                        {"Window"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Meera S."}
                      </td>
                      <td>
                        {"Bright Steps ABA"}
                      </td>
                      <td>
                        {"Escalated desk tasks"}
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
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Divyansh"}
                      </td>
                      <td>
                        {"Bright Steps ABA"}
                      </td>
                      <td>
                        {"Clinic settings only"}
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
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Ravi P."}
                      </td>
                      <td>
                        {"Bright Steps ABA"}
                      </td>
                      <td>
                        {"One case: BS-C-000398"}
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
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"al"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center")}>
                <h2 id={"al"} style={css("margin: 0; font-size: 17px")}>
                  {"Audit log"}
                </h2>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>
                  {(v.tabs || []).map((L1_t, i1) => (
                    <React.Fragment key={i1}>
                      <button type={"button"} aria-pressed={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                        {s(L1_t?.label)}
                      </button>
                    </React.Fragment>
                  ))}
                  <button type={"button"} className={"btn"} onClick={v.exportLog}>
                    {"Export CSV"}
                  </button>
                </div>
              </div>
              {truthy(v.exporting) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Preparing an export of the filtered entries; the export itself is logged..."}
                  </div>
                </>
              )}
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Time (CT)"}
                      </th>
                      <th>
                        {"Actor"}
                      </th>
                      <th>
                        {"Type"}
                      </th>
                      <th>
                        {"Action"}
                      </th>
                      <th>
                        {"Object"}
                      </th>
                      <th>
                        {"Clinic"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.rows || []).map((L2_r, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("white-space: nowrap; font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                            {s(L2_r?.t)}
                          </td>
                          <td style={css("font-weight: 600")}>
                            {s(L2_r?.a)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L2_r?.ks)}>
                              {s(L2_r?.k)}
                            </span>
                          </td>
                          <td>
                            {s(L2_r?.act)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L2_r?.obj)}
                          </td>
                          <td>
                            {s(L2_r?.c)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Entries cannot be edited or deleted. Retention: 6 years."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
