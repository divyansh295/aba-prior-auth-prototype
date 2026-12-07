import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Source library
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class Sources extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', busy: '', msg: '' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', ch = 'background:#FEF3C7;color:#92400E', old = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const r = (doc, payer, st, type, fetched, rules, status) => ({ doc, payer, st, type, fetched, rules, status, ss: status === 'Unchanged' ? ok : status === 'Changed' ? ch : status === 'Fetch failed' ? bad : old });
    const all = [
      r('ABA prior authorization requirements page', 'Texas Children’s Health Plan', 'TX', 'Web page', '2 Jan 2027', 'TX-001, TX-017', 'Unchanged'),
      r('Provider alert: CCP signature for 90-day extension (Apr 2025)', 'Texas Children’s Health Plan', 'TX', 'Bulletin', '2 Jan 2027', 'TX-002 to TX-004', 'Unchanged'),
      r('Autism Services Guideline (Feb 2025)', 'Texas Children’s Health Plan', 'TX', 'Policy', '2 Jan 2027', 'TX-005', 'Unchanged'),
      r('Medicaid ABA Services quick reference (Jul 2022)', 'Community Health Choice', 'TX', 'Guide', '2 Jan 2027', 'TX-007 to TX-010', 'Older than 24 months'),
      r('ABA request form, Initial/Continued Treatment Plan Template (03/2024)', 'BCBS of Texas', 'TX', 'Form', '2 Jan 2027', 'TX-011, TX-012', 'Unchanged'),
      r('ABA prior authorization requirement checklist (04/2024)', 'BCBS of Texas', 'TX', 'Checklist', '2 Jan 2027', 'TX-013', 'Unchanged'),
      r('ABA provider orientation (Dec 2021)', 'Superior HealthPlan', 'TX', 'Training deck', '2 Jan 2027', 'TX-015', 'Older than 24 months'),
      r('Texas ABA supplemental clinical criteria', 'Optum (UHC Community Plan)', 'TX', 'Policy', 'Failed 2 Jan', 'TX-018', 'Fetch failed'),
      r('Behavior Analysis Services information', 'Florida AHCA', 'FL', 'State page', '2 Jan 2027', 'FL-001', 'Unchanged'),
      r('Behavior Analysis provider quick reference guide', 'Sunshine Health', 'FL', 'Guide', '2 Jan 2027', 'FL-002, FL-004 to FL-011', 'Changed'),
      r('Florida SMMC behavioral analysis quick reference', 'Optum (UHC Community Plan)', 'FL', 'Guide', '2 Jan 2027', 'FL-012', 'Unchanged'),
      r('Treatment Plan Request Form for ASD', 'Anthem Blue Cross', 'CA', 'Form', '2 Jan 2027', 'CA-002', 'Unchanged'),
      r('Behavioral health treatment policy CA.CP.BH.104', 'Health Net', 'CA', 'Policy', '2 Jan 2027', 'CA-005', 'Unchanged'),
      r('EPSDT in Medicaid', 'MACPAC', 'All', 'Federal guidance', '2 Jan 2027', 'ALL-001', 'Unchanged'),
      r('Improving prior authorization processes FAQ', 'CMS', 'All', 'Federal rule', '2 Jan 2027', 'ALL-002 to ALL-004', 'Unchanged')
    ];
    const defs = [['all', 'All'], ['TX', 'Texas'], ['FL', 'Florida'], ['CA', 'California'], ['All', 'Federal']];
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: this.state.tab === k ? 'height:34px;padding:0 12px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:34px;padding:0 12px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer' }));
    const go = (label, msg) => { this.setState({ busy: label, msg: '' }); this.t = setTimeout(() => this.setState({ busy: '', msg }), 1300); };
    return { tabs, rows: all.filter((x) => this.state.tab === 'all' || x.st === this.state.tab), busy: !!this.state.busy, busyLabel: this.state.busy, msg: this.state.msg,
      fetch: () => go('Fetching the page and storing a dated copy (public web)...', 'Stored: 14 pages, fetched just now. Not yet linked to any rule.'),
      extract: () => go('Reading the stored copy with AI extraction (LLM, zero retention)...', '9 draft rules created and sent to Rule review, each with its source sentence.') };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"sources"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Source library"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Every payer and state document the rulebook cites, stored as a dated copy and checked for changes every month."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"ad"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <h2 id={"ad"} style={css("margin: 0; font-size: 16px")}>
                {"Add a source"}
              </h2>
              <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end")}>
                <label style={css("flex: 1 1 360px; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Public URL of a payer manual, policy, form or bulletin"}
                  <input defaultValue={"https://www.example-payer.com/providers/aba-prior-auth.pdf"} style={css("height: 40px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 0 10px; font: inherit; font-weight: 400")} />
                </label>
                <button type={"button"} className={"btn"} onClick={v.fetch}>
                  {"Fetch and store"}
                </button>
                <button type={"button"} className={"btnp"} onClick={v.extract}>
                  {"Draft rules with AI"}
                </button>
              </div>
              {truthy(v.busy) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {s(v.busyLabel)}
                  </div>
                </>
              )}
              {truthy(v.msg) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {s(v.msg)}
                  </div>
                </>
              )}
              <span className={"src"}>
                {"Only public documents. Drafted rules go to Rule review with the sentence each came from."}
              </span>
            </section>
            <section aria-label={"Monitor numbers"} style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 12px")}>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Sources watched"}
                </div>
                <div style={css("font-size: 24px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {"22"}
                </div>
                <div className={"src"}>
                  {"Across TX, FL, CA and federal"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Last sweep"}
                </div>
                <div style={css("font-size: 24px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {"2 Jan"}
                </div>
                <div className={"src"}>
                  {"02:00 CT · next 1 Feb"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Changed"}
                </div>
                <div style={css("font-size: 24px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif; color: #B54708")}>
                  {"1"}
                </div>
                <div className={"src"}>
                  {"2 rules sent to review"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Older than 24 months"}
                </div>
                <div style={css("font-size: 24px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif")}>
                  {"4"}
                </div>
                <div className={"src"}>
                  {"Confirm on payer calls"}
                </div>
              </div>
              <div className={"card"} style={css("padding: 14px")}>
                <div style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                  {"Fetch failed"}
                </div>
                <div style={css("font-size: 24px; font-weight: 700; font-family: 'Space Grotesk', Inter, sans-serif; color: #B42318")}>
                  {"1"}
                </div>
                <div className={"src"}>
                  {"Link moved (demo)"}
                </div>
              </div>
            </section>
            <section className={"card"} aria-labelledby={"ch"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px; border-color: #F5C26B")}>
              <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; align-items: center")}>
                <h2 id={"ch"} style={css("margin: 0; font-size: 16px")}>
                  {"Change detected · Sunshine Health BA provider quick reference guide"}
                </h2>
                <A href={"RuleReview.dc.html"} className={"btnp"} style={css("display: inline-flex; align-items: center; text-decoration: none")}>
                  {"Open FL-004 and FL-006 in review"}
                </A>
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 12px; font-size: 13px")}>
                <div style={css("padding: 12px; border-radius: 8px; background: #FEF3F2; display: flex; flex-direction: column; gap: 6px")}>
                  <span style={css("font-weight: 600")}>
                    {"Stored copy · 18 Dec 2026"}
                  </span>
                  <span style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                    {"Fax: BA fax 1-844-208-9113. Use the Treatment/Service Request Forms."}
                  </span>
                </div>
                <div style={css("padding: 12px; border-radius: 8px; background: #ECFDF3; display: flex; flex-direction: column; gap: 6px")}>
                  <span style={css("font-weight: 600")}>
                    {"Live page · 2 Jan 2027"}
                  </span>
                  <span style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                    {"Fax: BA fax [demo: new number]. Use the Treatment/Service Request Forms."}
                  </span>
                </div>
              </div>
              <span className={"src"}>
                {"Demo change for the prototype, not a real update to this payer's page. Rules that cite the changed sentence: FL-004. Rules on the same page: FL-002, FL-005 to FL-011 (FL-006 queued for a quick re-check)."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"lb"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; align-items: center")}>
                <h2 id={"lb"} style={css("margin: 0; font-size: 16px")}>
                  {"Library"}
                </h2>
                <div role={"tablist"} aria-label={"Filter sources"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                  {(v.tabs || []).map((L1_t, i1) => (
                    <React.Fragment key={i1}>
                      <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                        {s(L1_t?.label)}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Document"}
                      </th>
                      <th>
                        {"Payer or body"}
                      </th>
                      <th>
                        {"State"}
                      </th>
                      <th>
                        {"Type"}
                      </th>
                      <th>
                        {"Fetched"}
                      </th>
                      <th>
                        {"Rules citing it"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.rows || []).map((L2_r, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("font-weight: 600; max-width: 300px")}>
                            {s(L2_r?.doc)}
                          </td>
                          <td>
                            {s(L2_r?.payer)}
                          </td>
                          <td>
                            {s(L2_r?.st)}
                          </td>
                          <td>
                            {s(L2_r?.type)}
                          </td>
                          <td style={css("white-space: nowrap")}>
                            {s(L2_r?.fetched)}
                          </td>
                          <td style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                            {s(L2_r?.rules)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L2_r?.ss)}>
                              {s(L2_r?.status)}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Showing the 15 documents that starter rules cite; 7 more are stored for waves 2 and 3."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"sc"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 13px")}>
              <h2 id={"sc"} style={css("margin: 0; font-size: 16px")}>
                {"Monitoring schedule"}
              </h2>
              <span>
                {"Monthly sweep on the 1st at 02:00 CT. Weekly for any source that changed in the last 90 days. A rule not re-verified for 180 days shows as stale in every case that uses it."}
              </span>
              <span>
                {"Alerts go to the rulebook analysts (Ravi P., Ananya K.) and the super admin."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
