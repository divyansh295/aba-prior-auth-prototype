import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Integrations
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{min-height:36px;padding:0 12px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer}";

export default class Integrations extends DCLogic {
  constructor(props) { super(props); this.state = { busy: -1, done: {} }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const live = 'background:#DCFCE7;color:#166534', sb = 'background:#E0F2FE;color:#075985', test = 'background:#F3E8FF;color:#6B21A8', ns = 'background:#EEF2F6;color:#334155', prog = 'background:#FEF3C7;color:#92400E';
    const defs = [
      ['Availity', 'Eligibility live; IsAuthRequired, 278 and attachments in sandbox', 'Live', live, 'Signed 20 Nov 2026', '0.8%', 'Sending a 270 for the test member to Availity (live) and a 278 to the sandbox...', '271 returned in 1.4 s with prior authorization flag Y; sandbox 278 accepted.'],
      ['Stedi', 'Backup eligibility and the prototype', 'Test mode', test, 'Paid HIPAA account pending', '0%', 'Sending a mock eligibility request to Stedi (test mode)...', 'Mock 271 returned in 0.6 s.'],
      ['Fax API', 'Send forms and packets; receive faxes on 3 numbers', 'Live', live, 'Signed · renews 25 Jan 2027', '2.2%', 'Sending a 1-page test fax to our own inbound number (live)...', 'Delivered and received back in 48 s; barcode read.'],
      ['Voice agent (Retell AI)', 'Doctor follow-up calls; payer status calls later', 'Live', live, 'Self-serve BAA signed', '0%', 'Placing a test call to our own line with script v2.1 (live)...', 'Call completed; outcome code RECEIVED_PENDING returned.'],
      ['NPPES NPI Registry', 'Doctor directory lookups', 'Live', live, 'Not needed (public data)', '0%', 'Looking up NPI 1555014707 in NPPES (live)...', 'Found Lisa Nguyen, MD; fax matches the directory.'],
      ['Email and SMS', 'Parent secure links and staff notices', 'Live', live, 'Signed 1 Dec 2026', '0.4%', 'Sending a test text with a secure link to the team phone (live)...', 'Delivered in 3 s.'],
      ['Document AI', 'Read, classify and match inbound faxes', 'Live', live, 'Cloud BAA, US region', '0%', 'Reading sample fax S05 with document AI...', 'Signed CCP form, barcode BS-C-000457, confidence 0.99.'],
      ['LLM, zero retention', 'Plan drafts, rule extraction, letter parsing', 'Live', live, 'Cloud BAA, US region', '0%', 'Running the letter parser on sample S02 (LLM, zero retention)...', 'Denial parsed: 3 structured reasons, 2 deadlines.'],
      ['E-signature', 'Parent consents; doctors only where payers accept it', 'Sandbox', sb, 'In negotiation', '0%', 'Creating a test envelope in the e-signature sandbox...', 'Envelope created and signed in test.']
    ];
    const vendors = defs.map(([name, use, mode, ms, baa, err, testLabel, testResult], k) => ({ name, use, mode, ms, baa, err, testLabel, testResult, busy: this.state.busy === k, done: !!this.state.done[k] && this.state.busy !== k,
      run: () => { this.setState({ busy: k }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ busy: -1, done: { ...this.state.done, [k]: true } }), 1300); } }));
    const p = (n, l, d, st, ss, ch, crd, dtr, pas) => ({ n, l, d, st, ss, ch, crd: crd || 'Not published', dtr: dtr || 'Not published', pas: pas || 'Not published' });
    const payers = [
      p('Community Health Choice', 'Medicaid TX', '1 Sep 2027', 'Not started', ns, 'Fax'),
      p('Texas Children’s Health Plan', 'Medicaid TX', '1 Sep 2027', 'Not started', ns, 'Fax (rule Unknown)'),
      p('Superior HealthPlan', 'Medicaid TX', '1 Sep 2027', 'Not started', ns, 'Fax'),
      p('UHC Community Plan of Texas', 'Medicaid TX', '1 Sep 2027', 'Not started', ns, 'Portal (rule Unknown)'),
      p('BCBS of Texas', 'Medicaid TX', '1 Sep 2027', 'Not started', ns, 'Fax'),
      p('Sunshine Health', 'Medicaid FL', '1 Oct 2027', 'Not started', ns, 'Portal, Availity or fax'),
      p('UHC Community Plan of Florida', 'Medicaid FL', '1 Oct 2027', 'Not started', ns, 'Provider Express portal'),
      p('Molina Healthcare of Florida', 'Medicaid FL', '1 Oct 2027', 'Not started', ns, 'Availity portal'),
      p('Simply Healthcare', 'Medicaid FL', '1 Oct 2027', 'Not started', ns, 'Unknown'),
      p('Humana Healthy Horizons', 'Medicaid FL', '1 Oct 2027', 'Not started', ns, 'Unknown'),
      p('Anthem Blue Cross', 'Medi-Cal CA', 'Confirm rating period', 'Sandbox requested (demo)', prog, 'Availity', 'Published (demo)', 'Published (demo)', 'Not published'),
      p('Health Net', 'Medi-Cal CA', 'Confirm rating period', 'Not started', ns, 'Unknown')
    ];
    return { vendors, payers };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"integrations"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Integrations"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Vendor connections, their mode and BAA, the payer API registry for 2027, and the order the submission router tries channels."}
              </p>
            </header>
            <section aria-labelledby={"vc"} style={css("display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"vc"} style={css("margin: 0; font-size: 17px")}>
                {"Vendor connections"}
              </h2>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 12px")}>
                {(v.vendors || []).map((L1_v, i1) => (
                  <React.Fragment key={i1}>
                    <div className={"card"} style={css("padding: 14px; display: flex; flex-direction: column; gap: 8px")}>
                      <div style={css("display: flex; justify-content: space-between; gap: 8px; align-items: center")}>
                        <span style={css("font-weight: 700; font-size: 14px")}>
                          {s(L1_v?.name)}
                        </span>
                        <span className={"pill"} style={css(L1_v?.ms)}>
                          {s(L1_v?.mode)}
                        </span>
                      </div>
                      <span style={css("font-size: 12px; color: #334155")}>
                        {s(L1_v?.use)}
                      </span>
                      <div style={css("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; font-size: 12px")}>
                        <span>
                          <span style={css("color: #556274")}>
                            {"BAA"}
                          </span>
                          <br />
                          {s(L1_v?.baa)}
                        </span>
                        <span>
                          <span style={css("color: #556274")}>
                            {"Errors, 24 h"}
                          </span>
                          <br />
                          {s(L1_v?.err)}
                        </span>
                      </div>
                      <button type={"button"} className={"btn"} onClick={L1_v?.run} style={css("align-self: flex-start")}>
                        {"Run test"}
                      </button>
                      {truthy(L1_v?.busy) && (
                        <>
                          <div role={"status"} style={css("padding: 8px 10px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 12px")}>
                            {s(L1_v?.testLabel)}
                          </div>
                        </>
                      )}
                      {truthy(L1_v?.done) && (
                        <>
                          <div style={css("padding: 8px 10px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 12px")}>
                            {s(L1_v?.testResult)}
                          </div>
                        </>
                      )}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </section>
            <section className={"card"} aria-labelledby={"pr"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center")}>
                <h2 id={"pr"} style={css("margin: 0; font-size: 17px")}>
                  {"Payer prior authorization API registry"}
                </h2>
                <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                  {"0 of 12 live"}
                </span>
              </div>
              <p style={css("margin: 0; font-size: 13px; color: #334155")}>
                {"Medicaid plans must offer the API from their first rating period that starts on or after 1 Jan 2027: 1 Sep 2027 in Texas and 1 Oct 2027 in Florida. Employer plans are not covered."}
              </p>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Payer"}
                      </th>
                      <th>
                        {"Line"}
                      </th>
                      <th>
                        {"Required by"}
                      </th>
                      <th>
                        {"CRD"}
                      </th>
                      <th>
                        {"DTR"}
                      </th>
                      <th>
                        {"PAS"}
                      </th>
                      <th>
                        {"Our status"}
                      </th>
                      <th>
                        {"Router channel today"}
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
                            {s(L2_p?.l)}
                          </td>
                          <td style={css("white-space: nowrap")}>
                            {s(L2_p?.d)}
                          </td>
                          <td>
                            {s(L2_p?.crd)}
                          </td>
                          <td>
                            {s(L2_p?.dtr)}
                          </td>
                          <td>
                            {s(L2_p?.pas)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L2_p?.ss)}>
                              {s(L2_p?.st)}
                            </span>
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L2_p?.ch)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Endpoint and test status are entered by our team after each payer's developer onboarding. Source: payer integration registry."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"ro"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ro"} style={css("margin: 0; font-size: 17px")}>
                {"Submission router order"}
              </h2>
              <ol style={css("margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 13px")}>
                <li>
                  <b>
                    {"Payer FHIR API (PAS)"}
                  </b>
                  {" when the registry says production and our tests passed for that payer and line."}
                </li>
                <li>
                  <b>
                    {"Availity 278 with attachments"}
                  </b>
                  {" when the rulebook says the payer accepts ABA that way and IsAuthRequired agrees."}
                </li>
                <li>
                  <b>
                    {"Payer portal, staff-assisted"}
                  </b>
                  {" with copy-ready fields and the clinic's delegated login."}
                </li>
                <li>
                  <b>
                    {"Fax"}
                  </b>
                  {" with cover sheet and case barcode; delivery receipt saved."}
                </li>
              </ol>
              <span className={"src"}>
                {"A payer's rulebook rule can override the order. Fax and portal stay on for each payer until its API has handled 50 requests without errors."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"er"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"er"} style={css("margin: 0; font-size: 17px")}>
                {"Recent errors"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"When"}
                      </th>
                      <th>
                        {"Integration"}
                      </th>
                      <th>
                        {"What happened"}
                      </th>
                      <th>
                        {"What the platform did"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        {"31 Dec, 9:40 am"}
                      </td>
                      <td>
                        {"Fax API"}
                      </td>
                      <td>
                        {"Busy signal 3 times to (713) 555-0401"}
                      </td>
                      <td>
                        {"Marked the number Unverified; task to the desk"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        {"30 Dec, 9:12 am"}
                      </td>
                      <td>
                        {"Fax API"}
                      </td>
                      <td>
                        {"Busy signal 3 times to (713) 555-0401"}
                      </td>
                      <td>
                        {"Retried twice, 10 minutes apart"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        {"29 Dec, 4:02 pm"}
                      </td>
                      <td>
                        {"Availity (live)"}
                      </td>
                      <td>
                        {"Timeout on eligibility after 30 s"}
                      </td>
                      <td>
                        {"Retried through Stedi (test mode): succeeded"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        {"28 Dec, 11:15 am"}
                      </td>
                      <td>
                        {"Email and SMS"}
                      </td>
                      <td>
                        {"1 bounced parent email"}
                      </td>
                      <td>
                        {"Sent the same link by text; staff task created"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </>
    );
  }
}
