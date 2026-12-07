import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Imports
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.sel{height:34px;border:1px solid #CBD5E1;border-radius:8px;padding:0 8px;font:inherit;font-size:13px;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}";

export default class ClinicImports extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 0, step: -1 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const C = (col, ex, to) => ({ col, ex, to });
    const R = (n, l, bg) => ({ n, l, bg });
    const I = (row, p, fix) => ({ row, p, fix });
    const kinds = [
      { label: 'Units used', title: 'Units used, weekly', why: 'Keeps units used against approved current, and drives the pace warnings and renewal timing.', file: 'CentralReach_sessions_2027-01-01_to_2027-01-03.csv', size: '312 rows · 52 KB', map: 'CentralReach weekly',
        cols: [C('Client Name', 'Carter, Ethan', 'Child name (for matching)'), C('Client DOB', '04/12/2021', 'Date of birth (for matching)'), C('Payor Member ID', '900000001', 'Member ID (for matching)'), C('Service Code', '97153', 'Code'), C('Units', '8', 'Units'), C('Date of Service', '12/29/2026', 'Session date'), C('Authorization #', 'PA-2026-000612', 'Approval number')],
        steps: ['Reading the CSV: 312 rows...', 'Matching children by member ID and date of birth...', 'Checking each session against approval dates, codes and units...'],
        res: [R('307', 'rows matched', '#ECFDF3'), R('5', 'not matched', '#FEF3F2'), R('2', 'warnings', '#FFF7E8'), R('3', 'pace warnings updated', '#F0F6FD')],
        issues: [I('41, 42, 118', 'Child not on the platform (self-pay family)', 'Nothing to do; these rows are skipped'), I('77, 78', 'Date of birth differs from the case (01/27/2022 vs 01/22/2022)', 'Check the child’s record in CentralReach, then re-import these rows'), I('201', 'Session on 2 Jan after coverage ended (Owen R.)', 'Ask billing to hold the claim; coordinator is calling the family'), I('288', '97153 for Harper J.: 268 units left, about 2 weeks at the current pace', 'Already flagged as running out early; 520 more units approved 2 Jan')],
        ok: 'Imported 307 rows. Units used are now current to 3 Jan 2027. Recorded in the activity log.' },
      { label: 'Session data', title: 'Session data for progress reports', why: 'Goal-by-goal data the plan drafter turns into the graphs and tables payers ask for at renewal.', file: 'CentralReach_goal_data_2026-10-19_to_2027-01-02.csv', size: '3,412 rows · 488 KB', map: 'CentralReach goals',
        cols: [C('Client Name', 'Carter, Ethan', 'Child name (for matching)'), C('Client DOB', '04/12/2021', 'Date of birth (for matching)'), C('Target', 'Transition routine', 'Goal'), C('Session Date', '12/29/2026', 'Date'), C('Percent Correct', '70', 'Value'), C('Measure', '% independent', 'Unit of measure')],
        steps: ['Reading the CSV: 3,412 rows...', 'Matching children and goals to the signed plans...', 'Building graph-ready series for each goal...'],
        res: [R('3,398', 'rows matched', '#ECFDF3'), R('14', 'goal names not found', '#FEF3F2'), R('11', 'goals with new data', '#F0F6FD'), R('3', 'reports ready to draft', '#F0F6FD')],
        issues: [I('2,210 to 2,223', 'Target "Toileting (new)" is not in Lucas D.’s signed plan', 'Map it to an existing goal or ask the BCBA to add it at renewal')],
        ok: 'Imported 3,398 rows. Progress graphs updated for Ethan C., Harper J. and Elijah W.' },
      { label: 'Active approvals', title: 'Active approvals (once, at set-up)', why: 'Loads approvals you already had before the platform, so renewals and units are tracked from day one.', file: 'BrightSteps_active_auths_2026-12-09.csv', size: '19 rows · 4 KB', map: 'One-time approvals',
        cols: [C('Client Name', 'Ortiz, Liam', 'Child name (for matching)'), C('Client DOB', '07/22/2020', 'Date of birth (for matching)'), C('Payor', 'Example Blue PPO', 'Payer'), C('Auth Number', 'A26-118842', 'Approval number'), C('Service Code', '97153', 'Code'), C('Authorized Units', '3120', 'Units approved'), C('Start / End', '08/03/2026 - 02/01/2027', 'Dates')],
        steps: ['Reading the CSV: 19 rows...', 'Matching children and payers...', 'Creating ledger entries and renewal dates from the rulebook...'],
        res: [R('19', 'approvals loaded', '#ECFDF3'), R('0', 'errors', '#ECFDF3'), R('19', 'renewal dates set', '#F0F6FD'), R('2', 'fixed before import', '#FFF7E8')],
        issues: [I('7', 'End date before start date (typo)', 'Fixed by Kavya R. on 9 Dec'), I('15', 'Payer name "BCBS TX" matched to BCBS of Texas, Medicaid', 'Confirmed by Kavya R. on 9 Dec')],
        ok: 'Done on 9 Dec 2026. Run again only if you find approvals that were missed.' }
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabs = kinds.map((x, i) => ({ label: x.label, on: this.state.tab === i ? 'true' : 'false', pick: () => this.setState({ tab: i, step: -1 }), style: pill(this.state.tab === i) }));
    const k = kinds[this.state.tab];
    const run = () => { const go = (i) => { this.setState({ step: i }); this.t = setTimeout(() => (i + 1 < k.steps.length ? go(i + 1) : this.setState({ step: 99 })), 750); }; go(0); };
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E';
    const H = (w, t, b, r, m, n, s) => ({ w, t, b, r, m, n, s, ss: s === 'Imported' ? ok : warn });
    const hist = [
      H('2 Jan 2027, 4:10 pm', 'Units used', 'Dana Brooks', '1,190', '1,188', '2', 'Imported'),
      H('2 Jan 2027, 3:55 pm', 'Session data', 'Jordan Lee', '2,960', '2,960', '0', 'Imported'),
      H('26 Dec 2026, 9:20 am', 'Units used', 'Dana Brooks', '1,102', '1,099', '3', 'Imported'),
      H('19 Dec 2026, 9:05 am', 'Units used', 'Dana Brooks', '1,145', '1,140', '5', 'Imported'),
      H('12 Dec 2026, 10:40 am', 'Units used', 'Dana Brooks', '1,077', '1,077', '0', 'Imported'),
      H('9 Dec 2026, 2:15 pm', 'Active approvals', 'Kavya R.', '19', '19', '0', 'Imported after 2 fixes'),
      H('9 Dec 2026, 1:50 pm', 'Active approvals', 'Kavya R.', '19', '17', '2', 'Stopped: fix and retry')
    ];
    const st = this.state.step;
    return { tabs, k, run, running: st >= 0 && st < 99, stepLabel: k.steps[Math.max(0, Math.min(st, k.steps.length - 1))], done: st === 99, hist };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"imports"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Imports"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Bring in units used and session data from your practice software as a CSV export. The platform does not connect to CentralReach or any other system; you export, then upload here."}
              </p>
            </header>
            <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
              {"Weekly units import is due today (Dana Brooks). Units on the ledger are current to 31 Dec 2026."}
            </div>
            <div role={"tablist"} aria-label={"Import type"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} aria-labelledby={"up"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
              <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                <h2 id={"up"} style={css("margin: 0; font-size: 17px")}>
                  {s(v.k?.title)}
                </h2>
                <span style={css("font-size: 13px; color: #334155")}>
                  {s(v.k?.why)}
                </span>
              </div>
              <div style={css("border: 2px dashed #94A3B8; border-radius: 12px; padding: 18px; display: flex; gap: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap; background: #F8FAFC")}>
                <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                  <span style={css("font-weight: 600; font-size: 14px")} className={"mono"}>
                    {s(v.k?.file)}
                  </span>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {s(v.k?.size)}{" · saved column mapping: "}{s(v.k?.map)}
                  </span>
                </div>
                <button type={"button"} className={"btn"}>
                  {"Choose another file"}
                </button>
              </div>
              <h3 style={css("margin: 4px 0 0; font-size: 15px")}>
                {"Columns"}
              </h3>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Column in your file"}
                      </th>
                      <th>
                        {"Example"}
                      </th>
                      <th>
                        {"Goes to"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.k?.cols || []).map((L2_c, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td className={"mono"} style={css("font-size: 12px")}>
                            {s(L2_c?.col)}
                          </td>
                          <td>
                            {s(L2_c?.ex)}
                          </td>
                          <td>
                            <select className={"sel"} aria-label={L2_c?.col}>
                              <option>
                                {s(L2_c?.to)}
                              </option>
                              <option>
                                {"Ignore this column"}
                              </option>
                            </select>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btnp"} onClick={v.run}>
                  {"Check and import"}
                </button>
                <button type={"button"} className={"btn"}>
                  {"Save mapping"}
                </button>
              </div>
              {truthy(v.running) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {s(v.stepLabel)}
                  </div>
                </>
              )}
              {truthy(v.done) && (
                <>
                  <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                    <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 10px")}>
                      {(v.k?.res || []).map((L3_r, i3) => (
                        <React.Fragment key={i3}>
                          <div style={css(`padding: 12px; border-radius: 10px; background: ${s(L3_r?.bg)}`)}>
                            <div style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 22px; font-weight: 700")}>
                              {s(L3_r?.n)}
                            </div>
                            <div style={css("font-size: 13px")}>
                              {s(L3_r?.l)}
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <div style={css("overflow-x: auto")}>
                      <table className={"tb"}>
                        <thead>
                          <tr>
                            <th>
                              {"Row"}
                            </th>
                            <th>
                              {"Problem"}
                            </th>
                            <th>
                              {"What to do"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {(v.k?.issues || []).map((L4_i, i4) => (
                            <React.Fragment key={i4}>
                              <tr>
                                <td className={"mono"} style={css("font-size: 12px")}>
                                  {s(L4_i?.row)}
                                </td>
                                <td>
                                  {s(L4_i?.p)}
                                </td>
                                <td style={css("color: #334155")}>
                                  {s(L4_i?.fix)}
                                </td>
                              </tr>
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                      {s(v.k?.ok)}
                    </div>
                  </div>
                </>
              )}
              <span className={"src"}>
                {"The file is deleted after it is read; the rows are kept on each child's case. Rows that can't be matched are never guessed."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"hi"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"hi"} style={css("margin: 0; font-size: 17px")}>
                {"Import history"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"When"}
                      </th>
                      <th>
                        {"Type"}
                      </th>
                      <th>
                        {"By"}
                      </th>
                      <th>
                        {"Rows"}
                      </th>
                      <th>
                        {"Matched"}
                      </th>
                      <th>
                        {"Not matched"}
                      </th>
                      <th>
                        {"Result"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.hist || []).map((L5_h, i5) => (
                      <React.Fragment key={i5}>
                        <tr>
                          <td style={css("white-space: nowrap")}>
                            {s(L5_h?.w)}
                          </td>
                          <td>
                            {s(L5_h?.t)}
                          </td>
                          <td>
                            {s(L5_h?.b)}
                          </td>
                          <td>
                            {s(L5_h?.r)}
                          </td>
                          <td>
                            {s(L5_h?.m)}
                          </td>
                          <td>
                            {s(L5_h?.n)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L5_h?.ss)}>
                              {s(L5_h?.s)}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Reminder: every Monday to Dana Brooks (change it in Sending approvals › Timing)."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
