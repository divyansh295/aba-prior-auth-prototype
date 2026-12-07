import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import BillNav from '../../components/BillNav.jsx';

// My work
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp:hover{color:#FFFFFF;background:#08467A}\n.kpi{padding:14px 16px;display:flex;flex-direction:column;gap:4px;text-decoration:none;color:#0F172A}\na.kpi:hover{border-color:#9DB8DA;color:#0F172A}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:28px;font-weight:700;line-height:1.1}\n.mono{font-family:'IBM Plex Mono',monospace}\n.q{display:grid;grid-template-columns:108px minmax(0,1fr) 110px auto;gap:12px;align-items:center;padding:12px 14px;border-bottom:1px solid #EEF2F6}\n@media(max-width:760px){.q{grid-template-columns:1fr}}";

export default class BillHome extends DCLogic {
  renderVals() {
    const K = { Hold: 'background:#FEE2E2;color:#991B1B', Import: 'background:#FEF3C7;color:#92400E', 'Set up': 'background:#DBEAFE;color:#1E40AF', Pace: 'background:#FFEDD5;color:#9A3412' };
    const I = (g, kind, child, code, what, why, due, cta, href) => ({ g, kind, child, code, what, why, due, cta, href, ks: K[kind], dueStyle: due === 'Today' ? 'font-weight:700' : due.indexOf('overdue') >= 0 ? 'color:#B42318;font-weight:700' : 'color:#334155', rowStyle: kind === 'Hold' ? 'background:#FFF8F7' : '' });
    const items = [
      I('now', 'Hold', 'Zara H.', 'BS-C-000398', 'Hold claims for sessions from 1 Jan: an employer plan now pays first', 'The 1 Jan coverage re-check found a UnitedHealthcare employer plan. Medicaid now pays last, so these claims go to the employer plan first.', '2 Jan · overdue', 'Open', 'BillHolds.dc.html'),
      I('now', 'Hold', 'Owen R.', 'BS-C-000412', 'Hold claims for sessions from 1 Jan: coverage inactive', 'Community Health Choice shows inactive from 1 Jan. Sessions are on hold and Priya is calling the guardian today.', 'Today', 'Open', 'BillHolds.dc.html'),
      I('now', 'Import', 'All children', 'CSV', 'Run the weekly units import from CentralReach', 'Sessions 1 to 3 Jan. Keeps units used, pace warnings and renewal timing current.', 'Today', 'Start import', 'BillImport.dc.html'),
      I('todo', 'Set up', 'Harper J.', 'BS-C-000488', 'Add 520 units of 97153 to SHP-2026-55821 in CentralReach', 'Superior approved extra units on 2 Jan for 2 to 27 Jan. One number was read with low confidence, so wait for Priya to confirm it.', '6 Jan', 'Open', 'BillChanges.dc.html'),
      I('todo', 'Set up', 'Max L.', 'BS-C-000444', 'Enter the new approval PA-2027-000018 in CentralReach', 'Renewal approved in full, 11 Jan to 10 Apr 2027. The letter uses the legal name Maximilian Lopez.', '8 Jan', 'Open', 'BillChanges.dc.html'),
      I('todo', 'Pace', 'Ethan C.', 'BS-C-000457', '97153 runs out about 9 Jan, 7 days before the approval ends', '78 units left at 31 Dec. No claim should go past 780 units; the extension from 17 Jan is with the payer.', '9 Jan', 'Open', 'BillHolds.dc.html')
    ];
    const groups = [['now', 'HOLD OR RUN TODAY', '#991B1B'], ['todo', 'TO DO', '#0F172A']].map(([g, title, color]) => ({ title, color, items: items.filter((i) => i.g === g), n: items.filter((i) => i.g === g).length }));
    const updates = [
      { c: 'Max L.', s: 'Bayou Kids approval letter arrived by fax; Priya is confirming it in Decisions', w: '8:14 am' },
      { c: 'Zara H.', s: 'Parent uploaded the employer plan card through the secure link', w: '6:50 am' },
      { c: 'Coverage', s: 'Monthly re-check of 46 children through Availity: 2 changes (Owen R., Zara H.)', w: '1 Jan' },
      { c: 'Theo M.', s: 'You entered PA-2026-000718 in CentralReach: 97153 at 20 hours a week, 22 Dec to 21 Mar', w: '23 Dec' },
      { c: 'Katy site', s: 'Opens 1 Feb. Kavya adds it as a service location with each payer by 25 Jan, before any Katy session is billed', w: '25 Jan' }
    ];
    return { groups, updates };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BillNav active={"home"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Good morning, Dana"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Monday 4 January 2027 · 6 open items, holds first. Units on the ledger are current to 31 Dec 2026."}
                </p>
              </div>
              <A href={"BillImport.dc.html"} className={"btnp"}>
                {"Run this week's units import"}
              </A>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr)); gap: 12px")}>
              <A href={"BillImport.dc.html"} className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Weekly units import"}
                </span>
                <span className={"kv"} style={css("color: #B76E00")}>
                  {"Due today"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"Last run 2 Jan by you"}
                </span>
              </A>
              <A href={"BillHolds.dc.html"} className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Claims to hold"}
                </span>
                <span className={"kv"} style={css("color: #B42318")}>
                  {"2"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"Zara H., Owen R. · coverage changed"}
                </span>
              </A>
              <A href={"BillChanges.dc.html"} className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"To set up in CentralReach"}
                </span>
                <span className={"kv"} style={css("color: #0B5FA5")}>
                  {"3"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"New approval, extra units, payer order"}
                </span>
              </A>
              <A href={"BillHolds.dc.html"} className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Running out early"}
                </span>
                <span className={"kv"} style={css("color: #B76E00")}>
                  {"3"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"Ethan C., Harper J., Elijah W."}
                </span>
              </A>
              <A href={"BillLedger.dc.html"} className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Active approvals"}
                </span>
                <span className={"kv"}>
                  {"13"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"97153 · 10,006 of 15,860 units used"}
                </span>
              </A>
            </div>
            <section className={"card"} aria-label={"Your work"} style={css("overflow: hidden")}>
              {(v.groups || []).map((L1_g, i1) => (
                <React.Fragment key={i1}>
                  <div style={css(`padding: 10px 14px; background: #F8FAFC; border-bottom: 1px solid #E1E7EF; font-size: 12px; font-weight: 700; color: ${s(L1_g?.color)}`)}>
                    {s(L1_g?.title)}{" · "}{s(L1_g?.n)}
                  </div>
                  {(L1_g?.items || []).map((L2_i, i2) => (
                    <React.Fragment key={i2}>
                      <div className={"q"} style={css(L2_i?.rowStyle)}>
                        <span className={"pill"} style={css(L2_i?.ks)}>
                          {s(L2_i?.kind)}
                        </span>
                        <div style={css("display: flex; flex-direction: column; gap: 3px; min-width: 0")}>
                          <span style={css("font-size: 14px")}>
                            <strong>
                              {s(L2_i?.child)}
                            </strong>
                            {" "}
                            <span className={"mono"} style={css("font-size: 12px; color: #475569")}>
                              {s(L2_i?.code)}
                            </span>
                            {" · "}{s(L2_i?.what)}
                          </span>
                          <span style={css("font-size: 12px; color: #475569")}>
                            {s(L2_i?.why)}
                          </span>
                        </div>
                        <span style={css(`font-size: 13px; ${s(L2_i?.dueStyle)}`)}>
                          {s(L2_i?.due)}
                        </span>
                        <A href={L2_i?.href} className={"btn"} style={css("height: 36px; font-size: 13px")}>
                          {s(L2_i?.cta)}
                        </A>
                      </div>
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
              <div className={"src"} style={css("padding: 10px 14px")}>
                {"Source: your work queue. Items come from coverage re-checks, payer letters the coordinators file, the authorization ledger and your weekly units import."}
              </div>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"up"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"up"} style={css("margin: 0; font-size: 17px")}>
                  {"Updates that touch billing"}
                </h2>
                {(v.updates || []).map((L3_u, i3) => (
                  <React.Fragment key={i3}>
                    <div style={css("display: flex; gap: 10px; font-size: 13px; padding: 8px 0; border-bottom: 1px solid #EEF2F6")}>
                      <span style={css("flex: 0 0 96px; font-weight: 600")}>
                        {s(L3_u?.c)}
                      </span>
                      <span style={css("flex: 1")}>
                        {s(L3_u?.s)}
                      </span>
                      <span style={css("color: #475569; white-space: nowrap")}>
                        {s(L3_u?.w)}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </section>
              <section className={"card"} aria-labelledby={"sc"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"sc"} style={css("margin: 0; font-size: 17px")}>
                  {"What billing sees here"}
                </h2>
                <span style={css("font-size: 13px; color: #334155; line-height: 1.6")}>
                  {"You see approvals, units and coverage changes for every child at all locations, so claims carry the right approval number and stop before units run out. Plans, reports and the clinical parts of payer letters are not shown to billing. The platform doesn't send claims or connect to CentralReach: you export sessions as a CSV each week and copy new approval details across. Every import, change and download is logged."}
                </span>
                <div style={css("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; font-size: 13px")}>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"4"}
                    </div>
                    <div>
                      {"weekly imports since go-live"}
                    </div>
                  </div>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"4,514"}
                    </div>
                    <div>
                      {"session rows read"}
                    </div>
                  </div>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"10"}
                    </div>
                    <div>
                      {"rows that needed a fix"}
                    </div>
                  </div>
                </div>
                <span className={"src"}>
                  {"Source: import history, 12 Dec 2026 to 2 Jan 2027."}
                </span>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
