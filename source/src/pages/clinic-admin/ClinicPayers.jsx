import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Payers
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class ClinicPayers extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 5, add: false, flagged: false, marked: false }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const rsOf = { 'Verified': ok, 'In review': warn, 'Found in source': info, 'Unknown': bad, 'Demo rules': neutral };
    const dsOf = (d) => d.indexOf('Granted') === 0 || d.indexOf('Availity user') === 0 ? ok : d.indexOf('Requested') === 0 ? warn : d.indexOf('Not needed') === 0 ? neutral : bad;
    const r = (k, v, st) => ({ k, v, st, ss: rsOf[st] || (st === 'Baseline' ? info : neutral) });
    const txMedicaid = (form, ch, st) => [r('Request types', 'Assessment, initial treatment, 90-day extension, renewal', st), r('Form', form, st), r('Physician signature', 'Needed for initial treatment; not for 90-day extensions since 1 Apr 2025', 'Verified'), r('Approval length', 'Up to 180 days', 'Baseline'), r('Hours above usual levels', 'Over 30 a week needs a written reason', 'Baseline'), r('Decision time', '7 calendar days standard, 72 hours urgent', 'Verified'), r('Channel', ch, st)];
    const P = (o) => ({ katy: '', since: '2025', rules: [], showSteps: false, canMark: false, canRevoke: false, delSrc: 'Source: delegation record', ...o });
    const payers = [
      P({ n: 'Community Health Choice', lob: 'Medicaid STAR', kids: 7, rule: 'Verified', ch: 'Fax, Texas CCP form', del: 'Not needed (fax)', katy: ' and Katy', since: 'Mar 2024', rules: txMedicaid('Texas CCP form (TMHP)', 'Fax to the plan’s UM line', 'Verified'), delText: 'Not needed: this payer takes fax, and the coordinator sends it after approval.' }),
      P({ n: 'Texas Children’s Health Plan', lob: 'Medicaid STAR, STAR Kids', kids: 6, rule: 'In review', ch: 'Unknown, rulebook task open', del: 'Granted · Meera S.', katy: ' and Katy', since: 'Jun 2024', rules: txMedicaid('Texas CCP form (likely)', 'Unknown: analyst is checking the provider manual', 'In review'), delText: 'Granted on 9 Dec 2026 by Kavya R. Last used by the desk on 2 Jan.', canRevoke: true }),
      P({ n: 'Superior HealthPlan', lob: 'Medicaid STAR, STAR Kids', kids: 5, rule: 'In review', ch: 'Fax with Superior templates', del: 'Granted · Meera S.', katy: ' and Katy', since: 'Jan 2025', rules: txMedicaid('Superior ABA request template v2026-10', 'Fax with Superior templates', 'In review'), delText: 'Granted on 9 Dec 2026 by Kavya R.', canRevoke: true }),
      P({ n: 'BCBS of Texas', lob: 'Medicaid STAR', kids: 3, rule: 'Verified', ch: 'Fax, BCBSTX template', del: 'Not needed (fax)', katy: ' and Katy', since: 'Aug 2024', rules: txMedicaid('BCBSTX Medicaid ABA template', 'Fax', 'Verified'), delText: 'Not needed: fax.' }),
      P({ n: 'BCBS of Texas', lob: 'Commercial', kids: 2, rule: 'Found in source', ch: 'Availity portal until electronic requests are live', del: 'Availity user added', since: 'Aug 2024', rules: [r('Prior authorization', 'Required for ABA on most fully insured plans; check each member', 'Found in source'), r('Channel', 'Availity portal', 'Found in source'), r('Decision time', 'Plan’s own turnaround; not under the federal 7-day rule for employer plans', 'Found in source')], delText: 'A named Availity user for Meera S. was added under your organization on 11 Dec 2026.', canRevoke: true }),
      P({ n: 'UnitedHealthcare Community Plan', lob: 'Medicaid STAR, STAR Kids', kids: 2, rule: 'Unknown', ch: 'Unknown, rulebook task open', del: 'Requested 28 Dec', katy: ' and Katy', since: 'Feb 2025', rules: txMedicaid('Unknown', 'Unknown: payer call booked by the rulebook team for 6 Jan', 'Unknown'), delText: 'You asked for this on 28 Dec. Waiting for your portal administrator to add the user.', delSrc: 'Source: delegation record · reminder sent to you on 2 Jan', showSteps: true, canMark: true }),
      P({ n: 'UnitedHealthcare / Optum', lob: 'Commercial', kids: 3, rule: 'Found in source', ch: 'Provider Express portal', del: 'Granted · Meera S.', since: 'Jan 2025', rules: [r('Prior authorization', 'Required for ABA; assessment and treatment', 'Found in source'), r('Channel', 'Provider Express portal', 'Found in source'), r('Approval length', 'Usually 6 months', 'Found in source')], delText: 'Granted on 10 Dec 2026 by Kavya R. The desk is submitting Jade P.’s request there now.', canRevoke: true }),
      P({ n: 'Aetna', lob: 'Commercial', kids: 1, rule: 'Unknown', ch: 'Unknown, rulebook task open', del: 'Not requested', since: 'Sep 2025', rules: [r('Prior authorization', 'Unknown', 'Unknown'), r('Channel', 'Unknown', 'Unknown')], delText: 'Not requested yet. Only needed if Aetna wants portal requests.', showSteps: true, canMark: true }),
      P({ n: 'Bayou Kids Health Plan', lob: 'Demo payer · STAR, STAR Kids', kids: 14, rule: 'Demo rules', ch: 'Fax (Texas baseline)', del: 'Not needed (fax)', katy: ' and Katy', since: 'demo', rules: txMedicaid('Texas CCP form (TMHP)', 'Fax to the plan’s UM line', 'Demo rules'), delText: 'Demo payer from the sample pack.', delSrc: 'Invented plan for training and testing' }),
      P({ n: 'Example Blue PPO', lob: 'Demo payer · commercial', kids: 3, rule: 'Unknown', ch: 'Availity 278 (sandbox) once confirmed', del: 'Not needed (demo)', since: 'demo', rules: [r('Prior authorization', 'Required, from Availity IsAuthRequired (mock)', 'Found in source'), r('Form and channel', 'Unknown: verification task open', 'Unknown')], delText: 'Demo payer from the sample pack.', delSrc: 'Invented plan for training and testing' })
    ];
    const rows = payers.map((p, i) => ({ ...p, rs: rsOf[p.rule], ds: dsOf(p.del), pick: () => this.setState({ sel: i, flagged: false, marked: false }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' }));
    return { rows, s: payers[this.state.sel], showAdd: this.state.add, toggleAdd: () => this.setState({ add: !this.state.add }), flag: () => this.setState({ flagged: true }), flagged: this.state.flagged, mark: () => this.setState({ marked: true }), marked: this.state.marked };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"payers"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Payers"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Plans you are in network with, how ready the payer rulebook is for each, and whether the Citrusbug desk can act in their portals for you."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.toggleAdd}>
                {"Add payer"}
              </button>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 12px")}>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif; color: #166534")}>
                  {"2"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"Rules verified"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif; color: #92400E")}>
                  {"2"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"Rules in review"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif; color: #075985")}>
                  {"2"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"Found in source, not yet verified"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px 16px")}>
                <div style={css("font-size: 26px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif; color: #B42318")}>
                  {"2"}
                </div>
                <div style={css("font-size: 13px")}>
                  {"Unknown: requests wait for a payer call"}
                </div>
              </div>
            </div>
            {truthy(v.showAdd) && (
              <>
                <section className={"card"} aria-labelledby={"ad"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #9CC3EA")}>
                  <h2 id={"ad"} style={css("margin: 0; font-size: 17px")}>
                    {"Add a payer"}
                  </h2>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 12px")}>
                    <label className={"fld"}>
                      {"Payer"}
                      <select>
                        <option>
                          {"Molina Healthcare of Texas"}
                        </option>
                        <option>
                          {"Wellpoint (Amerigroup) Texas"}
                        </option>
                        <option>
                          {"Cigna"}
                        </option>
                        <option>
                          {"Humana"}
                        </option>
                        <option>
                          {"Not listed: type a name"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Line of business"}
                      <select>
                        <option>
                          {"Medicaid STAR"}
                        </option>
                        <option>
                          {"Medicaid STAR Kids"}
                        </option>
                        <option>
                          {"CHIP"}
                        </option>
                        <option>
                          {"Commercial"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"In network since"}
                      <input defaultValue={""} placeholder={"MM/DD/YYYY"} />
                    </label>
                    <label className={"fld"}>
                      {"Locations"}
                      <select>
                        <option>
                          {"Houston and Katy"}
                        </option>
                        <option>
                          {"Houston only"}
                        </option>
                        <option>
                          {"Katy only"}
                        </option>
                      </select>
                    </label>
                  </div>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"If the rulebook has no verified rules for this payer yet, the Citrusbug rulebook team is told at once. Until key rules are verified, requests to this payer stop at \"Packet ready\" with a list of what is unknown."}
                  </span>
                  <div style={css("display: flex; gap: 8px")}>
                    <button type={"button"} className={"btnp"} onClick={v.toggleAdd}>
                      {"Add payer"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.toggleAdd}>
                      {"Cancel"}
                    </button>
                  </div>
                </section>
              </>
            )}
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"Payer"}
                    </th>
                    <th>
                      {"Line of business"}
                    </th>
                    <th>
                      {"Children"}
                    </th>
                    <th>
                      {"Rulebook"}
                    </th>
                    <th>
                      {"How requests go"}
                    </th>
                    <th>
                      {"Desk access in the portal"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L1_p, i1) => (
                    <React.Fragment key={i1}>
                      <tr style={css(L1_p?.rowStyle)}>
                        <td>
                          <button type={"button"} onClick={L1_p?.pick} style={css("background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: #0B5FA5; cursor: pointer; text-decoration: underline; text-align: left")}>
                            {s(L1_p?.n)}
                          </button>
                        </td>
                        <td>
                          {s(L1_p?.lob)}
                        </td>
                        <td>
                          {s(L1_p?.kids)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L1_p?.rs)}>
                            {s(L1_p?.rule)}
                          </span>
                        </td>
                        <td style={css("color: #334155")}>
                          {s(L1_p?.ch)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L1_p?.ds)}>
                            {s(L1_p?.del)}
                          </span>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              <div className={"src"} style={css("padding: 10px 12px")}>
                {"Rulebook status comes from the Citrusbug rulebook. Demo payers are the invented plans from the sample pack, kept for training."}
              </div>
            </section>
            <section className={"card"} aria-labelledby={"dt"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 16px")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h2 id={"dt"} style={css("margin: 0; font-size: 20px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {s(v.s?.n)}{" · "}{s(v.s?.lob)}
                </h2>
                <span style={css("font-size: 13px; color: #334155")}>
                  {"In network since "}{s(v.s?.since)}{" · "}{s(v.s?.kids)}{" children · Houston"}{s(v.s?.katy)}
                </span>
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 18px")}>
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  <h3 style={css("margin: 0; font-size: 15px")}>
                    {"What the rulebook says"}
                  </h3>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Rule"}
                          </th>
                          <th>
                            {"Value"}
                          </th>
                          <th>
                            {"Status"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.s?.rules || []).map((L2_r, i2) => (
                          <React.Fragment key={i2}>
                            <tr>
                              <td style={css("font-weight: 600")}>
                                {s(L2_r?.k)}
                              </td>
                              <td>
                                {s(L2_r?.v)}
                              </td>
                              <td>
                                <span className={"pill"} style={css(L2_r?.ss)}>
                                  {s(L2_r?.st)}
                                </span>
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btn"} onClick={v.flag} style={css("height: 36px; font-size: 13px")}>
                      {"Something here is wrong"}
                    </button>
                  </div>
                  {truthy(v.flagged) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Sent to the rulebook team. They check it against the payer's documents and reply here, usually within 2 business days."}
                      </div>
                    </>
                  )}
                  <span className={"src"}>
                    {"Read-only. Rules are kept by Citrusbug analysts with sources and a second check; the most specific verified rule wins."}
                  </span>
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                  <h3 style={css("margin: 0; font-size: 15px")}>
                    {"Portal access for the Citrusbug desk"}
                  </h3>
                  <div style={css("padding: 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px; display: flex; flex-direction: column; gap: 4px")}>
                    <span style={css("font-weight: 600")}>
                      {s(v.s?.delText)}
                    </span>
                    <span className={"src"}>
                      {s(v.s?.delSrc)}
                    </span>
                  </div>
                  {truthy(v.s?.showSteps) && (
                    <>
                      <ol style={css("margin: 0; padding-left: 20px; font-size: 13px; line-height: 1.6; color: #0F172A")}>
                        <li>
                          {"Sign in to the payer's portal as your portal administrator."}
                        </li>
                        <li>
                          {"Add a user for "}
                          <strong>
                            {"Meera S., Citrusbug authorization desk"}
                          </strong>
                          {" (meera.s@citrusbug.example)."}
                        </li>
                        <li>
                          {"Give access to submit prior authorizations and check their status only. No claims, payments or other settings."}
                        </li>
                        <li>
                          {"Come back and mark it as granted. The platform notes who granted it and when."}
                        </li>
                      </ol>
                    </>
                  )}
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                    {truthy(v.s?.canMark) && (
                      <>
                        <button type={"button"} className={"btnp"} onClick={v.mark} style={css("height: 36px; font-size: 13px")}>
                          {"Mark as granted"}
                        </button>
                      </>
                    )}
                    {truthy(v.s?.canRevoke) && (
                      <>
                        <button type={"button"} className={"btn"} style={css("height: 36px; font-size: 13px; color: #B42318; border-color: #F3B8B2")}>
                          {"Revoke access"}
                        </button>
                      </>
                    )}
                  </div>
                  {truthy(v.marked) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Marked as granted by Kavya R. just now. The desk will test the login on its next task and confirm here."}
                      </div>
                    </>
                  )}
                  <span className={"src"}>
                    {"Shared logins and portal bots are never used. You stay the owner of every portal account and can remove the desk user at any time."}
                  </span>
                </div>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
