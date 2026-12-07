import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ParentNav from '../../components/ParentNav.jsx';

// Where things are
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:14px}\n.btnp{min-height:46px;padding:0 16px;border-radius:10px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:3px 10px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;color:#334155}\n.fld select{height:46px;border:1px solid #CBD5E1;border-radius:10px;padding:0 12px;font:inherit;font-size:16px;font-weight:400;color:#0F172A;background:#FFFFFF}\n.money{display:flex;flex-direction:column;gap:2px;padding:12px;border-radius:10px;background:#F8FAFC}";

export default class ParentStatus extends DCLogic {
  constructor(props) { super(props); this.state = { when: 'today between 3 and 5 pm', asked: false }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', now = 'background:#FEF3C7;color:#92400E', next = 'background:#DBEAFE;color:#1E40AF', later = 'background:#EEF2F6;color:#334155';
    const dot = (k) => 'display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;font-size:13px;font-weight:700;' + (k === 'done' ? 'background:#16A34A;color:#FFFFFF' : k === 'now' ? 'background:#FFFFFF;border:3px solid #F2A33A;color:#92400E;box-sizing:border-box' : 'background:#FFFFFF;border:2px solid #CBD5E1;color:#475569;box-sizing:border-box');
    const X = (t, w, k) => ({ t, w, dot: 'width:10px;height:10px;border-radius:999px;margin-top:6px;flex:0 0 auto;background:' + (k === 'done' ? '#16A34A' : '#F2A33A') });
    const S = (n, t, d, k, state, sub) => ({ t, d, mark: k === 'done' ? '✓' : String(n), dot: dot(k), state, ps: k === 'done' ? ok : k === 'now' ? now : k === 'next' ? next : later, sub: sub || [], hasSub: !!sub, line: n < 8 });
    const steps = [
      S(1, 'Signed up', 'You filled in Liam’s details and signed the permissions on 21 Dec.', 'done', 'Done'),
      S(2, 'Insurance checked', 'Example Blue PPO is active. ABA needs the plan’s approval before it starts.', 'done', 'Done 21 Dec'),
      S(3, 'Paperwork for the plan', 'We’re collecting what Example Blue PPO asks for before we send the first request.', 'now', 'Now', [X('Dr. Rahman’s referral', 'arrived this morning', 'done'), X('Evaluation report, pages 3 to 11', 'from you', 'now'), X('The plan’s request form', 'we check with Example Blue PPO on 6 Jan', 'now')]),
      S(4, 'Approval for the assessment', 'We ask the plan to approve an assessment. We’ll text you when it’s sent and when they answer.', 'next', 'Next'),
      S(5, 'Assessment', 'A behavior analyst meets Liam 2 or 3 times, at the clinic and at home, and talks with you about his day.', 'later', 'Later'),
      S(6, 'Liam’s plan', 'You read and sign Liam’s treatment plan here.', 'later', 'Later'),
      S(7, 'Approval for therapy', 'We send the signed plan to Example Blue PPO.', 'later', 'Later'),
      S(8, 'Therapy starts', 'We set up Liam’s schedule with you, using the times you gave us.', 'later', 'Later')
    ];
    const msgs = [
      { w: '2 Jan', ch: 'Email, 10:00 am', t: 'Subject: Still need 1 item. “We need 1 more item to continue. It takes about 5 minutes.” With the link.' },
      { w: '31 Dec', ch: 'Text, 10:00 am', t: 'Bright Steps ABA: 1 item still needed. https://brightsteps.example/s/7Kx2Q' },
      { w: '29 Dec', ch: 'In this link', t: 'Thanks! We received 3 pages of the evaluation report.' },
      { w: '21 Dec', ch: 'Text and email', t: 'Bright Steps ABA needs 3 items from you. Secure checklist: https://brightsteps.example/s/7Kx2Q (date of birth needed to open).' }
    ];
    return { steps, msgs, notAsked: !this.state.asked, asked: this.state.asked, when: this.state.when, setWhen: (e) => this.setState({ when: e.target.value }), ask: () => this.setState({ asked: true }) };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ParentNav active={"status"} />
          <main style={css("max-width: 720px; margin: 0 auto; padding: 20px 16px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px")}>
            <header style={css("display: flex; flex-direction: column; gap: 6px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                {"Where Liam’s request is"}
              </h1>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.55")}>
                {"Every step from sign-up to Liam’s first session. We text you when a step finishes."}
              </span>
            </header>
            <section className={"card"} aria-label={"Steps"} style={css("padding: 18px")}>
              <ol style={css("margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column")}>
                {(v.steps || []).map((L1_s, i1) => (
                  <React.Fragment key={i1}>
                    <li style={css("display: flex; gap: 14px")}>
                      <div style={css("display: flex; flex-direction: column; align-items: center; flex: 0 0 28px")}>
                        <span aria-hidden={"true"} style={css(L1_s?.dot)}>
                          {s(L1_s?.mark)}
                        </span>
                        {truthy(L1_s?.line) && (
                          <>
                            <span aria-hidden={"true"} style={css("flex: 1; width: 2px; background: #E1E7EF; min-height: 18px")}></span>
                          </>
                        )}
                      </div>
                      <div style={css("display: flex; flex-direction: column; gap: 4px; padding-bottom: 16px; min-width: 0")}>
                        <span style={css("display: flex; gap: 8px; align-items: center; flex-wrap: wrap")}>
                          <strong style={css("font-size: 16px")}>
                            {s(L1_s?.t)}
                          </strong>
                          <span className={"pill"} style={css(L1_s?.ps)}>
                            {s(L1_s?.state)}
                          </span>
                        </span>
                        <span style={css("font-size: 14px; color: #334155; line-height: 1.55")}>
                          {s(L1_s?.d)}
                        </span>
                        {truthy(L1_s?.hasSub) && (
                          <>
                            <div style={css("display: flex; flex-direction: column; gap: 6px; margin-top: 4px")}>
                              {(L1_s?.sub || []).map((L2_x, i2) => (
                                <React.Fragment key={i2}>
                                  <div style={css("display: flex; gap: 8px; align-items: flex-start; font-size: 14px")}>
                                    <span aria-hidden={"true"} style={css(L2_x?.dot)}></span>
                                    <span>
                                      <strong style={css("font-weight: 600")}>
                                        {s(L2_x?.t)}
                                      </strong>
                                      {" · "}
                                      <span style={css("color: #475569")}>
                                        {s(L2_x?.w)}
                                      </span>
                                    </span>
                                  </div>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </li>
                  </React.Fragment>
                ))}
              </ol>
            </section>
            <section className={"card"} aria-labelledby={"pay"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"pay"} style={css("margin: 0; font-size: 17px")}>
                {"What you may pay"}
              </h2>
              <span style={css("font-size: 14px; color: #334155; line-height: 1.55")}>
                {"From Example Blue PPO when we checked on 21 Dec. Before Liam’s first session we’ll give you an estimate in dollars."}
              </span>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 10px")}>
                <div className={"money"}>
                  <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                    {"Deductible left"}
                  </span>
                  <span style={css("font-size: 22px; font-weight: 700")}>
                    {"$1,250"}
                  </span>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {"of $2,500 this plan year"}
                  </span>
                </div>
                <div className={"money"}>
                  <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                    {"After that, you pay"}
                  </span>
                  <span style={css("font-size: 22px; font-weight: 700")}>
                    {"20%"}
                  </span>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {"of each covered visit"}
                  </span>
                </div>
                <div className={"money"}>
                  <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                    {"Most you’d pay"}
                  </span>
                  <span style={css("font-size: 22px; font-weight: 700")}>
                    {"$4,100 more"}
                  </span>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {"until the plan year ends 30 Jun 2027"}
                  </span>
                </div>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"msg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 6px")}>
              <h2 id={"msg"} style={css("margin: 0 0 4px; font-size: 17px")}>
                {"Messages from us"}
              </h2>
              {(v.msgs || []).map((L3_m, i3) => (
                <React.Fragment key={i3}>
                  <div style={css("display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid #EEF2F6; font-size: 14px")}>
                    <span style={css("flex: 0 0 92px; color: #475569")}>
                      {s(L3_m?.w)}
                      <br />
                      <span style={css("font-size: 12px")}>
                        {s(L3_m?.ch)}
                      </span>
                    </span>
                    <span style={css("flex: 1; line-height: 1.5")}>
                      {s(L3_m?.t)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
              <span style={css("font-size: 12px; color: #556274; margin-top: 4px")}>
                {"Texts and emails never include health details. Reply STOP to any text to stop texts."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"call"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"call"} style={css("margin: 0; font-size: 17px")}>
                {"Talk to Priya"}
              </h2>
              {truthy(v.notAsked) && (
                <>
                  <form onSubmit={(e) => { e.preventDefault(); if (typeof v.ask === 'function') v.ask(e); }} style={css("display: flex; flex-direction: column; gap: 12px")}>
                    <label className={"fld"}>
                      {"When can she call you on (713) 555-0164?"}
                      <select onChange={v.setWhen}>
                        <option value={"today between 3 and 5 pm"}>
                          {"Today, 3 to 5 pm"}
                        </option>
                        <option value={"tomorrow between 9 am and 12 pm"}>
                          {"Tomorrow morning"}
                        </option>
                        <option value={"tomorrow between 1 and 5 pm"}>
                          {"Tomorrow afternoon"}
                        </option>
                      </select>
                    </label>
                    <div>
                      <button type={"submit"} className={"btnp"}>
                        {"Ask Priya to call me"}
                      </button>
                    </div>
                  </form>
                  <span style={css("font-size: 13px; color: #475569")}>
                    {"Or call her: "}
                    <A href={"tel:+17135550110"} style={css("font-weight: 600")}>
                      {"(713) 555-0110"}
                    </A>
                    {", Monday to Friday, 9 am to 5 pm."}
                  </span>
                </>
              )}
              {truthy(v.asked) && (
                <>
                  <div role={"status"} style={css("padding: 12px 14px; border-radius: 10px; background: #ECFDF3; color: #166534; font-size: 15px")}>
                    {"Done. Priya will call (713) 555-0164 "}{s(v.when)}{"."}
                  </div>
                </>
              )}
            </section>
          </main>
        </div>
      </>
    );
  }
}
