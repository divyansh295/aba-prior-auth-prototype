import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Providers
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:10px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.mx td,.mx th{text-align:center}\n.mx td:first-child,.mx th:first-child{text-align:left}";

export default class ClinicProviders extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'b', add: false, v: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', neutral = 'background:#EEF2F6;color:#334155', info = 'background:#E0F2FE;color:#075985';
    const bcbas = [
      { n: 'Jordan Lee, BCBA, LBA', npi: '1987654328', cert: 'Active · recert 31 Mar 2028', lic: 'LBA · ends 31 Aug 2027', loc: 'Houston', kids: 21, user: 'Yes, BCBA', st: 'Active', ss: ok },
      { n: 'Marcus Bell, BCBA, LBA', npi: '1457302960', cert: 'Active · recert 30 Sep 2027', lic: 'LBA · ends 31 Jan 2027', loc: 'Houston', kids: 17, user: 'Yes, BCBA', st: 'Licence ends in 27 days', ss: warn },
      { n: 'Rosa Martinez, BCBA, LBA', npi: '1602847315', cert: 'Active · recert 31 May 2028', lic: 'LBA · ends 30 Apr 2028', loc: 'Katy', kids: 0, user: 'Invited 2 Jan', st: 'Starts 1 Feb', ss: info }
    ];
    const R = (n, c, d, s, l, st) => ({ n, c, d, s, l, st, ss: st === 'Active' ? ok : st === 'Renewal due' ? warn : neutral });
    const rbts = [
      R('Tyler K.', 'RBT-00-000101', '14 Feb 2027', 'Jordan Lee', 'Houston', 'Renewal due'),
      R('Alyssa M.', 'RBT-00-000102', '2 Jun 2027', 'Jordan Lee', 'Houston', 'Active'),
      R('Brandon O.', 'RBT-00-000103', '19 Aug 2027', 'Jordan Lee', 'Houston', 'Active'),
      R('Camila R.', 'RBT-00-000104', '7 Sep 2027', 'Jordan Lee', 'Houston', 'Active'),
      R('Devon S.', 'RBT-00-000105', '28 Oct 2027', 'Jordan Lee', 'Houston', 'Active'),
      R('Fatima H.', 'RBT-00-000106', '3 Nov 2027', 'Marcus Bell', 'Houston', 'Active'),
      R('Gabriel P.', 'RBT-00-000107', '15 Dec 2027', 'Marcus Bell', 'Houston', 'Active'),
      R('Hannah W.', 'RBT-00-000108', '9 Jan 2028', 'Marcus Bell', 'Houston', 'Active'),
      R('Isaac N.', 'RBT-00-000109', '22 Mar 2028', 'Marcus Bell', 'Houston', 'Active'),
      R('Jasmine T.', 'RBT-00-000110', '30 Apr 2028', 'Marcus Bell', 'Houston', 'Active'),
      R('Kevin L.', 'RBT-00-000111', '18 May 2028', 'Rosa Martinez', 'Katy', 'Starts 1 Feb')
    ];
    const C = (p, a, b, c) => { const st = (x) => x === 'Credentialed' ? ok : x === 'Pending' ? warn : neutral; return { p, a, b, c, as: st(a), bs: st(b), cs: st(c) }; };
    const cred = [
      C('Community Health Choice', 'Credentialed', 'Credentialed', 'Pending'),
      C('Texas Children’s Health Plan', 'Credentialed', 'Credentialed', 'Pending'),
      C('Superior HealthPlan', 'Credentialed', 'Credentialed', 'Pending'),
      C('UnitedHealthcare Community Plan', 'Credentialed', 'Credentialed', 'Not started'),
      C('BCBS of Texas, Medicaid and commercial', 'Credentialed', 'Credentialed', 'Pending'),
      C('UnitedHealthcare / Optum, commercial', 'Credentialed', 'Credentialed', 'Not started'),
      C('Aetna', 'Credentialed', 'Pending', 'Not started'),
      C('Bayou Kids and Example Blue (demo payers)', 'Credentialed', 'Credentialed', 'Credentialed')
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const tabs = [['b', 'BCBAs · 3'], ['r', 'RBTs · 11']].map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const verify = () => { this.setState({ v: 1 }); this.t = setTimeout(() => this.setState({ v: 2 }), 1100); };
    return { tabs, isB: this.state.tab === 'b', isR: this.state.tab === 'r', bcbas, rbts, cred, showAdd: this.state.add, toggleAdd: () => this.setState({ add: !this.state.add, v: 0 }), verify, checking: this.state.v === 1, checked: this.state.v === 2 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"providers"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Providers"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"BCBAs and RBTs who deliver therapy. Plans and requests use the rendering BCBA's NPI and licence, and stop if either has lapsed."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.toggleAdd}>
                {"Add provider"}
              </button>
            </header>
            <div style={css("display: flex; flex-direction: column; gap: 8px")}>
              <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px; display: flex; gap: 10px; flex-wrap: wrap; justify-content: space-between; align-items: center")}>
                <span>
                  <strong>
                    {"Marcus Bell"}
                  </strong>
                  {" · Texas LBA licence ends 31 Jan 2027. He is the rendering BCBA on 17 cases; requests dated after 31 Jan will be blocked until the renewed licence is uploaded."}
                </span>
                <button type={"button"} className={"btn"} style={css("height: 34px; font-size: 13px")}>
                  {"Upload renewal"}
                </button>
              </div>
              <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFF7E8; color: #7A4B00; font-size: 13px")}>
                <strong>
                  {"Tyler K."}
                </strong>
                {" · RBT certification renewal due 14 Feb 2027. Reminder sent to Tyler and his supervisor, Jordan Lee."}
              </div>
            </div>
            {truthy(v.showAdd) && (
              <>
                <section className={"card"} aria-labelledby={"ad"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #9CC3EA")}>
                  <h2 id={"ad"} style={css("margin: 0; font-size: 17px")}>
                    {"New provider"}
                  </h2>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 12px")}>
                    <label className={"fld"}>
                      {"Full name"}
                      <input defaultValue={"Rosa Martinez"} />
                    </label>
                    <label className={"fld"}>
                      {"Role"}
                      <select>
                        <option>
                          {"BCBA"}
                        </option>
                        <option>
                          {"BCaBA"}
                        </option>
                        <option>
                          {"RBT"}
                        </option>
                      </select>
                    </label>
                    <div className={"fld"}>
                      <label htmlFor={"pn"}>
                        {"Individual NPI"}
                      </label>
                      <div style={css("display: flex; gap: 8px")}>
                        <input id={"pn"} className={"mono"} defaultValue={"1602847315"} style={css("flex: 1; min-width: 0")} />
                        <button type={"button"} className={"btn"} onClick={v.verify}>
                          {"Verify"}
                        </button>
                      </div>
                    </div>
                    <label className={"fld"}>
                      {"BACB certification number"}
                      <input className={"mono"} defaultValue={"1-21-00000"} />
                    </label>
                    <label className={"fld"}>
                      {"Texas licence (LBA)"}
                      <input className={"mono"} defaultValue={"LBA 000000 · ends 30 Apr 2028"} />
                    </label>
                    <label className={"fld"}>
                      {"Location"}
                      <select>
                        <option>
                          {"Katy"}
                        </option>
                        <option>
                          {"Houston (main)"}
                        </option>
                      </select>
                    </label>
                  </div>
                  {truthy(v.checking) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {"Looking up NPI 1602847315 in the NPPES NPI Registry (live)..."}
                      </div>
                    </>
                  )}
                  {truthy(v.checked) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Found: individual NPI, Rosa Martinez, taxonomy 103K00000X, Katy TX. Source: NPPES, just now. Certification and licence are checked by your staff on the BACB and TDLR lookups and dated here."}
                      </div>
                    </>
                  )}
                  <div style={css("display: flex; gap: 8px")}>
                    <button type={"button"} className={"btnp"} onClick={v.toggleAdd}>
                      {"Save provider"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.toggleAdd}>
                      {"Cancel"}
                    </button>
                  </div>
                </section>
              </>
            )}
            <div role={"tablist"} aria-label={"Provider type"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {truthy(v.isB) && (
              <>
                <section className={"card"} style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Name"}
                        </th>
                        <th>
                          {"NPI"}
                        </th>
                        <th>
                          {"BACB certification"}
                        </th>
                        <th>
                          {"Texas licence"}
                        </th>
                        <th>
                          {"Location"}
                        </th>
                        <th>
                          {"Children"}
                        </th>
                        <th>
                          {"Platform user"}
                        </th>
                        <th>
                          {"Status"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.bcbas || []).map((L2_b, i2) => (
                        <React.Fragment key={i2}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L2_b?.n)}
                            </td>
                            <td className={"mono"}>
                              {s(L2_b?.npi)}
                            </td>
                            <td>
                              {s(L2_b?.cert)}
                            </td>
                            <td>
                              {s(L2_b?.lic)}
                            </td>
                            <td>
                              {s(L2_b?.loc)}
                            </td>
                            <td>
                              {s(L2_b?.kids)}
                            </td>
                            <td>
                              {s(L2_b?.user)}
                            </td>
                            <td>
                              <span className={"pill"} style={css(L2_b?.ss)}>
                                {s(L2_b?.st)}
                              </span>
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                  <div className={"src"} style={css("padding: 10px 12px")}>
                    {"NPI from NPPES (live). Certification and licence dates entered by staff after checking the BACB and TDLR lookups; reminders go out 60 and 30 days before each date."}
                  </div>
                </section>
              </>
            )}
            {truthy(v.isR) && (
              <>
                <section className={"card"} style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Name"}
                        </th>
                        <th>
                          {"RBT certification"}
                        </th>
                        <th>
                          {"Renewal due"}
                        </th>
                        <th>
                          {"Supervising BCBA"}
                        </th>
                        <th>
                          {"Location"}
                        </th>
                        <th>
                          {"Status"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.rbts || []).map((L3_r, i3) => (
                        <React.Fragment key={i3}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L3_r?.n)}
                            </td>
                            <td className={"mono"}>
                              {s(L3_r?.c)}
                            </td>
                            <td>
                              {s(L3_r?.d)}
                            </td>
                            <td>
                              {s(L3_r?.s)}
                            </td>
                            <td>
                              {s(L3_r?.l)}
                            </td>
                            <td>
                              <span className={"pill"} style={css(L3_r?.ss)}>
                                {s(L3_r?.st)}
                              </span>
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                  <div className={"src"} style={css("padding: 10px 12px")}>
                    {"RBTs do not sign in to the platform. They are listed so plans can name who delivers 97153 and so supervision is on record."}
                  </div>
                </section>
              </>
            )}
            <section className={"card"} aria-labelledby={"cr"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"cr"} style={css("margin: 0; font-size: 17px")}>
                {"Payer credentialing for rendering BCBAs"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb mx"}>
                  <thead>
                    <tr>
                      <th>
                        {"Payer"}
                      </th>
                      <th>
                        {"Jordan Lee"}
                      </th>
                      <th>
                        {"Marcus Bell"}
                      </th>
                      <th>
                        {"Rosa Martinez"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.cred || []).map((L4_c, i4) => (
                      <React.Fragment key={i4}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L4_c?.p)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L4_c?.as)}>
                              {s(L4_c?.a)}
                            </span>
                          </td>
                          <td>
                            <span className={"pill"} style={css(L4_c?.bs)}>
                              {s(L4_c?.b)}
                            </span>
                          </td>
                          <td>
                            <span className={"pill"} style={css(L4_c?.cs)}>
                              {s(L4_c?.c)}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Entered by your staff from each payer's credentialing letters. A request naming a BCBA who isn't credentialed with that payer is stopped at the pre-send check."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
