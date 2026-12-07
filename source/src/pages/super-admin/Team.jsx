import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Team
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.mx td{text-align:center}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld select,.fld input{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class Team extends DCLogic {
  constructor(props) { super(props); this.state = { sent: false }; }
  renderVals() {
    const never = 'background:#EEF2F6;color:#334155', sess = 'background:#E0F2FE;color:#075985', deleg = 'background:#FEF3C7;color:#92400E';
    const u = (n, r, l, p, ps, mfa, tr, last) => ({ n, r, l, p, ps, mfa, tr, last });
    const Y = { t: 'Yes', s: 'background:#DCFCE7;color:#166534' }, N = { t: 'No', s: 'background:#EEF2F6;color:#334155' }, S = { t: 'Session', s: 'background:#E0F2FE;color:#075985' }, D = { t: 'Delegated', s: 'background:#FEF3C7;color:#92400E' }, R = { t: 'Read', s: 'background:#F3E8FF;color:#6B21A8' };
    const p = (name, cells) => ({ name, cells });
    return { invite: () => this.setState({ sent: true }), sent: this.state.sent,
      users: [
        u('Divyansh', 'Super admin', 'India', 'Never (offshore rule)', never, 'On', 'Done', 'Now'),
        u('Ravi P.', 'Rulebook analyst', 'US', 'Session only', sess, 'On', 'Done', '3 Jan 2027'),
        u('Ananya K.', 'Rulebook analyst, second checker', 'US', 'Never', never, 'On', 'Done', '3 Jan 2027'),
        u('Meera S.', 'Authorization desk', 'US', 'Delegated', deleg, 'On', 'Done', '4 Jan 2027'),
        u('Ishan', 'Engineer', 'India', 'Never', never, 'On', 'Done', '4 Jan 2027'),
        u('Dipen', 'Engineer', 'India', 'Never', never, 'On', 'Done', '3 Jan 2027'),
        u('Hamza (advisor)', 'Support, read-only', 'US', 'Never', never, 'On', 'Done', '28 Dec 2026')
      ],
      perms: [
        p('Add, suspend and configure clinics', [Y, N, N, N, N, N]),
        p('Draft and edit rules', [Y, Y, Y, N, N, N]),
        p('Second check on critical rules', [Y, N, Y, N, N, N]),
        p('Publish rules', [Y, Y, Y, N, N, N]),
        p('Work authorization desk tasks', [Y, N, N, D, N, N]),
        p('Request a support session', [Y, Y, N, Y, N, N]),
        p('Promote or roll back AI versions', [Y, N, N, N, Y, N]),
        p('Manage integrations and keys', [Y, N, N, N, Y, N]),
        p('View the audit log', [Y, R, R, R, R, R]),
        p('Export the audit log', [Y, N, N, N, N, N]),
        p('See patient details', [S, S, N, D, N, N])
      ] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"team"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Team"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Citrusbug's own users and what each role can do. Clinic staff are managed by each clinic's admin, not here."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"iv"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"iv"} style={css("margin: 0; font-size: 17px")}>
                {"Invite a team member"}
              </h2>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 12px; align-items: end")}>
                <label className={"fld"}>
                  {"Work email"}
                  <input defaultValue={"ananya.k@citrusbug.example"} />
                </label>
                <label className={"fld"}>
                  {"Role"}
                  <select>
                    <option>
                      {"Rulebook analyst"}
                    </option>
                    <option>
                      {"Second checker"}
                    </option>
                    <option>
                      {"Authorization desk"}
                    </option>
                    <option>
                      {"Engineer"}
                    </option>
                    <option>
                      {"Support (read-only)"}
                    </option>
                    <option>
                      {"Super admin"}
                    </option>
                  </select>
                </label>
                <button type={"button"} className={"btnp"} onClick={v.invite}>
                  {"Send invite"}
                </button>
              </div>
              {truthy(v.sent) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Invite sent. Sign-in needs company single sign-on and multi-factor authentication. HIPAA and Texas privacy training must be completed before any patient-data role turns on."}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"us"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"us"} style={css("margin: 0; font-size: 17px")}>
                {"Users · 7"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Name"}
                      </th>
                      <th>
                        {"Role"}
                      </th>
                      <th>
                        {"Location"}
                      </th>
                      <th>
                        {"Patient data"}
                      </th>
                      <th>
                        {"MFA"}
                      </th>
                      <th>
                        {"Training"}
                      </th>
                      <th>
                        {"Last active"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.users || []).map((L1_u, i1) => (
                      <React.Fragment key={i1}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L1_u?.n)}
                          </td>
                          <td>
                            {s(L1_u?.r)}
                          </td>
                          <td>
                            {s(L1_u?.l)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L1_u?.ps)}>
                              {s(L1_u?.p)}
                            </span>
                          </td>
                          <td>
                            {s(L1_u?.mfa)}
                          </td>
                          <td>
                            {s(L1_u?.tr)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L1_u?.last)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Patient data: never, only through an approved support session, or under a clinic's standing delegation for the desk."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"pm"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"pm"} style={css("margin: 0; font-size: 17px")}>
                {"What each role can do"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb mx"}>
                  <thead>
                    <tr>
                      <th style={css("text-align: left")}>
                        {"Permission"}
                      </th>
                      <th>
                        {"Super admin"}
                      </th>
                      <th>
                        {"Rulebook analyst"}
                      </th>
                      <th>
                        {"Second checker"}
                      </th>
                      <th>
                        {"Authorization desk"}
                      </th>
                      <th>
                        {"Engineer"}
                      </th>
                      <th>
                        {"Support"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.perms || []).map((L2_p, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("text-align: left; font-weight: 600")}>
                            {s(L2_p?.name)}
                          </td>
                          {(L2_p?.cells || []).map((L3_c, i3) => (
                            <React.Fragment key={i3}>
                              <td>
                                <span className={"pill"} style={css(L3_c?.s)}>
                                  {s(L3_c?.t)}
                                </span>
                              </td>
                            </React.Fragment>
                          ))}
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"sg"} style={css("padding: 18px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 12px; font-size: 13px")}>
              <h2 id={"sg"} style={css("margin: 0; font-size: 17px; grid-column: 1 / -1")}>
                {"Sign-in rules"}
              </h2>
              <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC")}>
                <b>
                  {"Single sign-on"}
                </b>
                <br />
                {"Company Google Workspace accounts only"}
              </div>
              <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC")}>
                <b>
                  {"Multi-factor authentication"}
                </b>
                <br />
                {"Required for every user"}
              </div>
              <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC")}>
                <b>
                  {"Idle timeout"}
                </b>
                <br />
                {"30 minutes; 12-hour maximum session"}
              </div>
              <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC")}>
                <b>
                  {"Offshore team"}
                </b>
                <br />
                {"Synthetic data only; no patient-data roles"}
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
