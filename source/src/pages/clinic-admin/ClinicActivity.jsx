import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Activity log
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class ClinicActivity extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', sel: 3 }; }
  renderVals() {
    const ks = { Person: 'background:#EEF2F6;color:#334155', Citrusbug: 'background:#FEF3C7;color:#92400E', AI: 'background:#EDE9FE;color:#5B21B6', Connection: 'background:#E0F2FE;color:#075985', Setting: 'background:#FEE2E2;color:#991B1B' };
    const E = (w, who, kind, what, area, more, g) => ({ w, who, kind, what, area, more, g });
    const all = [
      E('4 Jan, 10:06 am', 'Priya Shah', 'Person', 'Opened the reply packet for Ethan C. (3 attachments)', 'BS-C-000457', 'Viewed pages 1 to 9. Device: clinic desktop, Houston, US.', 'people'),
      E('4 Jan, 10:00 am', 'Divyansh', 'Citrusbug', 'Support session ended (clinic settings only)', 'Clinic settings', 'Approved by Kavya R. at 8:58 am; ran 9:00 to 10:00 am. No patient pages opened; only fax line settings changed.', 'citrus'),
      E('4 Jan, 9:41 am', 'Divyansh', 'Citrusbug', 'Reserved fax line (713) 555-0177 for the Katy location', 'Clinic settings', 'Before: no second line. After: (713) 555-0177 reserved, routes to the Katy inbox from 25 Jan.', 'citrus'),
      E('4 Jan, 9:20 am', 'Retell AI', 'AI', 'Follow-up call to Bayou Pediatrics: office will sign by 6 Jan', 'BS-C-000495', 'Call 1 of 2, 2 min 14 s, recorded with notice. Outcome code: PROMISED_DATE. Transcript stored on the case.', 'ai'),
      E('4 Jan, 9:12 am', 'Ana Torres', 'Person', 'Started the short intake for Emma S.', 'BS-C-000503', 'Fields filled from the referral fax: name, date of birth, referring doctor.', 'people'),
      E('4 Jan, 8:55 am', 'Ravi P.', 'Citrusbug', 'Asked for support access to one case', 'BS-C-000488', 'Reason: decision letter parser read 52 units where the letter says 520. Waiting for your approval.', 'citrus'),
      E('4 Jan, 7:52 am', 'Fax API', 'Connection', 'Referral fax received, 4 pages; matched to a new case (0.97)', 'BS-C-000503', 'From (713) 555-0240 (Bayou Pediatrics). Read by document AI; 14 fields extracted.', 'ai'),
      E('4 Jan, 6:00 am', 'Platform', 'Connection', 'Renewal task created for Grace L. (30 days before end)', 'BS-C-000449', 'Rule: Texas Children’s in review; Texas baseline renewal start applied.', 'ai'),
      E('3 Jan, 4:20 pm', 'Jordan Lee', 'Person', 'Signed the appeal letter for Ruby A.', 'BS-C-000468', 'Draft by the appeal drafter v1.1, edited in 4 places before signing.', 'people'),
      E('3 Jan, 2:05 pm', 'Kavya R.', 'Person', 'Asked the Citrusbug desk to submit in the Provider Express portal', 'BS-C-000474', 'Under the standing desk delegation.', 'people'),
      E('2 Jan, 4:10 pm', 'Dana Brooks', 'Person', 'Imported units used: 1,190 rows, 1,188 matched', 'Imports', 'File deleted after reading.', 'people'),
      E('2 Jan, 11:30 am', 'Priya Shah', 'Person', 'Approved the treatment packet for Noah W.', 'BS-C-000462', 'Packet version 3. Now waiting for the clinic admin (30 hours a week rule).', 'people'),
      E('2 Jan, 10:02 am', 'Meera S.', 'Citrusbug', 'Called Westside Family Medicine about the unsigned form', 'BS-C-000479', 'Desk call 1: front desk says fax number changed; new number requested. Doctor directory updated as Unverified.', 'citrus'),
      E('1 Jan, 6:00 am', 'Availity', 'Connection', 'Monthly coverage re-check: 44 checked, 2 changed', 'Coverage', 'Service types BD then MH. Changes: BS-C-000412 inactive; BS-C-000398 other coverage.', 'ai'),
      E('31 Dec, 3:12 pm', 'Plan drafter v1.3', 'AI', 'Drafted a plan in the BCBSTX template for Chloe N.', 'BS-C-000477', 'From Vineland-3 and intake answers. Criteria check: 2 items open. Labelled as drafted with AI.', 'ai'),
      E('8 Dec, 5:40 pm', 'Kavya R.', 'Setting', 'Sending approvals: clinic admin approves treatment requests at 30 hours a week or more', 'Clinic settings', 'Before: no extra approver. After: clinic admin at 30+ hours a week.', 'set')
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const defs = [['all', 'Everyone'], ['people', 'Your staff'], ['citrus', 'Citrusbug'], ['ai', 'AI and connections'], ['set', 'Setting changes']];
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const rows = all.map((e, i) => ({ ...e, ks: ks[e.kind], pick: () => this.setState({ sel: i }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' })).filter((e) => this.state.tab === 'all' || e.g === this.state.tab);
    return { tabs, rows, count: rows.length, d: all[this.state.sel] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"activity"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Activity log"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Every view, change, message, call, fax and AI draft in your clinic, by your staff, by Citrusbug and by the platform's AI and connections."}
                </p>
              </div>
              <button type={"button"} className={"btn"}>
                {"Export log (CSV)"}
              </button>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end")}>
              <label className={"fld"} style={css("flex: 1 1 220px")}>
                {"Case code or child"}
                <input defaultValue={""} placeholder={"e.g. BS-C-000462"} />
              </label>
              <label className={"fld"} style={css("flex: 0 1 200px")}>
                {"Action"}
                <select>
                  <option>
                    {"All actions"}
                  </option>
                  <option>
                    {"Viewed"}
                  </option>
                  <option>
                    {"Sent"}
                  </option>
                  <option>
                    {"Approved or signed"}
                  </option>
                  <option>
                    {"Changed a setting"}
                  </option>
                  <option>
                    {"AI draft or call"}
                  </option>
                  <option>
                    {"Import or export"}
                  </option>
                  <option>
                    {"Signed in"}
                  </option>
                </select>
              </label>
              <label className={"fld"} style={css("flex: 0 1 200px")}>
                {"Dates"}
                <select>
                  <option>
                    {"Last 7 days"}
                  </option>
                  <option>
                    {"Today"}
                  </option>
                  <option>
                    {"Last 30 days"}
                  </option>
                  <option>
                    {"Custom"}
                  </option>
                </select>
              </label>
            </div>
            <div role={"tablist"} aria-label={"Who"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"When"}
                    </th>
                    <th>
                      {"Who"}
                    </th>
                    <th>
                      {"Kind"}
                    </th>
                    <th>
                      {"What happened"}
                    </th>
                    <th>
                      {"Case or area"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L2_e, i2) => (
                    <React.Fragment key={i2}>
                      <tr style={css(L2_e?.rowStyle)}>
                        <td style={css("white-space: nowrap")}>
                          {s(L2_e?.w)}
                        </td>
                        <td>
                          <button type={"button"} onClick={L2_e?.pick} style={css("background: none; border: 0; padding: 0; font: inherit; font-weight: 600; color: #0B5FA5; cursor: pointer; text-decoration: underline; text-align: left")}>
                            {s(L2_e?.who)}
                          </button>
                        </td>
                        <td>
                          <span className={"pill"} style={css(L2_e?.ks)}>
                            {s(L2_e?.kind)}
                          </span>
                        </td>
                        <td>
                          {s(L2_e?.what)}
                        </td>
                        <td className={"mono"} style={css("font-size: 12px")}>
                          {s(L2_e?.area)}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              <div className={"src"} style={css("padding: 10px 12px")}>
                {"Entries can't be edited or deleted. Kept for 6 years. Showing "}{s(v.count)}{" of 1,846 entries in the last 7 days."}
              </div>
            </section>
            <section className={"card"} aria-labelledby={"dt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
              <h2 id={"dt"} style={css("margin: 0; font-size: 17px")}>
                {"Entry detail"}
              </h2>
              <div style={css("display: grid; grid-template-columns: 140px 1fr; gap: 6px 14px; font-size: 13px")}>
                <span style={css("color: #475569")}>
                  {"When"}
                </span>
                <span>
                  {s(v.d?.w)}
                </span>
                <span style={css("color: #475569")}>
                  {"Who"}
                </span>
                <span>
                  {s(v.d?.who)}{" · "}{s(v.d?.kind)}
                </span>
                <span style={css("color: #475569")}>
                  {"What"}
                </span>
                <span>
                  {s(v.d?.what)}
                </span>
                <span style={css("color: #475569")}>
                  {"Case or area"}
                </span>
                <span className={"mono"}>
                  {s(v.d?.area)}
                </span>
                <span style={css("color: #475569")}>
                  {"Details"}
                </span>
                <span>
                  {s(v.d?.more)}
                </span>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
