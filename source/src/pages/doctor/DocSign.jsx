import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import DocNav from '../../components/DocNav.jsx';

// Elijah W. · Prescription
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.btnp{height:42px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;white-space:nowrap}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btnp[disabled]{background:#94A3B8;border-color:#94A3B8;cursor:not-allowed}\n.btn{height:42px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;white-space:nowrap}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.mono{font-family:'IBM Plex Mono',monospace}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select,.fld textarea{border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-size:14px;font-weight:400;color:#0F172A;background:#FFFFFF;min-width:0}\n.fld input,.fld select{height:42px}\n.fld textarea{padding:10px;min-height:64px;resize:vertical}\n.paper{background:#FFFFFF;border:1px solid #CBD5E1;border-radius:6px;box-shadow:0 1px 3px rgba(15,23,42,0.08);padding:22px 24px;display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:1.6}\n.row{display:flex;gap:12px;padding:4px 0;border-bottom:1px dotted #CBD5E1}\n.row span:first-child{flex:0 0 130px;color:#475569}\n.prog{display:block;height:8px;border-radius:999px;background:#E1E7EF;overflow:hidden}";

export default class DocSign extends DCLogic {
  constructor(props) { super(props); this.state = { hours: '30', note: '', sent: false, otp: '', agree: false, st: 'idle', step: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const st = this.state;
    const ok = 'background:#DCFCE7;color:#166534', info = 'background:#DBEAFE;color:#1E40AF';
    const otpOk = /^\d{6}$/.test(st.otp.trim());
    const steps = ['Checking the code with the e-signature service...', 'Adding the signature, date and NPI to the prescription...', 'Sending the signed prescription to Bright Steps ABA...'];
    const sign = () => {
      if (!otpOk || !st.agree) return;
      const go = (i) => { this.setState({ st: 'busy', step: i }); this.t = setTimeout(() => (i + 1 < steps.length ? go(i + 1) : this.setState({ st: 'done' })), 700); };
      go(0);
    };
    const signed = st.st === 'done';
    return {
      hours: st.hours, changed: st.hours !== '30', note: st.note.trim(), hasNote: !!st.note.trim(), setHours: (e) => this.setState({ hours: e.target.value }), setNote: (e) => this.setState({ note: e.target.value }),
      sendCode: () => this.setState({ sent: true }), noCode: !st.sent, codeSent: st.sent && st.st === 'idle', time: '10:41 am', signTime: '10:42 am',
      setOtp: (e) => this.setState({ otp: e.target.value }), setAgree: (e) => this.setState({ agree: e.target.checked }), sign,
      cantSign: !(otpOk && st.agree), signHint: !otpOk ? 'Enter the 6-digit code.' : !st.agree ? 'Tick the box to confirm.' : 'Ready to sign.',
      busy: st.st === 'busy', stepLabel: steps[Math.min(st.step, steps.length - 1)], progStyle: 'display:block;height:8px;border-radius:999px;background:#0B5FA5;width:' + Math.round(((st.step + 1) / steps.length) * 100) + '%',
      signed, notSigned: !signed, statePill: signed ? ok : info, stateText: signed ? 'Signed · thank you' : 'Ready to e-sign'
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <DocNav active={"requests"} />
          <main style={css("max-width: 1160px; margin: 0 auto; padding: 22px 24px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px")}>
            <A href={"DocHome.dc.html"} style={css("font-size: 14px; font-weight: 600; text-decoration: none")}>
              {"← All requests"}
            </A>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                  {"Elijah W. · Prescription for ABA, yearly renewal"}
                </h1>
                <span style={css("font-size: 14px; color: #334155")}>
                  {"DOB 11/09/2019 · UnitedHealthcare employer plan, member U00000377 01 · case "}
                  <span className={"mono"}>
                    {"BS-C-000452"}
                  </span>
                  {" · faxed today 8:40 am"}
                </span>
              </div>
              <span className={"pill"} style={css(v.statePill)}>
                {s(v.stateText)}
              </span>
            </header>
            <div style={css("padding: 12px 14px; border-radius: 10px; background: #F0F6FD; color: #0B4A84; font-size: 14px; line-height: 1.55")}>
              {"UnitedHealthcare accepts an electronic signature on this prescription (payer rulebook), so Dr. Nguyen can sign it here in about a minute. UnitedHealthcare asks for one dated within the last 12 months; the one on file is from 14 Jan 2026."}
            </div>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
              <section aria-label={"Prescription"} style={css("flex: 3 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
                <div className={"paper"}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; align-items: flex-start")}>
                    <strong style={css("font-size: 15px")}>
                      {"Prescription: applied behavior analysis (ABA)"}
                    </strong>
                    <span className={"mono"} style={css("font-size: 10px; color: #475569; text-align: right")}>
                      {"BS-C-000452"}
                      <br />
                      {"RX-ABA-01 v1"}
                    </span>
                  </div>
                  <div>
                    <div className={"row"}>
                      <span>
                        {"Patient"}
                      </span>
                      <span>
                        {"Elijah W. · DOB 11/09/2019"}
                      </span>
                    </div>
                    <div className={"row"}>
                      <span>
                        {"Diagnosis"}
                      </span>
                      <span>
                        {"F84.0 Autism spectrum disorder"}
                      </span>
                    </div>
                    <div className={"row"}>
                      <span>
                        {"Prescribed"}
                      </span>
                      <span>
                        {"ABA by a licensed behavior analyst: assessment and reassessment (97151), treatment by a technician (97153) up to "}
                        <strong>
                          {s(v.hours)}{" hours a week"}
                        </strong>
                        {", protocol direction (97155) and caregiver training (97156)"}
                      </span>
                    </div>
                    <div className={"row"}>
                      <span>
                        {"Provider"}
                      </span>
                      <span>
                        {"Bright Steps ABA PLLC, Houston TX · NPI 1234567893"}
                      </span>
                    </div>
                    <div className={"row"}>
                      <span>
                        {"Period"}
                      </span>
                      <span>
                        {"12 months, 2 Feb 2027 to 1 Feb 2028"}
                      </span>
                    </div>
                    {truthy(v.hasNote) && (
                      <>
                        <div className={"row"}>
                          <span>
                            {"Physician’s note"}
                          </span>
                          <span>
                            {s(v.note)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                  <div style={css("display: flex; flex-direction: column; gap: 4px; padding-top: 6px")}>
                    <span style={css("font-size: 12px; color: #475569")}>
                      {"Prescribing physician"}
                    </span>
                    {truthy(v.signed) && (
                      <>
                        <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 20px; font-weight: 600; color: #0B4A84")}>
                          {"/Lisa Nguyen, MD/"}
                        </span>
                        <span style={css("font-size: 12px; color: #334155")}>
                          {"Signed electronically 4 Jan 2027, "}{s(v.signTime)}{" · NPI 1555014707 · code check by text"}
                        </span>
                      </>
                    )}
                    {truthy(v.notSigned) && (
                      <>
                        <span style={css("border-bottom: 1px solid #94A3B8; height: 28px; max-width: 320px")}></span>
                        <span style={css("font-size: 12px; color: #334155")}>
                          {"Lisa Nguyen, MD · NPI 1555014707 · Bayou Pediatrics"}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <span style={css("font-size: 12px; color: #556274")}>
                  {"Pre-filled by Bright Steps ABA from Elijah’s case. Dr. Nguyen can change the hours or add a note before signing."}
                </span>
              </section>
              <aside style={css("flex: 2 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 16px")}>
                {truthy(v.notSigned) && (
                  <>
                    <section className={"card"} aria-labelledby={"chg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"chg"} style={css("margin: 0; font-size: 16px")}>
                        {"1. Check the prescription"}
                      </h2>
                      <label className={"fld"}>
                        {"Hours of 97153 a week, up to"}
                        <select defaultValue={"30"} onChange={v.setHours}>
                          <option value={"20"}>
                            {"20"}
                          </option>
                          <option value={"25"}>
                            {"25"}
                          </option>
                          <option value={"30"}>
                            {"30"}
                          </option>
                          <option value={"35"}>
                            {"35"}
                          </option>
                          <option value={"40"}>
                            {"40"}
                          </option>
                        </select>
                      </label>
                      {truthy(v.changed) && (
                        <>
                          <span style={css("font-size: 13px; color: #92400E")}>
                            {"Changed from 30 to "}{s(v.hours)}{". Bright Steps’ behavior analyst sees this before the renewal goes."}
                          </span>
                        </>
                      )}
                      <label className={"fld"}>
                        {"Note (optional)"}
                        <textarea onChange={v.setNote} placeholder={"Anything the plan should know"} />
                      </label>
                    </section>
                    <section className={"card"} aria-labelledby={"sg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"sg"} style={css("margin: 0; font-size: 16px")}>
                        {"2. Dr. Nguyen signs"}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155; line-height: 1.55")}>
                        {"Only Dr. Nguyen can sign. We text a code to her mobile ending 0193, so the signature is hers even when you prepare it."}
                      </span>
                      {truthy(v.noCode) && (
                        <>
                          <div>
                            <button type={"button"} className={"btn"} onClick={v.sendCode}>
                              {"Text the code to Dr. Nguyen"}
                            </button>
                          </div>
                        </>
                      )}
                      {truthy(v.codeSent) && (
                        <>
                          <span style={css("font-size: 13px; color: #166534")}>
                            {"Code sent at "}{s(v.time)}{". It works for 10 minutes."}
                          </span>
                          <form onSubmit={(e) => { e.preventDefault(); if (typeof v.sign === 'function') v.sign(e); }} style={css("display: flex; flex-direction: column; gap: 12px")}>
                            <label className={"fld"}>
                              {"Code from the text"}
                              <input className={"mono"} defaultValue={""} inputMode={"numeric"} maxLength={"6"} placeholder={"000000"} autoComplete={"one-time-code"} onChange={v.setOtp} />
                            </label>
                            <label style={css("display: flex; gap: 10px; align-items: flex-start; font-size: 13px; color: #334155; line-height: 1.5")}>
                              <input type={"checkbox"} onChange={v.setAgree} style={css("width: 20px; height: 20px; margin: 0; flex: 0 0 auto")} />
                              {"I am Lisa Nguyen, MD. I prescribe ABA for this patient as written above."}
                            </label>
                            <div style={css("display: flex; gap: 10px; align-items: center; flex-wrap: wrap")}>
                              <button type={"submit"} className={"btnp"} disabled={v.cantSign}>
                                {"Sign prescription"}
                              </button>
                              <span style={css("font-size: 12px; color: #475569")}>
                                {s(v.signHint)}
                              </span>
                            </div>
                          </form>
                          <span style={css("font-size: 12px; color: #556274")}>
                            {"Prototype: any 6 digits work."}
                          </span>
                        </>
                      )}
                      {truthy(v.busy) && (
                        <>
                          <div role={"status"} aria-live={"polite"} style={css("display: flex; flex-direction: column; gap: 8px")}>
                            <span style={css("font-size: 14px; font-weight: 600")}>
                              {s(v.stepLabel)}
                            </span>
                            <span className={"prog"}>
                              <span style={css(v.progStyle)}></span>
                            </span>
                          </div>
                        </>
                      )}
                    </section>
                    <section className={"card"} style={css("padding: 14px 18px; font-size: 13px; color: #334155; line-height: 1.55")}>
                      {"Prefer paper? Print the fax copy, sign it, and fax it to (713) 555-0100, or upload the scan here later."}
                    </section>
                  </>
                )}
                {truthy(v.signed) && (
                  <>
                    <section className={"card"} role={"status"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px; border-color: #86EFAC")}>
                      <h2 style={css("margin: 0; font-size: 16px; color: #166534")}>
                        {"Signed and sent. Thank you."}
                      </h2>
                      <span style={css("font-size: 14px; color: #334155; line-height: 1.55")}>
                        {"Bright Steps has the signed prescription, so there’s no need to fax it. No follow-up calls will come about it."}
                      </span>
                      <span style={css("font-size: 12px; color: #556274")}>
                        {"E-signature service (sandbox in this prototype). The record of who signed, when and how the code was checked is kept for 6 years."}
                      </span>
                      <div>
                        <A href={"DocHome.dc.html"} className={"btnp"}>
                          {"Back to requests"}
                        </A>
                      </div>
                    </section>
                  </>
                )}
              </aside>
            </div>
          </main>
        </div>
      </>
    );
  }
}
