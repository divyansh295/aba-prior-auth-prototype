import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Doctor directory
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace;font-size:12px}";

export default class Directory extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 1, look: 0, fax: 0 }; }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); }
  renderVals() {
    const V = 'background:#DCFCE7;color:#166534', L = 'background:#E0F2FE;color:#075985', U = 'background:#FEE2E2;color:#991B1B', R = 'background:#EEF2F6;color:#334155';
    const st = { Verified: V, Lead: L, Unverified: U, Retired: R };
    const e = (name, npi, tax, phone, fax, status, trip, used, addr, numbers) => ({ name, npi, tax, phone, fax, status, fs: st[status], trip, used, addr, numbers: numbers.map(([num, src, s, hist]) => ({ num, src, st: s, s: st[s], hist })) });
    const list = [
      e('Bayou Pediatrics · Lisa Nguyen, MD', '1555014707', 'Pediatrics', '(713) 555-0189', '(713) 555-0190', 'Verified', '12 Nov 2026', '1', '1 Example Medical Dr, Houston, TX', [['(713) 555-0190', 'NPPES, then round trip', 'Verified', 'Round trip 12 Nov 2026; 14 faxes delivered since'], ['(713) 555-0199', 'Intake answer, Oct 2026', 'Retired', 'Office said it is no longer used, 2 Dec 2026']]),
      e('Heights Family Pediatrics · Aisha Rahman, MD', '1777036900', 'Pediatrics', '(713) 555-0400', '(713) 555-0401', 'Unverified', 'None', '1', '50 Example Way, Houston, TX', [['(713) 555-0401', 'NPPES', 'Unverified', 'Failed 30 Dec and 31 Dec (busy, 3 tries each)'], ['(713) 555-0402', 'Office by phone, AI call 4 Jan 2027', 'Lead', 'Waiting for a test round trip']]),
      e('Gulf Coast Developmental Center · Daniel Brooks, PhD', '1444012300', 'Psychologist', '(713) 555-0450', '(713) 555-0451', 'Verified', '29 Dec 2026', '1', '9 Example Pkwy, Houston, TX', [['(713) 555-0451', 'NPPES, then round trip', 'Verified', 'Records request delivered and answered 29 Dec 2026']]),
      e('Northside Pediatrics', '1888056706', 'Pediatrics', '(713) 555-0420', '(713) 555-0421', 'Lead', 'None', '1', '77 Example St, Houston, TX', [['(713) 555-0421', 'NPPES', 'Lead', 'Delivered 28 Dec; no return yet']]),
      e('Alamo Kids Clinic', '1999067808', 'Pediatrics', '(210) 555-0160', '(210) 555-0161', 'Lead', 'None', '0', 'San Antonio, TX', [['(210) 555-0161', 'NPPES', 'Lead', 'Added for Lone Star Learning Center onboarding']]),
      e('Tampa Bay Pediatric Partners', '1333024606', 'Pediatrics', '(813) 555-0170', '(813) 555-0171', 'Lead', 'None', '0', 'Tampa, FL', [['(813) 555-0171', 'NPPES', 'Lead', 'Seeded for Gulf Coast Autism Partners']]),
      e('Bayou Pediatrics PA (possible duplicate)', '1222034500', 'Pediatrics', '(713) 555-0189', 'None listed', 'Lead', 'None', '0', '1 Example Medical Dr, Houston, TX', [['None', 'NPPES individual record', 'Lead', 'See duplicates above']])
    ];
    const rows = list.map((r, k) => ({ ...r, pick: () => this.setState({ sel: k, fax: 0 }), rowStyle: this.state.sel === k ? 'background:#F0F6FD' : '' }));
    const lookup = () => { this.setState({ look: 1 }); this.t1 = setTimeout(() => this.setState({ look: 2 }), 1200); };
    const testFax = () => { this.setState({ fax: 1 }); this.t2 = setTimeout(() => this.setState({ fax: 2 }), 1300); };
    return { rows, sel: list[this.state.sel], lookup, looking: this.state.look === 1, found: this.state.look === 2, testFax, faxing: this.state.fax === 1, faxed: this.state.fax === 2,
      stats: [{ k: 'Practices', v: '64', n: 'Texas 58, Florida 6' }, { k: 'Practitioners', v: '112', n: 'From NPPES' }, { k: 'Verified fax', v: '41', n: 'Round trip worked' }, { k: 'Leads', v: '58', n: 'Not yet tested' }, { k: 'Unverified', v: '3', n: 'Failed sends' }, { k: 'Retired', v: '2', n: 'Kept for history' }] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"directory"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Doctor directory"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"One directory for every clinic: practices, practitioners, phone and fax numbers. Which doctor treats which child stays inside each clinic's cases."}
              </p>
            </header>
            <section aria-label={"Directory numbers"} style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 12px")}>
              {(v.stats || []).map((L1_s, i1) => (
                <React.Fragment key={i1}>
                  <div className={"card"} style={css("padding: 14px")}>
                    <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                      {s(L1_s?.k)}
                    </div>
                    <div style={css("font-size: 24px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                      {s(L1_s?.v)}
                    </div>
                    <div className={"src"}>
                      {s(L1_s?.n)}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </section>
            <section className={"card"} aria-labelledby={"lk"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"lk"} style={css("margin: 0; font-size: 16px")}>
                {"Find or add a doctor"}
              </h2>
              <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end")}>
                <label style={css("flex: 1 1 260px; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: #334155")}>
                  {"NPI, or name and state"}
                  <input defaultValue={"Alamo Kids Clinic, TX"} style={css("height: 40px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 0 10px; font: inherit; font-weight: 400")} />
                </label>
                <button type={"button"} className={"btnp"} onClick={v.lookup}>
                  {"Look up in NPPES"}
                </button>
              </div>
              {truthy(v.looking) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Querying the NPPES NPI Registry (live)..."}
                  </div>
                </>
              )}
              {truthy(v.found) && (
                <>
                  <div style={css("display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid #B7D3F0; border-radius: 10px; background: #F5F9FE; font-size: 13px")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 700")}>
                        {"Alamo Kids Clinic PA · NPI "}
                        <span className={"mono"}>
                          {"1999067808"}
                        </span>
                      </span>
                      <span>
                        {"Pediatrics · San Antonio, TX · phone (210) 555-0160 · fax (210) 555-0161"}
                      </span>
                      <span className={"src"}>
                        {"Source: NPPES, just now. The fax starts as a Lead until a round trip works."}
                      </span>
                    </div>
                    <button type={"button"} className={"btn"}>
                      {"Add as Lead"}
                    </button>
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"dp"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"dp"} style={css("margin: 0; font-size: 16px")}>
                {"Possible duplicates · 1"}
              </h2>
              <div style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; font-size: 13px; padding: 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                <span>
                  <b>
                    {"Bayou Pediatrics"}
                  </b>
                  {" and "}
                  <b>
                    {"Bayou Pediatrics PA"}
                  </b>
                  {": same address and phone, different NPIs (group and individual)."}
                </span>
                <div style={css("display: flex; gap: 8px")}>
                  <button type={"button"} className={"btn"}>
                    {"Merge under the group"}
                  </button>
                  <button type={"button"} className={"btn"}>
                    {"Keep both"}
                  </button>
                </div>
              </div>
            </section>
            <section className={"card"} style={css("overflow-x: auto")}>
              <table className={"tb"}>
                <thead>
                  <tr>
                    <th>
                      {"Practice · practitioner"}
                    </th>
                    <th>
                      {"NPI"}
                    </th>
                    <th>
                      {"Specialty"}
                    </th>
                    <th>
                      {"Phone"}
                    </th>
                    <th>
                      {"Fax"}
                    </th>
                    <th>
                      {"Fax status"}
                    </th>
                    <th>
                      {"Last round trip"}
                    </th>
                    <th>
                      {"Clinics using"}
                    </th>
                    <th>
                      <span style={css("position: absolute; left: -9999px")}>
                        {"Open"}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L2_r, i2) => (
                    <React.Fragment key={i2}>
                      <tr style={css(L2_r?.rowStyle)}>
                        <td style={css("font-weight: 600")}>
                          {s(L2_r?.name)}
                        </td>
                        <td className={"mono"}>
                          {s(L2_r?.npi)}
                        </td>
                        <td>
                          {s(L2_r?.tax)}
                        </td>
                        <td style={css("white-space: nowrap")}>
                          {s(L2_r?.phone)}
                        </td>
                        <td className={"mono"} style={css("white-space: nowrap")}>
                          {s(L2_r?.fax)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L2_r?.fs)}>
                            {s(L2_r?.status)}
                          </span>
                        </td>
                        <td>
                          {s(L2_r?.trip)}
                        </td>
                        <td>
                          {s(L2_r?.used)}
                        </td>
                        <td>
                          <button type={"button"} className={"btn"} onClick={L2_r?.pick} style={css("min-height: 32px; font-size: 13px")}>
                            {"View"}
                          </button>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </section>
            <section className={"card"} aria-labelledby={"dd"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"dd"} style={css("margin: 0; font-size: 18px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                {s(v.sel?.name)}
              </h2>
              <span style={css("font-size: 13px; color: #334155")}>
                {s(v.sel?.addr)}
              </span>
              <h3 style={css("margin: 4px 0 0; font-size: 14px")}>
                {"Fax numbers and where each came from"}
              </h3>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Number"}
                      </th>
                      <th>
                        {"Source"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                      <th>
                        {"History"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.sel?.numbers || []).map((L3_n, i3) => (
                      <React.Fragment key={i3}>
                        <tr>
                          <td className={"mono"}>
                            {s(L3_n?.num)}
                          </td>
                          <td>
                            {s(L3_n?.src)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L3_n?.s)}>
                              {s(L3_n?.st)}
                            </span>
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L3_n?.hist)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btnp"} onClick={v.testFax}>
                  {"Send a test fax"}
                </button>
                <button type={"button"} className={"btn"}>
                  {"Set as primary"}
                </button>
                <button type={"button"} className={"btn"}>
                  {"Mark retired"}
                </button>
              </div>
              {truthy(v.faxing) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Sending a 1-page test fax via fax API (live)..."}
                  </div>
                </>
              )}
              {truthy(v.faxed) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"Delivered. The number becomes Verified when the office faxes the test page back or confirms by phone."}
                  </div>
                </>
              )}
              <span className={"src"}>
                {"Statuses: Lead (from NPPES or an intake answer), Verified (a fax round trip worked), Unverified (failed), Retired."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
