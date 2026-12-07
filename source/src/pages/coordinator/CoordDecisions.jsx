import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Decisions
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class CoordDecisions extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'confirm', sel: 0, step: -1, fixed: false, doneIds: [] }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#DBEAFE;color:#1E40AF', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const F = (k, v, c, flag) => ({ k, v, c: c ? c.toFixed(2) : '', cs: !c ? '' : c >= 0.95 ? 'color:#166534;font-weight:600' : 'color:#B42318;font-weight:700', rs: flag ? 'background:#FEF3F2' : '' });
    const L = (t, hi) => ({ t, st: hi ? 'background:#FEF9C3;font-weight:700' : '' });
    const PT = (t, d, s, on) => ({ t, d, s, ss: s.indexOf('Chosen') === 0 || s.indexOf('Done') === 0 ? ok : s.indexOf('Closed') === 0 || s.indexOf('Not') === 0 ? neutral : warn, style: 'display:flex;flex-direction:column;gap:6px;align-items:flex-start;padding:12px;border-radius:10px;' + (on ? 'border:2px solid #0B5FA5;background:#F0F6FD' : 'border:1px solid #E1E7EF;background:#FFFFFF') });
    const fixed = this.state.fixed;
    const all = [
      { tab: 'confirm', child: 'Harper J.', code: 'BS-C-000488', title: 'Extra units approved', payer: 'Superior HealthPlan', when: 'letter 2 Jan', outcome: 'Check units', os: bad, letterHead: 'SUPERIOR HEALTHPLAN · NOTICE OF APPROVED SERVICES',
        letter: [L('Member: Harper J.   Authorization SHP-2026-55821'), L('Your request of 26 Dec for additional units is approved.'), L('97153: 520 units, 2 Jan 2027 to 27 Jan 2027', true), L('Added to the existing authorization.')],
        fields: [F('Decision', 'Approved in full', 0.97), F('Approval number', 'SHP-2026-55821 (added to)', 0.96), F('97153 units', fixed ? '520' : '52', fixed ? 1 : 0.62, !fixed), F('Dates', '2 Jan to 27 Jan 2027', 0.97)], fixable: true,
        then: 'the ledger adds the units to SHP-2026-55821, the "running out early" warning clears, and Jordan sees the new total.', cta: 'Confirm decision',
        steps: ['Saving the decision and the units to the authorization ledger...', 'Re-working the pace for 97153...', 'Telling Kavya the support request for this letter is no longer needed...'], doneText: 'Confirmed. 97153 now has 1,820 approved units on SHP-2026-55821; at the current pace Harper has enough until 27 Jan. Your correction trains the letter reader (no patient data leaves Bright Steps).' },
      { tab: 'confirm', child: 'Max L.', code: 'BS-C-000444', title: 'Renewal approved', payer: 'Bayou Kids Health Plan (demo)', when: 'letter 4 Jan, 8:14 am', outcome: 'Approved', os: ok, letterHead: 'BAYOU KIDS HEALTH PLAN · NOTICE OF APPROVAL',
        letter: [L('Member: Maximilian Lopez   DOB 09/21/2019'), L('Authorization PA-2027-000018: approved as requested'), L('97153 1,040 units · 97155 104 units · 97156 52 units'), L('11 Jan 2027 to 10 Apr 2027')],
        fields: [F('Decision', 'Approved in full', 0.95), F('Approval number', 'PA-2027-000018', 0.96), F('97153', '1,040 units', 0.93), F('97155 / 97156', '104 / 52 units', 0.92), F('Dates', '11 Jan to 10 Apr 2027', 0.97)], fixable: false,
        then: 'the approval goes on the ledger, the renewal date is set from the rulebook (11 Mar), and the family gets a "good news" text with no health details.', cta: 'Confirm decision',
        steps: ['Adding PA-2027-000018 to the authorization ledger...', 'Setting the next renewal from the rulebook: 30 days before 10 Apr...', 'Sending the family a short update through the email and SMS provider (live)...'], doneText: 'Confirmed. Ledger updated, next renewal starts 11 Mar, family told.' },
      { tab: 'denied', child: 'Ruby A.', code: 'BS-C-000468', title: 'Treatment request denied', payer: 'Texas Children’s Health Plan', when: 'letter 28 Dec', outcome: 'Denied', os: bad, letterHead: 'TEXAS CHILDREN’S HEALTH PLAN · ADVERSE BENEFIT DETERMINATION',
        letter: [L('Requested: ABA treatment, 97153 25 hours a week'), L('Reason 1: hours requested are not tied to treatment goals', true), L('Reason 2: caregiver goals are not measurable', true), L('You may ask for a peer-to-peer review within 5 business days, or appeal within 30 days.')],
        fields: [F('Decision', 'Denied', 0.98), F('Reason type', 'Clinical criteria', 0.94), F('Peer-to-peer by', '4 Jan 2027', 0.93), F('Appeal by', '27 Jan 2027', 0.95)], fixable: false,
        pathsTitle: 'Next step for a denial', paths: [PT('Fix and resubmit', 'For a missing document or wrong form. Not the right fit for clinical reasons.', 'Not chosen', false), PT('Peer-to-peer', 'Jordan asked for a slot; none offered before 4 Jan.', 'Closed 4 Jan', false), PT('Appeal', 'Drafted from the structured reasons; Jordan signed 3 Jan.', 'Chosen · waiting for Kavya', true), PT('Close the request', 'Only if the family and BCBA decide not to go on.', 'Not chosen', false)],
        then: 'nothing more from you now. When Kavya approves, the appeal goes by fax and its own clock starts. The family already has a plain-language notice of their appeal and fair hearing rights (sent 29 Dec).', cta: '', steps: [], doneText: 'Appeal is with Kavya; you’ll see it in "Waiting on payers" once sent.' },
      { tab: 'denied', child: 'Theo M.', code: 'BS-C-000437', title: 'Partly approved', payer: 'Bayou Kids Health Plan (demo)', when: 'letter 22 Dec', outcome: 'Partly approved', os: warn, letterHead: 'BAYOU KIDS HEALTH PLAN · NOTICE OF PARTIAL APPROVAL',
        letter: [L('97153 approved at 20 hours a week (requested 25)', true), L('97155 and 97156 approved as requested'), L('22 Dec 2026 to 21 Mar 2027')],
        fields: [F('Decision', 'Partly approved', 0.96), F('97153', '1,040 of 1,300 units', 0.95), F('Gap', '260 units (5 hours a week)', 0)], fixable: false,
        pathsTitle: 'BCBA’s options for a partial approval', paths: [PT('Accept and schedule', 'Schedule within the approved hours.', 'Chosen 23 Dec by Jordan', true), PT('Ask for a revision', 'Send more evidence for the missing hours.', 'Not chosen', false), PT('Peer-to-peer, then appeal the gap', 'Argue for the 5 hours a week.', 'Not chosen', false)],
        then: 'already confirmed on 22 Dec; schedule set to 20 hours a week.', cta: '', steps: [], doneText: 'Closed. Ledger shows 1,040 units of 97153.' },
      { tab: 'info', child: 'Nora V.', code: 'BS-C-000434', title: 'More information asked', payer: 'Superior HealthPlan', when: 'letter 1 Jan', outcome: 'More information', os: warn, letterHead: 'SUPERIOR HEALTHPLAN · REQUEST FOR ADDITIONAL INFORMATION',
        letter: [L('Request to increase 97153 from 20 to 25 hours a week'), L('Please send caregiver training data for goals 2 and 4', true), L('Fax by 11 Jan 2027 with the reference number.')],
        fields: [F('Items', '1: caregiver data, goals 2 and 4', 0.94), F('Owner', 'BCBA (Jordan Lee)', 0), F('Due', '11 Jan 2027', 0.97), F('Clock', 'Paused until received', 0)], fixable: false,
        then: 'already confirmed on 1 Jan; Jordan has the task. The reply packet will come to Packets for your approval.', cta: '', steps: [], doneText: 'Tracked. Reply due 11 Jan.' }
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const T = [['confirm', 'To confirm'], ['denied', 'Denied or partly approved'], ['info', 'More information asked'], ['wait', 'Waiting on payers']];
    const tabs = T.map(([k, l]) => ({ label: l + (k === 'wait' ? ' · 6' : ' · ' + all.filter((d) => d.tab === k).length), on: this.state.tab === k ? 'true' : 'false', pick: () => { const first = all.findIndex((d) => d.tab === k); this.setState({ tab: k, sel: first < 0 ? 0 : first, step: -1 }); }, style: pill(this.state.tab === k) }));
    const doneIds = this.state.doneIds;
    const items = all.map((d, i) => ({ ...d, outcome: doneIds.indexOf(i) >= 0 ? 'Confirmed' : d.outcome, os: doneIds.indexOf(i) >= 0 ? ok : d.os, pick: () => this.setState({ sel: i, step: -1 }), style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;width:100%;text-align:left;padding:12px 14px;border:0;border-bottom:1px solid #EEF2F6;font:inherit;cursor:pointer;color:#0F172A;' + (this.state.sel === i ? 'background:#F0F6FD;box-shadow:inset 3px 0 0 #0B5FA5' : 'background:#FFFFFF') })).filter((d) => d.tab === this.state.tab);
    const s = all[this.state.sel];
    const confirm = () => { const go = (k) => { this.setState({ step: k }); this.t = setTimeout(() => (k + 1 < s.steps.length ? go(k + 1) : this.setState({ step: 99, doneIds: this.state.doneIds.concat([this.state.sel]) })), 800); }; go(0); };
    const st = this.state.step;
    const isDone = doneIds.indexOf(this.state.sel) >= 0;
    const needsFix = s.fixable && !fixed;
    const W = (c, r, s2, ch, rule, d, st2, late) => ({ c, r, s: s2, ch, rule, d, st: st2, ds: late ? 'color:#B42318;font-weight:700' : '' });
    const waiting = [
      W('Sofia G.', 'Treatment renewal · UM-2026-119002', '22 Dec', 'Fax', '7 calendar days', '29 Dec · 6 days late', 'Desk call today: reviewer promised a decision by 6 Jan (ref 4471)', true),
      W('Leo B.', 'Initial treatment · UM-2026-119140', '24 Dec', 'Fax', '7 calendar days', '31 Dec · 4 days late', 'Receipt notice came today; desk calling', true),
      W('Ethan C.', 'Reply to more information · UM-2026-118734', 'Today, after you approve', 'Fax', '7 calendar days from receipt', '11 Jan', 'Ready in Packets', false),
      W('Nora V.', 'Hours increase · more information asked', '28 Dec', 'Fax', 'Paused', '11 Jan (reply)', 'Waiting on Jordan’s caregiver data', false),
      W('Jade P.', 'Assessment · Provider Express', 'Today (desk)', 'Portal', 'Plan’s own turnaround (employer plan)', 'Set from the confirmation', 'Desk submitting now', false),
      W('Kai N.', 'Assessment · BCBS of Texas commercial', '1 Jan', 'Availity portal', 'Plan’s own turnaround (employer plan)', '15 Jan', 'Pending in the portal', false)
    ];
    return { tabs, items, s, isList: this.state.tab !== 'wait', isWait: this.state.tab === 'wait', waiting, fix: () => this.setState({ fixed: true }), fixText: fixed ? 'Changed to 520 by you. The letter reader learns from the correction.' : 'Read as 52 with low confidence (0.62). The letter says 520.', fixLabel: fixed ? 'Changed' : 'Change to 520', confirm, canConfirm: !!s.cta && !isDone && st === -1 && !needsFix, working: st >= 0 && st < 99, stepLabel: s.steps.length ? s.steps[Math.max(0, Math.min(st, s.steps.length - 1))] : '', done: isDone || (!s.cta) };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"decisions"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Decisions"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Payer answers read from letters and portals. You confirm what was read; the platform updates the ledger, tells the family and opens the next step."}
              </p>
            </header>
            <div role={"tablist"} aria-label={"Decision lists"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {truthy(v.isWait) && (
              <>
                <section className={"card"} style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Child"}
                        </th>
                        <th>
                          {"Request"}
                        </th>
                        <th>
                          {"Sent"}
                        </th>
                        <th>
                          {"Channel"}
                        </th>
                        <th>
                          {"Decision time"}
                        </th>
                        <th>
                          {"Due"}
                        </th>
                        <th>
                          {"Where it stands"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.waiting || []).map((L2_w, i2) => (
                        <React.Fragment key={i2}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L2_w?.c)}
                            </td>
                            <td>
                              {s(L2_w?.r)}
                            </td>
                            <td style={css("white-space: nowrap")}>
                              {s(L2_w?.s)}
                            </td>
                            <td>
                              {s(L2_w?.ch)}
                            </td>
                            <td>
                              {s(L2_w?.rule)}
                            </td>
                            <td style={css(`white-space: nowrap; ${s(L2_w?.ds)}`)}>
                              {s(L2_w?.d)}
                            </td>
                            <td style={css("color: #334155")}>
                              {s(L2_w?.st)}
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                  <div className={"src"} style={css("padding: 10px 12px")}>
                    {"7 calendar days for standard requests to plans under the federal rule (Medicaid and CHIP managed care, Medicare Advantage, marketplace plans); otherwise the plan's own turnaround. A follow-up starts the business day after a clock passes."}
                  </div>
                </section>
              </>
            )}
            {truthy(v.isList) && (
              <>
                <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
                  <section className={"card"} aria-label={"Decisions"} style={css("flex: 1 1 260px; max-width: 320px; overflow: hidden")}>
                    {(v.items || []).map((L3_d, i3) => (
                      <React.Fragment key={i3}>
                        <button type={"button"} onClick={L3_d?.pick} style={css(L3_d?.style)}>
                          <span style={css("display: flex; justify-content: space-between; gap: 8px; width: 100%")}>
                            <strong style={css("font-size: 14px")}>
                              {s(L3_d?.child)}
                            </strong>
                            <span className={"pill"} style={css(L3_d?.os)}>
                              {s(L3_d?.outcome)}
                            </span>
                          </span>
                          <span style={css("font-size: 12px; color: #334155")}>
                            {s(L3_d?.payer)}{" · "}{s(L3_d?.when)}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </section>
                  <section className={"card"} aria-labelledby={"dd"} style={css("flex: 999 1 540px; min-width: 0; padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
                    <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                      <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                        <h2 id={"dd"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                          {s(v.s?.child)}{" · "}{s(v.s?.title)}
                        </h2>
                        <span style={css("font-size: 13px; color: #334155")}>
                          {"Case "}
                          <span className={"mono"}>
                            {s(v.s?.code)}
                          </span>
                          {" · "}{s(v.s?.payer)}{" · "}{s(v.s?.when)}
                        </span>
                      </div>
                      <span className={"pill"} style={css(v.s?.os)}>
                        {s(v.s?.outcome)}
                      </span>
                    </div>
                    <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 16px")}>
                      <div style={css("border: 1px solid #CBD5E1; border-radius: 6px; padding: 14px; font-size: 12px; line-height: 1.6; background: #FFFFFF; display: flex; flex-direction: column; gap: 4px")}>
                        <strong>
                          {s(v.s?.letterHead)}
                        </strong>
                        {(v.s?.letter || []).map((L4_l, i4) => (
                          <React.Fragment key={i4}>
                            <span style={css(L4_l?.st)}>
                              {s(L4_l?.t)}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                      <div style={css("display: flex; flex-direction: column; gap: 8px; min-width: 0")}>
                        <h3 style={css("margin: 0; font-size: 15px")}>
                          {"What was read"}
                        </h3>
                        <table className={"tb"}>
                          <tbody>
                            {(v.s?.fields || []).map((L5_f, i5) => (
                              <React.Fragment key={i5}>
                                <tr style={css(L5_f?.rs)}>
                                  <td style={css("color: #475569")}>
                                    {s(L5_f?.k)}
                                  </td>
                                  <td style={css("font-weight: 600")}>
                                    {s(L5_f?.v)}
                                  </td>
                                  <td>
                                    <span style={css(L5_f?.cs)}>
                                      {s(L5_f?.c)}
                                    </span>
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                        {truthy(v.s?.fixable) && (
                          <>
                            <div style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #991B1B; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                              <span style={css("flex: 1 1 220px")}>
                                {s(v.fixText)}
                              </span>
                              <button type={"button"} className={"btn"} onClick={v.fix} style={css("height: 34px; font-size: 13px")}>
                                {s(v.fixLabel)}
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    {truthy(v.s?.paths) && (
                      <>
                        <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                          <h3 style={css("margin: 0; font-size: 15px")}>
                            {s(v.s?.pathsTitle)}
                          </h3>
                          <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px")}>
                            {(v.s?.paths || []).map((L6_p, i6) => (
                              <React.Fragment key={i6}>
                                <div style={css(L6_p?.style)}>
                                  <strong style={css("font-size: 14px")}>
                                    {s(L6_p?.t)}
                                  </strong>
                                  <span style={css("font-size: 12px; color: #334155")}>
                                    {s(L6_p?.d)}
                                  </span>
                                  <span className={"pill"} style={css(L6_p?.ss)}>
                                    {s(L6_p?.s)}
                                  </span>
                                </div>
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                    <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px")}>
                      <strong>
                        {"When you confirm:"}
                      </strong>
                      {" "}{s(v.s?.then)}
                    </div>
                    {truthy(v.canConfirm) && (
                      <>
                        <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                          <button type={"button"} className={"btnp"} onClick={v.confirm}>
                            {s(v.s?.cta)}
                          </button>
                          <button type={"button"} className={"btn"}>
                            {"Open the letter"}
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
                  </section>
                </div>
              </>
            )}
          </main>
        </div>
      </>
    );
  }
}
