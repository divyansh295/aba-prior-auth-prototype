import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Cases
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select,.fld textarea{min-height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class ClinicCases extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', sel: 6, step: -1, flagged: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const stageStyle = { 'New referral': neutral, 'Short intake': neutral, 'Collecting documents': warn, 'Waiting on physician': warn, 'Packet ready': info, 'Submitted': info, 'More information requested': bad, 'Decision received': bad, 'Assessment in progress': neutral, 'Plan in review': info, 'Renewal due': warn, 'Active approval': ok };
    const it = (what, who, state) => ({ what, who, state, ss: state === 'Done' ? ok : state === 'Missing' || state === 'Overdue' ? bad : warn });
    const ev = (when, what, src) => ({ when, what, src });
    const ck = (what, state, src) => ({ what, state, src, ss: state === 'Passed' ? ok : state === 'Note' ? warn : bad });
    const C = (o) => ({ needsMe: false, rules: 'Texas Medicaid baseline v4, ALL v3', items: [], checks: [], steps: [], dueStyle: '', approveWhat: '', approveWhy: '', approveCta: '', doneText: '', ...o });
    const cases = [
      C({ child: 'Emma S.', code: 'BS-C-000503', payer: 'Bayou Kids (demo) · STAR', stage: 'New referral', next: 'Short intake from referral fax', owner: 'Ana Torres', due: 'Today', days: '0 d', g: 'intake', facts: 'DOB 02/14/2023 · referred by Bayou Pediatrics · English', cov: 'Not checked yet', covSrc: 'Coverage check runs after the short intake', req: 'No request yet', reqSrc: 'Rulebook will pick the first request type after coverage', items: [it('Member ID and card photo', 'Parent', 'Missing')], tl: [ev('Today 7:52', 'Referral fax received, 4 pages, matched by name and date of birth (0.97)', 'Fax API (live) · document AI')] }),
      C({ child: 'Mateo G.', code: 'BS-C-000501', payer: 'Superior HealthPlan', stage: 'Short intake', next: 'Coverage check queued; Spanish-speaking family', owner: 'Ana Torres', due: 'Today', days: '1 d', g: 'intake', facts: 'DOB 09/03/2022 · family prefers Spanish', cov: 'Queued for Availity eligibility', covSrc: 'Runs at 10:00 am batch', req: 'No request yet', reqSrc: '-', items: [it('Card photo, back side', 'Parent', 'Missing')], tl: [ev('3 Jan', 'Short intake by web form, in Spanish', 'Web form')] }),
      C({ child: 'Ivy M.', code: 'BS-C-000486', payer: 'Community Health Choice', stage: 'Collecting documents', next: 'Evaluation records; desk calling the evaluator office', owner: 'Citrusbug desk', due: '6 Jan', days: '9 d', g: 'docs', facts: 'DOB 01/27/2022 · evaluator: Kids Development Center', cov: 'Active · STAR · prior authorization required', covSrc: 'Availity eligibility (live), 26 Dec 2026', req: 'Assessment request (97151)', reqSrc: 'Rulebook: Community Health Choice, verified 1 Dec 2026', items: [it('Full diagnostic evaluation, all pages', 'Evaluator', 'Overdue')], tl: [ev('31 Dec', 'Evaluator office asked for a person; escalated to the desk', 'AI call outcome · Retell AI (live)')] }),
      C({ child: 'Mason T.', code: 'BS-C-000479', payer: 'Superior HealthPlan', stage: 'Waiting on physician', next: 'Fax failed twice; desk calling Westside Family Medicine', owner: 'Citrusbug desk', due: '5 Jan', days: '9 d', g: 'docs', facts: 'DOB 06/30/2020 · PCP: Westside Family Medicine', cov: 'Active · STAR · prior authorization required', covSrc: 'Availity eligibility (live), 22 Dec 2026', req: 'Initial treatment · Superior template', reqSrc: 'Rulebook: TX-014 in review; Superior form v2026-10', items: [it('Physician signature on Superior form', 'Physician', 'Overdue')], tl: [ev('2 Jan', 'AI call 2: office asked for a person; escalated', 'Retell AI (live)'), ev('30 Dec', 'Fax failed: number not answering (2nd try)', 'Fax API (live)')] }),
      C({ child: 'Aria K.', code: 'BS-C-000483', payer: 'Texas Children’s Health Plan', stage: 'Waiting on physician', next: 'Two AI calls reached voicemail; desk calling', owner: 'Citrusbug desk', due: '5 Jan', days: '6 d', g: 'docs', facts: 'DOB 08/09/2021 · PCP: Gulfgate Children’s Clinic', cov: 'Active · STAR Kids', covSrc: 'Availity eligibility (live), 28 Dec 2026', req: 'Initial treatment', reqSrc: 'Rulebook: Texas Children’s in review; Texas baseline applied', items: [it('Physician signature on CCP form', 'Physician', 'Missing')], tl: [ev('31 Dec', 'AI call 2: voicemail left (no patient details)', 'Retell AI (live)')] }),
      C({ child: 'Liam O.', code: 'BS-C-000471', payer: 'Example Blue PPO (demo)', stage: 'Waiting on physician', next: 'Promised 30 Dec, passed; desk calling. Evaluation pages 3 to 11 missing', owner: 'Citrusbug desk', due: '6 Jan', days: '13 d', g: 'docs', facts: 'DOB 07/22/2020 · commercial, fully insured · referral from Dr. Aisha Rahman', rules: 'ALL v3; payer rules Unknown', cov: 'Active · PPO · deductible $1,250 left · 20% coinsurance', covSrc: 'Availity eligibility (live); Availity IsAuthRequired (mock): required', req: 'Assessment request (97151)', reqSrc: 'Blocked: payer form and channel Unknown, verification task with the rulebook team', items: [it('Signed physician referral, updated', 'Physician', 'Overdue'), it('Evaluation report pages 3 to 11', 'Parent', 'Missing')], tl: [ev('4 Jan', 'Desk call 1: office manager will check with Dr. Rahman', 'Citrusbug desk log'), ev('2 Jan', 'Parent reminder sent by text (no health details)', 'Email and SMS provider (live)')] }),
      C({ child: 'Noah W.', code: 'BS-C-000462', payer: 'Bayou Kids (demo) · STAR Kids', stage: 'Packet ready', next: 'Waiting for your approval (30 hours a week)', owner: 'Kavya R.', due: '5 Jan', days: '2 d', g: 'req', facts: 'DOB 02/03/2020 · Medicaid ID 900000077 · BCBA Jordan Lee · PCP Dr. Lisa Nguyen', needsMe: true, approveWhat: 'initial treatment packet (new request after the 15 Dec denial)', approveWhy: 'Your sending rule: treatment requests at 30 hours a week or more need the clinic admin. The 15 Dec denial (UM-2026-117902) asked for baselines and an hours reason; both are now in. Priya approved the packet on 2 Jan; Jordan Lee signed the plan on 31 Dec.', approveCta: 'Approve and send', checks: [ck('Hours tied to goals and severity; soft-limit justification added', 'Passed', 'Plan check · ALL-001'), ck('Physician signature covers 180 days', 'Passed', 'TX-002 · signed 10 Dec 2026'), ck('Codes valid for dates of service (97153, 97155, 97156)', 'Passed', '2027 code set'), ck('Units equal hours times weeks: 1,560 units of 97153 for 13 weeks', 'Passed', 'Pre-send check')], doneText: 'Sent by fax at 10:18 am to the plan’s utilization review line. Decision clock: 7 calendar days, due 11 Jan 2027 (ALL-002). The delivery receipt will appear on the case.', steps: ['Running pre-send checks: Texas Medicaid baseline v4 and the 2027 code set...', 'Building the packet: CCP form, signed plan, cover sheet with case barcode...', 'Sending to the plan’s utilization review fax through the fax API (sandbox)...'], cov: 'Active · STAR Kids · prior authorization required', covSrc: 'Availity eligibility (live), 30 Dec 2026', req: 'Initial treatment · 4 Jan to 3 Apr 2027 · 97153 30 h a week, 97155, 97156', reqSrc: 'Rulebook: Texas Medicaid baseline v4; channel fax (baseline default)', items: [it('Clinic admin approval', 'Kavya R.', 'Waiting')], tl: [ev('2 Jan', 'Packet approved by Priya Shah', 'Case data'), ev('31 Dec', 'Plan signed by Jordan Lee, BCBA, LBA', 'Plan editor'), ev('30 Dec', 'Plan criteria check: 11 of 11 goals with baselines', 'Plan check'), ev('15 Dec', 'Denied: missing baselines, hours not justified, caregiver goals not measurable', 'Payer letter · document AI')] }),
      C({ child: 'Jade P.', code: 'BS-C-000474', payer: 'UnitedHealthcare / Optum', stage: 'Packet ready', next: 'Desk submitting in Provider Express portal', owner: 'Citrusbug desk', due: '7 Jan', days: '1 d', g: 'req', facts: 'DOB 05/05/2020 · commercial', rules: 'ALL v3; UHC commercial (found in source)', cov: 'Active · commercial · employer plan', covSrc: 'Availity eligibility (live), 2 Jan 2027', req: 'Assessment request (97151)', reqSrc: 'Channel: Provider Express portal under your delegation to Meera S.', items: [it('Portal confirmation number', 'Citrusbug desk', 'Waiting')], tl: [ev('3 Jan', 'You asked the desk to submit in the portal', 'Case data')] }),
      C({ child: 'Sofia G.', code: 'BS-C-000455', payer: 'Bayou Kids (demo)', stage: 'Submitted', next: 'UM-2026-119002: 13 days, past the clock; desk status call', owner: 'Citrusbug desk', due: 'Today', dueStyle: 'color:#B42318;font-weight:700', days: '13 d', g: 'req', facts: 'DOB 11/02/2019', cov: 'Active · STAR', covSrc: 'Availity eligibility (live), 1 Jan 2027', req: 'Treatment renewal, sent 22 Dec 2026', reqSrc: 'Clock: 7 calendar days (ALL-002), passed 29 Dec', items: [it('Payer decision', 'Payer', 'Overdue')], tl: [ev('30 Dec', 'Past the 7-day clock; payer status call escalated to the desk', 'Request clock')] }),
      C({ child: 'Leo B.', code: 'BS-C-000459', payer: 'Bayou Kids (demo)', stage: 'Submitted', next: 'UM-2026-119140: 11 days, past the clock; desk status call', owner: 'Citrusbug desk', due: 'Today', dueStyle: 'color:#B42318;font-weight:700', days: '11 d', g: 'req', facts: 'DOB 03/18/2021', cov: 'Active · STAR', covSrc: 'Availity eligibility (live), 1 Jan 2027', req: 'Initial treatment, sent 24 Dec 2026', reqSrc: 'Clock passed 31 Dec', items: [it('Payer decision', 'Payer', 'Overdue')], tl: [ev('1 Jan', 'Escalated to the desk for a status call', 'Request clock')] }),
      C({ child: 'Nora V.', code: 'BS-C-000434', payer: 'Superior HealthPlan', stage: 'More information requested', next: 'Caregiver training data for 2 goals', owner: 'Jordan Lee', due: '11 Jan', days: '3 d', g: 'req', facts: 'DOB 12/01/2019 · BCBA Jordan Lee', cov: 'Active · STAR', covSrc: 'Availity eligibility (live), 1 Jan 2027', req: 'Request to raise 97153 from 20 to 25 hours a week · more information requested 1 Jan', reqSrc: 'Letter read by document AI and confirmed by Priya. Current approval runs to 12 Feb', items: [it('Caregiver training data, goals 2 and 4', 'BCBA', 'Waiting')], tl: [ev('1 Jan', 'Request for more information: due 11 Jan', 'Payer letter · document AI')] }),
      C({ child: 'Ruby A.', code: 'BS-C-000468', payer: 'Texas Children’s Health Plan', stage: 'Decision received', next: 'Denied (clinical criteria); appeal waiting for your approval', owner: 'Kavya R.', due: '27 Jan', days: '7 d', g: 'req', facts: 'DOB 10/19/2018 · BCBA Jordan Lee', needsMe: true, approveWhat: 'appeal letter', approveWhy: 'Your sending rule: every appeal needs the clinic admin after the BCBA signs. The peer-to-peer window closed on 4 Jan without a slot, so the appeal goes in writing.', approveCta: 'Approve and send appeal', checks: [ck('Every denial reason answered in the letter (2 of 2)', 'Passed', 'Letter vs structured reasons'), ck('Signed by Jordan Lee, BCBA, LBA, 3 Jan', 'Passed', 'Plan editor'), ck('Deadline: appeal by 27 Jan 2027', 'Note', 'From the letter and TX rulebook')], doneText: 'Appeal sent by fax at 10:18 am. The plan’s appeal clock is tracked on the case, and the family gets a plain-language notice of their rights.', steps: ['Checking the appeal against the denial reasons from the letter...', 'Building the appeal packet with the plan and progress data...', 'Sending to the plan’s appeals fax through the fax API (sandbox)...'], cov: 'Active · STAR Kids', covSrc: 'Availity eligibility (live), 1 Jan 2027', req: 'Treatment request denied 28 Dec: hours not tied to goals; caregiver goals not measurable', reqSrc: 'Payer letter · document AI, confirmed by Priya', items: [it('Clinic admin approval of the appeal', 'Kavya R.', 'Waiting')], tl: [ev('3 Jan', 'Appeal letter signed by Jordan Lee', 'Plan editor'), ev('28 Dec', 'Denial received by fax', 'Fax API (live)')] }),
      C({ child: 'Aiden P.', code: 'BS-C-000492', payer: 'Community Health Choice', stage: 'Assessment in progress', next: 'Upload Vineland-3 scores', owner: 'Marcus Bell', due: '8 Jan', days: '5 d', g: 'clin', facts: 'DOB 03/02/2022 · BCBA Marcus Bell', cov: 'Active · STAR', covSrc: 'Availity eligibility (live), 20 Dec 2026', req: 'Assessment approved, 97151 32 units, to 19 Jan', reqSrc: 'Approval letter · document AI', items: [it('Vineland-3 score report', 'BCBA', 'Waiting')], tl: [ev('30 Dec', 'Assessment session 1 completed', 'Units import')] }),
      C({ child: 'Chloe N.', code: 'BS-C-000477', payer: 'BCBS of Texas, Medicaid', stage: 'Plan in review', next: '2 criteria checks open: crisis plan, caregiver goal', owner: 'Marcus Bell', due: '6 Jan', days: '4 d', g: 'clin', facts: 'DOB 07/07/2021 · BCBA Marcus Bell', cov: 'Active · STAR', covSrc: 'Availity eligibility (live), 1 Jan 2027', req: 'Initial treatment, BCBSTX template', reqSrc: 'Rulebook: BCBSTX Medicaid, verified', items: [it('Crisis plan for elopement', 'BCBA', 'Missing'), it('Measurable caregiver goal 2', 'BCBA', 'Missing')], tl: [ev('31 Dec', 'Plan drafted in the BCBSTX template', 'Plan drafter v1.3')] }),
      C({ child: 'Ethan C.', code: 'BS-C-000457', payer: 'Bayou Kids (demo) · STAR', stage: 'More information requested', next: 'Reply to UM-2026-118734 due today: graphs, caregiver data and hours reason ready', owner: 'Priya Shah', due: 'Today', dueStyle: 'color:#B42318;font-weight:700', days: '14 d', g: 'req', facts: 'DOB 04/12/2021 · Medicaid ID 900000001 · BCBA Jordan Lee · PCP Dr. Lisa Nguyen', cov: 'Active · STAR · re-checked for the renewal', covSrc: 'Availity eligibility (live), 17 Dec 2026', req: '90-day extension · 17 Jan to 16 Apr 2027 · 97153 1,040 units, 97155 104, 97156 52', reqSrc: 'Sent 18 Dec; payer asked for more on 21 Dec. No new physician signature for extensions (TX-003)', items: [it('Progress graph and table for each goal', 'BCBA', 'Done'), it('Caregiver training data, goal 6', 'BCBA', 'Done'), it('Reason for 15 to 20 hours a week', 'BCBA', 'Done'), it('Coordinator approval and fax with the reference number', 'Priya Shah', 'Waiting')], tl: [ev('30 Dec', 'Reply revised: progress graphs and hours reason added by Jordan Lee', 'Plan editor'), ev('21 Dec', 'Request for more information read from the letter: 3 items, due 4 Jan', 'Payer letter · document AI'), ev('18 Dec', 'Extension request sent by fax', 'Fax API (live)')] }),
      C({ child: 'Harper J.', code: 'BS-C-000488', payer: 'Superior HealthPlan', stage: 'Renewal due', next: 'Progress report drafted; Jordan to sign', owner: 'Jordan Lee', due: '7 Jan', days: '8 d', g: 'act', facts: 'DOB 08/25/2020 · BCBA Jordan Lee', cov: 'Active · STAR', covSrc: 'Availity eligibility (live), 28 Dec 2026', req: 'Renewal · current approval ends 27 Jan', reqSrc: 'Units on the last approval under review: letter read 52, coordinator says 520', items: [it('Progress report signature', 'BCBA', 'Waiting')], tl: [ev('4 Jan', 'Support access requested by Citrusbug to fix the letter reading', 'Support request')] }),
      C({ child: 'Owen R.', code: 'BS-C-000412', payer: 'Community Health Choice', stage: 'Active approval', next: 'Coverage inactive from 1 Jan; call the family', owner: 'Priya Shah', due: 'Today', dueStyle: 'color:#B42318;font-weight:700', days: '-', g: 'act', facts: 'DOB 02/02/2019', cov: 'Inactive from 1 Jan 2027', covSrc: 'Monthly re-check · Availity eligibility (live), 1 Jan 2027', req: 'Approval to 22 Jan; sessions on hold', reqSrc: 'Authorization ledger', items: [it('New coverage details', 'Parent', 'Missing')], tl: [ev('1 Jan', 'Monthly re-check: plan inactive', 'Availity (live)')] }),
      C({ child: 'Zara H.', code: 'BS-C-000398', payer: 'BCBS of Texas, Medicaid', stage: 'Active approval', next: 'New primary plan found; renewal goes to the employer plan', owner: 'Priya Shah', due: '8 Jan', days: '-', g: 'act', facts: 'DOB 06/16/2020', cov: 'Medicaid active; employer plan now primary', covSrc: 'Monthly re-check · Availity eligibility (live), 1 Jan 2027', req: 'Approval to 30 Jan', reqSrc: 'Authorization ledger', items: [it('Employer plan card', 'Parent', 'Missing')], tl: [ev('1 Jan', 'Other coverage found in the 271 response', 'Availity (live)')] })
    ];
    const groups = { all: ['All', 46], intake: ['Intake', 7], docs: ['Documents and doctors', 12], req: ['Requests and decisions', 10], clin: ['Assessment and plan', 6], act: ['Active and renewals', 11] };
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabs = Object.keys(groups).map((k) => ({ label: groups[k][0] + ' · ' + groups[k][1], on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const rows = cases.map((c, i) => ({ ...c, ss: stageStyle[c.stage], dueStyle: c.dueStyle || '', pick: () => this.setState({ sel: i, step: -1, flagged: false }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' })).filter((c) => this.state.tab === 'all' || c.g === this.state.tab);
    const sel = cases[this.state.sel];
    const steps = sel.steps || [];
    const approve = () => { const go = (k) => { this.setState({ step: k }); this.t = setTimeout(() => (k + 1 < steps.length ? go(k + 1) : this.setState({ step: 99 })), 800); }; go(0); };
    return { tabs, rows, shown: rows.length, total: groups[this.state.tab][1], sel, flag: () => this.setState({ flagged: true }), flagged: this.state.flagged, approve, idle: this.state.step === -1, working: this.state.step >= 0 && this.state.step < 99, stepLabel: steps[Math.min(Math.max(this.state.step, 0), Math.max(steps.length - 1, 0))] || '', done: this.state.step === 99 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"cases"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Cases"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Every child's case in your clinic, one row per child. Coordinators and BCBAs work cases in their own queues; here you watch, reassign and approve."}
                </p>
              </div>
              <button type={"button"} className={"btn"}>
                {"Export list (CSV)"}
              </button>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end")}>
              <label className={"fld"} style={css("flex: 1 1 260px")}>
                {"Search"}
                <input defaultValue={""} placeholder={"Child, case code or member ID"} />
              </label>
              <label className={"fld"} style={css("flex: 0 1 220px")}>
                {"Payer"}
                <select>
                  <option>
                    {"All payers"}
                  </option>
                  <option>
                    {"Bayou Kids Health Plan (demo)"}
                  </option>
                  <option>
                    {"Community Health Choice"}
                  </option>
                  <option>
                    {"Superior HealthPlan"}
                  </option>
                  <option>
                    {"Texas Children’s Health Plan"}
                  </option>
                  <option>
                    {"BCBS of Texas"}
                  </option>
                  <option>
                    {"UnitedHealthcare / Optum"}
                  </option>
                  <option>
                    {"Example Blue PPO (demo)"}
                  </option>
                  <option>
                    {"Aetna"}
                  </option>
                </select>
              </label>
              <label className={"fld"} style={css("flex: 0 1 200px")}>
                {"Owner"}
                <select>
                  <option>
                    {"Anyone"}
                  </option>
                  <option>
                    {"Priya Shah"}
                  </option>
                  <option>
                    {"Ana Torres"}
                  </option>
                  <option>
                    {"Jordan Lee"}
                  </option>
                  <option>
                    {"Marcus Bell"}
                  </option>
                  <option>
                    {"Kavya R."}
                  </option>
                  <option>
                    {"Citrusbug desk"}
                  </option>
                </select>
              </label>
            </div>
            <div role={"tablist"} aria-label={"Stage group"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"Child"}
                    </th>
                    <th>
                      {"Case"}
                    </th>
                    <th>
                      {"Payer"}
                    </th>
                    <th>
                      {"Stage"}
                    </th>
                    <th>
                      {"Next step"}
                    </th>
                    <th>
                      {"Owner"}
                    </th>
                    <th>
                      {"Due"}
                    </th>
                    <th>
                      {"In stage"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L2_c, i2) => (
                    <React.Fragment key={i2}>
                      <tr style={css(L2_c?.rowStyle)}>
                        <td>
                          <button type={"button"} onClick={L2_c?.pick} style={css("background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: #0B5FA5; cursor: pointer; text-decoration: underline")}>
                            {s(L2_c?.child)}
                          </button>
                        </td>
                        <td className={"mono"} style={css("font-size: 12px")}>
                          {s(L2_c?.code)}
                        </td>
                        <td>
                          {s(L2_c?.payer)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L2_c?.ss)}>
                            {s(L2_c?.stage)}
                          </span>
                        </td>
                        <td style={css("color: #334155")}>
                          {s(L2_c?.next)}
                        </td>
                        <td style={css("white-space: nowrap")}>
                          {s(L2_c?.owner)}
                        </td>
                        <td style={css(`white-space: nowrap; ${s(L2_c?.dueStyle)}`)}>
                          {s(L2_c?.due)}
                        </td>
                        <td>
                          {s(L2_c?.days)}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              <div className={"src"} style={css("padding: 10px 12px")}>
                {"Showing "}{s(v.shown)}{" of "}{s(v.total)}{" cases in this group (prototype sample). Source: case data, sorted by due date."}
              </div>
            </section>
            <section className={"card"} aria-labelledby={"pv"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 16px")}>
              <div style={css("display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"pv"} style={css("margin: 0; font-size: 20px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.sel?.child)}{" "}
                    <span className={"mono"} style={css("font-size: 14px; font-weight: 500; color: #475569")}>
                      {s(v.sel?.code)}
                    </span>
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.sel?.facts)}
                  </span>
                </div>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: flex-end")}>
                  <label className={"fld"}>
                    {"Owner"}
                    <select>
                      <option>
                        {s(v.sel?.owner)}
                      </option>
                      <option>
                        {"Priya Shah"}
                      </option>
                      <option>
                        {"Ana Torres"}
                      </option>
                      <option>
                        {"Jordan Lee"}
                      </option>
                      <option>
                        {"Marcus Bell"}
                      </option>
                    </select>
                  </label>
                  <button type={"button"} className={"btn"} onClick={v.flag}>
                    {"Flag a payer rule"}
                  </button>
                </div>
              </div>
              {truthy(v.flagged) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Sent to the Citrusbug rulebook team with the rules this case used ("}{s(v.sel?.rules)}{"). They see the rule trail, not the child's details, and reply on this case."}
                  </div>
                </>
              )}
              {truthy(v.sel?.needsMe) && (
                <>
                  <div style={css("padding: 14px; border-radius: 10px; border: 1px solid #F5C77E; background: #FFFBF2; display: flex; flex-direction: column; gap: 10px")}>
                    <h3 style={css("margin: 0; font-size: 15px")}>
                      {"Waiting for your approval: "}{s(v.sel?.approveWhat)}
                    </h3>
                    <span style={css("font-size: 13px; color: #334155")}>
                      {s(v.sel?.approveWhy)}
                    </span>
                    <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                      {(v.sel?.checks || []).map((L3_k, i3) => (
                        <React.Fragment key={i3}>
                          <div style={css("display: flex; gap: 8px; align-items: center; font-size: 13px")}>
                            <span className={"pill"} style={css(L3_k?.ss)}>
                              {s(L3_k?.state)}
                            </span>
                            <span>
                              {s(L3_k?.what)}
                            </span>
                            <span className={"src"}>
                              {s(L3_k?.src)}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    {truthy(v.idle) && (
                      <>
                        <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                          <button type={"button"} className={"btnp"} onClick={v.approve}>
                            {s(v.sel?.approveCta)}
                          </button>
                          <button type={"button"} className={"btn"}>
                            {"Open packet preview"}
                          </button>
                          <button type={"button"} className={"btn"}>
                            {"Send back with a note"}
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
                          {s(v.sel?.doneText)}
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 16px")}>
                <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                  <h3 style={css("margin: 0; font-size: 15px")}>
                    {"Coverage and request"}
                  </h3>
                  <div style={css("font-size: 13px; padding: 10px 12px; border: 1px solid #EEF2F6; border-radius: 8px; display: flex; flex-direction: column; gap: 4px")}>
                    <span style={css("font-weight: 600")}>
                      {s(v.sel?.cov)}
                    </span>
                    <span className={"src"}>
                      {s(v.sel?.covSrc)}
                    </span>
                  </div>
                  <div style={css("font-size: 13px; padding: 10px 12px; border: 1px solid #EEF2F6; border-radius: 8px; display: flex; flex-direction: column; gap: 4px")}>
                    <span style={css("font-weight: 600")}>
                      {s(v.sel?.req)}
                    </span>
                    <span className={"src"}>
                      {s(v.sel?.reqSrc)}
                    </span>
                  </div>
                  <h3 style={css("margin: 6px 0 0; font-size: 15px")}>
                    {"Open items"}
                  </h3>
                  {(v.sel?.items || []).map((L4_i, i4) => (
                    <React.Fragment key={i4}>
                      <div style={css("display: flex; gap: 10px; align-items: center; font-size: 13px; padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                        <span className={"pill"} style={css(L4_i?.ss)}>
                          {s(L4_i?.state)}
                        </span>
                        <span style={css("flex: 1")}>
                          {s(L4_i?.what)}
                        </span>
                        <span style={css("color: #334155; white-space: nowrap")}>
                          {s(L4_i?.who)}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                  <h3 style={css("margin: 0; font-size: 15px")}>
                    {"Latest on the timeline"}
                  </h3>
                  {(v.sel?.tl || []).map((L5_e, i5) => (
                    <React.Fragment key={i5}>
                      <div style={css("display: grid; grid-template-columns: 92px 1fr; gap: 10px; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #EEF2F6")}>
                        <span style={css("color: #475569")}>
                          {s(L5_e?.when)}
                        </span>
                        <span style={css("display: flex; flex-direction: column; gap: 2px")}>
                          <span>
                            {s(L5_e?.what)}
                          </span>
                          <span className={"src"}>
                            {s(L5_e?.src)}
                          </span>
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  <span className={"src"}>
                    {"The full case (documents, plan editor, packet, letters) opens in the coordinator and BCBA panels."}
                  </span>
                </div>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
