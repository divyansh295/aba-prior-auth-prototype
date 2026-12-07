import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Doctors
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.kv{display:grid;grid-template-columns:minmax(120px,170px) 1fr;gap:6px 12px;font-size:13px}\n.kv span:nth-child(odd){color:#475569}";

export default class CoordDoctors extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, step: -1, sentIds: [], sug: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#DBEAFE;color:#1E40AF', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const FX = (n, st, src) => ({ n, st, src, ss: st === 'Verified' ? ok : st === 'Lead' ? warn : st === 'Unverified' ? bad : neutral });
    const P = (w, t, s, state) => ({ w, t, s, dot: 'width:14px;height:14px;border-radius:999px;margin-top:2px;' + (state === 'done' ? 'background:#16A34A' : state === 'now' ? 'background:#FFFFFF;border:3px solid #0B5FA5' : 'background:#FFFFFF;border:2px solid #CBD5E1') });
    const reqs = [
      { g: 'approve', child: 'Chloe N.', code: 'BS-C-000477', what: 'Physician signature', practice: 'Westchase Pediatrics', doctor: 'Dr. Omar Haddad', npi: '1760193528', phone: '(713) 555-0270', hours: 'Mon to Fri, 8 am to 5 pm', state: 'To approve', ss: info,
        reason: 'BCBS of Texas Medicaid needs the physician’s signature on its ABA request form before the treatment request.', faxes: [FX('(713) 555-0275', 'Verified', 'Round trip 12 Dec · also in NPPES')], coverAsk: 'Please review, sign page 2 and fax back to (713) 555-0100.', pages: '3 (cover, form, plan summary)',
        contents: ['BCBSTX Medicaid ABA request form, pre-filled from the plan draft', 'Physician section left blank and marked "for the physician"', 'One-page plan summary (Marcus Bell will sign the plan before the packet goes)'], warn: '', esign: 'BCBS of Texas Medicaid doesn’t accept e-signature on this form (rulebook), so fax only.',
        steps: ['Checking (713) 555-0275 in the doctor directory: Verified on 12 Dec...', 'Adding the case barcode and page numbers to every page...', 'Sending 3 pages through the fax API (live)...'], sentText: 'Delivered at 10:31 am, 3 pages. AI follow-up call on 5 Jan after 9:30 am if nothing comes back.',
        plan: [P('Now', 'Your approval', 'Clinic rule: coordinator approves every doctor fax', 'now'), P('Today', 'Fax with barcode', 'Fax API; retried up to 3 times if busy', ''), P('5 Jan, 9:30 am', 'AI call 1 to the office line', 'Retell AI with the approved script', ''), P('7 Jan', 'AI call 2', 'Retell AI', ''), P('8 Jan', 'Citrusbug desk takes over', 'If still unsigned', '')] },
      { g: 'approve', child: 'Mason T.', code: 'BS-C-000479', what: 'Re-fax signature form', practice: 'Westside Family Medicine', doctor: 'Dr. Karen Moss', npi: '1388642054', phone: '(713) 555-0250', hours: 'Mon to Fri, 8:30 am to 4:30 pm', state: 'To approve', ss: info,
        reason: 'Two faxes to the old number failed. The desk got a new number from the front desk by phone on 2 Jan.', faxes: [FX('(713) 555-0262', 'Lead', 'Desk call 2 Jan, front desk'), FX('(713) 555-0251', 'Unverified', 'Failed 28 and 30 Dec · was from NPPES')], coverAsk: 'Re-sending: please sign page 2 and fax back to (713) 555-0100.', pages: '4 (cover, Superior form, 2-page plan summary)',
        contents: ['Superior ABA request template v2026-10, pre-filled', 'Physician section blank and marked', 'Same packet as 28 Dec; only the number changed'], warn: 'This number is a Lead. If the fax goes through it becomes Verified for every clinic; if it fails, it becomes Unverified and the desk calls again.', esign: 'Superior doesn’t list e-signature for this form (rule in review).',
        steps: ['Checking (713) 555-0262 in the doctor directory: Lead, from a desk call...', 'Adding the case barcode and page numbers...', 'Sending 4 pages through the fax API (live)...'], sentText: 'Delivered at 10:31 am. The number is now Verified in the shared directory. The desk keeps the case and will call on 5 Jan to confirm the doctor has it.',
        plan: [P('28 Dec', 'Fax 1 failed', 'Number not answering', 'done'), P('30 Dec', 'Fax 2 failed; number marked Unverified', 'Fax API', 'done'), P('2 Jan', 'AI call 2: office asked for a person; desk took over', 'Retell AI, then the Citrusbug desk', 'done'), P('Now', 'Your approval to re-fax to the new number', 'Clinic rule', 'now'), P('5 Jan', 'Desk confirms receipt by phone', 'Citrusbug desk', '')] },
      { g: 'out', child: 'Ella F.', code: 'BS-C-000490', what: 'Physician signature', practice: 'Bayou Pediatrics', doctor: 'Dr. Lisa Nguyen', npi: '1555014707', phone: '(713) 555-0245', hours: 'Mon to Fri, 8 am to 5 pm', state: 'Promised 6 Jan', ss: warn,
        reason: 'Texas CCP form for the treatment request.', faxes: [FX('(713) 555-0240', 'Verified', 'Round trip 3 Dec · inbound fax header')], coverAsk: 'Please sign page 2 and fax back to (713) 555-0100.', pages: '3', contents: ['Texas CCP form, pre-filled', 'Physician section blank and marked'], warn: '', esign: 'Not accepted for this form.',
        steps: [], sentText: 'Sent 30 Dec; delivered.', plan: [P('30 Dec', 'Fax delivered, 3 pages', 'Fax API (live)', 'done'), P('31 Dec', 'AI call 1: office will sign by 6 Jan', 'Retell AI · outcome PROMISED_DATE', 'done'), P('6 Jan, 10 am', 'AI call 2 if nothing arrives', 'Retell AI', 'now'), P('7 Jan', 'Desk takes over if still unsigned', 'Promise date passed', '')] },
      { g: 'out', child: 'Elijah W.', code: 'BS-C-000452', what: 'Prescription renewal', practice: 'Bayou Pediatrics', doctor: 'Dr. Lisa Nguyen', npi: '1555014707', phone: '(713) 555-0245', hours: 'Mon to Fri, 8 am to 5 pm', state: 'Sent today', ss: info,
        reason: 'UnitedHealthcare asks for a physician prescription for ABA dated within 12 months with the renewal. The one on file is dated 14 Jan 2026.', faxes: [FX('(713) 555-0240', 'Verified', 'Round trip 3 Dec · inbound fax header')], coverAsk: 'Please sign and fax back to (713) 555-0100, or open it online with the code on this cover.', pages: '2 (cover, prescription)',
        contents: ['Prescription for ABA, pre-filled from the case', 'Online code on the cover: the office can upload or e-sign it in the doctor’s office link'], warn: '', esign: 'Accepted by UnitedHealthcare for this form (rulebook). The office can e-sign in its link; the e-signature service is still in sandbox.',
        steps: [], sentText: 'Sent today at 8:40 am; delivered.', plan: [P('Today 8:40', 'You approved; fax delivered with the online code', 'Fax API (live)', 'done'), P('Today', 'Office signs online or faxes back', 'Doctor’s office link or fax', 'now'), P('6 Jan, 9:30 am', 'AI call 1 if nothing is back', 'Retell AI', ''), P('8 Jan', 'AI call 2', 'Retell AI', ''), P('11 Jan', 'Desk takes over if still unsigned', 'Citrusbug desk', '')] },
      { g: 'out', child: 'Liam O.', code: 'BS-C-000471', what: 'Signed referral', practice: 'Northside Pediatrics', doctor: 'Dr. Aisha Rahman', npi: '1902375181', phone: '(713) 555-0225', hours: 'Mon to Fri, 8 am to 5 pm', state: 'Arrived, check inbox', ss: ok,
        reason: 'Example Blue PPO wants a signed physician referral.', faxes: [FX('(713) 555-0228', 'Verified', 'Round trip 18 Dec')], coverAsk: 'Please sign and fax back to (713) 555-0100.', pages: '2', contents: ['Referral form, pre-filled'], warn: 'A signed referral came by email at 7:31 am. Confirm it in the inbox and the desk task closes.', esign: 'Unknown for this plan.',
        steps: [], sentText: 'Sent 22 Dec; delivered.', plan: [P('22 Dec', 'Fax delivered', 'Fax API (live)', 'done'), P('28 Dec', 'AI call 1: will sign by 30 Dec', 'Retell AI', 'done'), P('31 Dec', 'Promise passed; desk took over', 'Citrusbug desk', 'done'), P('Today 7:31', 'Signed referral by email', 'Email inbox, match 0.88', 'now')] },
      { g: 'out', child: 'Aria K.', code: 'BS-C-000483', what: 'Physician signature', practice: 'Gulfgate Children’s Clinic', doctor: 'Dr. Paul Reyes', npi: '1847563024', phone: '(713) 555-0230', hours: 'Mon to Thu, 8 am to 6 pm', state: 'Desk calling', ss: bad,
        reason: 'Texas CCP form for the treatment request.', faxes: [FX('(713) 555-0233', 'Verified', 'Round trip 15 Nov')], coverAsk: 'Please sign page 2 and fax back to (713) 555-0100.', pages: '3', contents: ['Texas CCP form, pre-filled'], warn: '', esign: 'Not accepted for this form.',
        steps: [], sentText: 'Re-sent today at 9:40 am by the desk; delivered.', plan: [P('29 Dec', 'Fax delivered', 'Fax API (live)', 'done'), P('30 Dec', 'AI call 1: voicemail', 'Retell AI', 'done'), P('31 Dec', 'AI call 2: voicemail; desk took over', 'Retell AI', 'done'), P('Today 9:40', 'Desk re-sent the fax after talking to the office', 'Citrusbug desk', 'now')] },
      { g: 'records', child: 'Ivy M.', code: 'BS-C-000486', what: 'Records request', practice: 'Kids Development Center', doctor: 'Records department', npi: '1273456909', phone: '(713) 555-0295', hours: 'Mon to Fri, 9 am to 4 pm', state: 'Desk calling', ss: bad,
        reason: 'Full diagnostic evaluation report; the signed release from the parent is attached.', faxes: [FX('(713) 555-0290', 'Verified', 'Round trip 1 Dec')], coverAsk: 'Records request with signed release attached. Please fax the full evaluation to (713) 555-0100.', pages: '3 (cover, request, signed release)', contents: ['Records request letter', 'Signed release of information (signed in the parent link)'], warn: 'The signed release came back by fax at 8:47 am (filed automatically). The desk is calling to confirm the records are on their way.', esign: 'Not used for records requests.',
        steps: [], sentText: 'Sent 26 Dec; delivered.', plan: [P('26 Dec', 'Records request delivered', 'Fax API (live)', 'done'), P('30 Dec', 'AI call 1: office asked for a person', 'Retell AI · outcome WANTS_PERSON', 'done'), P('31 Dec', 'Desk took over at once', 'Citrusbug desk', 'done'), P('Today', 'Desk calling the records department', 'Citrusbug desk', 'now')] }
    ];
    const sent = this.state.sentIds;
    const G = [['approve', 'Waiting for your approval'], ['out', 'Out with doctors'], ['records', 'Records requests']];
    const list = reqs.map((r, i) => ({ ...r, state: sent.indexOf(i) >= 0 ? 'Sent' : r.state, ss: sent.indexOf(i) >= 0 ? ok : r.ss, pick: () => this.setState({ sel: i, step: -1 }), style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;width:100%;text-align:left;padding:12px 14px;border:0;border-bottom:1px solid #EEF2F6;font:inherit;cursor:pointer;color:#0F172A;' + (this.state.sel === i ? 'background:#F0F6FD;box-shadow:inset 3px 0 0 #0B5FA5' : 'background:#FFFFFF') }));
    const groups = G.map(([g, t]) => ({ t, items: list.filter((r) => r.g === g), n: list.filter((r) => r.g === g).length }));
    const s = list[this.state.sel];
    const send = () => { const steps = reqs[this.state.sel].steps; const go = (k) => { this.setState({ step: k }); this.t = setTimeout(() => (k + 1 < steps.length ? go(k + 1) : this.setState({ step: 99, sentIds: this.state.sentIds.concat([this.state.sel]) })), 800); }; go(0); };
    const st = this.state.step;
    const isApprove = s.g === 'approve' && sent.indexOf(this.state.sel) < 0;
    return { groups, s, send, canSend: isApprove && st === -1, sending: st >= 0 && st < 99, stepLabel: s.steps.length ? s.steps[Math.max(0, Math.min(st, s.steps.length - 1))] : '', sent: !isApprove || st === 99, suggest: () => this.setState({ sug: true }), suggested: this.state.sug };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"doctors"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Doctors and evaluators"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Signature forms and records requests. Nothing is faxed until you approve it; follow-up calls and escalation run on their own after that."}
              </p>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
              <section className={"card"} aria-label={"Requests"} style={css("flex: 1 1 300px; max-width: 360px; overflow: hidden")}>
                {(v.groups || []).map((L1_g, i1) => (
                  <React.Fragment key={i1}>
                    <div style={css("padding: 10px 14px; background: #F8FAFC; border-bottom: 1px solid #E1E7EF; font-size: 12px; font-weight: 700; color: #334155")}>
                      {s(L1_g?.t)}{" · "}{s(L1_g?.n)}
                    </div>
                    {(L1_g?.items || []).map((L2_r, i2) => (
                      <React.Fragment key={i2}>
                        <button type={"button"} onClick={L2_r?.pick} style={css(L2_r?.style)}>
                          <span style={css("display: flex; justify-content: space-between; gap: 8px; width: 100%")}>
                            <strong style={css("font-size: 14px")}>
                              {s(L2_r?.child)}
                            </strong>
                            <span className={"pill"} style={css(L2_r?.ss)}>
                              {s(L2_r?.state)}
                            </span>
                          </span>
                          <span style={css("font-size: 12px; color: #334155")}>
                            {s(L2_r?.what)}{" · "}{s(L2_r?.practice)}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </React.Fragment>
                ))}
              </section>
              <div style={css("flex: 999 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 16px")}>
                <section className={"card"} aria-labelledby={"dr"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <h2 id={"dr"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                        {s(v.s?.child)}{" · "}{s(v.s?.what)}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Case "}
                        <span className={"mono"}>
                          {s(v.s?.code)}
                        </span>
                        {" · "}{s(v.s?.reason)}
                      </span>
                    </div>
                    <span className={"pill"} style={css(v.s?.ss)}>
                      {s(v.s?.state)}
                    </span>
                  </div>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 16px")}>
                    <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                      <h3 style={css("margin: 0; font-size: 15px")}>
                        {"From the doctor directory"}
                      </h3>
                      <div className={"kv"}>
                        <span>
                          {"Practice"}
                        </span>
                        <strong>
                          {s(v.s?.practice)}
                        </strong>
                        <span>
                          {"Doctor"}
                        </span>
                        <span>
                          {s(v.s?.doctor)}
                        </span>
                        <span>
                          {"NPI"}
                        </span>
                        <span className={"mono"}>
                          {s(v.s?.npi)}
                        </span>
                        <span>
                          {"Phone"}
                        </span>
                        <span>
                          {s(v.s?.phone)}
                        </span>
                        <span>
                          {"Office hours"}
                        </span>
                        <span>
                          {s(v.s?.hours)}
                        </span>
                      </div>
                      {(v.s?.faxes || []).map((L3_f, i3) => (
                        <React.Fragment key={i3}>
                          <div style={css("display: flex; gap: 8px; align-items: center; flex-wrap: wrap; font-size: 13px; padding: 8px 10px; border: 1px solid #E1E7EF; border-radius: 8px")}>
                            <span className={"mono"} style={css("font-weight: 600")}>
                              {s(L3_f?.n)}
                            </span>
                            <span className={"pill"} style={css(L3_f?.ss)}>
                              {s(L3_f?.st)}
                            </span>
                            <span className={"src"}>
                              {s(L3_f?.src)}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                      <button type={"button"} className={"btn"} onClick={v.suggest} style={css("height: 34px; font-size: 13px; align-self: flex-start")}>
                        {"Suggest a directory change"}
                      </button>
                      {truthy(v.suggested) && (
                        <>
                          <span style={css("font-size: 12px; color: #166534")}>
                            {"Sent to the Citrusbug directory team. Which doctor treats which child is never shared with the directory."}
                          </span>
                        </>
                      )}
                    </div>
                    <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                      <h3 style={css("margin: 0; font-size: 15px")}>
                        {"What goes out"}
                      </h3>
                      <div aria-label={"Fax cover preview"} role={"img"} style={css("border: 1px solid #CBD5E1; border-radius: 6px; padding: 12px; font-size: 12px; line-height: 1.5; display: flex; flex-direction: column; gap: 5px; background: #FFFFFF")}>
                        <div style={css("display: flex; justify-content: space-between")}>
                          <strong>
                            {"Bright Steps ABA · fax"}
                          </strong>
                          <span className={"mono"}>
                            {s(v.s?.code)}
                          </span>
                        </div>
                        <span>
                          {"To: "}{s(v.s?.practice)}{", attention "}{s(v.s?.doctor)}
                        </span>
                        <span>
                          {"From: Priya Shah, Authorization Coordinator · (713) 555-0110"}
                        </span>
                        <span>
                          {s(v.s?.coverAsk)}
                        </span>
                        <div style={css("height: 20px; width: 55%; background: repeating-linear-gradient(90deg, #0F172A 0 2px, #FFFFFF 2px 4px, #0F172A 4px 5px, #FFFFFF 5px 8px)")}></div>
                        <span style={css("color: #475569")}>
                          {"Pages: "}{s(v.s?.pages)}{". No diagnosis or service details on this cover."}
                        </span>
                      </div>
                      {(v.s?.contents || []).map((L4_c, i4) => (
                        <React.Fragment key={i4}>
                          <div style={css("font-size: 13px; display: flex; gap: 8px")}>
                            <span style={css("color: #166534; font-weight: 700")}>
                              {"·"}
                            </span>
                            <span>
                              {s(L4_c)}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  {truthy(v.s?.warn) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
                        {s(v.s?.warn)}
                      </div>
                    </>
                  )}
                  {truthy(v.canSend) && (
                    <>
                      <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                        <button type={"button"} className={"btnp"} onClick={v.send}>
                          {"Approve and send fax"}
                        </button>
                        <button type={"button"} className={"btn"}>
                          {"Open the full form"}
                        </button>
                        <button type={"button"} className={"btn"}>
                          {"Not now"}
                        </button>
                      </div>
                    </>
                  )}
                  {truthy(v.sending) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {s(v.stepLabel)}
                      </div>
                    </>
                  )}
                  {truthy(v.sent) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {s(v.s?.sentText)}
                      </div>
                    </>
                  )}
                  <span className={"src"}>
                    {"E-signature links: "}{s(v.s?.esign)}
                  </span>
                </section>
                <section className={"card"} aria-labelledby={"fu"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                  <h2 id={"fu"} style={css("margin: 0; font-size: 17px")}>
                    {"Follow-up plan"}
                  </h2>
                  {(v.s?.plan || []).map((L5_p, i5) => (
                    <React.Fragment key={i5}>
                      <div style={css("display: grid; grid-template-columns: 22px 120px minmax(0, 1fr); gap: 10px; align-items: start; font-size: 13px; padding: 6px 0")}>
                        <span style={css(L5_p?.dot)}></span>
                        <span style={css("color: #475569")}>
                          {s(L5_p?.w)}
                        </span>
                        <span style={css("display: flex; flex-direction: column; gap: 2px")}>
                          <span style={css("font-weight: 600")}>
                            {s(L5_p?.t)}
                          </span>
                          <span className={"src"}>
                            {s(L5_p?.s)}
                          </span>
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  <span className={"src"}>
                    {"Escalation rules: after 2 AI calls without a result, when a promised date passes, or at once if the office asks for a person. Urgent when an approval ends within 10 business days."}
                  </span>
                </section>
              </div>
            </div>
          </main>
        </div>
      </>
    );
  }
}
