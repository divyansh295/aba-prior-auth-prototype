import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import BcbaNav from '../../components/BcbaNav.jsx';

// My caseload
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.bar{display:block;height:6px;border-radius:999px;background:#EEF2F6;overflow:hidden;width:90px}";

export default class BcbaCaseload extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', sel: 4 }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B', purple = 'background:#EDE9FE;color:#5B21B6';
    const stS = { 'Active approval': ok, 'Renewal due': warn, 'More information requested': bad, 'Plan in review': purple, 'Packet ready': info, 'Submitted': info, 'Decision received': bad, 'New referral': neutral, 'Waiting on physician': warn };
    const G = (g, b, l, t, tr) => ({ g, b, l, t, tr, ts: tr === 'Met' ? ok : tr === 'Progressing' ? info : tr === 'Slower than planned' ? warn : tr === 'No data' ? bad : neutral });
    const C = (n, code, payer, stage, appr, hrs, del, goals, rbt, next, tags, extra) => {
      const pct = typeof del === 'number' ? del : null;
      return { n, code, payer, stage, appr, hrs, del: pct === null ? '-' : pct + '%', goals, rbt, next, tags, ss: stS[stage] || neutral, dStyle: pct !== null && pct > 103 ? 'color:#B42318;font-weight:700' : '', bs: 'display:block;height:6px;border-radius:999px;width:' + Math.min(pct || 0, 100) + '%;background:' + (pct > 103 ? '#D9480F' : '#2F7BD9'), nextStyle: tags.indexOf('needs') >= 0 ? 'font-weight:600' : 'color:#475569', facts: '', why: '', href: 'BcbaHome.dc.html', cta: 'Back to my work', hasGoals: false, goalList: [], ...extra };
    };
    const kids = [
      C('Ethan C.', 'BS-C-000457', 'Bayou Kids (demo)', 'More information requested', 'PA-2026-000612 · to 16 Jan', '15', 110, '0 of 7 (5 progressing)', 'Alyssa M.', 'Reply goes today (Priya)', ['renew'], { facts: 'DOB 04/12/2021 · STAR · extension asks for 20 hours from 17 Jan', why: 'Your 3 items for the plan’s request are done.', href: 'BcbaProgress.dc.html', cta: 'Open progress data', hasGoals: true, goalList: [G('1. Stays within 3 feet in parking lots and stores', '4 elopements a week', '1 a week', '0 for 4 weeks', 'Progressing'), G('3. Asks for items with words', '5 per hour', '14 per hour', '30 per hour', 'Slower than planned'), G('5. Asks to use the toilet', '20%', '45%', '80%', 'Slower than planned'), G('6. Caregiver runs the transition routine', 'Not taught', '70% of steps', '90% of steps', 'Progressing')] }),
      C('Noah W.', 'BS-C-000462', 'Bayou Kids (demo)', 'Packet ready', 'New request, with Kavya', '30 asked', null, '11 goals planned', 'Brandon O.', 'Nothing now', ['new']),
      C('Isla R.', 'BS-C-000481', 'Bayou Kids (demo)', 'Plan in review', 'PA-2026-000701 · assessment to 13 Jan', '25 planned', null, '9 drafted', 'Camila R.', 'Finish the plan (2 checks)', ['needs', 'new'], { facts: 'DOB 03/27/2022 · STAR Kids · assessment done 21 to 29 Dec', why: 'The draft is in the plan drafter; 9 of 11 checks pass.', href: 'BcbaPlan.dc.html', cta: 'Open plan drafter' }),
      C('Benjamin K.', 'BS-C-000495', 'Bayou Kids (demo)', 'Packet ready', 'New request', '25 asked', null, '10 goals planned', 'Devon S.', 'Nothing now', ['new']),
      C('Harper J.', 'BS-C-000488', 'Superior HealthPlan', 'Renewal due', 'SHP-2026-55821 · to 27 Jan', '25', 112, '2 of 6', 'Alyssa M., Brandon O.', 'Sign the progress report', ['needs', 'renew'], { facts: 'DOB 08/25/2020 · STAR · 520 more units approved 2 Jan (Priya confirming)', why: 'The report is drafted from session data to 31 Dec. Sessions ran above plan in December, which is why units ran short.', href: 'BcbaProgress.dc.html', cta: 'Review the progress report', hasGoals: true, goalList: [G('1. Follows 2-step instructions at home', '30%', '85%', '80%', 'Met'), G('2. Waits for a turn up to 2 minutes', '20 s', '95 s', '120 s', 'Progressing'), G('3. Uses a 3-word request', '2 per hour', '11 per hour', '15 per hour', 'Progressing'), G('4. Hits peers', '5 a day', '1 a day', '0 for 4 weeks', 'Progressing'), G('5. Dresses with one prompt', '25%', '80%', '80%', 'Met'), G('6. Caregiver uses first-then card', '10% of steps', '65%', '90%', 'Progressing')] }),
      C('Elijah W.', 'BS-C-000452', 'UnitedHealthcare / Optum', 'Renewal due', 'A26-118842 · to 1 Feb', '30', 105, '3 of 8', 'Camila R.', 'Import goal data', ['needs', 'renew'], { facts: 'DOB 11/09/2019 · employer plan · portal renewal through the desk', why: 'Goal data stops at 15 Dec in the platform; import the rest from CentralReach.', href: 'BcbaProgress.dc.html', cta: 'Open progress reports' }),
      C('Nora V.', 'BS-C-000434', 'Superior HealthPlan', 'More information requested', 'SHP-2026-56102 · to 12 Feb', '20', 99, '1 of 6', 'Devon S.', 'Caregiver data, goals 2 and 4', ['needs', 'renew'], { facts: 'DOB 12/01/2019 · STAR · asked for 25 hours a week', why: 'Superior wants caregiver training data before deciding the hours increase.', href: 'BcbaPayer.dc.html', cta: 'Open the request' }),
      C('Lucas D.', 'BS-C-000431', 'Bayou Kids (demo)', 'Active approval', 'PA-2026-000655 · to 8 Feb', '20', 100, '2 of 7', 'Tyler K.', 'Progress report from 9 Jan', ['needs', 'renew']),
      C('Sophie T.', 'BS-C-000439', 'UnitedHealthcare / Optum', 'Active approval', 'A26-121907 · to 28 Feb', '25', 99, '4 of 9', 'Alyssa M.', 'Fix 2 weeks of missing data', ['needs', 'renew'], { facts: 'DOB 01/15/2021 · employer plan · renewal starts 29 Jan', why: 'Goals 3, 7 and 8 have no session entries since 18 Dec, though sessions were billed.', href: 'BcbaProgress.dc.html', cta: 'Open progress reports', hasGoals: true, goalList: [G('3. Names feelings in pictures', '1 of 10', '6 of 10 (18 Dec)', '8 of 10', 'No data'), G('7. Joins a group game for 5 minutes', '1 minute', '3 minutes (18 Dec)', '5 minutes', 'No data'), G('8. Brushes teeth with a picture schedule', '20%', '60% (18 Dec)', '80%', 'No data')] }),
      C('Ruby A.', 'BS-C-000468', 'Texas Children’s Health Plan', 'Decision received', 'Denied 28 Dec', '25 asked', null, '8 goals planned', '-', 'Appeal with Kavya', ['new']),
      C('Theo M.', 'BS-C-000437', 'Bayou Kids (demo)', 'Active approval', 'Partial · to 21 Mar', '20 of 25', 97, '1 of 6', 'Tyler K.', '-', []),
      C('Max L.', 'BS-C-000444', 'Bayou Kids (demo)', 'Active approval', 'PA-2027-000018 · 11 Jan to 10 Apr', '20', 98, '3 of 7', 'Devon S.', 'Confirm the schedule', ['needs']),
      C('Emma S.', 'BS-C-000503', 'Bayou Kids (demo)', 'New referral', 'Assessment request to send', '-', null, '-', '-', 'Sign the request', ['needs', 'new']),
      C('Jade P.', 'BS-C-000474', 'UnitedHealthcare / Optum', 'Packet ready', 'Assessment, desk submitting', '-', null, '-', '-', 'Assessment once approved', ['new']),
      C('Kai N.', 'BS-C-000498', 'BCBS of Texas, commercial', 'Submitted', 'Assessment, sent 1 Jan', '-', null, '-', '-', 'Assessment once approved', ['new']),
      C('Sofia G.', 'BS-C-000455', 'Bayou Kids (demo)', 'Submitted', 'Renewal decision late', '20', 96, '2 of 6', 'Brandon O.', 'Waiting on the plan', ['renew']),
      C('Leo B.', 'BS-C-000459', 'Bayou Kids (demo)', 'Submitted', 'Initial request, decision late', '20 asked', null, '7 goals planned', '-', 'Waiting on the plan', ['new']),
      C('Aria K.', 'BS-C-000483', 'Texas Children’s Health Plan', 'Waiting on physician', 'Initial request', '20 asked', null, '8 goals planned', '-', 'Nothing now', ['new']),
      C('Mason T.', 'BS-C-000479', 'Superior HealthPlan', 'Waiting on physician', 'Initial request', '20 asked', null, '7 goals planned', '-', 'Nothing now', ['new']),
      C('Ella F.', 'BS-C-000490', 'Bayou Kids (demo)', 'Waiting on physician', 'Initial request', '15 asked', null, '6 goals planned', '-', 'Nothing now', ['new']),
      C('Liam O.', 'BS-C-000471', 'Example Blue PPO (demo)', 'Waiting on physician', 'Assessment request', '-', null, '-', '-', 'Assessment once approved', ['new'])
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const T = [['all', 'All'], ['needs', 'Needs you'], ['renew', 'Renewal in 60 days'], ['new', 'New or waiting for approval']];
    const match = (k, t) => t === 'all' || k.tags.indexOf(t) >= 0;
    const tabs = T.map(([t, l]) => ({ label: l + ' · ' + kids.filter((k) => match(k, t)).length, on: this.state.tab === t ? 'true' : 'false', pick: () => this.setState({ tab: t }), style: pill(this.state.tab === t) }));
    const rows = kids.map((k, i) => ({ ...k, pick: () => this.setState({ sel: i }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' })).filter((k) => match(k, this.state.tab));
    const s0 = kids[this.state.sel];
    const s = { ...s0, facts: s0.facts || s0.payer + ' · ' + s0.appr, why: s0.why || '' };
    return { tabs, rows, s };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BcbaNav active={"caseload"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"My caseload"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"The 21 children you are the BCBA for. You see only your assigned children; coordinators handle payers, faxes and families."}
              </p>
            </header>
            <div role={"tablist"} aria-label={"Filter"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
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
                      {"Payer"}
                    </th>
                    <th>
                      {"Stage"}
                    </th>
                    <th>
                      {"Approval"}
                    </th>
                    <th>
                      {"97153 hours a week"}
                    </th>
                    <th>
                      {"Delivered, last 4 weeks"}
                    </th>
                    <th>
                      {"Goals met"}
                    </th>
                    <th>
                      {"RBT"}
                    </th>
                    <th>
                      {"Next for you"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L2_c, i2) => (
                    <React.Fragment key={i2}>
                      <tr style={css(L2_c?.rowStyle)}>
                        <td>
                          <button type={"button"} onClick={L2_c?.pick} style={css("background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: #0B5FA5; cursor: pointer; text-decoration: underline")}>
                            {s(L2_c?.n)}
                          </button>
                          <div className={"mono"} style={css("font-size: 11px; color: #475569")}>
                            {s(L2_c?.code)}
                          </div>
                        </td>
                        <td>
                          {s(L2_c?.payer)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L2_c?.ss)}>
                            {s(L2_c?.stage)}
                          </span>
                        </td>
                        <td style={css("white-space: nowrap")}>
                          {s(L2_c?.appr)}
                        </td>
                        <td>
                          {s(L2_c?.hrs)}
                        </td>
                        <td>
                          <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                            <span style={css(L2_c?.dStyle)}>
                              {s(L2_c?.del)}
                            </span>
                            <span className={"bar"}>
                              <span style={css(L2_c?.bs)}></span>
                            </span>
                          </div>
                        </td>
                        <td>
                          {s(L2_c?.goals)}
                        </td>
                        <td>
                          {s(L2_c?.rbt)}
                        </td>
                        <td style={css(L2_c?.nextStyle)}>
                          {s(L2_c?.next)}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              <div className={"src"} style={css("padding: 10px 12px")}>
                {"Delivered hours from the CentralReach CSV import of 2 Jan (sessions to 31 Dec). Over 100% means more 97153 than planned, which uses units early."}
              </div>
            </section>
            <section className={"card"} aria-labelledby={"ch"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"ch"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.s?.n)}{" "}
                    <span className={"mono"} style={css("font-size: 13px; font-weight: 500; color: #475569")}>
                      {s(v.s?.code)}
                    </span>
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.s?.facts)}
                  </span>
                </div>
                <A href={v.s?.href} className={"btnp"} style={css("display: inline-flex; align-items: center; text-decoration: none")}>
                  {s(v.s?.cta)}
                </A>
              </div>
              <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC; font-size: 13px")}>
                <strong>
                  {"Next for you:"}
                </strong>
                {" "}{s(v.s?.next)}{". "}{s(v.s?.why)}
              </div>
              {truthy(v.s?.hasGoals) && (
                <>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Goal"}
                          </th>
                          <th>
                            {"Baseline"}
                          </th>
                          <th>
                            {"Latest"}
                          </th>
                          <th>
                            {"Target"}
                          </th>
                          <th>
                            {"Trend"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.s?.goalList || []).map((L3_g, i3) => (
                          <React.Fragment key={i3}>
                            <tr>
                              <td style={css("font-weight: 600")}>
                                {s(L3_g?.g)}
                              </td>
                              <td>
                                {s(L3_g?.b)}
                              </td>
                              <td>
                                {s(L3_g?.l)}
                              </td>
                              <td>
                                {s(L3_g?.t)}
                              </td>
                              <td>
                                <span className={"pill"} style={css(L3_g?.ts)}>
                                  {s(L3_g?.tr)}
                                </span>
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              <span className={"src"}>
                {"Session data from the CSV import; goals from the signed plan."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
