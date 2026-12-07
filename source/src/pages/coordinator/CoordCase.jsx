import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Case
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp:hover{color:#FFFFFF;background:#08467A}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class CoordCase extends DCLogic {
  constructor(props) { super(props); this.state = { c: 0, tab: 0 }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B', purple = 'background:#EDE9FE;color:#5B21B6';
    const sOf = (s) => /^(Done|Have it|Passed|Approved)/.test(s) ? ok : /^(Waiting|Ready|In inbox|Asked)/.test(s) ? info : /^(Overdue|Blocked|Fix|Failed)/.test(s) ? bad : /^(Unknown|Check)/.test(s) ? warn : neutral;
    const it = (k, o, s, d, why) => ({ k, o, s, d, why, ss: sOf(s) });
    const x = (s, t) => ({ s, t, ss: sOf(s) });
    const doc = (n, t, f, w, m) => ({ n, t, f, w, m });
    const r = (k, v, s) => ({ k, v, s });
    const cm = (w, k, t, s) => ({ w, k, t, s, ks: k === 'Fax' ? info : k === 'Text' || k === 'Email' ? 'background:#FCE7F3;color:#9D174D' : k === 'AI call' || k === 'Desk call' ? ok : k === 'Task' ? warn : neutral });
    const rq = (n, w, ch, u, d, cl) => ({ n, w, ch, u, d, cl, ds: /^Approved/.test(d) ? ok : /^More/.test(d) ? warn : /^Denied/.test(d) ? bad : /^Not sent/.test(d) ? neutral : info });
    const PH = ['Intake', 'Coverage', 'Documents', 'Assessment request', 'Assessment', 'Plan', 'Treatment request', 'Active and renewal'];
    const phases = (cur) => PH.map((label, i) => ({ label, style: 'padding:8px 10px;border-radius:8px;font-size:12px;font-weight:600;text-align:center;' + (i < cur ? 'background:#DCFCE7;color:#166534' : i === cur ? 'background:#0B5FA5;color:#FFFFFF' : 'background:#F1F5F9;color:#475569') }));
    const cases = [
      { label: 'Ethan C.', name: 'Ethan C.', code: 'BS-C-000457', facts: 'Ethan James Carter · DOB 04/12/2021 · Medicaid ID 900000001 · Bayou Kids Health Plan STAR (demo payer) · BCBA Jordan Lee · PCP Dr. Lisa Nguyen', stage: 'More information requested', ss: warn, nextHref: 'CoordPackets.dc.html', nextCta: 'Approve and fax the reply', phases: phases(7), nowBg: '#FFF7E8', now: 'The plan asked for 3 more items on the 90-day extension (UM-2026-118734). All 3 are done; your approval and the fax are due today.', rules: 'Texas Medicaid baseline v4 (TX-003 extensions) and the plan’s letter',
        listTitle: 'Reply to the request for more information', items: [
          it('Graph and data table for each goal, 19 Oct to 18 Dec', 'Jordan Lee, BCBA', 'Done 30 Dec', '-', 'The plan saw percentages but no session data.'),
          it('Caregiver training data for goal 6, with session count', 'Jordan Lee, BCBA', 'Done 30 Dec', '-', 'Asked for by name in the letter.'),
          it('Written reason for 15 to 20 hours a week', 'Jordan Lee, BCBA', 'Done 30 Dec', '-', 'Tied to the goals that have not met their targets.'),
          it('Cover sheet with the reference number', 'Platform', 'Ready', '-', 'The letter says to write UM-2026-118734 on the cover.'),
          it('Your approval, then fax to (713) 555-0300', 'Priya Shah', 'Waiting for you', 'Today', 'Due 4 Jan; the plan decides on what it has if nothing arrives.')],
        cross: [x('Passed', 'Name and Medicaid ID match the card and the 271 response.'), x('Passed', 'Units: 1,040 of 97153 = 20 hours × 4 units × 13 weeks.'), x('Passed', 'Dates 17 Jan to 16 Apr start the day after PA-2026-000612 ends.'), x('Passed', 'No new physician signature needed for a 90-day extension (TX-003).'), x('Passed', 'Jordan Lee’s licence runs to 31 Aug 2027; credentialed with the plan.')],
        docs: [doc('Progress report with graphs, v2', 'Progress report', 'Jordan Lee (plan editor)', '30 Dec', 'Made on the case'), doc('Request for more information', 'Payer request for more information', 'Bayou Kids UM fax', '21 Dec', 'Reference number 1.00'), doc('Extension request packet', 'Outbound packet', 'Bright Steps', '18 Dec', 'Sent from the case'), doc('Approval PA-2026-000612', 'Payer approval', 'Bayou Kids UM fax', '17 Oct', 'Barcode 1.00'), doc('Treatment plan, signed', 'Treatment plan', 'Jordan Lee', '30 Sep', 'Made on the case'), doc('Diagnostic evaluation', 'Diagnostic evaluation', 'Parent upload', '2 Sep', 'Secure link 1.00'), doc('Consents (6)', 'Consent', 'Parent link', '2 Sep', 'Secure link 1.00')],
        plans: [{ order: 'Only plan', os: ok, name: 'Bayou Kids Health Plan · Medicaid STAR', rows: [r('Status', 'Active', 'Availity 271 · 1 Jan 2027'), r('Medicaid ID', '900000001', 'Card and 271'), r('Cost share', 'None', 'Availity 271'), r('Prior authorization for ABA', 'Required', 'Rulebook · Texas baseline'), r('Re-checked for the renewal', '17 Dec 2026', 'Availity 271')] }],
        cost: '$0. Medicaid STAR has no cost share for ABA.',
        comms: [cm('Today 10:06', 'Task', 'Approve and fax the reply (you)', 'Created by the decision clock'), cm('30 Dec', 'Task', 'Jordan Lee finished all 3 items', 'Plan editor'), cm('22 Dec', 'Text', 'Family told: "We’re working on Ethan’s request. Nothing needed from you."', 'Email and SMS provider (live) · no health details'), cm('21 Dec', 'Fax', 'Request for more information received, 2 pages', 'Fax API (live)'), cm('18 Dec', 'Fax', 'Extension request delivered to (713) 555-0300, 14 pages', 'Fax API (live) · receipt')],
        reqs: [rq('Assessment (97151)', '29 Aug 2026', 'Fax', '97151 · 32 units', 'Approved PA-2026-000540', 'Decided in 5 days'), rq('Initial treatment', '30 Sep 2026', 'Fax', '97153 780 · 97155 78 · 97156 26', 'Approved PA-2026-000612', '19 Oct 2026 to 16 Jan 2027'), rq('90-day extension', '18 Dec 2026', 'Fax', '97153 1,040 · 97155 104 · 97156 52', 'More information asked 21 Dec', 'Paused; restarts when the reply arrives')] },
      { label: 'Liam O.', name: 'Liam O.', code: 'BS-C-000471', facts: 'Liam Ortiz · DOB 07/22/2020 · Example Blue PPO (demo payer), employer plan · referred by Dr. Aisha Rahman, Northside Pediatrics', stage: 'Waiting on physician', ss: warn, nextHref: 'CoordInbox.dc.html', nextCta: 'Review the referral in the inbox', phases: phases(2), nowBg: '#FFF7E8', now: 'A signed referral from Northside arrived by email this morning (match 0.88, in your inbox). Evaluation pages 3 to 11 are still missing from the parent, and the plan’s form is Unknown in the rulebook.', rules: 'ALL v3; Example Blue PPO rules Unknown (verification task open)',
        listTitle: 'Assessment request (97151) to Example Blue PPO', items: [
          it('Signed physician referral', 'Dr. Aisha Rahman', 'In inbox', 'Today', 'Arrived by email at 7:31 am; confirm the match to file it.'),
          it('Full evaluation report, pages 3 to 11', 'Parent', 'Overdue', '3 Jan', 'The upload on 29 Dec had pages 1, 2 and 12 only. Day-5 call is yours.'),
          it('Insurance card, both sides', 'Parent', 'Have it', '-', 'Uploaded 21 Dec.'),
          it('Consents, including release to Northside', 'Parent', 'Done 21 Dec', '-', 'Signed in the secure link.'),
          it('Plan’s request form and how to send it', 'Rulebook team', 'Blocked', '6 Jan', 'Unknown for this plan; a payer call is booked for 6 Jan. The packet can’t be marked ready until then.'),
          it('Prior authorization needed?', 'Platform', 'Done', '-', 'Yes, from Availity’s authorization check (mock in this prototype).')],
        cross: [x('Fix', 'Name on the card is "LIAM A ORTIZ"; the intake says "Liam Ortiz". Add the middle initial so letters match.'), x('Passed', 'Birth date matches the card and the 271 response.'), x('Passed', 'Evaluator is a licensed psychologist.'), x('Unknown', 'Whether a June 2025 evaluation is recent enough for this plan: waiting on the rulebook.')],
        docs: [doc('Evaluation report, pages 1, 2 and 12', 'Diagnostic evaluation (partial)', 'Parent upload', '29 Dec', 'Secure link 1.00'), doc('Insurance card, both sides', 'Insurance card', 'Parent upload', '21 Dec', 'Secure link 1.00'), doc('Consents (6)', 'Consent', 'Parent link', '21 Dec', 'Secure link 1.00'), doc('Referral request fax', 'Outbound doctor request', 'Bright Steps', '22 Dec', 'Sent from the case'), doc('Referral note', 'Referral', 'Northside Pediatrics fax', '18 Dec', 'Name and birth date (0.97)')],
        plans: [{ order: 'Pays first', os: ok, name: 'Example Blue PPO · employer plan', rows: [r('Status', 'Active, plan year 1 Jul 2026 to 30 Jun 2027', 'Availity 271 · 21 Dec'), r('Deductible', '$1,250 left of $2,500', 'Availity 271'), r('Coinsurance', '20% after the deductible', 'Availity 271'), r('Out-of-pocket', '$4,100 left of $6,000', 'Availity 271'), r('Prior authorization for ABA', 'Required', 'Availity authorization check (mock)')] }],
        cost: 'The family pays the next $1,250 of covered charges, then 20% until they have paid $4,100 more this plan year. Shown to the family before the first session.',
        comms: [cm('Today 9:50', 'Desk call', 'Northside: office manager checking with Dr. Rahman', 'Citrusbug desk log'), cm('Today 7:31', 'Email', 'Signed referral PDF from Northside (in your inbox)', 'Email inbox'), cm('3 Jan', 'Task', 'Day-5 call to Liam’s mother (overdue)', 'Reminder schedule'), cm('2 Jan', 'Email', 'Reminder: 1 item still needed', 'Email and SMS provider (live)'), cm('31 Dec', 'Text', 'Reminder: 1 item still needed', 'Email and SMS provider (live)'), cm('30 Dec', 'AI call', 'Northside promised 30 Dec; nothing came', 'Retell AI (live) · outcome PROMISED_DATE')],
        reqs: [rq('Assessment (97151)', '-', 'Unknown until the rulebook is verified', '97151', 'Not sent', 'Clock starts when sent')] },
      { label: 'Zara H.', name: 'Zara H.', code: 'BS-C-000398', facts: 'Zara H. · DOB 06/16/2020 · BCBS of Texas Medicaid STAR, plus a new employer plan from 1 Jan · BCBA Marcus Bell', stage: 'Active approval', ss: ok, nextHref: 'CoordInbox.dc.html', nextCta: 'Confirm the new card', phases: phases(7), nowBg: '#FEF3F2', now: 'The 1 Jan re-check found other coverage: an employer plan now pays first and Medicaid last. The parent uploaded the card at 6:50 am. The renewal (approval ends 30 Jan) must go to the employer plan.', rules: 'UHC commercial (found in source); BCBSTX Medicaid (verified); payment order rules (ALL v3)',
        listTitle: 'Re-route the renewal to the employer plan', items: [
          it('Employer plan card, both sides', 'Parent', 'In inbox', 'Today', 'Uploaded through Zara’s link; confirm the card reading.'),
          it('Coverage check on the employer plan', 'You', 'Waiting', '8 Jan', 'Runs after you confirm the card.'),
          it('Employer plan rules for ABA', 'Rulebook', 'Check', '-', 'UnitedHealthcare commercial is "found in source", not verified yet.'),
          it('How Medicaid’s approval works when it pays last', 'Rulebook team', 'Unknown', '12 Jan', 'Verification task opened 1 Jan.'),
          it('Progress report for the renewal', 'Marcus Bell, BCBA', 'Not started', '15 Jan', 'Needed by both plans.'),
          it('Renewal request to the employer plan', 'You', 'Not started', '20 Jan', 'Approval BTX-M-30318 ends 30 Jan.')],
        cross: [x('Check', 'Subscriber on the new card is the parent (employee); confirm Zara is listed as a dependant.'), x('Passed', 'Birth date matches both plans.'), x('Passed', 'Medicaid 271 lists the same employer plan as other coverage.')],
        docs: [doc('Employer plan card', 'Insurance card', 'Parent upload', 'Today 6:50', 'Secure link 1.00 (in your inbox)'), doc('Approval BTX-M-30318', 'Payer approval', 'BCBSTX fax', '30 Oct 2026', 'Barcode 1.00'), doc('Treatment plan, signed', 'Treatment plan', 'Marcus Bell', '14 Oct 2026', 'Made on the case')],
        plans: [{ order: 'Pays first', os: ok, name: 'UnitedHealthcare · employer PPO (from the card)', rows: [r('Status', 'Not checked yet', 'Card read 0.95'), r('Member ID', 'U00000412 01', 'Card'), r('Prior authorization for ABA', 'Required', 'Rulebook · found in source')] }, { order: 'Pays last', os: neutral, name: 'BCBS of Texas · Medicaid STAR', rows: [r('Status', 'Active', 'Availity 271 · 1 Jan 2027'), r('Other coverage', 'Employer plan from 1 Jan 2027', 'Availity 271'), r('Current approval', 'BTX-M-30318 to 30 Jan', 'Ledger')] }],
        cost: 'Not known until the employer plan is checked. Medicaid usually covers what the employer plan leaves, so the family may still pay $0; the check will say.',
        comms: [cm('Today 6:50', 'Text', 'Parent uploaded the card through the link', 'Secure link'), cm('1 Jan', 'Text', 'Family asked for a photo of any new insurance card', 'Email and SMS provider (live) · no health details'), cm('1 Jan', 'Task', 'Monthly re-check: other coverage found', 'Availity (live)')],
        reqs: [rq('Initial treatment', '15 Oct 2026', 'Fax', '97153 936', 'Approved BTX-M-30318', '1 Nov 2026 to 30 Jan 2027'), rq('Renewal', '-', 'Employer plan, channel after the check', '-', 'Not sent', '-')] }
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const switcher = cases.map((k, i) => ({ label: k.label, on: this.state.c === i ? 'true' : 'false', pick: () => this.setState({ c: i }), style: pill(this.state.c === i) }));
    const tabs = ['Checklist', 'Documents', 'Coverage', 'Messages and calls', 'Requests and decisions'].map((l, i) => ({ label: l, on: this.state.tab === i ? 'true' : 'false', pick: () => this.setState({ tab: i }), style: pill(this.state.tab === i) }));
    const t = this.state.tab;
    return { switcher, tabs, c: cases[this.state.c], t0: t === 0, t1: t === 1, t2: t === 2, t3: t === 3, t4: t === 4 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"cases"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>
              <span style={css("font-size: 13px; color: #475569")}>
                {"Open case:"}
              </span>
              {(v.switcher || []).map((L1_w, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} onClick={L1_w?.pick} aria-pressed={L1_w?.on} style={css(L1_w?.style)}>
                    {s(L1_w?.label)}
                  </button>
                </React.Fragment>
              ))}
              <span className={"src"}>
                {"All 46 cases are in Bright Steps' case list; these three show the main situations."}
              </span>
            </div>
            <header className={"card"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                    {s(v.c?.name)}{" "}
                    <span className={"mono"} style={css("font-size: 14px; font-weight: 500; color: #475569")}>
                      {s(v.c?.code)}
                    </span>
                  </h1>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.c?.facts)}
                  </span>
                </div>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>
                  <span className={"pill"} style={css(v.c?.ss)}>
                    {s(v.c?.stage)}
                  </span>
                  <A href={v.c?.nextHref} className={"btnp"}>
                    {s(v.c?.nextCta)}
                  </A>
                </div>
              </div>
              <ol aria-label={"Case progress"} style={css("list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(110px, 100%), 1fr)); gap: 6px")}>
                {(v.c?.phases || []).map((L2_p, i2) => (
                  <React.Fragment key={i2}>
                    <li style={css(L2_p?.style)}>
                      {s(L2_p?.label)}
                    </li>
                  </React.Fragment>
                ))}
              </ol>
              <div style={css(`padding: 10px 12px; border-radius: 8px; background: ${s(v.c?.nowBg)}; font-size: 13px`)}>
                <strong>
                  {"Now:"}
                </strong>
                {" "}{s(v.c?.now)}
              </div>
            </header>
            <div role={"tablist"} aria-label={"Case sections"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L3_t, i3) => (
                <React.Fragment key={i3}>
                  <button type={"button"} role={"tab"} aria-selected={L3_t?.on} onClick={L3_t?.pick} style={css(L3_t?.style)}>
                    {s(L3_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {truthy(v.t0) && (
              <>
                <section className={"card"} aria-labelledby={"ck"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: baseline")}>
                    <h2 id={"ck"} style={css("margin: 0; font-size: 17px")}>
                      {s(v.c?.listTitle)}
                    </h2>
                    <span className={"src"}>
                      {"Built from the rulebook: "}{s(v.c?.rules)}
                    </span>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Needed"}
                          </th>
                          <th>
                            {"Owner"}
                          </th>
                          <th>
                            {"Status"}
                          </th>
                          <th>
                            {"Due"}
                          </th>
                          <th>
                            {"Why, in plain words"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.c?.items || []).map((L4_i, i4) => (
                          <React.Fragment key={i4}>
                            <tr>
                              <td style={css("font-weight: 600")}>
                                {s(L4_i?.k)}
                              </td>
                              <td style={css("white-space: nowrap")}>
                                {s(L4_i?.o)}
                              </td>
                              <td>
                                <span className={"pill"} style={css(L4_i?.ss)}>
                                  {s(L4_i?.s)}
                                </span>
                              </td>
                              <td style={css("white-space: nowrap")}>
                                {s(L4_i?.d)}
                              </td>
                              <td style={css("color: #334155")}>
                                {s(L4_i?.why)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <h3 style={css("margin: 6px 0 0; font-size: 15px")}>
                    {"Checks across documents"}
                  </h3>
                  {(v.c?.cross || []).map((L5_x, i5) => (
                    <React.Fragment key={i5}>
                      <div style={css("display: flex; gap: 10px; align-items: flex-start; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #EEF2F6")}>
                        <span className={"pill"} style={css(L5_x?.ss)}>
                          {s(L5_x?.s)}
                        </span>
                        <span style={css("flex: 1")}>
                          {s(L5_x?.t)}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  <span className={"src"} style={css("padding-bottom: 10px")}>
                    {"The list re-runs whenever a document, answer or rule changes. Last run 10:06 am."}
                  </span>
                </section>
              </>
            )}
            {truthy(v.t1) && (
              <>
                <section className={"card"} style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Document"}
                        </th>
                        <th>
                          {"Type"}
                        </th>
                        <th>
                          {"From"}
                        </th>
                        <th>
                          {"Received"}
                        </th>
                        <th>
                          {"Matched by"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.c?.docs || []).map((L6_d, i6) => (
                        <React.Fragment key={i6}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L6_d?.n)}
                            </td>
                            <td>
                              {s(L6_d?.t)}
                            </td>
                            <td>
                              {s(L6_d?.f)}
                            </td>
                            <td style={css("white-space: nowrap")}>
                              {s(L6_d?.w)}
                            </td>
                            <td>
                              {s(L6_d?.m)}
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                  <div className={"src"} style={css("padding: 10px 12px")}>
                    {"Every page Bright Steps sends carries this case's barcode, so replies file themselves."}
                  </div>
                </section>
              </>
            )}
            {truthy(v.t2) && (
              <>
                <section className={"card"} aria-labelledby={"cg"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
                  <h2 id={"cg"} style={css("margin: 0; font-size: 17px")}>
                    {"Coverage and who pays first"}
                  </h2>
                  {(v.c?.plans || []).map((L7_p, i7) => (
                    <React.Fragment key={i7}>
                      <div style={css("border: 1px solid #E1E7EF; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 6px")}>
                        <div style={css("display: flex; gap: 8px; align-items: center; flex-wrap: wrap")}>
                          <span className={"pill"} style={css(L7_p?.os)}>
                            {s(L7_p?.order)}
                          </span>
                          <strong style={css("font-size: 14px")}>
                            {s(L7_p?.name)}
                          </strong>
                        </div>
                        {(L7_p?.rows || []).map((L8_r, i8) => (
                          <React.Fragment key={i8}>
                            <div style={css("display: grid; grid-template-columns: minmax(140px, 220px) 1fr; gap: 10px; font-size: 13px")}>
                              <span style={css("color: #475569")}>
                                {s(L8_r?.k)}
                              </span>
                              <span>
                                <strong>
                                  {s(L8_r?.v)}
                                </strong>
                                {" "}
                                <span className={"src"}>
                                  {s(L8_r?.s)}
                                </span>
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </React.Fragment>
                  ))}
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px")}>
                    <strong>
                      {"Family cost estimate:"}
                    </strong>
                    {" "}{s(v.c?.cost)}
                  </div>
                  <span className={"src"} style={css("padding-bottom: 10px")}>
                    {"Re-checked on the 1st of each month and 30 days before each renewal."}
                  </span>
                </section>
              </>
            )}
            {truthy(v.t3) && (
              <>
                <section className={"card"} aria-labelledby={"ms"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"ms"} style={css("margin: 0 0 8px; font-size: 17px")}>
                    {"Messages, faxes and calls"}
                  </h2>
                  {(v.c?.comms || []).map((L9_m, i9) => (
                    <React.Fragment key={i9}>
                      <div style={css("display: grid; grid-template-columns: 96px 110px minmax(0, 1fr); gap: 10px; font-size: 13px; padding: 9px 0; border-bottom: 1px solid #EEF2F6")}>
                        <span style={css("color: #475569")}>
                          {s(L9_m?.w)}
                        </span>
                        <span className={"pill"} style={css(L9_m?.ks)}>
                          {s(L9_m?.k)}
                        </span>
                        <span style={css("display: flex; flex-direction: column; gap: 2px")}>
                          <span>
                            {s(L9_m?.t)}
                          </span>
                          <span className={"src"}>
                            {s(L9_m?.s)}
                          </span>
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </section>
              </>
            )}
            {truthy(v.t4) && (
              <>
                <section className={"card"} style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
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
                          {"Codes and units"}
                        </th>
                        <th>
                          {"Decision"}
                        </th>
                        <th>
                          {"Clock"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.c?.reqs || []).map((L10_r, i10) => (
                        <React.Fragment key={i10}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L10_r?.n)}
                            </td>
                            <td style={css("white-space: nowrap")}>
                              {s(L10_r?.w)}
                            </td>
                            <td>
                              {s(L10_r?.ch)}
                            </td>
                            <td>
                              {s(L10_r?.u)}
                            </td>
                            <td>
                              <span className={"pill"} style={css(L10_r?.ds)}>
                                {s(L10_r?.d)}
                              </span>
                            </td>
                            <td>
                              {s(L10_r?.cl)}
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                  <div className={"src"} style={css("padding: 10px 12px")}>
                    {"Decisions are read from the payer's letter and confirmed by a coordinator before they reach the ledger."}
                  </div>
                </section>
              </>
            )}
          </main>
        </div>
      </>
    );
  }
}
