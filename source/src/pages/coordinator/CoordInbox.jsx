import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Inbox
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.line{height:7px;border-radius:4px;background:#E2E8F0}";

export default class CoordInbox extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, step: -1, filed: [], merged: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const F = (k, v, c) => ({ k, v, c: c.toFixed(2), cs: c >= 0.95 ? 'color:#166534;font-weight:600' : c >= 0.9 ? 'color:#92400E;font-weight:600' : 'color:#B42318;font-weight:700' });
    const good = 'background:#DCFCE7;color:#166534', mid = 'background:#FEF3C7;color:#92400E';
    const docs = [
      { typeShort: 'Signed physician form', type: 'Signed physician form · Texas CCP', channel: 'Fax', from: '(713) 555-0240, Bayou Pediatrics', when: '9:58 am', pages: '2 pages', pageCount: 2, tconf: '0.98', ts: good, child: 'Benjamin K.', matchShort: 'Barcode 1.00', ms: good, barcode: true,
        pageTitle: 'TEXAS MEDICAID · COMPREHENSIVE CARE PROGRAM (CCP) PRIOR AUTHORIZATION REQUEST', pageLines: ['Client: Benjamin K.   Medicaid ID: 900000188', 'Requesting provider: Bright Steps ABA', 'Physician signature: [signed]   Date: 01/04/2027'],
        fields: [F('Form', 'Texas CCP request', 0.99), F('Physician', 'Dr. Lisa Nguyen', 0.99), F('Signature present', 'Yes', 0.97), F('Date signed', '01/04/2027', 0.96), F('Diagnosis code', 'F84.0', 0.98)],
        cands: [{ child: 'Benjamin K.', code: 'BS-C-000495', score: '1.00', how: 'Case barcode found on both pages', border: '#86EFAC' }],
        why: 'Matched by barcode, but signed physician forms always get a person’s check of the signature and date before filing.', cta: 'Signature looks right: file it',
        steps: ['Filing to BS-C-000495...', 'Re-running the completeness check against Texas Medicaid baseline v4...', 'Marking the doctor request done and stopping follow-up calls...'], doneText: 'Filed. The physician item is done; Benjamin K.’s treatment packet is now ready to build (task added for 8 Jan). The AI call planned for Bayou Pediatrics about Benjamin was cancelled.' },
      { typeShort: 'Payer approval', type: 'Payer approval letter · Bayou Kids Health Plan', channel: 'Fax', from: '(713) 555-0300, Bayou Kids UM', when: '8:14 am', pages: '3 pages', pageCount: 3, tconf: '0.97', ts: good, child: 'Max L.', matchShort: 'ID + birth date 0.94', ms: mid, barcode: false,
        pageTitle: 'BAYOU KIDS HEALTH PLAN · NOTICE OF APPROVAL', pageLines: ['Member: Maximilian Lopez   DOB 09/21/2019', 'Medicaid ID 900000144   Program STAR', 'Authorization PA-2027-000018: approved as requested'],
        fields: [F('Decision', 'Approved in full', 0.95), F('Approval number', 'PA-2027-000018', 0.96), F('Dates', '11 Jan to 10 Apr 2027', 0.97), F('97153', '1,040 units', 0.93), F('97155 / 97156', '104 / 52 units', 0.92)],
        cands: [{ child: 'Max L.', code: 'BS-C-000444', score: '0.94', how: 'Medicaid ID and birth date match; name on letter "Maximilian Lopez", case says "Max Lopez"', border: '#FCD34D' }],
        why: 'The payer used its own cover sheet, so there was no barcode. The name difference kept the score under 0.95.', cta: 'Confirm match and file',
        steps: ['Filing to BS-C-000444 and saving "Maximilian" as the legal first name...', 'Creating the decision for you to confirm in Decisions...', 'Adding PA-2027-000018 to the authorization ledger as pending your confirmation...'], doneText: 'Filed to Max L. The letter is in Decisions for your one-click confirm; the legal name now matches the plan’s records for future letters.' },
      { typeShort: 'Physician referral', type: 'Prescription or referral letter', channel: 'Email', from: 'frontdesk@northsidepeds.example', when: '7:31 am', pages: '4-page PDF', pageCount: 4, tconf: '0.91', ts: mid, child: 'Liam O.', matchShort: 'Name + birth date 0.88', ms: mid, barcode: false,
        pageTitle: 'NORTHSIDE PEDIATRICS · REFERRAL FOR APPLIED BEHAVIOR ANALYSIS', pageLines: ['Patient: Liam Ortiz   DOB 07/22/2020', 'Diagnosis: Autism spectrum disorder (F84.0)', 'Signed: Aisha Rahman, MD   12/31/2026'],
        fields: [F('Physician', 'Dr. Aisha Rahman', 0.97), F('Signed', 'Yes', 0.9), F('Date', '12/31/2026', 0.92), F('Recommends', 'ABA assessment and treatment', 0.89), F('Member ID on page', 'Not found', 0.6)],
        cands: [{ child: 'Liam O.', code: 'BS-C-000471', score: '0.88', how: 'Name and birth date match; sender is Liam’s referring practice', border: '#FCD34D' }, { child: 'Liam B.', code: 'BS-C-000387', score: '0.21', how: 'First name only; different birth date', border: '#E1E7EF' }],
        why: 'No barcode and no member ID on the page. Likely the signed referral the desk is chasing.', cta: 'Confirm match and file',
        steps: ['Filing to BS-C-000471...', 'Re-running the completeness check...', 'Telling the Citrusbug desk the referral arrived and closing their call task...'], doneText: 'Filed to Liam O. The signed referral item is done and the desk task is closed. Still missing: evaluation pages 3 to 11 from the parent, and the payer’s form (rulebook Unknown).' },
      { typeShort: 'Insurance card', type: 'Insurance card · front and back', channel: 'Parent upload', from: 'Zara H.’s secure link', when: '6:50 am', pages: '2 images', pageCount: 2, tconf: '0.99', ts: good, child: 'Zara H.', matchShort: 'Secure link 1.00', ms: good, barcode: false,
        pageTitle: 'UNITEDHEALTHCARE · MEMBER CARD', pageLines: ['Member: Zara H.   Member ID U00000412 01', 'Group 0000876   Plan PPO', 'Provider services (800) 555-0142'],
        fields: [F('Payer', 'UnitedHealthcare', 0.98), F('Member ID', 'U00000412 01', 0.95), F('Group', '0000876', 0.94), F('Plan type', 'PPO, employer plan', 0.88), F('Subscriber', 'Parent (employee)', 0.9)],
        cands: [{ child: 'Zara H.', code: 'BS-C-000398', score: '1.00', how: 'Uploaded through Zara’s own secure link', border: '#86EFAC' }],
        why: 'Card readings are always confirmed by staff before a coverage check (Member ID and Group).', cta: 'Card is right: check coverage',
        steps: ['Saving the employer plan as primary and Medicaid as last payer...', 'Checking coverage through Availity (live), service type BD then MH...', 'Looking up UHC commercial rules in the rulebook (found in source)...'], doneText: 'Employer plan active; prior authorization required for ABA (rulebook: found in source). Order of payment: employer plan first, BCBS of Texas Medicaid last. Renewal re-routed to UnitedHealthcare; task added for 8 Jan.' }
    ];
    const filed = this.state.filed;
    const list = docs.map((d, i) => ({ ...d, pick: () => this.setState({ sel: i, step: -1 }), style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;width:100%;text-align:left;padding:12px 14px;border:0;border-bottom:1px solid #EEF2F6;font:inherit;cursor:pointer;color:#0F172A;' + (this.state.sel === i ? 'background:#F0F6FD;box-shadow:inset 3px 0 0 #0B5FA5' : 'background:#FFFFFF') + (filed.indexOf(i) >= 0 ? ';opacity:0.55' : '') }));
    const s = docs[this.state.sel];
    const confirm = () => { const go = (k) => { this.setState({ step: k }); this.t = setTimeout(() => (k + 1 < s.steps.length ? go(k + 1) : this.setState({ step: 99, filed: this.state.filed.concat([this.state.sel]) })), 750); }; go(0); };
    const next = () => { const n = docs.findIndex((d, i) => this.state.filed.indexOf(i) < 0); this.setState({ sel: n < 0 ? this.state.sel : n, step: -1 }); };
    const st = this.state.step;
    const auto = [
      { t: '9:40 am', d: 'Fax delivery receipt, CCP form', f: 'Fax API', c: 'BS-C-000483', h: 'Linked to the outbound fax' },
      { t: '9:05 am', d: 'Signed consents (6)', f: 'Aiden P.’s parent link', c: 'BS-C-000492', h: 'Secure link 1.00' },
      { t: '8:47 am', d: 'Records release, signed', f: 'Kids Development Center fax', c: 'BS-C-000486', h: 'Barcode 1.00' },
      { t: '7:52 am', d: 'Referral, 4 pages', f: 'Bayou Pediatrics fax', c: 'BS-C-000503', h: 'New case by Ana (0.97)' },
      { t: '7:40 am', d: 'Receipt notice for UM-2026-119140', f: 'Bayou Kids UM fax', c: 'BS-C-000459', h: 'Payer reference number 1.00' }
    ];
    return { docs: list, s, left: docs.length - filed.length, allDone: filed.length === docs.length, confirm, next, idle: st === -1 && filed.indexOf(this.state.sel) < 0, working: st >= 0 && st < 99, stepLabel: s.steps[Math.max(0, Math.min(st, s.steps.length - 1))], done: st === 99 || (st === -1 && filed.indexOf(this.state.sel) >= 0), auto, merge: () => this.setState({ merged: true }), mergeLabel: this.state.merged ? 'Merged' : 'Merge into the 7:52 fax' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"inbox"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Inbox"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Every fax, email attachment and upload lands here. Barcoded returns file themselves; anything below 0.95 confidence waits for you."}
              </p>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
              <section className={"card"} aria-label={"Needs review"} style={css("flex: 1 1 300px; max-width: 380px; overflow: hidden")}>
                <div style={css("padding: 12px 14px; border-bottom: 1px solid #E1E7EF; font-size: 13px; font-weight: 700")}>
                  {"Needs review · "}{s(v.left)}
                </div>
                {(v.docs || []).map((L1_d, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} onClick={L1_d?.pick} style={css(L1_d?.style)}>
                      <span style={css("display: flex; justify-content: space-between; gap: 8px; width: 100%")}>
                        <span style={css("font-weight: 700; font-size: 14px")}>
                          {s(L1_d?.typeShort)}
                        </span>
                        <span style={css("font-size: 12px; color: #475569")}>
                          {s(L1_d?.when)}
                        </span>
                      </span>
                      <span style={css("font-size: 12px; color: #334155")}>
                        {s(L1_d?.channel)}{" · "}{s(L1_d?.pages)}
                      </span>
                      <span style={css("display: flex; gap: 6px; align-items: center")}>
                        <span className={"pill"} style={css(L1_d?.ms)}>
                          {s(L1_d?.matchShort)}
                        </span>
                        <span style={css("font-size: 12px; color: #334155")}>
                          {s(L1_d?.child)}
                        </span>
                      </span>
                    </button>
                  </React.Fragment>
                ))}
                {truthy(v.allDone) && (
                  <>
                    <div style={css("padding: 16px 14px; font-size: 13px; color: #166534")}>
                      {"All caught up. New documents will appear here."}
                    </div>
                  </>
                )}
              </section>
              <section className={"card"} aria-labelledby={"dv"} style={css("flex: 999 1 520px; min-width: 0; padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
                <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                  <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                    <h2 id={"dv"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                      {s(v.s?.type)}
                    </h2>
                    <span style={css("font-size: 13px; color: #334155")}>
                      {s(v.s?.channel)}{" · "}{s(v.s?.from)}{" · "}{s(v.s?.when)}{" · "}{s(v.s?.pages)}
                    </span>
                  </div>
                  <span className={"pill"} style={css(v.s?.ts)}>
                    {"Type confidence "}{s(v.s?.tconf)}
                  </span>
                </div>
                <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 16px")}>
                  <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                    <div aria-label={"Page image"} role={"img"} style={css("border: 1px solid #CBD5E1; border-radius: 6px; background: #FFFFFF; padding: 16px; display: flex; flex-direction: column; gap: 9px; min-height: 300px")}>
                      <span style={css("font-size: 12px; font-weight: 700")}>
                        {s(v.s?.pageTitle)}
                      </span>
                      {truthy(v.s?.barcode) && (
                        <>
                          <div style={css("height: 22px; width: 60%; background: repeating-linear-gradient(90deg, #0F172A 0 2px, #FFFFFF 2px 4px, #0F172A 4px 5px, #FFFFFF 5px 8px)")}></div>
                        </>
                      )}
                      {(v.s?.pageLines || []).map((L2_l, i2) => (
                        <React.Fragment key={i2}>
                          <span style={css("font-size: 11px; color: #334155")}>
                            {s(L2_l)}
                          </span>
                        </React.Fragment>
                      ))}
                      <div className={"line"} style={css("width: 92%")}></div>
                      <div className={"line"} style={css("width: 85%")}></div>
                      <div className={"line"} style={css("width: 70%")}></div>
                      <div className={"line"} style={css("width: 88%")}></div>
                      <div className={"line"} style={css("width: 40%")}></div>
                    </div>
                    <span className={"src"}>
                      {"Page 1 of "}{s(v.s?.pageCount)}{", cleaned (rotated and de-skewed) and read by document AI."}
                    </span>
                  </div>
                  <div style={css("display: flex; flex-direction: column; gap: 10px; min-width: 0")}>
                    <h3 style={css("margin: 0; font-size: 15px")}>
                      {"What was read"}
                    </h3>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Field"}
                          </th>
                          <th>
                            {"Value"}
                          </th>
                          <th>
                            {"Confidence"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.s?.fields || []).map((L3_f, i3) => (
                          <React.Fragment key={i3}>
                            <tr>
                              <td style={css("color: #475569")}>
                                {s(L3_f?.k)}
                              </td>
                              <td style={css("font-weight: 600")}>
                                {s(L3_f?.v)}
                              </td>
                              <td>
                                <span style={css(L3_f?.cs)}>
                                  {s(L3_f?.c)}
                                </span>
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                    <h3 style={css("margin: 4px 0 0; font-size: 15px")}>
                      {"Matched to"}
                    </h3>
                    {(v.s?.cands || []).map((L4_c, i4) => (
                      <React.Fragment key={i4}>
                        <div style={css(`padding: 10px 12px; border: 1px solid ${s(L4_c?.border)}; border-radius: 8px; font-size: 13px; display: flex; flex-direction: column; gap: 3px`)}>
                          <span>
                            <strong>
                              {s(L4_c?.child)}
                            </strong>
                            {" "}
                            <span className={"mono"} style={css("font-size: 12px")}>
                              {s(L4_c?.code)}
                            </span>
                            {" · score "}{s(L4_c?.score)}
                          </span>
                          <span style={css("color: #334155")}>
                            {s(L4_c?.how)}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
                      {s(v.s?.why)}
                    </div>
                  </div>
                </div>
                {truthy(v.idle) && (
                  <>
                    <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: flex-end")}>
                      <button type={"button"} className={"btnp"} onClick={v.confirm}>
                        {s(v.s?.cta)}
                      </button>
                      <label className={"fld"}>
                        {"Or file to"}
                        <select>
                          <option>
                            {"Choose another case"}
                          </option>
                          <option>
                            {"Ella F. · BS-C-000490"}
                          </option>
                          <option>
                            {"Lucas D. · BS-C-000431"}
                          </option>
                          <option>
                            {"New referral"}
                          </option>
                        </select>
                      </label>
                      <button type={"button"} className={"btn"}>
                        {"Split pages"}
                      </button>
                      <button type={"button"} className={"btn"}>
                        {"Not ours (misdirected)"}
                      </button>
                    </div>
                  </>
                )}
                {truthy(v.working) && (
                  <>
                    <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                      {s(v.stepLabel)}
                    </div>
                  </>
                )}
                {truthy(v.done) && (
                  <>
                    <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                      <span style={css("flex: 1 1 300px")}>
                        {s(v.s?.doneText)}
                      </span>
                      <button type={"button"} className={"btn"} onClick={v.next} style={css("height: 34px; font-size: 13px")}>
                        {"Next document"}
                      </button>
                    </div>
                  </>
                )}
              </section>
            </div>
            <section className={"card"} aria-labelledby={"au"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"au"} style={css("margin: 0; font-size: 17px")}>
                {"Filed automatically today · 5"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Time"}
                      </th>
                      <th>
                        {"Document"}
                      </th>
                      <th>
                        {"From"}
                      </th>
                      <th>
                        {"Filed to"}
                      </th>
                      <th>
                        {"How"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.auto || []).map((L5_a, i5) => (
                      <React.Fragment key={i5}>
                        <tr>
                          <td style={css("white-space: nowrap")}>
                            {s(L5_a?.t)}
                          </td>
                          <td>
                            {s(L5_a?.d)}
                          </td>
                          <td>
                            {s(L5_a?.f)}
                          </td>
                          <td>
                            <span className={"mono"} style={css("font-size: 12px")}>
                              {s(L5_a?.c)}
                            </span>
                          </td>
                          <td>
                            {s(L5_a?.h)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                <span style={css("flex: 1 1 320px")}>
                  <strong>
                    {"Possible duplicate held:"}
                  </strong>
                  {" 4-page fax at 8:01 am from Bayou Pediatrics matches the 7:52 am referral for Emma S. (same sender, same child, within 24 hours)."}
                </span>
                <button type={"button"} className={"btn"} onClick={v.merge} style={css("height: 34px; font-size: 13px")}>
                  {s(v.mergeLabel)}
                </button>
                <button type={"button"} className={"btn"} style={css("height: 34px; font-size: 13px")}>
                  {"Keep both"}
                </button>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Source: fax API (live), email inbox and parent links; read by document AI. Nothing is attached to a child below 0.95 without a person."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
