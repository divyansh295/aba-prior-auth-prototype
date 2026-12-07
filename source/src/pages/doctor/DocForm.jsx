import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import DocNav from '../../components/DocNav.jsx';

// Ella F. · Texas Medicaid form
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.btnp{height:42px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;white-space:nowrap}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btnp[disabled]{background:#94A3B8;border-color:#94A3B8;cursor:not-allowed}\n.btn{height:42px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;white-space:nowrap}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.mono{font-family:'IBM Plex Mono',monospace}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select,.fld textarea{border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-size:14px;font-weight:400;color:#0F172A;background:#FFFFFF;min-width:0}\n.fld input,.fld select{height:42px}\n.fld textarea{padding:10px;min-height:72px;resize:vertical}\n.paper{background:#FFFFFF;border:1px solid #CBD5E1;border-radius:6px;box-shadow:0 1px 3px rgba(15,23,42,0.08);padding:18px 20px;display:flex;flex-direction:column;gap:12px;font-size:13px}\n.sec{border:1px solid #E1E7EF;border-radius:6px;padding:10px 12px;display:flex;flex-direction:column;gap:6px}\n.row{display:flex;justify-content:space-between;gap:12px;border-bottom:1px dotted #CBD5E1;padding:3px 0}\n.row span:first-child{color:#475569}\n.ck{display:flex;gap:10px;align-items:flex-start;font-size:14px;padding:6px 0}\n.ic{flex:0 0 22px;height:22px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}\n.prog{display:block;height:8px;border-radius:999px;background:#E1E7EF;overflow:hidden}";

export default class DocForm extends DCLogic {
  constructor(props) { super(props); this.state = { code: '', date: '', need: '', note: '', dSaved: false, dErr: '', printed: false, up: 'idle', step: 0, newDate: '2027-01-06', why: 'Not our patient', elseMsg: '' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const st = this.state;
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', bad = 'background:#FEE2E2;color:#991B1B', neutral = 'background:#EEF2F6;color:#334155';
    const fmt = (iso) => { if (!iso) return ''; const p = iso.split('-'); return p[1] + '/' + p[2] + '/' + p[0]; };
    const nice = (iso) => { const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; const p = iso.split('-'); return parseInt(p[2], 10) + ' ' + m[parseInt(p[1], 10) - 1]; };
    const saveD = () => {
      const code = st.code.trim().toUpperCase();
      if (!/^[A-Z][0-9]{2}(\.[0-9A-Z]{1,4})?$/.test(code)) return this.setState({ dErr: 'Enter an ICD-10 code, for example F84.0.', dSaved: false });
      if (!st.date) return this.setState({ dErr: 'Enter the date of diagnosis.', dSaved: false });
      if (!st.need) return this.setState({ dErr: 'Choose whether ABA is medically necessary.', dSaved: false });
      this.setState({ dErr: '', dSaved: true });
    };
    const S1 = ['Uploading 3 pages over an encrypted connection...', 'Reading the barcode: BS-C-000490 · CCP-TREAT-01 v1...', 'Checking section D and the signature and date in section F...'];
    const S2 = ['Uploading page 2...', 'Checking the signature and date in section F...'];
    const run = (seq, end) => { const go = (i) => { this.setState({ up: seq === S2 ? 'busy2' : 'busy', step: i }); this.t = setTimeout(() => (i + 1 < seq.length ? go(i + 1) : this.setState({ up: end })), 700); }; go(0); };
    const seq = st.up === 'busy2' ? S2 : S1;
    const C = (lvl, t) => ({ t, icon: lvl === 'ok' ? '✓' : '✕', is: lvl === 'ok' ? 'background:#DCFCE7;color:#166534' : 'background:#FEE2E2;color:#991B1B' });
    const checks = [C('ok', 'Barcode matched to Ella F. (BS-C-000490), all 3 pages'), C('ok', 'Section D complete: F84.0, medically necessary'), C(st.up === 'done' ? 'ok' : 'bad', st.up === 'done' ? 'Section F signed by hand and dated 01/04/2027' : 'Section F signed, but no date'), C('ok', 'No stamp used')];
    const dFilled = st.dSaved;
    const R = (k, v) => ({ k, v });
    const filled = 'border-color:#E1E7EF;background:#FFFFFF', blank = 'border:2px dashed #F2A33A;background:#FFFBF0', done = 'border-color:#86EFAC;background:#F0FDF4';
    const tagS = (s) => s === 'Filled by Bright Steps' ? 'color:#475569' : s === 'For the physician' ? 'color:#92400E' : 'color:#166534';
    const F = (t, tag, style, rows) => ({ t, tag, style, rows, tagStyle: tagS(tag) });
    const form = [
      F('A. Client', 'Filled by Bright Steps', filled, [R('Name', 'Ella F.'), R('Date of birth', '10/05/2021'), R('Medicaid ID', '900000165')]),
      F('B. Requesting provider', 'Filled by Bright Steps', filled, [R('Provider', 'Bright Steps ABA PLLC'), R('NPI', '1234567893'), R('Behavior analyst', 'Jordan Lee, BCBA, LBA')]),
      F('C. Services requested', 'Filled by Bright Steps', filled, [R('97153', '780 units (15 h a week)'), R('97155 / 97156', '78 / 26 units'), R('Dates', '01/18/2027 to 04/18/2027')]),
      F('D. Diagnosis and medical necessity', dFilled ? 'Typed in online' : 'For the physician', dFilled ? done : blank, dFilled ? [R('ICD-10', st.code.trim().toUpperCase()), R('Diagnosed', fmt(st.date)), R('Medically necessary', st.need)] : [R('ICD-10', '________'), R('Diagnosed', '__/__/____'), R('Medically necessary', '☐ Yes ☐ No')]),
      F('E. Attachments', 'Filled by Bright Steps', filled, [R('Treatment plan', 'Signed by Jordan Lee'), R('Evaluation', 'Kids Development Center, 9 Sep 2025')]),
      F('F. Physician signature', st.up === 'done' ? 'Signed 01/04/2027' : 'For the physician', st.up === 'done' ? done : blank, [R('Physician', 'Lisa Nguyen, MD · NPI 1555014707'), R('Signature and date', st.up === 'done' ? 'Signed · 01/04/2027' : '____________  __/__/____')])
    ];
    const isDone = st.up === 'done';
    return {
      form, setCode: (e) => this.setState({ code: e.target.value }), setDate: (e) => this.setState({ date: e.target.value }), setNeed: (e) => this.setState({ need: e.target.value }), setNote: (e) => this.setState({ note: e.target.value }),
      saveD, dErr: st.dErr, dMsg: st.dSaved ? 'Section D saved. It prints filled in; Dr. Nguyen still signs and dates section F by hand.' : '', dState: st.dSaved ? 'Saved' : 'To complete', dPill: st.dSaved ? ok : warn,
      print: () => this.setState({ printed: true }), printMsg: st.printed ? 'Prototype: in the product this opens the 3 pages as a PDF to print' + (st.dSaved ? ', with section D filled in.' : '. Save section D first if you want it typed.') : '',
      upIdle: st.up === 'idle', upBusy: st.up === 'busy' || st.up === 'busy2', upFail: st.up === 'fail', upDone: isDone, showChecks: st.up === 'fail' || isDone, checks,
      upload: () => run(S1, 'fail'), reupload: () => run(S2, 'done'), stepLabel: seq[Math.min(st.step, seq.length - 1)], progStyle: 'display:block;height:8px;border-radius:999px;background:#0B5FA5;width:' + Math.round(((st.step + 1) / seq.length) * 100) + '%',
      statePill: isDone ? ok : st.up === 'fail' ? bad : warn, stateText: isDone ? 'Returned · thank you' : st.up === 'fail' ? 'Needs the date' : 'To sign · you said by 6 Jan', notDone: !isDone,
      setNew: (e) => this.setState({ newDate: e.target.value }), saveNew: () => this.setState({ elseMsg: st.newDate ? 'Thanks. Bright Steps will expect it by ' + nice(st.newDate) + ', and the follow-up call moves to the next business day after that.' : 'Choose a date first.' }),
      setWhy: (e) => this.setState({ why: e.target.value }), sendWhy: () => this.setState({ elseMsg: 'Sent to Priya: “' + st.why + '”. She stops the follow-up calls and will call you only if she needs more.' }),
      callMe: () => this.setState({ elseMsg: 'Priya will call (713) 555-0245 today between 1 and 4 pm.' }), elseMsg: st.elseMsg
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
                  {"Ella F. · Texas Medicaid prior authorization form"}
                </h1>
                <span style={css("font-size: 14px; color: #334155")}>
                  {"DOB 10/05/2021 · Medicaid ID 900000165 · Bayou Kids Health Plan, STAR · case "}
                  <span className={"mono"}>
                    {"BS-C-000490"}
                  </span>
                  {" · faxed 30 Dec, 3 pages"}
                </span>
              </div>
              <span className={"pill"} style={css(v.statePill)}>
                {s(v.stateText)}
              </span>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
              <div style={css("flex: 3 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 16px")}>
                <section className={"card"} aria-labelledby={"todo"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                  <h2 id={"todo"} style={css("margin: 0; font-size: 17px")}>
                    {"What Dr. Nguyen needs to do"}
                  </h2>
                  <ol style={css("margin: 0; padding-left: 20px; font-size: 14px; color: #334155; line-height: 1.8")}>
                    <li>
                      {"Complete "}
                      <strong>
                        {"section D"}
                      </strong>
                      {", diagnosis and medical necessity. You can type it below so it prints filled in."}
                    </li>
                    <li>
                      {"Sign and date "}
                      <strong>
                        {"section F"}
                      </strong>
                      {" by hand. Stamps can’t be accepted."}
                    </li>
                    <li>
                      {"Send it back: upload the signed pages here, or fax all pages to (713) 555-0100 with our cover on top."}
                    </li>
                  </ol>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; color: #334155; font-size: 13px")}>
                    {"Why not e-sign? Texas Medicaid doesn’t accept an electronic signature on this form (payer rulebook), so it needs a handwritten one."}
                  </div>
                </section>
                <section className={"card"} aria-labelledby={"secd"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; align-items: flex-start")}>
                    <h2 id={"secd"} style={css("margin: 0; font-size: 17px")}>
                      {"Section D: diagnosis and medical necessity"}
                    </h2>
                    <span className={"pill"} style={css(v.dPill)}>
                      {s(v.dState)}
                    </span>
                  </div>
                  <span style={css("font-size: 13px; color: #475569")}>
                    {"In our records: comprehensive evaluation of 9 Sep 2025 by Kids Development Center, diagnosis F84.0. Dr. Nguyen confirms or changes it."}
                  </span>
                  <form onSubmit={(e) => { e.preventDefault(); if (typeof v.saveD === 'function') v.saveD(e); }} style={css("display: flex; flex-direction: column; gap: 12px")}>
                    <div style={css("display: flex; flex-wrap: wrap; gap: 12px")}>
                      <label className={"fld"} style={css("flex: 1 1 160px")}>
                        {"Diagnosis code (ICD-10)"}
                        <input className={"mono"} defaultValue={""} placeholder={"e.g. F84.0"} onChange={v.setCode} />
                      </label>
                      <label className={"fld"} style={css("flex: 1 1 160px")}>
                        {"Date of diagnosis"}
                        <input type={"date"} defaultValue={""} max={"2027-01-04"} onChange={v.setDate} />
                      </label>
                      <label className={"fld"} style={css("flex: 1 1 200px")}>
                        {"Is ABA medically necessary?"}
                        <select onChange={v.setNeed}>
                          <option value={""}>
                            {"Choose"}
                          </option>
                          <option value={"Yes"}>
                            {"Yes"}
                          </option>
                          <option value={"No"}>
                            {"No"}
                          </option>
                        </select>
                      </label>
                    </div>
                    <label className={"fld"}>
                      {"Notes for the plan (optional)"}
                      <textarea onChange={v.setNote} placeholder={"For example: elopement risk; limited functional communication."} />
                    </label>
                    {truthy(v.dErr) && (
                      <>
                        <div role={"alert"} style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #7A271A; font-size: 13px")}>
                          {s(v.dErr)}
                        </div>
                      </>
                    )}
                    <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                      <button type={"submit"} className={"btnp"}>
                        {"Save section D"}
                      </button>
                      <button type={"button"} className={"btn"} onClick={v.print}>
                        {"Print the form"}
                      </button>
                    </div>
                  </form>
                  {truthy(v.dMsg) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px; font-weight: 600")}>
                        {s(v.dMsg)}
                      </div>
                    </>
                  )}
                  {truthy(v.printMsg) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #F0F6FD; color: #0B4A84; font-size: 13px")}>
                        {s(v.printMsg)}
                      </div>
                    </>
                  )}
                </section>
                <section className={"card"} aria-labelledby={"ret"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <h2 id={"ret"} style={css("margin: 0; font-size: 17px")}>
                    {"Send back the signed form"}
                  </h2>
                  {truthy(v.upIdle) && (
                    <>
                      <span style={css("font-size: 14px; color: #334155")}>
                        {"Scan or photograph all 3 pages after Dr. Nguyen signs. The barcode on each page files it to Ella automatically."}
                      </span>
                      <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                        <button type={"button"} className={"btnp"} onClick={v.upload}>
                          {"Upload the signed pages"}
                        </button>
                      </div>
                      <span style={css("font-size: 12px; color: #556274")}>
                        {"Prototype: sends a sample scan. The first scan has no date next to the signature, to show the check."}
                      </span>
                    </>
                  )}
                  {truthy(v.upBusy) && (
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
                  {truthy(v.showChecks) && (
                    <>
                      <div>
                        {(v.checks || []).map((L1_c, i1) => (
                          <React.Fragment key={i1}>
                            <div className={"ck"}>
                              <span className={"ic"} style={css(L1_c?.is)} aria-hidden={"true"}>
                                {s(L1_c?.icon)}
                              </span>
                              <span>
                                {s(L1_c?.t)}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </>
                  )}
                  {truthy(v.upFail) && (
                    <>
                      <div role={"alert"} style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #7A271A; font-size: 14px")}>
                        {"Section F is signed but "}
                        <strong>
                          {"not dated"}
                        </strong>
                        {". Texas Medicaid returns undated forms, so please add the date by hand and upload page 2 again."}
                      </div>
                      <div>
                        <button type={"button"} className={"btnp"} onClick={v.reupload}>
                          {"Upload page 2 again"}
                        </button>
                      </div>
                    </>
                  )}
                  {truthy(v.upDone) && (
                    <>
                      <div role={"status"} style={css("padding: 12px 14px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 14px; line-height: 1.55")}>
                        <strong>
                          {"Received. Thank you."}
                        </strong>
                        {" Bright Steps has the signed form, so there’s no need to fax it too. The follow-up call booked for 6 Jan is cancelled."}
                      </div>
                    </>
                  )}
                </section>
                {truthy(v.notDone) && (
                  <>
                    <section className={"card"} aria-labelledby={"else"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                      <h2 id={"else"} style={css("margin: 0; font-size: 17px")}>
                        {"Something else?"}
                      </h2>
                      <div style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end")}>
                        <label className={"fld"} style={css("flex: 0 1 260px")}>
                          {"New date Dr. Nguyen can sign by"}
                          <input type={"date"} defaultValue={"2027-01-06"} min={"2027-01-04"} onChange={v.setNew} />
                        </label>
                        <button type={"button"} className={"btn"} onClick={v.saveNew}>
                          {"Tell Bright Steps"}
                        </button>
                      </div>
                      <div style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end")}>
                        <label className={"fld"} style={css("flex: 0 1 280px")}>
                          {"Not for us?"}
                          <select onChange={v.setWhy}>
                            <option value={"Not our patient"}>
                              {"Not our patient"}
                            </option>
                            <option value={"Patient sees another doctor here"}>
                              {"Patient sees another doctor here"}
                            </option>
                            <option value={"Patient has moved to another practice"}>
                              {"Patient has moved to another practice"}
                            </option>
                          </select>
                        </label>
                        <button type={"button"} className={"btn"} onClick={v.sendWhy}>
                          {"Send to Bright Steps"}
                        </button>
                        <button type={"button"} className={"btn"} onClick={v.callMe}>
                          {"Ask Priya to call us"}
                        </button>
                      </div>
                      {truthy(v.elseMsg) && (
                        <>
                          <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #F0F6FD; color: #0B4A84; font-size: 13px")}>
                            {s(v.elseMsg)}
                          </div>
                        </>
                      )}
                    </section>
                  </>
                )}
              </div>
              <aside aria-label={"Form preview"} style={css("flex: 2 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"The form as faxed (page 2 of 3)"}
                </span>
                <div className={"paper"}>
                  <div style={css("display: flex; justify-content: space-between; gap: 8px; align-items: flex-start")}>
                    <strong style={css("font-size: 12px; letter-spacing: 0.02em")}>
                      {"TEXAS MEDICAID · CCP PRIOR AUTHORIZATION REQUEST"}
                    </strong>
                    <span className={"mono"} style={css("font-size: 10px; color: #475569; text-align: right")}>
                      {"BS-C-000490"}
                      <br />
                      {"CCP-TREAT-01 v1"}
                    </span>
                  </div>
                  {(v.form || []).map((L2_f, i2) => (
                    <React.Fragment key={i2}>
                      <div className={"sec"} style={css(L2_f?.style)}>
                        <div style={css("display: flex; justify-content: space-between; gap: 8px")}>
                          <strong style={css("font-size: 12px")}>
                            {s(L2_f?.t)}
                          </strong>
                          <span style={css(`font-size: 11px; font-weight: 600; ${s(L2_f?.tagStyle)}`)}>
                            {s(L2_f?.tag)}
                          </span>
                        </div>
                        {(L2_f?.rows || []).map((L3_r, i3) => (
                          <React.Fragment key={i3}>
                            <div className={"row"}>
                              <span>
                                {s(L3_r?.k)}
                              </span>
                              <span style={css("text-align: right; font-weight: 600")}>
                                {s(L3_r?.v)}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </React.Fragment>
                  ))}
                  <span className={"mono"} style={css("font-size: 10px; color: #556274")}>
                    {"Bright Steps ABA | Case BS-C-000490 | CCP-TREAT-01 v1 | Page 2 of 3 | ▮▯▮▮▯▮▯▮"}
                  </span>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </>
    );
  }
}
