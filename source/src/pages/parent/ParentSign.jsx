import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ParentNav from '../../components/ParentNav.jsx';

// What you’ve signed
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:14px}\n.btnp{min-height:46px;padding:0 16px;border-radius:10px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btn{min-height:46px;padding:0 16px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:3px 10px;white-space:nowrap}\n.item{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;min-height:56px;padding:12px 18px;border:0;border-bottom:1px solid #EEF2F6;background:none;font:inherit;color:#0F172A;text-align:left;cursor:pointer}";

export default class ParentSign extends DCLogic {
  constructor(props) { super(props); this.state = { open: -1, emailed: false }; }
  renderVals() {
    const C = (t, s, body, v) => ({ t, s, body, v });
    const list = [
      C('Privacy notice', 'How we use and protect Liam’s information', 'How Bright Steps ABA uses and protects Liam’s health information, who we may share it with to provide care and get paid, and your rights to see it, get a copy, ask for changes and get a list of who has seen it.', 'P-2026.2'),
      C('Permission to share with Dr. Rahman', 'Northside Pediatrics, until 21 Dec 2027', 'Bright Steps ABA and Dr. Aisha Rahman’s office at Northside Pediatrics may share Liam’s referral, diagnosis, treatment plan and progress with each other. It ends on 21 Dec 2027, or sooner if you tell us to stop.', 'R-2026.1'),
      C('Consent to assessment and therapy', 'You can stop at any time', 'A Bright Steps behavior analyst may assess Liam and, once his insurance approves it, provide ABA therapy with a behavior technician. You will see and sign Liam’s plan first, and you can stop therapy at any time.', 'T-2026.1'),
      C('Texts and emails', 'About appointments and paperwork only', 'We may text and email you about appointments and paperwork. Messages never include health details; they link back here. Reply STOP to any text to stop texts.', 'M-2026.1'),
      C('Payment policy', 'What you may owe after insurance', 'What you may owe after Example Blue PPO pays, such as your deductible and 20% coinsurance, and how billing works. We show you an estimate before the first session.', 'F-2026.1'),
      C('How we use AI', 'AI helps; a person checks and signs', 'Bright Steps ABA uses AI tools to read documents and to draft parts of Liam’s plans, reports and letters. A behavior analyst checks and signs every clinical document. No AI tool is trained on Liam’s information. This notice is required in Texas.', 'AI-2026.1')
    ];
    const items = list.map((c, i) => ({ ...c, isOpen: this.state.open === i, exp: this.state.open === i ? 'true' : 'false', sign: this.state.open === i ? '−' : '+', toggle: () => this.setState({ open: this.state.open === i ? -1 : i }) }));
    return { items, email: () => this.setState({ emailed: true }), emailed: this.state.emailed, emailLabel: this.state.emailed ? 'Sent' : 'Email me copies of all 6' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ParentNav active={"sign"} />
          <main style={css("max-width: 720px; margin: 0 auto; padding: 20px 16px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px")}>
            <header style={css("display: flex; flex-direction: column; gap: 6px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                {"What you’ve signed"}
              </h1>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.55")}>
                {"You signed these 6 on 21 Dec 2026 at 8:12 pm. Open any of them to read it again. To take a permission back, tell Priya; it stops from that day."}
              </span>
            </header>
            <section className={"card"} aria-label={"Signed"} style={css("overflow: hidden")}>
              {(v.items || []).map((L1_c, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} className={"item"} onClick={L1_c?.toggle} aria-expanded={L1_c?.exp}>
                    <span style={css("display: flex; align-items: center; gap: 12px")}>
                      <span aria-hidden={"true"} style={css("width: 26px; height: 26px; border-radius: 999px; background: #DCFCE7; color: #166534; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; flex: 0 0 auto")}>
                        {"✓"}
                      </span>
                      <span style={css("display: flex; flex-direction: column; gap: 2px")}>
                        <strong style={css("font-size: 15px")}>
                          {s(L1_c?.t)}
                        </strong>
                        <span style={css("font-size: 13px; color: #475569")}>
                          {s(L1_c?.s)}
                        </span>
                      </span>
                    </span>
                    <span aria-hidden={"true"} style={css("font-size: 20px; color: #475569")}>
                      {s(L1_c?.sign)}
                    </span>
                  </button>
                  {truthy(L1_c?.isOpen) && (
                    <>
                      <div style={css("padding: 12px 18px 16px 56px; background: #F8FAFC; border-bottom: 1px solid #EEF2F6; display: flex; flex-direction: column; gap: 6px")}>
                        <span style={css("font-size: 14px; color: #334155; line-height: 1.6")}>
                          {s(L1_c?.body)}
                        </span>
                        <span style={css("font-size: 12px; color: #556274")}>
                          {"Signed by Gabriela Ortiz, mother · 21 Dec 2026, 8:12 pm · version "}{s(L1_c?.v)}
                        </span>
                      </div>
                    </>
                  )}
                </React.Fragment>
              ))}
            </section>
            <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
              <button type={"button"} className={"btn"} onClick={v.email}>
                {s(v.emailLabel)}
              </button>
            </div>
            {truthy(v.emailed) && (
              <>
                <div role={"status"} style={css("padding: 12px 14px; border-radius: 10px; background: #ECFDF3; color: #166534; font-size: 14px")}>
                  {"We emailed a link to gabriela.o@example.com. The email has no health details; the copies open with Liam’s date of birth."}
                </div>
              </>
            )}
            <section className={"card"} aria-labelledby={"opt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; justify-content: space-between; align-items: flex-start; gap: 10px")}>
                <h2 id={"opt"} style={css("margin: 0; font-size: 17px")}>
                  {"Permission for Dr. Brooks’s office"}
                </h2>
                <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                  {"Not signed"}
                </span>
              </div>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.6")}>
                {"Only needed if you’d like us to get Liam’s full evaluation report from Gulf Coast Developmental Center for you."}
              </span>
              <div>
                <A href={"ParentUpload.dc.html"} className={"btnp"}>
                  {"Read and sign"}
                </A>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"later"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
              <div style={css("display: flex; justify-content: space-between; align-items: flex-start; gap: 10px")}>
                <h2 id={"later"} style={css("margin: 0; font-size: 17px")}>
                  {"Liam’s treatment plan"}
                </h2>
                <span className={"pill"} style={css("background: #DBEAFE; color: #1E40AF")}>
                  {"Later"}
                </span>
              </div>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.6")}>
                {"After the assessment, Liam’s behavior analyst writes a plan with goals for Liam and ways you can help at home. You’ll read it and sign it here before it goes to Example Blue PPO. We’ll text you when it’s ready."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
