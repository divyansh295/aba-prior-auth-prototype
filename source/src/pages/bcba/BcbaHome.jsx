import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import BcbaNav from '../../components/BcbaNav.jsx';

// My work
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp:hover{color:#FFFFFF;background:#08467A}\n.kpi{padding:14px 16px;display:flex;flex-direction:column;gap:4px}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:28px;font-weight:700;line-height:1.1}\n.mono{font-family:'IBM Plex Mono',monospace}\n.q{display:grid;grid-template-columns:108px minmax(0,1fr) 110px auto;gap:12px;align-items:center;padding:12px 14px;border-bottom:1px solid #EEF2F6}\n@media(max-width:760px){.q{grid-template-columns:1fr}}";

export default class BcbaHome extends DCLogic {
  renderVals() {
    const K = { Sign: 'background:#DBEAFE;color:#1E40AF', Plan: 'background:#EDE9FE;color:#5B21B6', Payer: 'background:#FEE2E2;color:#991B1B', Report: 'background:#FEF3C7;color:#92400E', Decision: 'background:#DCFCE7;color:#166534', Data: 'background:#EEF2F6;color:#334155', Supervision: 'background:#FCE7F3;color:#9D174D' };
    const I = (g, kind, child, code, what, why, due, cta, href) => ({ g, kind, child, code, what, why, due, cta, href, ks: K[kind], dueStyle: due === 'Today' ? 'font-weight:700' : 'color:#334155', rowStyle: kind === 'Sign' ? 'background:#F5F9FF' : '' });
    const items = [
      I('sign', 'Sign', 'Harper J.', 'BS-C-000488', 'Sign the renewal progress report', 'Drafted from session data to 31 Dec: 6 goals with graphs and an hours reason. Approval ends 27 Jan; Priya sends by 14 Jan.', '7 Jan', 'Review and sign', 'BcbaProgress.dc.html'),
      I('sign', 'Sign', 'Emma S.', 'BS-C-000503', 'Sign the provider section of the assessment request', 'You are the BCBA named on the request. Priya sends it once the family finishes the link.', '5 Jan', 'Review and sign', 'BcbaAssessment.dc.html'),
      I('work', 'Plan', 'Isla R.', 'BS-C-000481', 'Finish the initial treatment plan: 2 checks still open', 'Drafted on 2 Jan from the assessment; you have accepted or edited 11 of 16 sections.', '6 Jan', 'Open plan drafter', 'BcbaPlan.dc.html'),
      I('work', 'Payer', 'Nora V.', 'BS-C-000434', 'Caregiver training data for goals 2 and 4', 'Superior asked on 1 Jan. Priya needs it by 8 Jan to fax before the 11 Jan deadline.', '8 Jan', 'Open request', 'BcbaPayer.dc.html'),
      I('work', 'Report', 'Elijah W.', 'BS-C-000452', 'Import goal data from CentralReach, then review the drafted report', 'Approval ends 1 Feb; the request must go by 20 Jan.', '8 Jan', 'Open', 'BcbaProgress.dc.html'),
      I('work', 'Decision', 'Max L.', 'BS-C-000444', 'Renewal approved in full: confirm the schedule stays at 20 hours', 'PA-2027-000018, 11 Jan to 10 Apr 2027.', '8 Jan', 'Open', 'BcbaCaseload.dc.html'),
      I('work', 'Data', 'Sophie T.', 'BS-C-000439', '3 goals have no session data for 2 weeks', 'Gaps show up as missing points in the renewal report due this month. Check with Alyssa M. (RBT).', '8 Jan', 'Open', 'BcbaCaseload.dc.html'),
      I('work', 'Report', 'Lucas D.', 'BS-C-000431', 'Renewal progress report: draft ready on 9 Jan', 'Approval ends 8 Feb; the request must go by 27 Jan.', '16 Jan', 'Open', 'BcbaProgress.dc.html'),
      I('work', 'Supervision', 'Tyler K.', 'RBT', 'Confirm supervision hours for his RBT certification renewal', 'Renewal due 14 Feb. Your supervision log shows 14 of the hours needed this month.', '31 Jan', 'Open', 'BcbaCaseload.dc.html')
    ];
    const groups = [['sign', 'WAITING FOR YOUR SIGNATURE', '#1E40AF'], ['work', 'TO DO', '#0F172A']].map(([g, title, color]) => ({ title, color, items: items.filter((i) => i.g === g), n: items.filter((i) => i.g === g).length }));
    const updates = [
      { c: 'Ethan C.', s: 'Your 3 items go to Bayou Kids today; Priya faxes the reply to UM-2026-118734', w: 'Today' },
      { c: 'Benjamin K.', s: 'Physician signed the CCP form; Priya builds the treatment packet', w: 'Today' },
      { c: 'Ruby A.', s: 'Your signed appeal waits for Kavya’s approval; due 27 Jan', w: '3 Jan' },
      { c: 'Noah W.', s: 'New treatment packet waits for Kavya (30 hours a week rule)', w: '2 Jan' },
      { c: 'Theo M.', s: 'Partial approval accepted; schedule set to 20 hours a week', w: '23 Dec' }
    ];
    return { groups, updates };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BcbaNav active={"home"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Good morning, Jordan"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Monday 4 January 2027 · 9 open items for your 21 children, signatures first."}
                </p>
              </div>
              <A href={"BcbaPlan.dc.html"} className={"btnp"}>
                {"Continue Isla R.'s plan"}
              </A>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr)); gap: 12px")}>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Waiting for your signature"}
                </span>
                <span className={"kv"} style={css("color: #0B5FA5")}>
                  {"2"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"1 progress report, 1 request"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Plan in progress"}
                </span>
                <span className={"kv"}>
                  {"1"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"Isla R. · 9 of 11 checks pass"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Renewal reports"}
                </span>
                <span className={"kv"}>
                  {"3"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"Harper, Elijah, Lucas"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Payer asks"}
                </span>
                <span className={"kv"} style={css("color: #B76E00")}>
                  {"1"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"Nora V. · due to Priya 8 Jan"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Planned hours delivered"}
                </span>
                <span className={"kv"} style={css("color: #166534")}>
                  {"94%"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"week of 28 Dec · your children"}
                </span>
              </div>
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
                {"Source: your work queue. Items come from plans, renewal calendars, payer letters, session data imports and RBT records."}
              </div>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"up"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"up"} style={css("margin: 0; font-size: 17px")}>
                  {"Updates on your children"}
                </h2>
                {(v.updates || []).map((L3_u, i3) => (
                  <React.Fragment key={i3}>
                    <div style={css("display: flex; gap: 10px; font-size: 13px; padding: 8px 0; border-bottom: 1px solid #EEF2F6")}>
                      <span style={css("flex: 0 0 82px; font-weight: 600")}>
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
              <section className={"card"} aria-labelledby={"ai"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"ai"} style={css("margin: 0; font-size: 17px")}>
                  {"How AI drafts work for you"}
                </h2>
                <span style={css("font-size: 13px; color: #334155; line-height: 1.6")}>
                  {"Plans, progress reports, appeal letters and peer-to-peer notes are drafted from the assessment, session data and the payer's letter. Every drafted section stays labelled until you accept or edit it, and nothing reaches a payer until you sign. The family is told at intake that AI helps with documentation, and every plan carries a disclosure line."}
                </span>
                <div style={css("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; font-size: 13px")}>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"12"}
                    </div>
                    <div>
                      {"drafts you signed since go-live"}
                    </div>
                  </div>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"31%"}
                    </div>
                    <div>
                      {"of drafted text you changed"}
                    </div>
                  </div>
                  <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                    <div style={css("font-size: 20px; font-weight: 700")}>
                      {"2"}
                    </div>
                    <div>
                      {"payer asks after your plans"}
                    </div>
                  </div>
                </div>
                <span className={"src"}>
                  {"Source: plan drafter v1.3 history for your signed documents."}
                </span>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
