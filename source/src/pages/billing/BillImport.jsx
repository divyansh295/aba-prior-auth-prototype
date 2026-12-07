import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import BillNav from '../../components/BillNav.jsx';

// Units import
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp:hover{background:#08467A}\n.mono{font-family:'IBM Plex Mono',monospace}\n.num{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:999px;background:#0E1A2B;color:#FFFFFF;font-size:13px;font-weight:700;flex:0 0 26px}\n.drop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:26px 16px;border:2px dashed #9DB8DA;border-radius:12px;background:#F8FBFF;text-align:center}\n.prog{display:block;height:8px;border-radius:999px;background:#E1E7EF;overflow:hidden}";

export default class BillImport extends DCLogic {
  constructor(props) { super(props); this.state = { st: 'start', step: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const C = (col, ex, to) => ({ col, ex, to });
    const cols = [C('Client Name', 'Carter, Ethan', 'Child name, for matching'), C('Client DOB', '04/12/2021', 'Date of birth, for matching'), C('Payor Member ID', '900000001', 'Member ID, for matching'), C('Service Code', '97153', 'Code'), C('Units', '8', 'Units'), C('Date of Service', '01/02/2027', 'Session date'), C('Authorization #', 'PA-2026-000612', 'Approval number')];
    const steps = ['Reading the CSV: 312 rows...', 'Matching children by member ID and date of birth...', 'Checking each session against approval dates, codes and units...', 'Updating units used and pace warnings...'];
    const st = this.state.st;
    const run = () => {
      const go = (i) => { this.setState({ st: 'run', step: i }); this.t = setTimeout(() => (i + 1 < steps.length ? go(i + 1) : this.setState({ st: 'done' })), 700); };
      go(0);
    };
    const R = (n, l, bg) => ({ n, l, bg });
    const res = [R('307', 'rows matched', '#ECFDF3'), R('5', 'not matched', '#FEF3F2'), R('2', 'warnings', '#FFF7E8'), R('3', 'pace warnings updated', '#F0F6FD')];
    const I = (row, p, fix, href) => ({ row, p, fix, href: href || '', hasLink: !!href, noLink: !href });
    const issues = [
      I('41, 42, 118', 'Child not on the platform (self-pay family)', 'Nothing to do; skipped'),
      I('77, 78', 'Henry B.: birth date is 01/27/2022 in CentralReach but 01/22/2022 on the case and the Medicaid card', 'Fix in CentralReach, then match', 'BillEntry.dc.html'),
      I('201', 'Owen R.: session on 2 Jan; coverage inactive from 1 Jan', 'Hold the claim', 'BillHolds.dc.html'),
      I('288', 'Harper J.: 268 units of 97153 left, about 2 weeks at the current pace', 'Already flagged; 520 more units approved 2 Jan', 'BillChanges.dc.html')
    ];
    const pace = [
      { c: 'Ethan C.', num: 'PA-2026-000612', before: '702 of 780', add: '16', now: '718', left: '62 units' },
      { c: 'Harper J.', num: 'SHP-2026-55821', before: '1,012 of 1,300', add: '20', now: '1,032', left: '268 units' },
      { c: 'Elijah W.', num: 'A26-118842', before: '2,634 of 3,120', add: '24', now: '2,658', left: '462 units' }
    ];
    const ok = 'background:#DCFCE7;color:#166534';
    const H = (w, span, b, r, m, nm, s) => ({ w, span, b, r, m, n: nm, s, ss: ok });
    const past = [
      H('2 Jan 2027, 4:10 pm', '26 to 31 Dec', 'Dana Brooks', '1,190', '1,188', '2', 'Imported'),
      H('26 Dec 2026, 9:20 am', '19 to 25 Dec', 'Dana Brooks', '1,102', '1,099', '3', 'Imported'),
      H('19 Dec 2026, 9:05 am', '12 to 18 Dec', 'Dana Brooks', '1,145', '1,140', '5', 'Imported'),
      H('12 Dec 2026, 10:40 am', '5 to 11 Dec', 'Dana Brooks', '1,077', '1,077', '0', 'Imported')
    ];
    const hist = (st === 'done' ? [H('4 Jan 2027, just now', '1 to 3 Jan', 'Dana Brooks', '312', '307', '5', 'Imported')] : []).concat(past);
    const pct = Math.round(((this.state.step + 1) / steps.length) * 100);
    return { cols, isStart: st === 'start', hasFile: st === 'picked' || st === 'run', isPicked: st === 'picked', running: st === 'run', done: st === 'done', notDone: st !== 'done',
      stepLabel: steps[this.state.step], progStyle: 'display:block;height:8px;border-radius:999px;background:#0B5FA5;width:' + pct + '%',
      pick: () => this.setState({ st: 'picked' }), reset: () => this.setState({ st: 'start' }), run, res, issues, pace, hist };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BillNav active={"import"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Units import"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px; max-width: 820px")}>
                {"Upload this week's sessions export from CentralReach. Each row is matched to a child and an approval, and units used, pace warnings and renewal timing update. The platform doesn't send claims or connect to CentralReach."}
              </p>
            </header>
            {truthy(v.notDone) && (
              <>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
                  {"Due today. Units on the ledger are current to 31 Dec 2026, from your import of 2 Jan at 4:10 pm."}
                </div>
              </>
            )}
            {truthy(v.done) && (
              <>
                <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px; font-weight: 600")}>
                  {"Imported 307 rows. Units used are now current to 3 Jan 2027. The file was deleted after reading, and the import is in the activity log."}
                </div>
              </>
            )}
            <section className={"card"} aria-labelledby={"s1"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; gap: 10px; align-items: center")}>
                <span className={"num"}>
                  {"1"}
                </span>
                <h2 id={"s1"} style={css("margin: 0; font-size: 17px")}>
                  {"Export the sessions from CentralReach"}
                </h2>
              </div>
              <p style={css("margin: 0; font-size: 14px; color: #334155; line-height: 1.6")}>
                {"Run your saved sessions export for "}
                <strong>
                  {"1 Jan to 3 Jan 2027"}
                </strong>
                {" and save it as a CSV. Include every location and every payer; rows for children who aren't on the platform are skipped. The saved column match "}
                <strong>
                  {"CentralReach weekly"}
                </strong>
                {" expects the 7 columns shown in step 2."}
              </p>
            </section>
            <section className={"card"} aria-labelledby={"s2"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; gap: 10px; align-items: center")}>
                <span className={"num"}>
                  {"2"}
                </span>
                <h2 id={"s2"} style={css("margin: 0; font-size: 17px")}>
                  {"Upload and check"}
                </h2>
              </div>
              {truthy(v.isStart) && (
                <>
                  <div className={"drop"}>
                    <svg width={"28"} height={"28"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#0B5FA5"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M12 16V4M7 9l5-5 5 5M5 20h14"}></path>
                    </svg>
                    <strong style={css("font-size: 14px")}>
                      {"Upload the CSV"}
                    </strong>
                    <span style={css("font-size: 13px; color: #475569")}>
                      {"CSV only, up to 10 MB. The file is read once and then deleted."}
                    </span>
                    <button type={"button"} className={"btnp"} onClick={v.pick}>
                      {"Use this week's export"}
                    </button>
                    <span className={"src"}>
                      {"Prototype: picks the sample file CentralReach_sessions_2027-01-01_to_2027-01-03.csv."}
                    </span>
                  </div>
                </>
              )}
              {truthy(v.hasFile) && (
                <>
                  <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center; padding: 10px 12px; border: 1px solid #E1E7EF; border-radius: 8px; background: #F8FAFC")}>
                    <span style={css("font-size: 13px")}>
                      <strong className={"mono"}>
                        {"CentralReach_sessions_2027-01-01_to_2027-01-03.csv"}
                      </strong>
                      {" · 312 rows · 52 KB"}
                    </span>
                    <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                      {"7 of 7 columns matched"}
                    </span>
                  </div>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Column in your file"}
                          </th>
                          <th>
                            {"First row"}
                          </th>
                          <th>
                            {"Read as"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.cols || []).map((L1_c, i1) => (
                          <React.Fragment key={i1}>
                            <tr>
                              <td className={"mono"}>
                                {s(L1_c?.col)}
                              </td>
                              <td className={"mono"}>
                                {s(L1_c?.ex)}
                              </td>
                              <td>
                                {s(L1_c?.to)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {truthy(v.isPicked) && (
                <>
                  <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                    <button type={"button"} className={"btnp"} onClick={v.run}>
                      {"Check and import 312 rows"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.reset}>
                      {"Choose another file"}
                    </button>
                  </div>
                </>
              )}
              {truthy(v.running) && (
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
              {truthy(v.done) && (
                <>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 10px")}>
                    {(v.res || []).map((L2_r, i2) => (
                      <React.Fragment key={i2}>
                        <div style={css(`padding: 12px; border-radius: 10px; background: ${s(L2_r?.bg)}; display: flex; flex-direction: column; gap: 2px`)}>
                          <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-size: 24px; font-weight: 700")}>
                            {s(L2_r?.n)}
                          </span>
                          <span style={css("font-size: 13px; color: #334155")}>
                            {s(L2_r?.l)}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <h3 style={css("margin: 6px 0 0; font-size: 15px")}>
                    {"Rows that need a look"}
                  </h3>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Rows"}
                          </th>
                          <th>
                            {"What was found"}
                          </th>
                          <th>
                            {"What to do"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.issues || []).map((L3_x, i3) => (
                          <React.Fragment key={i3}>
                            <tr>
                              <td className={"mono"} style={css("white-space: nowrap")}>
                                {s(L3_x?.row)}
                              </td>
                              <td>
                                {s(L3_x?.p)}
                              </td>
                              <td>
                                {truthy(L3_x?.hasLink) && (
                                  <>
                                    <A href={L3_x?.href} style={css("font-weight: 600")}>
                                      {s(L3_x?.fix)}
                                    </A>
                                  </>
                                )}
                                {truthy(L3_x?.noLink) && (
                                  <>
                                    <span>
                                      {s(L3_x?.fix)}
                                    </span>
                                  </>
                                )}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <h3 style={css("margin: 6px 0 0; font-size: 15px")}>
                    {"Pace warnings updated"}
                  </h3>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Child"}
                          </th>
                          <th>
                            {"Approval"}
                          </th>
                          <th>
                            {"97153 used, 31 Dec"}
                          </th>
                          <th>
                            {"Added, 1 to 3 Jan"}
                          </th>
                          <th>
                            {"Used now"}
                          </th>
                          <th>
                            {"Left"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.pace || []).map((L4_p, i4) => (
                          <React.Fragment key={i4}>
                            <tr>
                              <td style={css("font-weight: 600")}>
                                {s(L4_p?.c)}
                              </td>
                              <td className={"mono"}>
                                {s(L4_p?.num)}
                              </td>
                              <td>
                                {s(L4_p?.before)}
                              </td>
                              <td>
                                {s(L4_p?.add)}
                              </td>
                              <td>
                                {s(L4_p?.now)}
                              </td>
                              <td style={css("font-weight: 600")}>
                                {s(L4_p?.left)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                    <A href={"BillEntry.dc.html"} className={"btn"}>
                      {"Fix Henry B.'s rows"}
                    </A>
                    <A href={"BillHolds.dc.html"} className={"btn"}>
                      {"Holds and warnings"}
                    </A>
                    <A href={"BillLedger.dc.html"} className={"btn"}>
                      {"Approval ledger"}
                    </A>
                  </div>
                </>
              )}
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
                        {"Sessions"}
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
                          <td style={css("white-space: nowrap")}>
                            {s(L5_h?.span)}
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
                {"Weekly reminder: Mondays, set by Kavya R. in Sending approvals. Only session counts are kept from each file; names and birth dates are used for matching and then dropped."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
