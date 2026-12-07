import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';

// Forms from Bright Steps ABA
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:14px}\n.btnp{height:44px;padding:0 16px;border-radius:9px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btn{height:44px;padding:0 14px;border-radius:9px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;color:#334155}\n.fld input{height:44px;border:1px solid #CBD5E1;border-radius:9px;padding:0 12px;font:inherit;font-size:16px;font-weight:400;color:#0F172A;background:#FFFFFF;min-width:0}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class DocOpen extends DCLogic {
  constructor(props) { super(props); this.state = { code: '', dob: '', one: '', tries: 0, email: 'forms@bayoupeds.example', sent: false, otp: '', otpErr: false, inn: false }; }
  renderVals() {
    const st = this.state;
    const digits = (v) => { const p = v.split(/[^0-9]+/).filter(Boolean); if (p.length === 3) return p[0].padStart(2, '0') + p[1].padStart(2, '0') + p[2]; return v.replace(/[^0-9]/g, ''); };
    const R = { '7QK42M': { dob: '10052021', href: 'DocForm.dc.html', msg: 'Found: Ella F., Texas Medicaid form for Dr. Nguyen to sign.' }, 'R3D8WN': { dob: '11092019', href: 'DocSign.dc.html', msg: 'Found: Elijah W., prescription for Dr. Nguyen to e-sign.' } };
    const openOne = () => {
      const r = R[st.code.toUpperCase().replace(/[^A-Z0-9]/g, '')];
      if (r && digits(st.dob) === r.dob) this.setState({ one: r.href });
      else this.setState({ tries: st.tries + 1 });
    };
    const hit = Object.values(R).find((r) => r.href === st.one);
    const left = 5 - st.tries;
    return {
      setCode: (e) => this.setState({ code: e.target.value }), setDob: (e) => this.setState({ dob: e.target.value }), openOne,
      oneErr: st.one ? '' : st.tries >= 5 ? 'Locked after 5 tries. Call Priya at (713) 555-0110 for a new code.' : st.tries > 0 ? 'That code and date of birth don’t match a request. ' + left + (left === 1 ? ' try left.' : ' tries left.') : '',
      noOne: !st.one && st.tries < 5, oneOk: !!st.one, oneHref: st.one || 'DocHome.dc.html', oneMsg: hit ? hit.msg : '',
      setEmail: (e) => this.setState({ email: e.target.value }), sendCode: () => this.setState({ sent: true }), email: st.email, noCode: !st.sent, codeSent: st.sent && !st.inn, notIn: !st.inn,
      setOtp: (e) => this.setState({ otp: e.target.value, otpErr: false }), signIn: () => (/^\d{6}$/.test(st.otp.trim()) ? this.setState({ inn: true }) : this.setState({ otpErr: true })), otpErr: st.otpErr, signedIn: st.inn
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9; padding: 32px 20px 48px; box-sizing: border-box")}>
          <main style={css("max-width: 980px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px")}>
            <div style={css("display: flex; align-items: center; gap: 10px")}>
              <div aria-hidden={"true"} style={css("width: 40px; height: 40px; border-radius: 10px; background: #0B5FA5; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700")}>
                {"BS"}
              </div>
              <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700; font-size: 17px")}>
                {"Bright Steps ABA"}
              </span>
            </div>
            <header style={css("display: flex; flex-direction: column; gap: 6px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Forms from Bright Steps ABA"}
              </h1>
              <p style={css("margin: 0; font-size: 15px; color: #334155; max-width: 760px; line-height: 1.55")}>
                {"For doctors’ offices. Instead of faxing back, you can upload a signed form here, or e-sign it where the patient’s insurance allows that. Faxing back still works as before."}
              </p>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr)); gap: 16px; align-items: start")}>
              <section className={"card"} aria-labelledby={"one"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 12px")}>
                <h2 id={"one"} style={css("margin: 0; font-size: 18px")}>
                  {"Open one request from a fax"}
                </h2>
                <span style={css("font-size: 14px; color: #334155; line-height: 1.55")}>
                  {"Enter the online code printed on our fax cover, and the patient’s date of birth."}
                </span>
                <form onSubmit={(e) => { e.preventDefault(); if (typeof v.openOne === 'function') v.openOne(e); }} style={css("display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; gap: 12px; flex-wrap: wrap")}>
                    <label className={"fld"} style={css("flex: 1 1 150px")}>
                      {"Online code"}
                      <input className={"mono"} defaultValue={""} placeholder={"ABC-123"} autoComplete={"off"} onChange={v.setCode} />
                    </label>
                    <label className={"fld"} style={css("flex: 1 1 150px")}>
                      {"Patient’s date of birth"}
                      <input defaultValue={""} inputMode={"numeric"} placeholder={"MM/DD/YYYY"} autoComplete={"off"} onChange={v.setDob} />
                    </label>
                  </div>
                  {truthy(v.oneErr) && (
                    <>
                      <div role={"alert"} style={css("padding: 10px 12px; border-radius: 9px; background: #FEF3F2; color: #7A271A; font-size: 14px")}>
                        {s(v.oneErr)}
                      </div>
                    </>
                  )}
                  {truthy(v.noOne) && (
                    <>
                      <div>
                        <button type={"submit"} className={"btnp"}>
                          {"Open the request"}
                        </button>
                      </div>
                    </>
                  )}
                </form>
                {truthy(v.oneOk) && (
                  <>
                    <div role={"status"} style={css("padding: 10px 12px; border-radius: 9px; background: #ECFDF3; color: #166534; font-size: 14px; font-weight: 600")}>
                      {s(v.oneMsg)}
                    </div>
                    <div>
                      <A href={v.oneHref} className={"btnp"}>
                        {"Go to the request"}
                      </A>
                    </div>
                  </>
                )}
                <span style={css("font-size: 12px; color: #556274")}>
                  {"Prototype codes: 7QK-42M with 10/05/2021 (Ella F.), or R3D-8WN with 11/09/2019 (Elijah W.)."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"all"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 12px")}>
                <h2 id={"all"} style={css("margin: 0; font-size: 18px")}>
                  {"Forms team: see all your requests"}
                </h2>
                <span style={css("font-size: 14px; color: #334155; line-height: 1.55")}>
                  {"Sign in with your office’s forms email. We send a one-time code; nothing else is needed."}
                </span>
                <form onSubmit={(e) => { e.preventDefault(); if (typeof v.sendCode === 'function') v.sendCode(e); }} style={css("display: flex; flex-direction: column; gap: 12px")}>
                  <label className={"fld"}>
                    {"Office email"}
                    <input defaultValue={"forms@bayoupeds.example"} autoComplete={"email"} onChange={v.setEmail} />
                  </label>
                  {truthy(v.noCode) && (
                    <>
                      <div>
                        <button type={"submit"} className={"btn"}>
                          {"Email me a code"}
                        </button>
                      </div>
                    </>
                  )}
                </form>
                {truthy(v.codeSent) && (
                  <>
                    <span style={css("font-size: 14px; color: #166534")}>
                      {"We sent a 6-digit code to "}{s(v.email)}{". It works for 10 minutes."}
                    </span>
                    <form onSubmit={(e) => { e.preventDefault(); if (typeof v.signIn === 'function') v.signIn(e); }} style={css("display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap")}>
                      <label className={"fld"} style={css("flex: 1 1 160px")}>
                        {"6-digit code"}
                        <input className={"mono"} defaultValue={""} inputMode={"numeric"} maxLength={"6"} placeholder={"000000"} autoComplete={"one-time-code"} onChange={v.setOtp} />
                      </label>
                      {truthy(v.notIn) && (
                        <>
                          <button type={"submit"} className={"btnp"}>
                            {"Sign in"}
                          </button>
                        </>
                      )}
                    </form>
                    {truthy(v.otpErr) && (
                      <>
                        <div role={"alert"} style={css("padding: 10px 12px; border-radius: 9px; background: #FEF3F2; color: #7A271A; font-size: 14px")}>
                          {"Enter the 6 digits from the email."}
                        </div>
                      </>
                    )}
                  </>
                )}
                {truthy(v.signedIn) && (
                  <>
                    <div role={"status"} style={css("padding: 10px 12px; border-radius: 9px; background: #ECFDF3; color: #166534; font-size: 14px; font-weight: 600")}>
                      {"Signed in as Teresa Gomez, Bayou Pediatrics."}
                    </div>
                    <div>
                      <A href={"DocHome.dc.html"} className={"btnp"}>
                        {"See your office’s requests"}
                      </A>
                    </div>
                  </>
                )}
                <span style={css("font-size: 12px; color: #556274")}>
                  {"Prototype: any 6 digits work."}
                </span>
              </section>
            </div>
            <section style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #475569; line-height: 1.55")}>
              <span>
                {"You only see requests Bright Steps ABA sent to your office. Emails from us never include patient details."}
              </span>
              <span>
                {"Questions? Call Priya Shah at (713) 555-0110, or fax (713) 555-0100."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
