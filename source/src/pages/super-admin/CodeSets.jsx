import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Code sets
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace;font-size:12px}";

export default class CodeSets extends DCLogic {
  constructor(props) { super(props); this.state = { checked: false }; }
  renderVals() {
    const nw = 'background:#E0F2FE;color:#075985', rv = 'background:#FEF3C7;color:#92400E', del = 'background:#FEE2E2;color:#991B1B', same = 'background:#EEF2F6;color:#334155';
    const c = (code, what, who, unit, when, change) => ({ code, what, who, unit, when, change, cs: change === 'New' ? nw : change === 'Deleted' ? del : change === 'Descriptor revised' ? rv : same });
    const Y = { t: 'Yes', s: 'background:#DCFCE7;color:#166534' }, N = { t: 'No', s: 'background:#FEE2E2;color:#991B1B' }, U = { t: 'Unknown', s: 'background:#FEF3C7;color:#92400E' };
    return {
      check: () => this.setState({ checked: true }), checked: this.state.checked,
      codes: [
        c('97151', 'Behavior identification assessment by the BCBA', 'QHP', '15 min', 'In force', 'No change described'),
        c('97152', 'Supporting assessment by a technician', 'Technician', '15 min', 'In force', 'Descriptor revised'),
        c('97153', 'Treatment by protocol, technician, one child', 'Technician', '15 min', 'In force', 'Descriptor revised'),
        c('97154', 'Group treatment by protocol, technician', 'Technician', '15 min', 'In force', 'Descriptor revised'),
        c('97155', 'Direction of the technician and analysis by the BCBA', 'QHP', '15 min', 'In force', 'Descriptor revised'),
        c('97156', 'Family guidance with analysis', 'QHP', '15 min', 'In force', 'Descriptor revised'),
        c('97157', 'Multiple-family group guidance with analysis', 'QHP', '15 min', 'In force', 'Descriptor revised'),
        c('97158', 'Group treatment with analysis by the BCBA', 'QHP', '15 min', 'In force', 'Descriptor revised'),
        c('97173', 'Direct treatment with analysis by the BCBA, one child', 'QHP', '15 min', 'From 1 Jan 2027', 'New'),
        c('97180', 'Non-face-to-face BCBA work: data review, plan changes, technician training', 'QHP', '15 min', 'From 1 Jan 2027', 'New'),
        c('97148', 'Harmful-behavior assessment, two technicians, customized setting', 'Technicians', '15 min', 'From 1 Jan 2027', 'New'),
        c('97149', 'Each extra technician with 97148', 'Technicians', '15 min', 'From 1 Jan 2027', 'New'),
        c('97159', 'Harmful-behavior treatment, two technicians, customized setting', 'Technicians', '15 min', 'From 1 Jan 2027', 'New'),
        c('97160', 'Each extra technician with 97159', 'Technicians', '15 min', 'From 1 Jan 2027', 'New'),
        c('0362T', 'Old Category III harmful-behavior assessment', 'Technicians', '15 min', 'Until 31 Dec 2026', 'Deleted'),
        c('0373T', 'Old Category III harmful-behavior treatment', 'Technicians', '15 min', 'Until 31 Dec 2026', 'Deleted')
      ],
      fee: [
        { p: 'Community Health Choice · Medicaid', c: [U, U, U, U], d: 'Call task open' },
        { p: 'Texas Children’s Health Plan · Medicaid', c: [U, U, U, U], d: 'Call task open' },
        { p: 'Superior HealthPlan · Medicaid', c: [U, U, U, U], d: 'Call task open' },
        { p: 'UHC Community Plan of Texas · Medicaid', c: [U, U, U, U], d: 'Call task open' },
        { p: 'BCBS of Texas · Medicaid', c: [U, U, U, U], d: 'Call task open' },
        { p: 'BCBS of Texas · Commercial', c: [U, U, U, U], d: 'Not yet asked' },
        { p: 'UnitedHealthcare / Optum · Commercial', c: [U, U, U, U], d: 'Not yet asked' },
        { p: 'Bayou Kids Health Plan (demo payer)', c: [N, N, Y, Y], d: 'Demo values for the prototype' }
      ]
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"codes"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Code sets"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Procedure, diagnosis, place-of-service and service type codes. Every request uses the codes in force on its dates of service."}
              </p>
            </header>
            <section aria-label={"Licences"} style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 12px")}>
              <div className={"card"} style={css("padding: 14px; display: flex; flex-direction: column; gap: 4px")}>
                <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"AMA CPT licence"}
                </span>
                <span style={css("font-size: 16px; font-weight: 700")}>
                  {"Developer licence active"}
                </span>
                <span className={"src"}>
                  {"Distribution licence needed before go-live · source: compliance register"}
                </span>
              </div>
              <div className={"card"} style={css("padding: 14px; display: flex; flex-direction: column; gap: 4px")}>
                <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"CPT set in force today"}
                </span>
                <span style={css("font-size: 16px; font-weight: 700")}>
                  {"CPT 2027 since 1 Jan 2027"}
                </span>
                <span className={"src"}>
                  {"Six new adaptive behavior codes; 0362T and 0373T deleted"}
                </span>
              </div>
              <div className={"card"} style={css("padding: 14px; display: flex; flex-direction: column; gap: 4px")}>
                <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Approvals crossing 1 Jan 2027"}
                </span>
                <span style={css("font-size: 16px; font-weight: 700")}>
                  {"12 · 1 needs action"}
                </span>
                <span className={"src"}>
                  {"Mason T. has 0373T after 31 Dec; ask the payer how to continue"}
                </span>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"ck"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ck"} style={css("margin: 0; font-size: 16px")}>
                {"Check a code for a date of service"}
              </h2>
              <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end")}>
                <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Code"}
                  <input defaultValue={"0362T"} className={"mono"} style={css("height: 40px; width: 140px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 0 10px")} />
                </label>
                <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Date of service"}
                  <input type={"date"} defaultValue={"2027-02-10"} style={css("height: 40px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 0 10px; font: inherit")} />
                </label>
                <label style={css("display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Payer"}
                  <select style={css("height: 40px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 0 8px; font: inherit")}>
                    <option>
                      {"Community Health Choice · Medicaid"}
                    </option>
                    <option>
                      {"BCBS of Texas · Commercial"}
                    </option>
                  </select>
                </label>
                <button type={"button"} className={"btnp"} onClick={v.check}>
                  {"Check"}
                </button>
              </div>
              {truthy(v.checked) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #FEF3F2; color: #991B1B; font-size: 13px")}>
                    {"0362T was deleted on 1 Jan 2027. For harmful-behavior assessment use 97148, and 97149 for each extra technician, if this payer has added them. Fee schedule for this payer: Unknown, task open. Source: code library, CPT 2027."}
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"ab"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ab"} style={css("margin: 0; font-size: 16px")}>
                {"Adaptive behavior services"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Code"}
                      </th>
                      <th>
                        {"In short (our wording)"}
                      </th>
                      <th>
                        {"Who"}
                      </th>
                      <th>
                        {"Unit"}
                      </th>
                      <th>
                        {"In force"}
                      </th>
                      <th>
                        {"2027 change"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.codes || []).map((L1_c, i1) => (
                      <React.Fragment key={i1}>
                        <tr>
                          <td className={"mono"} style={css("font-weight: 600")}>
                            {s(L1_c?.code)}
                          </td>
                          <td>
                            {s(L1_c?.what)}
                          </td>
                          <td>
                            {s(L1_c?.who)}
                          </td>
                          <td>
                            {s(L1_c?.unit)}
                          </td>
                          <td style={css("white-space: nowrap")}>
                            {s(L1_c?.when)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L1_c?.cs)}>
                              {s(L1_c?.change)}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"}>
                {"Short descriptions are our own summaries for staff; the licensed CPT descriptors show only inside the coding view. Source: AMA CPT 2027 release, 9 Sep 2026."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"fs"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"fs"} style={css("margin: 0; font-size: 16px")}>
                {"New codes on wave 1 payers' fee schedules"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Payer"}
                      </th>
                      <th>
                        {"97173"}
                      </th>
                      <th>
                        {"97180"}
                      </th>
                      <th>
                        {"97148 and 97149"}
                      </th>
                      <th>
                        {"97159 and 97160"}
                      </th>
                      <th>
                        {"Checked"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.fee || []).map((L2_f, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L2_f?.p)}
                          </td>
                          {(L2_f?.c || []).map((L3_x, i3) => (
                            <React.Fragment key={i3}>
                              <td>
                                <span className={"pill"} style={css(L3_x?.s)}>
                                  {s(L3_x?.t)}
                                </span>
                              </td>
                            </React.Fragment>
                          ))}
                          <td style={css("color: #334155")}>
                            {s(L2_f?.d)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"}>
                {"Plan drafts never request a code marked No; Unknown asks the BCBA to confirm. Source: rulebook fee-schedule rules and payer bulletins."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"ot"} style={css("padding: 18px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 14px; font-size: 13px")}>
              <h2 id={"ot"} style={css("margin: 0; font-size: 16px; grid-column: 1 / -1")}>
                {"Other code sets"}
              </h2>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <span style={css("font-weight: 600")}>
                  {"Diagnosis (ICD-10-CM)"}
                </span>
                <span>
                  <span className={"mono"}>
                    {"F84.0"}
                  </span>
                  {" autistic disorder; related F84 codes kept for evaluations that use them"}
                </span>
                <span className={"src"}>
                  {"Free code set · FY2027 version"}
                </span>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <span style={css("font-weight: 600")}>
                  {"Place of service"}
                </span>
                <span>
                  <span className={"mono"}>
                    {"11"}
                  </span>
                  {" office · "}
                  <span className={"mono"}>
                    {"12"}
                  </span>
                  {" home · "}
                  <span className={"mono"}>
                    {"03"}
                  </span>
                  {" school · "}
                  <span className={"mono"}>
                    {"99"}
                  </span>
                  {" other · "}
                  <span className={"mono"}>
                    {"02"}
                  </span>
                  {" and "}
                  <span className={"mono"}>
                    {"10"}
                  </span>
                  {" telehealth"}
                </span>
                <span className={"src"}>
                  {"Telehealth use follows each payer's rule"}
                </span>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <span style={css("font-weight: 600")}>
                  {"Eligibility service type codes"}
                </span>
                <span>
                  <span className={"mono"}>
                    {"BD"}
                  </span>
                  {" first, then "}
                  <span className={"mono"}>
                    {"MH"}
                  </span>
                  {"; "}
                  <span className={"mono"}>
                    {"30"}
                  </span>
                  {" for general coverage"}
                </span>
                <span className={"src"}>
                  {"Rule ALL-006"}
                </span>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
