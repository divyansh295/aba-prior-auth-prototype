import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ParentNav from '../../components/ParentNav.jsx';

// Liam’s checklist
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:14px}\n.btnp{min-height:46px;padding:0 18px;border-radius:10px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btn{min-height:46px;padding:0 16px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:3px 10px;white-space:nowrap}\n.prog{display:block;height:8px;border-radius:999px;background:#E1E7EF;overflow:hidden}\n.faq{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;min-height:48px;padding:10px 0;border:0;border-bottom:1px solid #EEF2F6;background:none;font:inherit;font-size:15px;font-weight:600;color:#0F172A;text-align:left;cursor:pointer}";

export default class ParentHome extends DCLogic {
  constructor(props) { super(props); this.state = { open: -1 }; }
  renderVals() {
    const have = [1, 2, 12];
    const pages = Array.from({ length: 12 }, (_, i) => { const n = i + 1; const h = have.indexOf(n) >= 0; return { n: String(n), title: 'Page ' + n + (h ? ': we have it' : ': still needed'), style: 'display:inline-flex;align-items:center;justify-content:center;width:34px;height:42px;border-radius:6px;font-size:13px;font-weight:700;' + (h ? 'background:#DCFCE7;color:#166534;border:1px solid #86EFAC' : 'background:#F1F5F9;color:#475569;border:1px dashed #94A3B8') }; });
    const done = [
      { t: 'Insurance card, both sides', s: 'Sent 21 Dec', href: 'ParentIntake.dc.html', cta: 'View' },
      { t: 'Permissions and consents (6)', s: 'Signed 21 Dec', href: 'ParentSign.dc.html', cta: 'View' }
    ];
    const Q = [
      ['Why do you need the whole report?', 'Example Blue PPO looks for the diagnosis, the tests Dr. Brooks used and their scores. Those are on the middle pages, so a request without them is usually sent back.'],
      ['I can’t find my copy. What now?', 'Tap “ask the evaluator” and sign a short permission. We fax Dr. Brooks’s office and get the report for you. It usually takes 3 to 7 days.'],
      ['Who can see what I upload?', 'Only the Bright Steps team working with Liam. Files go over an encrypted connection, and every view is recorded.']
    ];
    const faqs = Q.map(([q, a], i) => ({ q, a, isOpen: this.state.open === i, open: this.state.open === i ? 'true' : 'false', sign: this.state.open === i ? '−' : '+', toggle: () => this.setState({ open: this.state.open === i ? -1 : i }) }));
    return { pages, done, faqs };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ParentNav active={"home"} />
          <main style={css("max-width: 720px; margin: 0 auto; padding: 20px 16px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px")}>
            <header style={css("display: flex; flex-direction: column; gap: 8px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                {"Liam’s checklist"}
              </h1>
              <span style={css("font-size: 15px; color: #334155")}>
                {"2 of 3 done · 1 item left"}
              </span>
              <span className={"prog"} aria-hidden={"true"}>
                <span style={css("display: block; height: 8px; width: 67%; background: #16A34A; border-radius: 999px")}></span>
              </span>
            </header>
            <section className={"card"} aria-labelledby={"need"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border: 2px solid #F2A33A")}>
              <div style={css("display: flex; justify-content: space-between; align-items: flex-start; gap: 10px")}>
                <h2 id={"need"} style={css("margin: 0; font-size: 18px")}>
                  {"Liam’s evaluation report, every page"}
                </h2>
                <span className={"pill"} style={css("background: #FEF3C7; color: #92400E")}>
                  {"Needed"}
                </span>
              </div>
              <p style={css("margin: 0; font-size: 15px; color: #334155; line-height: 1.6")}>
                {"Thank you for the pages you sent on 29 Dec. We have pages 1, 2 and 12 of the report from Dr. Daniel Brooks (Gulf Coast Developmental Center, June 2025). Liam’s insurance asks for the whole report, so we still need "}
                <strong>
                  {"pages 3 to 11"}
                </strong>
                {"."}
              </p>
              <div style={css("display: flex; gap: 6px; flex-wrap: wrap")} aria-label={"Pages of the report"}>
                {(v.pages || []).map((L1_p, i1) => (
                  <React.Fragment key={i1}>
                    <span title={L1_p?.title} style={css(L1_p?.style)}>
                      {s(L1_p?.n)}
                    </span>
                  </React.Fragment>
                ))}
              </div>
              <span style={css("font-size: 12px; color: #475569")}>
                {"Green: we have it. Grey: still needed."}
              </span>
              <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                <A href={"ParentUpload.dc.html"} className={"btnp"}>
                  {"Add the missing pages"}
                </A>
                <A href={"ParentUpload.dc.html"} className={"btn"}>
                  {"I don’t have them: ask the evaluator"}
                </A>
              </div>
            </section>
            <section className={"card"} aria-label={"Done"} style={css("padding: 6px 18px")}>
              {(v.done || []).map((L2_d, i2) => (
                <React.Fragment key={i2}>
                  <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 0; border-bottom: 1px solid #EEF2F6")}>
                    <div style={css("display: flex; align-items: center; gap: 10px")}>
                      <span aria-hidden={"true"} style={css("width: 26px; height: 26px; border-radius: 999px; background: #DCFCE7; color: #166534; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px")}>
                        {"✓"}
                      </span>
                      <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                        <span style={css("font-size: 15px; font-weight: 600")}>
                          {s(L2_d?.t)}
                        </span>
                        <span style={css("font-size: 13px; color: #475569")}>
                          {s(L2_d?.s)}
                        </span>
                      </div>
                    </div>
                    <A href={L2_d?.href} style={css("font-size: 14px; font-weight: 600")}>
                      {s(L2_d?.cta)}
                    </A>
                  </div>
                </React.Fragment>
              ))}
              <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 0")}>
                <div style={css("display: flex; align-items: center; gap: 10px")}>
                  <span aria-hidden={"true"} style={css("width: 26px; height: 26px; border-radius: 999px; background: #DBEAFE; color: #1E40AF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px")}>
                    {"9"}
                  </span>
                  <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                    <span style={css("font-size: 15px; font-weight: 600")}>
                      {"Your answers about Liam"}
                    </span>
                    <span style={css("font-size: 13px; color: #475569")}>
                      {"8 of 9 parts done; the last part is the report above"}
                    </span>
                  </div>
                </div>
                <A href={"ParentIntake.dc.html"} style={css("font-size: 14px; font-weight: 600")}>
                  {"Review"}
                </A>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"now"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
              <h2 id={"now"} style={css("margin: 0; font-size: 17px")}>
                {"Where things are"}
              </h2>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.6")}>
                <strong>
                  {"Now:"}
                </strong>
                {" we’re getting Liam’s paperwork ready for his insurance. Dr. Rahman’s referral arrived this morning."}
              </span>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.6")}>
                <strong>
                  {"Next:"}
                </strong>
                {" we ask Example Blue PPO to approve Liam’s assessment. We’ll text you when it’s sent."}
              </span>
              <A href={"ParentStatus.dc.html"} style={css("font-size: 14px; font-weight: 600")}>
                {"See every step"}
              </A>
            </section>
            <section className={"card"} aria-labelledby={"qa"} style={css("padding: 10px 18px 14px")}>
              <h2 id={"qa"} style={css("margin: 8px 0 4px; font-size: 17px")}>
                {"Questions"}
              </h2>
              {(v.faqs || []).map((L3_f, i3) => (
                <React.Fragment key={i3}>
                  <button type={"button"} className={"faq"} onClick={L3_f?.toggle} aria-expanded={L3_f?.open}>
                    <span>
                      {s(L3_f?.q)}
                    </span>
                    <span aria-hidden={"true"} style={css("font-size: 20px; color: #475569")}>
                      {s(L3_f?.sign)}
                    </span>
                  </button>
                  {truthy(L3_f?.isOpen) && (
                    <>
                      <p style={css("margin: 8px 0 12px; font-size: 14px; color: #334155; line-height: 1.6")}>
                        {s(L3_f?.a)}
                      </p>
                    </>
                  )}
                </React.Fragment>
              ))}
            </section>
            <section className={"card"} style={css("padding: 16px 18px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap")}>
              <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                <strong style={css("font-size: 15px")}>
                  {"Priya Shah, Bright Steps ABA"}
                </strong>
                <span style={css("font-size: 13px; color: #475569")}>
                  {"Monday to Friday, 9 am to 5 pm"}
                </span>
              </div>
              <A href={"tel:+17135550110"} className={"btn"}>
                {"Call (713) 555-0110"}
              </A>
            </section>
            <span style={css("font-size: 12px; color: #556274; text-align: center")}>
              {"Your information is sent over an encrypted connection and kept by Bright Steps ABA."}
            </span>
          </main>
        </div>
      </>
    );
  }
}
