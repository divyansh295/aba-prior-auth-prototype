import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import BillNav from '../../components/BillNav.jsx';

// Units report
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.tb tfoot td{font-weight:700;background:#F8FAFC}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.mono{font-family:'IBM Plex Mono',monospace}\n.kpi{padding:14px 16px;display:flex;flex-direction:column;gap:6px}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:26px;font-weight:700;line-height:1.1}\n.bar{display:block;height:8px;border-radius:999px;background:#EEF2F6;overflow:hidden}";

export default class BillReport extends DCLogic {
  constructor(props) { super(props); this.state = { got: '' }; }
  renderVals() {
    const n = (x) => x.toLocaleString('en-US');
    const bar = (pct, color) => 'display:block;height:8px;border-radius:999px;background:' + color + ';width:' + pct + '%';
    const K = (code, name, used, appr) => { const pct = Math.round((used / appr) * 100); return { code, name, used: n(used), appr: n(appr), pct: pct + '%', bs: bar(pct, '#2F7BD9') }; };
    const codes = [K('97153', 'treatment', 10006, 15860), K('97155', 'protocol direction', 986, 1420), K('97156', 'caregiver training', 188, 312), K('97151', 'assessment', 216, 288)];
    const P = (name, c, a, u, o) => { const pct = Math.round((u / a) * 100); return { n: name, c, a: n(a), u: n(u), l: n(a - u), p: pct + '%', bs: bar(pct, '#2F7BD9'), o }; };
    const payers = [P('Bayou Kids Health Plan (demo)', 3, 2860, 1400, '1 early'), P('Community Health Choice', 3, 2600, 1350, '1 under-used, 1 on hold'), P('Superior HealthPlan', 2, 2340, 1572, '1 early'), P('BCBS of Texas, Medicaid', 2, 1716, 950, '-'), P('Texas Children’s Health Plan', 1, 624, 400, '-'), P('UnitedHealthcare / Optum', 2, 5720, 4334, '1 early')];
    const months = [
      { m: 'January 2027', n: 4, kids: 'Ethan C. 16 Jan · Owen R. 22 Jan · Harper J. 27 Jan · Zara H. 30 Jan' },
      { m: 'February 2027', n: 7, kids: 'Elijah W. 1 Feb · Grace L. 3 Feb · Lucas D. 8 Feb · Nora V. 12 Feb · Mila K. 15 Feb · Henry B. 22 Feb · Sophie T. 28 Feb' },
      { m: 'March 2027', n: 2, kids: 'Samuel O. 9 Mar · Theo M. 21 Mar' }
    ];
    const A = (child, code, payer, num, s, e, a, u) => [child, code, payer, num, s, e, '97153', a, u, a - u];
    const rows = [
      A('Ethan C.', 'BS-C-000457', 'Bayou Kids Health Plan (demo)', 'PA-2026-000612', '10/19/2026', '01/16/2027', 780, 702),
      A('Owen R.', 'BS-C-000412', 'Community Health Choice', 'CHC-PA-77120', '10/24/2026', '01/22/2027', 780, 610),
      A('Harper J.', 'BS-C-000488', 'Superior HealthPlan', 'SHP-2026-55821', '10/29/2026', '01/27/2027', 1300, 1012),
      A('Zara H.', 'BS-C-000398', 'BCBS of Texas, Medicaid', 'BTX-M-30318', '11/01/2026', '01/30/2027', 936, 626),
      A('Elijah W.', 'BS-C-000452', 'UnitedHealthcare / Optum', 'A26-118842', '08/03/2026', '02/01/2027', 3120, 2634),
      A('Grace L.', 'BS-C-000449', 'Texas Children’s Health Plan', 'TCHP-26-40981', '11/05/2026', '02/03/2027', 624, 400),
      A('Lucas D.', 'BS-C-000431', 'Bayou Kids Health Plan (demo)', 'PA-2026-000655', '11/10/2026', '02/08/2027', 1040, 590),
      A('Nora V.', 'BS-C-000434', 'Superior HealthPlan', 'SHP-2026-56102', '11/14/2026', '02/12/2027', 1040, 560),
      A('Mila K.', 'BS-C-000441', 'Community Health Choice', 'CHC-PA-77544', '11/17/2026', '02/15/2027', 1040, 260),
      A('Henry B.', 'BS-C-000447', 'BCBS of Texas, Medicaid', 'BTX-M-30671', '11/24/2026', '02/22/2027', 780, 324),
      A('Sophie T.', 'BS-C-000439', 'UnitedHealthcare / Optum', 'A26-121907', '09/01/2026', '02/28/2027', 2600, 1700),
      A('Samuel O.', 'BS-C-000426', 'Community Health Choice', 'CHC-PA-77306', '09/10/2026', '03/09/2027', 780, 480),
      A('Theo M.', 'BS-C-000437', 'Bayou Kids Health Plan (demo)', 'PA-2026-000718', '12/22/2026', '03/21/2027', 1040, 108)
    ];
    const csv = (head, body) => [head].concat(body).map((r) => r.map((v) => { const t = String(v); return /[",]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }).join(',')).join('\r\n') + '\r\n';
    const download = (name, text) => {
      try {
        const blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = name; a.style.display = 'none';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (e) { /* downloads blocked in this browser */ }
    };
    const files = {
      approvals: { name: 'bright-steps-approvals-2027-01-04.csv', text: csv(['Child', 'Case', 'Payer', 'Authorization #', 'Start', 'End', 'Code', 'Approved units', 'Used to 31 Dec', 'Left'], rows) },
      payers: { name: 'bright-steps-97153-by-payer-2027-01-04.csv', text: csv(['Payer', 'Approvals', 'Approved units', 'Used to 31 Dec', 'Left', 'Used %'], [['Bayou Kids Health Plan (demo)', 3, 2860, 1400, 1460, '49%'], ['Community Health Choice', 3, 2600, 1350, 1250, '52%'], ['Superior HealthPlan', 2, 2340, 1572, 768, '67%'], ['BCBS of Texas, Medicaid', 2, 1716, 950, 766, '55%'], ['Texas Children’s Health Plan', 1, 624, 400, 224, '64%'], ['UnitedHealthcare / Optum', 2, 5720, 4334, 1386, '76%']]) }
    };
    const go = (k) => () => { download(files[k].name, files[k].text); this.setState({ got: k }); };
    const exports = [
      { title: 'Approval list', sub: '13 approvals · 97153 · numbers, dates, approved, used, left', go: go('approvals'), label: this.state.got === 'approvals' ? 'Download again' : 'Download CSV' },
      { title: '97153 by payer', sub: '6 payers · the table above', go: go('payers'), label: this.state.got === 'payers' ? 'Download again' : 'Download CSV' }
    ];
    const msg = this.state.got ? 'Downloaded ' + files[this.state.got].name + ' and logged it.' : '';
    return { codes, payers, months, exports, msg };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BillNav active={"report"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Units report"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px; max-width: 820px")}>
                {"Approved against used across every active approval, by code and by payer, with the approval list as a CSV for your own records. Units are current to 31 Dec 2026."}
              </p>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 12px")}>
              {(v.codes || []).map((L1_k, i1) => (
                <React.Fragment key={i1}>
                  <div className={"card kpi"}>
                    <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                      <span className={"mono"}>
                        {s(L1_k?.code)}
                      </span>
                      {" · "}{s(L1_k?.name)}
                    </span>
                    <span className={"kv"}>
                      {s(L1_k?.pct)}
                    </span>
                    <span className={"bar"}>
                      <span style={css(L1_k?.bs)}></span>
                    </span>
                    <span style={css("font-size: 12px; color: #334155")}>
                      {s(L1_k?.used)}{" of "}{s(L1_k?.appr)}{" units used"}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} aria-labelledby={"bp"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"bp"} style={css("margin: 0; font-size: 17px")}>
                {"97153 by payer · 13 active treatment approvals"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Payer"}
                      </th>
                      <th>
                        {"Approvals"}
                      </th>
                      <th>
                        {"Approved"}
                      </th>
                      <th>
                        {"Used to 31 Dec"}
                      </th>
                      <th>
                        {"Left"}
                      </th>
                      <th>
                        {"Used"}
                      </th>
                      <th>
                        {"Off pace"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.payers || []).map((L2_p, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L2_p?.n)}
                          </td>
                          <td>
                            {s(L2_p?.c)}
                          </td>
                          <td>
                            {s(L2_p?.a)}
                          </td>
                          <td>
                            {s(L2_p?.u)}
                          </td>
                          <td>
                            {s(L2_p?.l)}
                          </td>
                          <td style={css("min-width: 140px")}>
                            <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                              <span>
                                {s(L2_p?.p)}
                              </span>
                              <span className={"bar"} style={css("width: 110px")}>
                                <span style={css(L2_p?.bs)}></span>
                              </span>
                            </div>
                          </td>
                          <td>
                            {s(L2_p?.o)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td>
                        {"All payers"}
                      </td>
                      <td>
                        {"13"}
                      </td>
                      <td>
                        {"15,860"}
                      </td>
                      <td>
                        {"10,006"}
                      </td>
                      <td>
                        {"5,854"}
                      </td>
                      <td>
                        {"63%"}
                      </td>
                      <td>
                        {"3 early, 1 under-used, 1 on hold"}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Source: authorization ledger and your CentralReach import of 2 Jan 2027. Assessment approvals (97151) are counted in the code totals above, not here."}
              </span>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"em"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"em"} style={css("margin: 0; font-size: 17px")}>
                  {"Approvals ending, by month"}
                </h2>
                <div style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Month"}
                        </th>
                        <th>
                          {"Ending"}
                        </th>
                        <th>
                          {"Children"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.months || []).map((L3_m, i3) => (
                        <React.Fragment key={i3}>
                          <tr>
                            <td style={css("font-weight: 600; white-space: nowrap")}>
                              {s(L3_m?.m)}
                            </td>
                            <td>
                              {s(L3_m?.n)}
                            </td>
                            <td style={css("color: #334155")}>
                              {s(L3_m?.kids)}
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
                <span className={"src"} style={css("padding-bottom: 10px")}>
                  {"Renewals start 30 days before each end date, set by the payer rulebook. New approvals appear after the coordinator confirms them."}
                </span>
              </section>
              <section className={"card"} aria-labelledby={"ex"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"ex"} style={css("margin: 0; font-size: 17px")}>
                  {"Download as CSV"}
                </h2>
                <span style={css("font-size: 13px; color: #334155; line-height: 1.6")}>
                  {"Approval numbers, dates and units only: no documents, no clinical details and no birth dates. Each download is logged in the activity log with your name."}
                </span>
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  {(v.exports || []).map((L4_x, i4) => (
                    <React.Fragment key={i4}>
                      <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center; padding: 10px 12px; border: 1px solid #E1E7EF; border-radius: 10px")}>
                        <span style={css("display: flex; flex-direction: column; gap: 2px")}>
                          <strong style={css("font-size: 14px")}>
                            {s(L4_x?.title)}
                          </strong>
                          <span style={css("font-size: 12px; color: #475569")}>
                            {s(L4_x?.sub)}
                          </span>
                        </span>
                        <button type={"button"} className={"btn"} onClick={L4_x?.go}>
                          {s(L4_x?.label)}
                        </button>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                {truthy(v.msg) && (
                  <>
                    <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px; font-weight: 600")}>
                      {s(v.msg)}
                    </div>
                  </>
                )}
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
