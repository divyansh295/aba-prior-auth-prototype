import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Clinics
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:11px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class Clinics extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', sel: 0, showAdd: false, npi: 0, prov: 0 }; }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const done = (label, when) => ({ label, when, state: 'Done', style: ok });
    const todo = (label, when) => ({ label, when, state: 'To do', style: neutral });
    const tx = [
      { n: 'Community Health Choice', lob: 'Medicaid', rule: 'Verified', rs: ok, ch: 'Fax, CCP form', del: 'Not needed (fax)' },
      { n: 'Texas Children’s Health Plan', lob: 'Medicaid', rule: 'In review', rs: warn, ch: 'Unknown, task open', del: 'Granted · Meera S.' },
      { n: 'Superior HealthPlan', lob: 'Medicaid', rule: 'In review', rs: warn, ch: 'Fax with Superior templates', del: 'Granted · Meera S.' },
      { n: 'UnitedHealthcare Community Plan', lob: 'Medicaid', rule: 'Unknown', rs: bad, ch: 'Unknown, task open', del: 'Requested 28 Dec' },
      { n: 'Blue Cross and Blue Shield of Texas', lob: 'Medicaid', rule: 'Verified', rs: ok, ch: 'Fax, BCBSTX template', del: 'Not needed (fax)' },
      { n: 'Blue Cross and Blue Shield of Texas', lob: 'Commercial', rule: 'Found in source', rs: info, ch: 'Portal until Availity 278 is live', del: 'Availity user added' },
      { n: 'UnitedHealthcare / Optum', lob: 'Commercial', rule: 'Found in source', rs: info, ch: 'Provider Express portal', del: 'Granted · Meera S.' },
      { n: 'Aetna', lob: 'Commercial', rule: 'Unknown', rs: bad, ch: 'Unknown, task open', del: 'Not requested' }
    ];
    const clinics = [
      { name: 'Bright Steps ABA', legal: 'Bright Steps ABA PLLC', npi: '1234567893', tin: '00-0000000', loc: 'Houston, TX · 1 location', state: 'TX', status: 'Live pilot', style: ok, onb: '4 of 4', plan: 'Pilot', kids: '46', users: '6', baa: 'Signed 2 Dec 2026', fax: '(713) 555-0100', faxState: 'live since 3 Dec 2026', group: 'live',
        steps: [done('BAA signed', '2 Dec 2026'), done('Inbound fax number live', '3 Dec 2026'), done('Payer list confirmed (8 payers)', '7 Dec 2026'), done('Test case run end to end', '10 Dec 2026')],
        usage: [{ k: 'Active children', v: '46' }, { k: 'Requests sent', v: '29' }, { k: 'Fax pages', v: '412' }, { k: 'AI call minutes', v: '138' }], payers: tx },
      { name: 'Lone Star Learning Center', legal: 'Lone Star Learning Center LLC', npi: '1666025808', tin: '00-0000000', loc: 'San Antonio, TX · 1 location', state: 'TX', status: 'Onboarding', style: info, onb: '3 of 4', plan: 'Pilot', kids: '0', users: '3', baa: 'Signed 28 Dec 2026', fax: '(210) 555-0140', faxState: 'live since 30 Dec 2026', group: 'onb',
        steps: [done('BAA signed', '28 Dec 2026'), done('Inbound fax number live', '30 Dec 2026'), done('Payer list confirmed (6 payers)', '2 Jan 2027'), todo('Test case run end to end', 'Booked 6 Jan')],
        usage: [{ k: 'Active children', v: '0' }, { k: 'Requests sent', v: '0' }, { k: 'Fax pages', v: '3' }, { k: 'AI call minutes', v: '0' }], payers: tx.slice(0, 6) },
      { name: 'Gulf Coast Autism Partners', legal: 'Gulf Coast Autism Partners Inc.', npi: 'Pending', tin: 'Pending', loc: 'Tampa, FL · 2 locations', state: 'FL', status: 'Onboarding', style: warn, onb: '1 of 4', plan: 'Growth', kids: '0', users: '1', baa: 'Out for signature', fax: 'Not provisioned', faxState: 'waiting for BAA', group: 'onb',
        steps: [todo('BAA signed', 'Sent 30 Dec'), todo('Inbound fax number live', 'After BAA'), done('Payer list drafted (Florida wave 2)', '30 Dec 2026'), todo('Test case run end to end', 'Not booked')],
        usage: [{ k: 'Active children', v: '0' }, { k: 'Requests sent', v: '0' }, { k: 'Fax pages', v: '0' }, { k: 'AI call minutes', v: '0' }],
        payers: [{ n: 'Sunshine Health', lob: 'Medicaid', rule: 'Re-verify', rs: warn, ch: 'Portal, Availity or fax', del: 'Not requested' }, { n: 'UnitedHealthcare Community Plan of Florida', lob: 'Medicaid', rule: 'Found in source', rs: info, ch: 'Provider Express portal only', del: 'Not requested' }, { n: 'Florida Blue', lob: 'Commercial', rule: 'Unknown', rs: bad, ch: 'Unknown', del: 'Not requested' }] }
    ];
    const tabDefs = [['all', 'All 3'], ['live', 'Live 1'], ['onb', 'Onboarding 2'], ['sus', 'Suspended 0']];
    const tabs = tabDefs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: this.state.tab === k ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer' }));
    const rows = clinics.map((c, i) => ({ ...c, pick: () => this.setState({ sel: i }), rowStyle: this.state.sel === i ? 'background:#F0F6FD' : '' })).filter((c) => this.state.tab === 'all' || c.group === this.state.tab);
    const checkNpi = () => { this.setState({ npi: 1 }); this.t1 = setTimeout(() => this.setState({ npi: 2 }), 1200); };
    const provision = () => { this.setState({ prov: 1 }); this.t2 = setTimeout(() => this.setState({ prov: 2 }), 1200); };
    return { tabs, rows, sel: clinics[this.state.sel], showAdd: this.state.showAdd, toggleAdd: () => this.setState({ showAdd: !this.state.showAdd, npi: 0 }), checkNpi, npiChecking: this.state.npi === 1, npiDone: this.state.npi === 2, provision, provisioning: this.state.prov === 1, provisioned: this.state.prov === 2 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"clinics"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Clinics"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Every clinic on the platform: onboarding, fax lines, payers, delegation and usage. Patient details are never shown here."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.toggleAdd}>
                {"Add clinic"}
              </button>
            </header>
            {truthy(v.showAdd) && (
              <>
                <section className={"card"} aria-labelledby={"add"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px; border-color: #9CC3EA")}>
                  <h2 id={"add"} style={css("margin: 0; font-size: 17px")}>
                    {"New clinic"}
                  </h2>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 14px")}>
                    <label className={"fld"}>
                      {"Legal name"}
                      <input defaultValue={"Lone Star Learning Center LLC"} />
                    </label>
                    <div className={"fld"}>
                      <label htmlFor={"npi"}>
                        {"Group NPI"}
                      </label>
                      <div style={css("display: flex; gap: 8px")}>
                        <input id={"npi"} defaultValue={"1666025808"} style={css("flex: 1; font-family: 'IBM Plex Mono', monospace")} />
                        <button type={"button"} className={"btn"} onClick={v.checkNpi}>
                          {"Verify in NPPES"}
                        </button>
                      </div>
                    </div>
                    <label className={"fld"}>
                      {"Tax ID"}
                      <input defaultValue={"00-0000000"} />
                    </label>
                    <label className={"fld"}>
                      {"State"}
                      <select>
                        <option>
                          {"Texas"}
                        </option>
                        <option>
                          {"Florida"}
                        </option>
                        <option>
                          {"California"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Plan"}
                      <select>
                        <option>
                          {"Pilot · up to 60 active children"}
                        </option>
                        <option>
                          {"Growth · up to 250"}
                        </option>
                        <option>
                          {"Enterprise"}
                        </option>
                      </select>
                    </label>
                    <label className={"fld"}>
                      {"Clinic admin email"}
                      <input defaultValue={"ops@lonestar.example"} />
                    </label>
                  </div>
                  {truthy(v.npiChecking) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {"Looking up NPI 1666025808 in the NPPES NPI Registry (live)..."}
                      </div>
                    </>
                  )}
                  {truthy(v.npiDone) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"Found: organization NPI, taxonomy 103K00000X behavior analyst, San Antonio TX. Source: NPPES, checked just now."}
                      </div>
                    </>
                  )}
                  <label style={css("display: flex; gap: 8px; align-items: center; font-size: 14px")}>
                    <input type={"checkbox"} defaultChecked={true} style={css("width: 18px; height: 18px")} />
                    {" Send the business associate agreement for e-signature now"}
                  </label>
                  <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btnp"} onClick={v.toggleAdd}>
                      {"Create clinic and send BAA"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.toggleAdd}>
                      {"Cancel"}
                    </button>
                  </div>
                </section>
              </>
            )}
            <div role={"tablist"} aria-label={"Filter clinics"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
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
                      {"Clinic"}
                    </th>
                    <th>
                      {"State"}
                    </th>
                    <th>
                      {"Status"}
                    </th>
                    <th>
                      {"Onboarding"}
                    </th>
                    <th>
                      {"Plan"}
                    </th>
                    <th>
                      {"Active children"}
                    </th>
                    <th>
                      {"Users"}
                    </th>
                    <th>
                      {"BAA"}
                    </th>
                    <th>
                      <span style={css("position: absolute; left: -9999px")}>
                        {"Open"}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(v.rows || []).map((L2_c, i2) => (
                    <React.Fragment key={i2}>
                      <tr style={css(L2_c?.rowStyle)}>
                        <td style={css("font-weight: 600")}>
                          {s(L2_c?.name)}
                        </td>
                        <td>
                          {s(L2_c?.state)}
                        </td>
                        <td>
                          <span className={"pill"} style={css(L2_c?.style)}>
                            {s(L2_c?.status)}
                          </span>
                        </td>
                        <td>
                          {s(L2_c?.onb)}
                        </td>
                        <td>
                          {s(L2_c?.plan)}
                        </td>
                        <td>
                          {s(L2_c?.kids)}
                        </td>
                        <td>
                          {s(L2_c?.users)}
                        </td>
                        <td>
                          {s(L2_c?.baa)}
                        </td>
                        <td>
                          <button type={"button"} className={"btn"} onClick={L2_c?.pick} style={css("height: 32px; font-size: 13px")}>
                            {"View"}
                          </button>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </section>
            <section className={"card"} aria-labelledby={"dt"} style={css("padding: 20px; display: flex; flex-direction: column; gap: 18px")}>
              <div style={css("display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"dt"} style={css("margin: 0; font-size: 20px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.sel?.name)}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.sel?.legal)}{" · NPI "}
                    <span style={css("font-family: 'IBM Plex Mono', monospace")}>
                      {s(v.sel?.npi)}
                    </span>
                    {" · Tax ID "}{s(v.sel?.tin)}{" · "}{s(v.sel?.loc)}
                  </span>
                </div>
                <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                  <A href={"Audit.dc.html"} className={"btn"} style={css("display: inline-flex; align-items: center; text-decoration: none")}>
                    {"Request support access"}
                  </A>
                  <button type={"button"} className={"btn"} style={css("color: #B42318; border-color: #F3B8B2")}>
                    {"Suspend clinic"}
                  </button>
                </div>
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 16px")}>
                <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                  <h3 style={css("margin: 0; font-size: 15px")}>
                    {"Onboarding checklist"}
                  </h3>
                  {(v.sel?.steps || []).map((L3_s, i3) => (
                    <React.Fragment key={i3}>
                      <div style={css("display: flex; gap: 10px; align-items: center; font-size: 13px; padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                        <span className={"pill"} style={css(L3_s?.style)}>
                          {s(L3_s?.state)}
                        </span>
                        <span style={css("flex: 1")}>
                          {s(L3_s?.label)}
                        </span>
                        <span className={"src"}>
                          {s(L3_s?.when)}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                  <h3 style={css("margin: 0; font-size: 15px")}>
                    {"Fax lines"}
                  </h3>
                  <div style={css("font-size: 13px; padding: 10px; border: 1px solid #EEF2F6; border-radius: 8px; display: flex; flex-direction: column; gap: 4px")}>
                    <span>
                      {"Inbound: "}
                      <span style={css("font-family: 'IBM Plex Mono', monospace")}>
                        {s(v.sel?.fax)}
                      </span>
                      {" · "}{s(v.sel?.faxState)}
                    </span>
                    <span className={"src"}>
                      {"Routes to this clinic's inbox only · source: fax API number registry"}
                    </span>
                  </div>
                  <button type={"button"} className={"btn"} onClick={v.provision}>
                    {"Provision another number"}
                  </button>
                  {truthy(v.provisioning) && (
                    <>
                      <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                        {"Requesting a local number from the fax API (live)..."}
                      </div>
                    </>
                  )}
                  {truthy(v.provisioned) && (
                    <>
                      <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                        {"(713) 555-0177 reserved for the second location. Webhook attached. Source: fax API, just now."}
                      </div>
                    </>
                  )}
                  <h3 style={css("margin: 8px 0 0; font-size: 15px")}>
                    {"Usage this month"}
                  </h3>
                  <div style={css("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 13px")}>
                    {(v.sel?.usage || []).map((L4_u, i4) => (
                      <React.Fragment key={i4}>
                        <div style={css("padding: 10px; background: #F8FAFC; border-radius: 8px")}>
                          <div style={css("font-size: 18px; font-weight: 700")}>
                            {s(L4_u?.v)}
                          </div>
                          <div style={css("color: #334155")}>
                            {s(L4_u?.k)}
                          </div>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <span className={"src"}>
                    {"Source: usage meter (billing)"}
                  </span>
                </div>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                <h3 style={css("margin: 0; font-size: 15px")}>
                  {"Payers in network and portal delegation"}
                </h3>
                <div style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Payer"}
                        </th>
                        <th>
                          {"Line of business"}
                        </th>
                        <th>
                          {"Rule set"}
                        </th>
                        <th>
                          {"Channel from rulebook"}
                        </th>
                        <th>
                          {"Portal delegation to our desk"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.sel?.payers || []).map((L5_p, i5) => (
                        <React.Fragment key={i5}>
                          <tr>
                            <td style={css("font-weight: 600")}>
                              {s(L5_p?.n)}
                            </td>
                            <td>
                              {s(L5_p?.lob)}
                            </td>
                            <td>
                              <span className={"pill"} style={css(L5_p?.rs)}>
                                {s(L5_p?.rule)}
                              </span>
                            </td>
                            <td>
                              {s(L5_p?.ch)}
                            </td>
                            <td>
                              {s(L5_p?.del)}
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
                <span className={"src"}>
                  {"Delegation means the clinic's portal admin added a named login for our authorization desk. No shared logins."}
                </span>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
