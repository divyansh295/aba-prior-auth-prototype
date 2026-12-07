import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Team and roles
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mx td,.mx th{text-align:center}\n.mx td:first-child,.mx th:first-child{text-align:left}\n.row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #EEF2F6;font-size:13px;flex-wrap:wrap}";

export default class ClinicTeam extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 3, inv: false, sent: false, deact: false }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E';
    const U = (n, e, r, l, sees, mfa, last, o, st) => ({ n, e, r, l, sees, mfa, last, o, st, ss: st === 'Active' ? ok : warn });
    const list = [
      U('Kavya R.', 'kavya.r@brightsteps.example', 'Clinic admin', 'All locations', 'Everything', 'On', 'Now', 5, 'Active'),
      U('Priya Shah', 'priya.s@brightsteps.example', 'Coordinator (authorizations)', 'Houston', 'All children', 'On', '9:31 am', 24, 'Active'),
      U('Ana Torres', 'ana.t@brightsteps.example', 'Coordinator (intake)', 'Houston', 'All children', 'On', '9:12 am', 14, 'Active'),
      U('Jordan Lee', 'jordan.l@brightsteps.example', 'BCBA', 'Houston', 'Assigned children (21)', 'On', '8:47 am', 9, 'Active'),
      U('Marcus Bell', 'marcus.b@brightsteps.example', 'BCBA', 'Houston', 'Assigned children (17)', 'On', 'Yesterday', 7, 'Active'),
      U('Dana Brooks', 'dana.b@brightsteps.example', 'Billing', 'All locations', 'Approvals and units only', 'On', '2 Jan', 2, 'Active'),
      U('Rosa Martinez', 'rosa.m@brightsteps.example', 'BCBA', 'Katy', 'Assigned children (0)', 'Not set', 'Never', 0, 'Invited 2 Jan')
    ];
    const users = list.map((u, i) => ({ ...u, pick: () => this.setState({ sel: i, deact: false }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' }));
    const Y = 'Yes', N = '-';
    const P = (n, a, c, b, f) => ({ n, a, c, b, f });
    const perms = [
      P('See cases', 'All', 'All at their locations', 'Assigned children', 'Approvals and units only'),
      P('Short intake and document review', Y, Y, N, N),
      P('Approve doctor faxes and records requests', Y, Y, N, N),
      P('Approve payer packets', Y, Y, N, N),
      P('Edit and sign plans, reports and appeals', N, N, Y, N),
      P('Log calls and portal submissions', Y, Y, N, N),
      P('Enter or import units used', Y, N, N, Y),
      P('Approve appeals and high-hour requests', 'If your rules say so', N, N, N),
      P('Clinic profile, payers, sending approvals, messages', Y, N, N, N),
      P('Invite people and change roles', Y, N, N, N),
      P('Approve Citrusbug support access', Y, N, N, N),
      P('Export a child’s full record', Y, N, N, N),
      P('See the activity log', 'All', 'Own actions', 'Own actions', 'Own actions')
    ];
    return { users, sel: list[this.state.sel], perms, showInvite: this.state.inv, toggleInvite: () => this.setState({ inv: !this.state.inv, sent: false }), sendInvite: () => this.setState({ sent: true }), invited: this.state.sent, deactivate: () => this.setState({ deact: true }), deact: this.state.deact };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"team"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Team and roles"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Who can sign in, what each role can see and do, and how sign-in is protected. Roles can be combined, for example clinic admin and BCBA."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.toggleInvite}>
                {"Invite a person"}
              </button>
            </header>
            {truthy(v.showInvite) && (
              <>
                <section className={"card"} aria-labelledby={"iv"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #9CC3EA")}>
                  <h2 id={"iv"} style={css("margin: 0; font-size: 17px")}>
                    {"Invite a person"}
                  </h2>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 12px")}>
                    <label className={"fld"}>
                      {"Full name"}
                      <input defaultValue={""} />
                    </label>
                    <label className={"fld"}>
                      {"Work email"}
                      <input defaultValue={""} placeholder={"name@brightsteps.example"} />
                    </label>
                    <label className={"fld"}>
                      {"Role"}
                      <select>
                        <option>
                          {"Coordinator"}
                        </option>
                        <option>
                          {"BCBA"}
                        </option>
                        <option>
                          {"Billing"}
                        </option>
                        <option>
                          {"Clinic admin"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Location"}
                      <select>
                        <option>
                          {"All locations"}
                        </option>
                        <option>
                          {"Houston (main)"}
                        </option>
                        <option>
                          {"Katy"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Children they see"}
                      <select>
                        <option>
                          {"All children at their locations"}
                        </option>
                        <option>
                          {"Only children assigned to them"}
                        </option>
                      </select>
                    </label>
                  </div>
                  <div style={css("display: flex; gap: 8px")}>
                    <button type={"button"} className={"btnp"} onClick={v.sendInvite}>
                      {"Send invite"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.toggleInvite}>
                      {"Cancel"}
                    </button>
                  </div>
                  {truthy(v.invited) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Invite sent by email. The link works for 7 days and asks them to set up two-step sign-in before anything else."}
                      </div>
                    </>
                  )}
                </section>
              </>
            )}
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"Person"}
                    </th>
                    <th>
                      {"Role"}
                    </th>
                    <th>
                      {"Location"}
                    </th>
                    <th>
                      {"Sees"}
                    </th>
                    <th>
                      {"Two-step sign-in"}
                    </th>
                    <th>
                      {"Last active"}
                    </th>
                    <th>
                      {"Open items"}
                    </th>
                    <th>
                      {"Status"}
                    </th>
                    <th>
                      <span style={css("position: absolute; left: -9999px")}>
                        {"Actions"}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.users || []).map((L1_u, i1) => (
                    <React.Fragment key={i1}>
                      <tr style={css(L1_u?.rowStyle)}>
                        <td>
                          <div style={css("font-weight: 600")}>
                            {s(L1_u?.n)}
                          </div>
                          <div style={css("font-size: 12px; color: #475569")}>
                            {s(L1_u?.e)}
                          </div>
                        </td>
                        <td>
                          {s(L1_u?.r)}
                        </td>
                        <td>
                          {s(L1_u?.l)}
                        </td>
                        <td>
                          {s(L1_u?.sees)}
                        </td>
                        <td>
                          {s(L1_u?.mfa)}
                        </td>
                        <td style={css("white-space: nowrap")}>
                          {s(L1_u?.last)}
                        </td>
                        <td>
                          {s(L1_u?.o)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L1_u?.ss)}>
                            {s(L1_u?.st)}
                          </span>
                        </td>
                        <td>
                          <button type={"button"} className={"btn"} onClick={L1_u?.pick} style={css("height: 32px; font-size: 13px")}>
                            {"Manage"}
                          </button>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              <div className={"src"} style={css("padding: 10px 12px")}>
                {"Source: user accounts. Citrusbug staff are not listed: they reach your data only through the desk delegation or a support session you approve (Data and privacy)."}
              </div>
            </section>
            <section className={"card"} aria-labelledby={"mg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"mg"} style={css("margin: 0; font-size: 17px")}>
                {"Manage "}{s(v.sel?.n)}
              </h2>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 12px")}>
                <label className={"fld"}>
                  {"Role"}
                  <select>
                    <option>
                      {s(v.sel?.r)}
                    </option>
                    <option>
                      {"Coordinator"}
                    </option>
                    <option>
                      {"BCBA"}
                    </option>
                    <option>
                      {"Billing"}
                    </option>
                    <option>
                      {"Clinic admin"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"Location"}
                  <select>
                    <option>
                      {s(v.sel?.l)}
                    </option>
                    <option>
                      {"All locations"}
                    </option>
                    <option>
                      {"Houston (main)"}
                    </option>
                    <option>
                      {"Katy"}
                    </option>
                  </select>
                </label>
                <label className={"fld"}>
                  {"Reassign open items to"}
                  <select>
                    <option>
                      {"Choose a person"}
                    </option>
                    <option>
                      {"Priya Shah"}
                    </option>
                    <option>
                      {"Ana Torres"}
                    </option>
                    <option>
                      {"Jordan Lee"}
                    </option>
                    <option>
                      {"Marcus Bell"}
                    </option>
                  </select>
                </label>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btn"}>
                  {"Reset two-step sign-in"}
                </button>
                <button type={"button"} className={"btn"}>
                  {"Sign out of all devices"}
                </button>
                <button type={"button"} className={"btn"} onClick={v.deactivate} style={css("color: #B42318; border-color: #F3B8B2")}>
                  {"Deactivate"}
                </button>
              </div>
              {truthy(v.deact) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #991B1B; font-size: 13px")}>
                    {"Choose who takes "}{s(v.sel?.n)}{"'s "}{s(v.sel?.o)}{" open items first. Deactivating keeps their history in the activity log and signs them out at once."}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"pm"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"pm"} style={css("margin: 0; font-size: 17px")}>
                {"What each role can do"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb mx"}>
                  <thead>
                    <tr>
                      <th>
                        {"Permission"}
                      </th>
                      <th>
                        {"Clinic admin"}
                      </th>
                      <th>
                        {"Coordinator"}
                      </th>
                      <th>
                        {"BCBA"}
                      </th>
                      <th>
                        {"Billing"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.perms || []).map((L2_p, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L2_p?.n)}
                          </td>
                          <td>
                            {s(L2_p?.a)}
                          </td>
                          <td>
                            {s(L2_p?.c)}
                          </td>
                          <td>
                            {s(L2_p?.b)}
                          </td>
                          <td>
                            {s(L2_p?.f)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Roles are fixed by the platform so the safety steps can't be switched off: a coordinator approves what goes out, and only a BCBA signs clinical documents. Who else must approve is set in Sending approvals."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"sg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 2px")}>
              <h2 id={"sg"} style={css("margin: 0 0 6px; font-size: 17px")}>
                {"Sign-in rules"}
              </h2>
              <div className={"row"}>
                <span>
                  {"Two-step sign-in"}
                </span>
                <span style={css("font-weight: 600")}>
                  {"Required for everyone (platform rule)"}
                </span>
              </div>
              <div className={"row"}>
                <span>
                  {"Sign out after no activity"}
                </span>
                <span style={css("font-weight: 600")}>
                  <select style={css("height: 34px; border: 1px solid #CBD5E1; border-radius: 8px; font: inherit")}>
                    <option>
                      {"15 minutes"}
                    </option>
                    <option>
                      {"10 minutes"}
                    </option>
                    <option>
                      {"5 minutes"}
                    </option>
                  </select>
                </span>
              </div>
              <div className={"row"}>
                <span>
                  {"Sign-in from outside the US"}
                </span>
                <span style={css("font-weight: 600")}>
                  {"Blocked; ask Citrusbug for a dated exception"}
                </span>
              </div>
              <div className={"row"}>
                <span>
                  {"Sign in with Google Workspace or Microsoft"}
                </span>
                <span style={css("font-weight: 600")}>
                  {"Later phase"}
                </span>
              </div>
              <div className={"row"}>
                <span>
                  {"Downloads of documents"}
                </span>
                <span style={css("font-weight: 600")}>
                  {"Allowed for admin and coordinators; every download is logged"}
                </span>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
