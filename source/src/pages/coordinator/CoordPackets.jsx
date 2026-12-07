import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Packets
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class CoordPackets extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, step: -1, sent: false, copied: '', up: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#DBEAFE;color:#1E40AF', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const X = (n, t, p, s) => ({ n, t, p, s, ss: s === 'Ready' || s === 'Signed' || s === 'Have it' ? ok : s === 'Waiting' ? warn : s === 'Missing' ? bad : neutral });
    const K = (s, t) => ({ s, t, ss: s === 'Passed' ? ok : s === 'Waiting' ? warn : s === 'Failed' ? bad : neutral });
    const R = (c, s, why, on) => ({ c, s, why, ss: on ? ok : neutral, rs: on ? 'background:#F5FBF7' : '' });
    const packets = [
      { g: 'approve', child: 'Ethan C.', code: 'BS-C-000457', kind: 'Reply to more information', payer: 'Bayou Kids Health Plan (demo)', sub: 'reference UM-2026-118734, due today', state: 'To approve', ss: info,
        parts: [X(1, 'Cover sheet with reference UM-2026-118734 and case barcode', '1 page', 'Ready'), X(2, 'Graph and data table for each of 9 goals, 19 Oct to 18 Dec', '9 pages', 'Signed'), X(3, 'Caregiver training data, goal 6, 11 sessions', '1 page', 'Signed'), X(4, 'Reason for 15 to 20 hours a week, tied to unmet goals', '1 page', 'Signed')],
        checks: [K('Passed', 'Every item the letter asked for is included (3 of 3).'), K('Passed', 'Reference number on the cover, as the letter asks.'), K('Passed', 'Name, Medicaid ID and birth date match the card and the 271 response.'), K('Passed', 'Codes valid for 2027 dates of service: 97153, 97155, 97156.'), K('Passed', 'Units unchanged from the request: 1,040 = 20 h × 4 × 13 weeks.'), K('Passed', 'BCBA signature and date on items 2 to 4 (Jordan Lee, 30 Dec).')],
        route: [R('Payer API (FHIR prior auth)', 'Not live', 'This plan’s API is due from 1 Sep 2027 (Texas Medicaid managed care rating period).', false), R('Availity electronic request (278)', 'Not offered', 'Not offered by this plan for ABA (registry).', false), R('Portal through the desk', 'Not used', 'Replies go where the letter says.', false), R('Fax to (713) 555-0300', 'Selected', 'The letter says to fax the reply with the reference number.', true)],
        steps: ['Running the pre-send checks again...', 'Building one fax PDF: cover plus 11 pages, barcode on every page...', 'Sending to (713) 555-0300 through the fax API (live)...'],
        doneText: 'Delivered at 10:41 am, 12 pages. The plan’s decision time restarts on receipt: decision due by 11 Jan (7 calendar days). The family gets a "we sent what the plan asked for" text with no health details.', note: '', portal: false },
      { g: 'desk', child: 'Jade P.', code: 'BS-C-000474', kind: 'Assessment request', payer: 'UnitedHealthcare / Optum', sub: 'portal submission by the Citrusbug desk', state: 'Desk submitting', ss: warn,
        parts: [X(1, 'Signed physician referral', '2 pages', 'Have it'), X(2, 'Diagnostic evaluation report', '14 pages', 'Have it'), X(3, 'Assessment request details (portal form)', 'Fields', 'Ready')],
        checks: [K('Passed', 'Approved by you on 3 Jan, version 2.'), K('Passed', 'Member ID and birth date match the 271 response.'), K('Passed', 'Jordan Lee is credentialed with UHC commercial.')],
        route: [R('Payer API (FHIR prior auth)', 'Not live', 'Expected later in 2027 (registry).', false), R('Availity electronic request (278)', 'Not for ABA', 'This payer routes ABA through its own portal (found in source).', false), R('Provider Express portal through the desk', 'Selected', 'Your named delegation to Meera S., granted 10 Dec.', true), R('Fax', 'Fallback', 'Only if the portal is down for a business day.', false)],
        steps: [], doneText: '', note: 'Meera S. is entering this now under your delegation. She uploads the portal’s confirmation here, which starts the decision clock.', portal: true,
        fields: [['Member ID', 'U00000474 01'], ['Date of birth', '05/05/2020'], ['Rendering provider', 'Jordan Lee · NPI 1987654328'], ['Billing provider', 'Bright Steps ABA · NPI 1234567893'], ['Diagnosis', 'F84.0'], ['Service', '97151 · 24 units'], ['Dates', '11 Jan 2027 to 10 Feb 2027']] },
      { g: 'build', child: 'Benjamin K.', code: 'BS-C-000495', kind: 'Initial treatment', payer: 'Bayou Kids Health Plan (demo)', sub: 'ready to build today', state: 'Building', ss: neutral,
        parts: [X(1, 'Cover sheet and case barcode', '1 page', 'Ready'), X(2, 'Texas CCP form, physician signed today', '2 pages', 'Have it'), X(3, 'Treatment plan signed by Jordan Lee, 30 Dec', '14 pages', 'Signed'), X(4, 'Assessment results (Vineland-3)', '3 pages', 'Have it')],
        checks: [K('Passed', 'Physician signature dated 4 Jan 2027, covers 180 days.'), K('Passed', 'Plan criteria check: 10 of 10 goals with baselines.'), K('Waiting', 'Hours: 25 a week. No admin approval needed (your rule starts at 30).'), K('Passed', 'Codes valid for 2027 dates.')],
        route: [R('Fax to (713) 555-0300', 'Selected', 'Rulebook: Texas Medicaid baseline v4.', true)],
        steps: [], doneText: '', note: 'All parts are in. Build the PDF on 5 Jan or now; it then comes back here for your approval.', portal: false },
      { g: 'others', child: 'Noah W.', code: 'BS-C-000462', kind: 'Initial treatment (new request)', payer: 'Bayou Kids Health Plan (demo)', sub: 'after the 15 Dec denial', state: 'With Kavya', ss: warn,
        parts: [X(1, 'Cover sheet', '1 page', 'Ready'), X(2, 'Texas CCP form, signed 10 Dec', '2 pages', 'Have it'), X(3, 'Plan with baselines for all 11 goals', '16 pages', 'Signed'), X(4, 'Hours reason: school schedule and safety behaviours', '1 page', 'Signed')],
        checks: [K('Passed', 'Every reason in the 15 Dec denial is answered.'), K('Passed', '1,560 units of 97153 = 30 h × 4 × 13 weeks.'), K('Waiting', '30 hours a week: your clinic’s rule needs Kavya’s approval.')],
        route: [R('Fax to (713) 555-0300', 'Selected', 'Rulebook: Texas Medicaid baseline v4.', true)],
        steps: [], doneText: '', note: 'You approved this on 2 Jan. It sends automatically when Kavya approves.', portal: false }
    ];
    const G = [['approve', 'Waiting for your approval'], ['desk', 'With the desk'], ['build', 'To build'], ['others', 'Waiting on someone else']];
    const list = packets.map((p, i) => ({ ...p, state: i === 0 && this.state.sent ? 'Sent' : p.state, ss: i === 0 && this.state.sent ? ok : p.ss, pick: () => this.setState({ sel: i, step: -1, copied: '', up: false }), style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;width:100%;text-align:left;padding:12px 14px;border:0;border-bottom:1px solid #EEF2F6;font:inherit;cursor:pointer;color:#0F172A;' + (this.state.sel === i ? 'background:#F0F6FD;box-shadow:inset 3px 0 0 #0B5FA5' : 'background:#FFFFFF') }));
    const groups = G.map(([g, t]) => ({ t, items: list.filter((p) => p.g === g), n: list.filter((p) => p.g === g).length }));
    const s0 = list[this.state.sel];
    const s = { ...s0, fields: (s0.fields || []).map(([k, v]) => ({ k, v, label: this.state.copied === k ? 'Copied' : 'Copy', copy: () => this.setState({ copied: k }) })) };
    const steps = s.steps;
    const send = () => { const go = (k) => { this.setState({ step: k }); this.t = setTimeout(() => (k + 1 < steps.length ? go(k + 1) : this.setState({ step: 99, sent: true })), 800); }; go(0); };
    const st = this.state.step;
    const isApprove = s.g === 'approve';
    return { groups, s, send, showApprove: isApprove && !this.state.sent && st === -1, working: isApprove && st >= 0 && st < 99, stepLabel: steps.length ? steps[Math.max(0, Math.min(st, steps.length - 1))] : '', done: isApprove && this.state.sent, upload: () => this.setState({ up: true }), uploadNote: this.state.up ? 'Confirmation PE-77310452 saved. Decision clock started: the payer’s own turnaround applies (employer plan).' : 'The desk usually does this; you can too.' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"packets"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Packets"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Requests to payers: put together in the order the rulebook sets, checked before sending, and sent by the channel each payer takes."}
              </p>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
              <section className={"card"} aria-label={"Packets"} style={css("flex: 1 1 280px; max-width: 340px; overflow: hidden")}>
                {(v.groups || []).map((L1_g, i1) => (
                  <React.Fragment key={i1}>
                    <div style={css("padding: 10px 14px; background: #F8FAFC; border-bottom: 1px solid #E1E7EF; font-size: 12px; font-weight: 700; color: #334155")}>
                      {s(L1_g?.t)}{" · "}{s(L1_g?.n)}
                    </div>
                    {(L1_g?.items || []).map((L2_p, i2) => (
                      <React.Fragment key={i2}>
                        <button type={"button"} onClick={L2_p?.pick} style={css(L2_p?.style)}>
                          <span style={css("display: flex; justify-content: space-between; gap: 8px; width: 100%")}>
                            <strong style={css("font-size: 14px")}>
                              {s(L2_p?.child)}
                            </strong>
                            <span className={"pill"} style={css(L2_p?.ss)}>
                              {s(L2_p?.state)}
                            </span>
                          </span>
                          <span style={css("font-size: 12px; color: #334155")}>
                            {s(L2_p?.kind)}{" · "}{s(L2_p?.payer)}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </React.Fragment>
                ))}
              </section>
              <div style={css("flex: 999 1 540px; min-width: 0; display: flex; flex-direction: column; gap: 16px")}>
                <section className={"card"} aria-labelledby={"pk"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <h2 id={"pk"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                        {s(v.s?.child)}{" · "}{s(v.s?.kind)}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Case "}
                        <span className={"mono"}>
                          {s(v.s?.code)}
                        </span>
                        {" · "}{s(v.s?.payer)}{" · "}{s(v.s?.sub)}
                      </span>
                    </div>
                    <span className={"pill"} style={css(v.s?.ss)}>
                      {s(v.s?.state)}
                    </span>
                  </div>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 16px")}>
                    <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                      <h3 style={css("margin: 0; font-size: 15px")}>
                        {"In the packet, in the rulebook's order"}
                      </h3>
                      {(v.s?.parts || []).map((L3_x, i3) => (
                        <React.Fragment key={i3}>
                          <div style={css("display: flex; gap: 10px; align-items: center; font-size: 13px; padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                            <span style={css("font-weight: 700; color: #475569; width: 18px")}>
                              {s(L3_x?.n)}
                            </span>
                            <span style={css("flex: 1")}>
                              {s(L3_x?.t)}
                            </span>
                            <span style={css("color: #475569; white-space: nowrap")}>
                              {s(L3_x?.p)}
                            </span>
                            <span className={"pill"} style={css(L3_x?.ss)}>
                              {s(L3_x?.s)}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                      <h3 style={css("margin: 0; font-size: 15px")}>
                        {"Checks before sending"}
                      </h3>
                      {(v.s?.checks || []).map((L4_k, i4) => (
                        <React.Fragment key={i4}>
                          <div style={css("display: flex; gap: 8px; align-items: flex-start; font-size: 13px")}>
                            <span className={"pill"} style={css(L4_k?.ss)}>
                              {s(L4_k?.s)}
                            </span>
                            <span>
                              {s(L4_k?.t)}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </section>
                <section className={"card"} aria-labelledby={"rt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                  <h2 id={"rt"} style={css("margin: 0; font-size: 17px")}>
                    {"How it goes out"}
                  </h2>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Channel"}
                          </th>
                          <th>
                            {"For this payer"}
                          </th>
                          <th>
                            {"Why"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.s?.route || []).map((L5_r, i5) => (
                          <React.Fragment key={i5}>
                            <tr style={css(L5_r?.rs)}>
                              <td style={css("font-weight: 600")}>
                                {s(L5_r?.c)}
                              </td>
                              <td>
                                <span className={"pill"} style={css(L5_r?.ss)}>
                                  {s(L5_r?.s)}
                                </span>
                              </td>
                              <td style={css("color: #334155")}>
                                {s(L5_r?.why)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <span className={"src"}>
                    {"Order tried: payer API (from 2027), then Availity electronic request, then the payer's portal through the desk, then fax. Source: payer integration registry and rulebook."}
                  </span>
                  {truthy(v.showApprove) && (
                    <>
                      <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                        <button type={"button"} className={"btnp"} onClick={v.send}>
                          {"Approve and send"}
                        </button>
                        <button type={"button"} className={"btn"}>
                          {"Preview the PDF"}
                        </button>
                        <button type={"button"} className={"btn"}>
                          {"Send back to Jordan with a note"}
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
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {s(v.s?.doneText)}
                      </div>
                    </>
                  )}
                  {truthy(v.s?.note) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px")}>
                        {s(v.s?.note)}
                      </div>
                    </>
                  )}
                  {truthy(v.s?.portal) && (
                    <>
                      <div style={css("border: 1px solid #E1E7EF; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 8px")}>
                        <h3 style={css("margin: 0; font-size: 15px")}>
                          {"Copy-ready fields for the portal"}
                        </h3>
                        {(v.s?.fields || []).map((L6_f, i6) => (
                          <React.Fragment key={i6}>
                            <div style={css("display: grid; grid-template-columns: minmax(130px, 200px) 1fr auto; gap: 10px; align-items: center; font-size: 13px; padding: 4px 0; border-bottom: 1px solid #EEF2F6")}>
                              <span style={css("color: #475569")}>
                                {s(L6_f?.k)}
                              </span>
                              <span className={"mono"} style={css("font-weight: 600")}>
                                {s(L6_f?.v)}
                              </span>
                              <button type={"button"} className={"btn"} style={css("height: 30px; font-size: 12px")} onClick={L6_f?.copy}>
                                {s(L6_f?.label)}
                              </button>
                            </div>
                          </React.Fragment>
                        ))}
                        <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>
                          <button type={"button"} className={"btn"} onClick={v.upload}>
                            {"Upload portal confirmation"}
                          </button>
                          <span style={css("font-size: 12px; color: #475569")}>
                            {s(v.uploadNote)}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </section>
              </div>
            </div>
          </main>
        </div>
      </>
    );
  }
}
