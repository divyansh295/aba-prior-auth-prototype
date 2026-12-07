import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import DocNav from '../../components/DocNav.jsx';

// Requests for Bayou Pediatrics
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.mono{font-family:'IBM Plex Mono',monospace}\n.kpi{padding:14px 16px;display:flex;flex-direction:column;gap:4px}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:26px;font-weight:700;line-height:1.1}\n.rq{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:14px;align-items:center;padding:14px 16px;border-bottom:1px solid #EEF2F6}\n@media(max-width:760px){.rq{grid-template-columns:1fr}}";

export default class DocHome extends DCLogic {
  renderVals() {
    const warn = 'background:#FEF3C7;color:#92400E', info = 'background:#DBEAFE;color:#1E40AF', ok = 'background:#DCFCE7;color:#166534', neutral = 'background:#EEF2F6;color:#334155';
    const Q = (g, child, dob, what, meta, state, ss, how, cta, href) => ({ g, child, dob, what, meta, state, ss, how, cta, href: href || '', hasLink: !!href, noLink: !href });
    const all = [
      Q('todo', 'Ella F.', '10/05/2021', 'Texas Medicaid prior authorization form (CCP) for ABA treatment', 'Faxed 30 Dec, 3 pages · online code 7QK-42M', 'You said: by 6 Jan', warn, 'Sign by hand, then upload here or fax back. E-signature isn’t accepted on this form.', 'Open', 'DocForm.dc.html'),
      Q('todo', 'Elijah W.', '11/09/2019', 'Prescription for ABA, yearly renewal for UnitedHealthcare', 'Faxed today 8:40 am, 2 pages · online code R3D-8WN', 'New today', info, 'Dr. Nguyen can e-sign it here; UnitedHealthcare accepts that.', 'Open', 'DocSign.dc.html'),
      Q('info', 'Emma S.', '02/14/2023', 'Your referral arrived: thank you', 'Your fax, today 7:52 am, 4 pages', 'Received', neutral, 'We’ve started Emma’s intake. If her plan needs a form from Dr. Nguyen, it comes by fax with an online code.', 'Nothing to do'),
      Q('done', 'Benjamin K.', '05/30/2021', 'Texas Medicaid prior authorization form (CCP)', 'Faxed to you 30 Dec', 'Returned today', ok, 'Signed 4 Jan; your fax arrived at 9:58 am and matched by barcode.', 'Done'),
      Q('done', 'Noah W.', '02/03/2020', 'Texas Medicaid prior authorization form (CCP)', 'Faxed to you 2 Dec', 'Returned 10 Dec', ok, 'Signed 10 Dec; your fax arrived at 3:48 pm.', 'Done')
    ];
    const G = [['todo', 'TO DO', '#92400E'], ['info', 'FOR YOUR INFORMATION', '#0F172A'], ['done', 'DONE RECENTLY', '#166534']];
    const groups = G.map(([g, t, color]) => ({ t, color, items: all.filter((r) => r.g === g), n: all.filter((r) => r.g === g).length }));
    return { groups };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <DocNav active={"requests"} />
          <main style={css("max-width: 1160px; margin: 0 auto; padding: 22px 24px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Requests from Bright Steps ABA"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"For Dr. Lisa Nguyen, Bayou Pediatrics · Monday 4 January 2027 · 2 to do"}
              </p>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 12px")}>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"To do"}
                </span>
                <span className={"kv"} style={css("color: #B76E00")}>
                  {"2"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"1 promised for 6 Jan"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Can e-sign"}
                </span>
                <span className={"kv"} style={css("color: #0B5FA5")}>
                  {"1"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"the payer accepts e-signature"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Returned since 1 Dec"}
                </span>
                <span className={"kv"} style={css("color: #166534")}>
                  {"6"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"most recent today, 9:58 am"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Your average"}
                </span>
                <span className={"kv"}>
                  {"3.5 days"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"from our fax to a signed form"}
                </span>
              </div>
            </div>
            {(v.groups || []).map((L1_g, i1) => (
              <React.Fragment key={i1}>
                <section className={"card"} aria-label={L1_g?.t} style={css("overflow: hidden")}>
                  <div style={css(`padding: 10px 16px; background: #F8FAFC; border-bottom: 1px solid #E1E7EF; font-size: 12px; font-weight: 700; color: ${s(L1_g?.color)}`)}>
                    {s(L1_g?.t)}{" · "}{s(L1_g?.n)}
                  </div>
                  {(L1_g?.items || []).map((L2_r, i2) => (
                    <React.Fragment key={i2}>
                      <div className={"rq"}>
                        <div style={css("display: flex; flex-direction: column; gap: 3px; min-width: 0")}>
                          <span style={css("font-size: 15px")}>
                            <strong>
                              {s(L2_r?.child)}
                            </strong>
                            {" · DOB "}{s(L2_r?.dob)}
                          </span>
                          <span style={css("font-size: 14px; color: #334155")}>
                            {s(L2_r?.what)}
                          </span>
                          <span style={css("font-size: 12px; color: #475569")}>
                            {s(L2_r?.meta)}
                          </span>
                        </div>
                        <div style={css("display: flex; flex-direction: column; gap: 4px; min-width: 0")}>
                          <span>
                            <span className={"pill"} style={css(L2_r?.ss)}>
                              {s(L2_r?.state)}
                            </span>
                          </span>
                          <span style={css("font-size: 13px; color: #334155")}>
                            {s(L2_r?.how)}
                          </span>
                        </div>
                        {truthy(L2_r?.hasLink) && (
                          <>
                            <A href={L2_r?.href} className={"btnp"}>
                              {s(L2_r?.cta)}
                            </A>
                          </>
                        )}
                        {truthy(L2_r?.noLink) && (
                          <>
                            <span style={css("font-size: 13px; color: #475569")}>
                              {s(L2_r?.cta)}
                            </span>
                          </>
                        )}
                      </div>
                    </React.Fragment>
                  ))}
                </section>
              </React.Fragment>
            ))}
            <section className={"card"} style={css("padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #334155; line-height: 1.6")}>
              <strong style={css("font-size: 14px; color: #0F172A")}>
                {"How follow-up works"}
              </strong>
              <span>
                {"If a form isn’t back in 2 business days, Bright Steps’ automated assistant calls your front desk between 9:30 am and 4 pm. It says it is automated, and you can ask for a person at any time. Once a form is back, here or by fax, the calls stop."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
