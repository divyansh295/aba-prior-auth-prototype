import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import BcbaNav from '../../components/BcbaNav.jsx';

// Plan drafter
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.chip{font-size:11px;font-weight:500;color:#075985;background:#E0F2FE;border-radius:4px;padding:1px 6px;white-space:nowrap}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:38px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp[disabled]{background:#94A3B8;border-color:#94A3B8;cursor:not-allowed}\n.mono{font-family:'IBM Plex Mono',monospace}\n.kv{display:grid;grid-template-columns:minmax(140px,220px) 1fr;gap:6px 12px;font-size:13px}\n.kv span:nth-child(odd){color:#475569}\ntextarea{width:100%;box-sizing:border-box;border:1px solid #CBD5E1;border-radius:8px;padding:10px;font:inherit;font-size:14px;line-height:1.5}";

export default class BcbaPlan extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 8, accepted: [], goalFixed: false, crisisFixed: false, crisisStep: 0, editing: false, redraft: false, sign: -1 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const st = this.state;
    const S = { 'Filled from records': 'background:#EEF2F6;color:#334155', 'Accepted': 'background:#DCFCE7;color:#166534', 'Edited by you': 'background:#DCFCE7;color:#166534', 'Drafted, review': 'background:#EDE9FE;color:#5B21B6', 'Needs you': 'background:#FEE2E2;color:#991B1B' };
    const P = (t, src, ai) => ({ t, src, style: ai ? 'padding:10px 12px;border-left:3px solid #A78BFA;background:#FAF8FF;border-radius:0 8px 8px 0' : 'padding:10px 12px;border-left:3px solid #CBD5E1;border-radius:0 8px 8px 0' });
    const K = (k, v) => ({ k, v });
    const secs = [
      { title: 'Request information', base: 'Filled from records', kind: 'kv', kv: [K('Request type', 'Initial ABA treatment'), K('Plan', 'Bayou Kids Health Plan (demo), Texas Medicaid STAR Kids'), K('Assessment approval', 'PA-2026-000701, 97151, 14 Dec 2026 to 13 Jan 2027'), K('Dates requested', '18 Jan to 18 Apr 2027 (13 weeks)'), K('Plan version', 'v1, drafted 2 Jan 2027')] },
      { title: 'Member', base: 'Filled from records', kind: 'kv', kv: [K('Name', 'Isla Grace Ramos'), K('Date of birth and age', '03/27/2022, 4 years 9 months'), K('Medicaid ID', '900000231'), K('Guardian', 'Hannah Ramos (mother), (713) 555-0158'), K('Language at home', 'English')] },
      { title: 'Providers', base: 'Filled from records', kind: 'kv', kv: [K('Group', 'Bright Steps ABA, NPI 1234567893, 100 Example Blvd, Houston, TX 77000'), K('Supervising and rendering LBA', 'Jordan Lee, BCBA, LBA, NPI 1987654328'), K('Technician', 'Camila R., RBT'), K('Referring physician', 'Lisa Nguyen, MD, Bayou Pediatrics, NPI 1555014707')] },
      { title: 'Diagnosis and evaluation', base: 'Filled from records', kind: 'kv', kv: [K('Diagnosis', 'F84.0 Autistic disorder'), K('Diagnostician', 'Helen Cho, PhD, licensed psychologist'), K('Comprehensive evaluation', '14 Oct 2026 (ADOS-2 Module 1, Vineland-3)'), K('DSM-5 severity', 'Level 2 social communication; Level 2 restricted and repetitive behavior')] },
      { title: 'Schedule and current services', base: 'Accepted', kind: 'text', paras: [P('Isla attends pre-K from 8:00 to 11:30 am on weekdays under an IEP signed 2 Dec 2026. She has speech therapy 1 hour a week on Tuesdays at 4 pm. ABA sessions are planned from 12:30 to 5:30 pm Monday to Friday, which fits 25 hours a week around school and speech.', ['Parent interview, 21 Dec', 'Intake section 5'], true)] },
      { title: 'Coordination of care', base: 'Drafted, review', kind: 'text', paras: [P('The PCP, Dr. Nguyen, will receive the signed plan and a summary of the assessment. The speech therapist and the BCBA will agree shared mand targets and a core vocabulary list within the first 30 days. The BCBA will join the next IEP meeting and share the transition routine with the teacher.', ['Intake section 4', 'Release of information, 9 Dec'], true)] },
      { title: 'Assessment summary', base: 'Accepted', kind: 'text', paras: [P('Vineland-3 Adaptive Behavior Composite 64 (low); Communication 61, Daily Living Skills 70, Socialization 60, Motor 82. VB-MAPP milestones 38 of 170 (Level 1 32 of 45, Level 2 6 of 60); barriers 31, highest for behavior problems, impaired mands and self-stimulation. The behavior assessment found head hitting maintained by automatic reinforcement and escape from demands, darting away maintained by access to preferred places, and transition crying maintained by escape and access to preferred items.', ['Vineland-3 report, p. 2', 'VB-MAPP forms', 'Behavior assessment, 29 Dec'], true)] },
      { title: 'Target behaviors', base: 'Edited by you', kind: 'text', paras: [P('Head hitting: any contact of Isla’s hand or an object with her head, with force. Measured as a count per session and per day by the caregiver log.', ['Behavior assessment'], false), P('Darting away: moving more than 3 feet from the adult in a community setting without permission. Count per week.', ['Behavior assessment'], false), P('Transition crying: crying or dropping to the floor for 10 seconds or more within 2 minutes of a transition instruction. Count and duration per day.', ['Behavior assessment'], false)] },
      { title: 'Goals', base: 'Needs you', kind: 'goals' },
      { title: 'Baseline data', base: 'Drafted, review', kind: 'text', paras: [P('Baselines were taken during the assessment on 21, 22, 28 and 29 Dec 2026 across home and clinic, with at least 2 sessions per goal. Head hitting averaged 9 a day at home and 4 a day in clinic. Mands averaged 2 per hour. A data table for each goal is attached.', ['Session data sheets', 'Behavior assessment'], true)] },
      { title: 'Caregiver training', base: 'Edited by you', kind: 'text', paras: [P('One hour a week with Hannah, at home. First, the first-then card and timer for transitions (goal 8); then blocking and redirecting head hitting within 3 seconds (goal 9). Each step is measured with a fidelity checklist; target 90% and 80% of steps in 3 sessions in a row.', ['Parent interview', 'Goal library: caregiver goals'], false)] },
      { title: 'Generalization and maintenance', base: 'Accepted', kind: 'text', paras: [P('Targets are practised at home, in clinic, at the grocery store and with both parents. Mastered skills are checked every 2 weeks for 8 weeks. The teacher uses the same transition card at school.', ['Goal library: generalization'], true)] },
      { title: 'Crisis plan', base: 'Needs you', kind: 'crisis', paras: [P('Darting away: in parking lots and stores Isla holds an adult’s hand or the cart. If she runs, the adult follows without chasing towards traffic, calls her name once and blocks the way to the street. Any darting into a street is reported to the BCBA the same day and the plan is reviewed within 48 hours. Emergency: call 911. Clinic on-call line: (713) 555-0111.', ['Behavior assessment', 'Goal library: crisis steps'], false)] },
      { title: 'Services requested and hours', base: 'Edited by you', kind: 'services', paras: [P('Why 25 hours of 97153: Isla’s Vineland-3 composite is 64 and her VB-MAPP barriers are 31, with two safety behaviors. The hours follow the goals: about 9 hours on communication, 7 on safety and behavior, 4 on toileting and daily living, and 5 on play and social skills. Her afternoons are free after pre-K, so 25 hours fits her week. 97173 and 97180 are not requested: the rulebook shows this plan has not added them yet.', ['Assessment summary', 'Schedule', 'Rulebook: fee schedule'], false)] },
      { title: 'Transition and discharge criteria', base: 'Drafted, review', kind: 'text', paras: [P('Reduce hours when goals 1 and 2 are met and goals 4 and 7 reach 75% of target. Move to focused ABA (10 hours or fewer) when the Vineland-3 composite reaches 72 or more at re-assessment. Discharge when the family runs the routines on their own and no safety behaviors occur for 3 months.', ['Goal library: discharge'], true)] },
      { title: 'Signatures and AI disclosure', base: 'Filled from records', kind: 'kv', kv: [K('Behavior analyst', st.sign === 99 ? 'Jordan Lee, BCBA, LBA, signed 4 Jan 2027' : 'Waiting for your signature'), K('Parent or guardian', 'Hannah Ramos, signs in her secure link after you'), K('AI disclosure', 'Sections 5 to 7, 9, 10, 12, 13 and 15 were drafted with AI assistance from the assessment and reviewed and edited by the behavior analyst. The family was told at intake that AI helps with documentation.')] }
    ];
    if (st.crisisFixed) secs[12].paras = secs[12].paras.concat([P('Head hitting: if Isla hits her head more than 3 times in a minute, or a hit leaves a mark, the adult places a hand or cushion between her head and the surface, moves hard objects away and offers the calm-down box. Demands stop for 2 minutes. Record it and tell the BCBA the same day. Any injury needing first aid: tell the parent at once and the BCBA within the hour.', ['Behavior assessment', 'Goal library: crisis steps'], true)]);
    const statusOf = (i) => {
      if (i === 8) return st.goalFixed ? 'Edited by you' : 'Needs you';
      if (i === 12) return st.crisisFixed ? (st.accepted.indexOf(12) >= 0 ? 'Accepted' : 'Drafted, review') : 'Needs you';
      if (secs[i].base === 'Drafted, review' && st.accepted.indexOf(i) >= 0) return 'Accepted';
      return secs[i].base;
    };
    const done = (x) => x === 'Accepted' || x === 'Edited by you' || x === 'Filled from records';
    const statuses = secs.map((x, i) => statusOf(i));
    const nav = secs.map((x, i) => ({ num: i + 1, title: x.title, status: statuses[i], ss: S[statuses[i]], cur: st.sel === i ? 'true' : 'false', pick: () => this.setState({ sel: i, editing: false }), style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;text-align:left;padding:8px 10px;border-radius:8px;font:inherit;cursor:pointer;color:#0F172A;' + (st.sel === i ? 'border:1px solid #0B5FA5;background:#F0F6FD' : 'border:1px solid transparent;background:#FFFFFF') }));
    const cur = secs[st.sel];
    const status = statuses[st.sel];
    const s = { ...cur, num: st.sel + 1, status, ss: S[status], isAi: status === 'Drafted, review', isKv: cur.kind === 'kv', isText: cur.kind === 'text', isGoals: cur.kind === 'goals', isServices: cur.kind === 'services', isCrisis: cur.kind === 'crisis', paras: cur.paras || [], kv: cur.kv || [], canAccept: status === 'Drafted, review', canRedraft: cur.kind === 'text' || cur.kind === 'crisis' };
    if (s.isCrisis) s.isText = false;
    const G = (n, g, b, t, m) => ({ n, g, b, t, m, rs: '', bs: '' });
    const goals = [G(1, 'Head hitting', '9 a day at home', '1 or fewer a day for 4 weeks', 'Count, caregiver log and sessions'), G(2, 'Darting away in the community', '3 a week', '0 for 4 weeks in a row', 'Count per week'), G(3, 'Transition crying', '5 a day, 6 minutes each', '1 or fewer a day, under 1 minute', 'Count and duration'), G(4, 'Asks for items with words or signs', '2 per hour', '20 per hour with 2 adults', 'Rate per hour'), G(5, 'Repeats 1-syllable words', '10% of trials', '80% of trials', 'Trials'), G(6, 'Plays next to a peer', '1 minute', '8 minutes', 'Duration'), G(7, 'Asks to use the toilet', st.goalFixed ? '0 of 12 opportunities (probe 29 Dec)' : 'Missing', '70% of opportunities', 'Opportunities'), G(8, 'Caregiver uses the first-then card and timer', '15% of steps', '90% of steps in 3 sessions in a row', 'Fidelity checklist'), G(9, 'Caregiver blocks and redirects head hitting within 3 seconds', '25% of opportunities', '80% in 3 sessions in a row', 'Fidelity checklist')];
    if (!st.goalFixed) { goals[6].rs = 'background:#FEF3F2'; goals[6].bs = 'color:#B42318;font-weight:700'; }
    const C = (pass, t, sec) => ({ s: pass ? 'Pass' : 'Fix', t, fail: !pass, sec, ss: pass ? 'background:#DCFCE7;color:#166534' : 'background:#FEE2E2;color:#991B1B', go: () => this.setState({ sel: sec - 1, editing: false }) });
    const checks = [
      C(st.goalFixed, st.goalFixed ? 'Every goal has a baseline and a target (9 of 9).' : 'Every goal has a baseline and a target: goal 7 has no baseline (8 of 9).', 9),
      C(true, 'Hours are tied to the goals, the severity and the child’s schedule.', 14),
      C(true, 'Caregiver goals are measurable, with a fidelity checklist and a target.', 11),
      C(st.crisisFixed, st.crisisFixed ? 'A crisis plan exists for each safety behavior (2 of 2).' : 'A crisis plan exists for each safety behavior: head hitting has none (1 of 2).', 13),
      C(true, 'Discharge criteria are present.', 15),
      C(true, 'Coordination of care is planned within 90 days.', 6),
      C(true, 'Diagnostic evaluation is under 3 years old (14 Oct 2026).', 4),
      C(true, 'Codes are valid for 2027 dates of service.', 14),
      C(true, 'Units match the dates: 13 weeks.', 14),
      C(true, 'Every section the template asks for is present (16 of 16).', 16),
      C(true, 'The AI disclosure line is present.', 16)
    ];
    const passCount = checks.filter((c) => !c.fail).length;
    const reviewed = statuses.filter(done).length;
    const ready = passCount === 11 && reviewed === 16;
    const fixCrisis = () => { this.setState({ crisisStep: 1 }); this.t = setTimeout(() => this.setState({ crisisStep: 0, crisisFixed: true }), 1300); };
    const accept = () => this.setState({ accepted: st.accepted.concat([st.sel]) });
    const redraft = () => { this.setState({ redraft: true }); this.t = setTimeout(() => this.setState({ redraft: false }), 1300); };
    const SS = ['Re-running the criteria check against Texas Medicaid baseline v4...', 'Adding your signature, licence number and the AI disclosure...', 'Sending the plan to Hannah R.’s secure link for her signature...'];
    const sign = () => { if (!ready) return; const go = (k) => { this.setState({ sign: k }); this.t = setTimeout(() => (k + 1 < SS.length ? go(k + 1) : this.setState({ sign: 99 })), 850); }; go(0); };
    return { nav, s, goals, checks, passCount, reviewed, goalBroken: !st.goalFixed, fixGoal: () => this.setState({ goalFixed: true }), crisisBroken: !st.crisisFixed, fixCrisis, crisisLabel: st.crisisStep === 1 ? 'Drafting from the behavior assessment...' : 'Draft crisis steps for head hitting', accept, redraft, redrafting: st.redraft, showActions: status !== 'Filled from records' && status !== 'Needs you', editing: st.editing, notEditing: !st.editing, toggleEdit: () => (st.editing ? this.setState({ editing: false, accepted: st.accepted.concat([st.sel]) }) : this.setState({ editing: true })), editLabel: st.editing ? 'Done editing' : 'Edit', editText: (cur.paras || []).map((p) => p.t).join('\n\n'),
      sign, signIdle: st.sign === -1, signing: st.sign >= 0 && st.sign < 99, signStep: SS[Math.max(0, Math.min(st.sign, SS.length - 1))], signed: st.sign === 99, signDisabled: !ready, signNote: ready ? 'All 11 checks pass and every section is reviewed. Signing sends nothing to the payer: the plan goes to the parent, then into Priya’s packet.' : 'Signing opens when all 11 checks pass and all 16 sections are reviewed (' + reviewed + ' of 16 now). Accept or edit each purple section and fix the red ones.' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BcbaNav active={"plan"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Isla R. · initial treatment plan"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Case "}
                  <span className={"mono"}>
                    {"BS-C-000481"}
                  </span>
                  {" · Bayou Kids Health Plan (demo) STAR Kids · template: Texas Medicaid initial treatment plan (rulebook, demo rules for this payer) · draft v1 by plan drafter v1.3 on 2 Jan, edited by you on 3 Jan"}
                </p>
              </div>
              <span className={"pill"} style={css("background: #EDE9FE; color: #5B21B6")}>
                {s(v.reviewed)}{" of 16 sections reviewed"}
              </span>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
              <nav aria-label={"Plan sections"} className={"card"} style={css("flex: 1 1 250px; max-width: 300px; padding: 8px; display: flex; flex-direction: column; gap: 2px")}>
                {(v.nav || []).map((L1_n, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} onClick={L1_n?.pick} aria-current={L1_n?.cur} style={css(L1_n?.style)}>
                      <span style={css("font-size: 13px; font-weight: 600")}>
                        {s(L1_n?.num)}{". "}{s(L1_n?.title)}
                      </span>
                      <span className={"pill"} style={css(L1_n?.ss)}>
                        {s(L1_n?.status)}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </nav>
              <div style={css("flex: 999 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 16px")}>
                <section className={"card"} aria-labelledby={"sec"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center")}>
                    <h2 id={"sec"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                      {s(v.s?.num)}{". "}{s(v.s?.title)}
                    </h2>
                    <span className={"pill"} style={css(v.s?.ss)}>
                      {s(v.s?.status)}
                    </span>
                  </div>
                  {truthy(v.s?.isAi) && (
                    <>
                      <div style={css("padding: 8px 10px; border-radius: 8px; background: #F5F3FF; color: #5B21B6; font-size: 12px; font-weight: 600")}>
                        {"Drafted with AI from the sources shown. Review it, then accept or edit."}
                      </div>
                    </>
                  )}
                  {truthy(v.s?.isKv) && (
                    <>
                      <div className={"kv"}>
                        {(v.s?.kv || []).map((L2_k, i2) => (
                          <React.Fragment key={i2}>
                            <span>
                              {s(L2_k?.k)}
                            </span>
                            <span>
                              {s(L2_k?.v)}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </>
                  )}
                  {truthy(v.s?.isText) && (
                    <>
                      {truthy(v.notEditing) && (
                        <>
                          <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                            {(v.s?.paras || []).map((L3_p, i3) => (
                              <React.Fragment key={i3}>
                                <div style={css(L3_p?.style)}>
                                  <p style={css("margin: 0; font-size: 14px; line-height: 1.6")}>
                                    {s(L3_p?.t)}
                                  </p>
                                  <div style={css("display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px")}>
                                    {(L3_p?.src || []).map((L4_c, i4) => (
                                      <React.Fragment key={i4}>
                                        <span className={"chip"}>
                                          {s(L4_c)}
                                        </span>
                                      </React.Fragment>
                                    ))}
                                  </div>
                                </div>
                              </React.Fragment>
                            ))}
                          </div>
                        </>
                      )}
                      {truthy(v.editing) && (
                        <>
                          <textarea rows={"8"} aria-label={"Edit section text"} defaultValue={`${s(v.editText)}`} key={`${s(v.editText)}`} />
                        </>
                      )}
                    </>
                  )}
                  {truthy(v.s?.isGoals) && (
                    <>
                      <div style={css("overflow-x: auto")}>
                        <table className={"tb"}>
                          <thead>
                            <tr>
                              <th>
                                {"#"}
                              </th>
                              <th>
                                {"Goal"}
                              </th>
                              <th>
                                {"Baseline"}
                              </th>
                              <th>
                                {"Target by 18 Apr"}
                              </th>
                              <th>
                                {"Measured by"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(v.goals || []).map((L5_g, i5) => (
                              <React.Fragment key={i5}>
                                <tr style={css(L5_g?.rs)}>
                                  <td>
                                    {s(L5_g?.n)}
                                  </td>
                                  <td style={css("font-weight: 600")}>
                                    {s(L5_g?.g)}
                                  </td>
                                  <td style={css(L5_g?.bs)}>
                                    {s(L5_g?.b)}
                                  </td>
                                  <td>
                                    {s(L5_g?.t)}
                                  </td>
                                  <td style={css("color: #334155")}>
                                    {s(L5_g?.m)}
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Mastery for skill goals: target met in 3 sessions in a row with 2 different adults, then checked again after 2 weeks."}
                      </span>
                      {truthy(v.goalBroken) && (
                        <>
                          <div style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #991B1B; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                            <span style={css("flex: 1 1 260px")}>
                              {"Goal 7 has no baseline. Camila R. logged a toileting probe on 29 Dec (0 requests in 12 opportunities) that was never entered."}
                            </span>
                            <button type={"button"} className={"btn"} onClick={v.fixGoal}>
                              {"Use the 29 Dec probe as baseline"}
                            </button>
                          </div>
                        </>
                      )}
                    </>
                  )}
                  {truthy(v.s?.isServices) && (
                    <>
                      <div style={css("overflow-x: auto")}>
                        <table className={"tb"}>
                          <thead>
                            <tr>
                              <th>
                                {"Code (2027)"}
                              </th>
                              <th>
                                {"Service"}
                              </th>
                              <th>
                                {"Provider"}
                              </th>
                              <th>
                                {"Hours a week"}
                              </th>
                              <th>
                                {"Units, 13 weeks"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className={"mono"}>
                                {"97153"}
                              </td>
                              <td>
                                {"Treatment by protocol, technician"}
                              </td>
                              <td>
                                {"Camila R., RBT"}
                              </td>
                              <td>
                                {"25"}
                              </td>
                              <td>
                                {"1,300"}
                              </td>
                            </tr>
                            <tr>
                              <td className={"mono"}>
                                {"97155"}
                              </td>
                              <td>
                                {"Direction of technician and analysis"}
                              </td>
                              <td>
                                {"Jordan Lee"}
                              </td>
                              <td>
                                {"2"}
                              </td>
                              <td>
                                {"104"}
                              </td>
                            </tr>
                            <tr>
                              <td className={"mono"}>
                                {"97156"}
                              </td>
                              <td>
                                {"Family guidance with analysis"}
                              </td>
                              <td>
                                {"Jordan Lee"}
                              </td>
                              <td>
                                {"1"}
                              </td>
                              <td>
                                {"52"}
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={"3"} style={css("font-weight: 700")}>
                                {"Total"}
                              </td>
                              <td style={css("font-weight: 700")}>
                                {"28"}
                              </td>
                              <td style={css("font-weight: 700")}>
                                {"1,456"}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      {(v.s?.paras || []).map((L6_p, i6) => (
                        <React.Fragment key={i6}>
                          <div style={css(L6_p?.style)}>
                            <p style={css("margin: 0; font-size: 14px; line-height: 1.6")}>
                              {s(L6_p?.t)}
                            </p>
                            <div style={css("display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px")}>
                              {(L6_p?.src || []).map((L7_c, i7) => (
                                <React.Fragment key={i7}>
                                  <span className={"chip"}>
                                    {s(L7_c)}
                                  </span>
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </>
                  )}
                  {truthy(v.s?.isCrisis) && (
                    <>
                      {truthy(v.crisisBroken) && (
                        <>
                          <div style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #991B1B; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                            <span style={css("flex: 1 1 260px")}>
                              {"Head hitting is a safety behavior (behavior assessment, 29 Dec) but has no crisis steps yet."}
                            </span>
                            <button type={"button"} className={"btn"} onClick={v.fixCrisis}>
                              {s(v.crisisLabel)}
                            </button>
                          </div>
                        </>
                      )}
                    </>
                  )}
                  {truthy(v.showActions) && (
                    <>
                      <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                        {truthy(v.s?.canAccept) && (
                          <>
                            <button type={"button"} className={"btnp"} onClick={v.accept}>
                              {"Accept section"}
                            </button>
                          </>
                        )}
                        {truthy(v.s?.isText) && (
                          <>
                            <button type={"button"} className={"btn"} onClick={v.toggleEdit}>
                              {s(v.editLabel)}
                            </button>
                          </>
                        )}
                        {truthy(v.s?.canRedraft) && (
                          <>
                            <button type={"button"} className={"btn"} onClick={v.redraft}>
                              {"Redraft"}
                            </button>
                          </>
                        )}
                      </div>
                    </>
                  )}
                  {truthy(v.redrafting) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {"Redrafting with plan drafter v1.3 from the assessment, the behavior assessment and the payer's template..."}
                      </div>
                    </>
                  )}
                </section>
                <section className={"card"} aria-labelledby={"cc"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: baseline")}>
                    <h2 id={"cc"} style={css("margin: 0; font-size: 17px")}>
                      {"Payer criteria check · "}{s(v.passCount)}{" of 11 pass"}
                    </h2>
                    <span className={"src"}>
                      {"Texas Medicaid baseline v4 (demo rules for this payer), plus the platform checks"}
                    </span>
                  </div>
                  {(v.checks || []).map((L8_c, i8) => (
                    <React.Fragment key={i8}>
                      <div style={css("display: flex; gap: 10px; align-items: center; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #EEF2F6; flex-wrap: wrap")}>
                        <span className={"pill"} style={css(L8_c?.ss)}>
                          {s(L8_c?.s)}
                        </span>
                        <span style={css("flex: 1 1 260px")}>
                          {s(L8_c?.t)}
                        </span>
                        {truthy(L8_c?.fail) && (
                          <>
                            <button type={"button"} className={"btn"} style={css("height: 30px; font-size: 12px")} onClick={L8_c?.go}>
                              {"Go to section "}{s(L8_c?.sec)}
                            </button>
                          </>
                        )}
                      </div>
                    </React.Fragment>
                  ))}
                </section>
                <section className={"card"} aria-labelledby={"sg"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                  <h2 id={"sg"} style={css("margin: 0; font-size: 17px")}>
                    {"Sign the plan"}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.signNote)}
                  </span>
                  {truthy(v.signIdle) && (
                    <>
                      <div>
                        <button type={"button"} className={"btnp"} onClick={v.sign} disabled={v.signDisabled}>
                          {"Sign as Jordan Lee, BCBA, LBA"}
                        </button>
                      </div>
                    </>
                  )}
                  {truthy(v.signing) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {s(v.signStep)}
                      </div>
                    </>
                  )}
                  {truthy(v.signed) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Signed at 10:52 am. Hannah R. gets the plan in her secure link to sign. Priya gets the packet task: the physician form goes to Dr. Nguyen next. At 25 hours a week, the clinic's 30-hour approval rule doesn't apply."}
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
