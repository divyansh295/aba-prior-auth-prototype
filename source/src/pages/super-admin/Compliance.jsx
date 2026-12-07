import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Compliance and BAAs
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}";

export default class Compliance extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all' }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', pend = 'background:#FEF3C7;color:#92400E', due = 'background:#FEE2E2;color:#991B1B', ns = 'background:#EEF2F6;color:#334155', prog = 'background:#E0F2FE;color:#075985';
    const b = (p, role, cov, signed, renew, st, kind) => ({ p, role, cov, signed, renew, st, kind, ss: st === 'Active' ? ok : st === 'Renewal due' ? due : st === 'Not needed' ? ns : pend });
    const all = [
      b('Bright Steps ABA', 'Clinic (covered entity)', 'All platform services; de-identification clause', '2 Dec 2026', '2 Dec 2027', 'Active', 'clinic'),
      b('Lone Star Learning Center', 'Clinic (covered entity)', 'All platform services; no pooling', '28 Dec 2026', '28 Dec 2027', 'Active', 'clinic'),
      b('Gulf Coast Autism Partners', 'Clinic (covered entity)', 'All platform services', 'Sent 30 Dec 2026', '-', 'Out for signature', 'clinic'),
      b('Cloud hosting, document AI, LLM', 'Subcontractor', 'Hosting, storage, OCR, model calls; US regions; zero retention', '15 Nov 2026', '15 Nov 2027', 'Active', 'vendor'),
      b('Fax API', 'Subcontractor', 'Outbound and inbound faxes', '25 Jan 2026', '25 Jan 2027', 'Renewal due', 'vendor'),
      b('Email and SMS provider', 'Subcontractor', 'Parent messages and staff notices', '1 Dec 2026', '1 Dec 2027', 'Active', 'vendor'),
      b('Retell AI', 'Subcontractor', 'AI follow-up calls, recordings, transcripts', '1 Dec 2026', '1 Dec 2027', 'Active', 'vendor'),
      b('Availity', 'Subcontractor', 'Eligibility live; IsAuthRequired, 278 and attachments in sandbox', '20 Nov 2026', '20 Nov 2027', 'Active', 'vendor'),
      b('Stedi', 'Subcontractor', 'Backup eligibility', '-', '-', 'Paid account pending', 'vendor'),
      b('E-signature provider', 'Subcontractor', 'Parent consents and signatures', '-', '-', 'In negotiation', 'vendor'),
      b('NPPES NPI Registry', 'Public data', 'Doctor lookups; no patient data sent', '-', '-', 'Not needed', 'vendor')
    ];
    const c = (r, w, by, o, st) => ({ r, w, by, o, st, ss: st === 'Done' ? ok : st === 'In progress' ? prog : ns });
    const defs = [['all', 'All 11'], ['clinic', 'Clinics 3'], ['vendor', 'Vendors 8']];
    const names = { all: 'all parties', clinic: 'clinics', vendor: 'vendors' };
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: this.state.tab === k ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer' }));
    return { tabs, tabName: names[this.state.tab], baas: all.filter((x) => this.state.tab === 'all' || x.kind === this.state.tab),
      checks: [
        c('HIPAA Security Rule risk analysis', 'Risk analysis, policies, staff training, vendor management', 'Before pilot', 'Compliance advisor', 'In progress'),
        c('Breach response plan', 'Plan and a practice run; clinics told within the BAA deadline', 'Before pilot', 'Divyansh', 'In progress'),
        c('US-only storage (Texas SB 1188)', 'US regions for data, backups and logs', 'Before build', 'Tech lead', 'Done'),
        c('Texas HB 300 privacy training', 'Training for everyone who touches patient data', 'Before pilot', 'Compliance advisor', 'Not started'),
        c('AI disclosure (Texas TRAIGA)', 'Disclosure wording for clinics; AI use logged per child', 'Before pilot', 'Product', 'Done'),
        c('TCPA and AI voice rules', 'Business lines only; automated-call disclosure; text consent', 'Before pilot', 'Product', 'Done'),
        c('Call recording consent', 'Recording notice on every call (Florida and California need all parties)', 'Before Florida', 'Product', 'Done'),
        c('AMA CPT licence', 'Developer licence now; distribution licence before go-live', 'Before go-live', 'Divyansh', 'In progress'),
        c('Payer portal terms', 'Named delegated logins only; no bots without written approval', 'Before pilot', 'Auth desk lead', 'Done'),
        c('TMHP trading partner agreement', 'Only if we send EDI to Texas Medicaid directly; due 15 May 2027', 'Phase 2', 'Tech lead', 'Not started'),
        c('Offshore access', 'Engineers work on synthetic data; no patient data access by default', 'Before build', 'Tech lead', 'Done'),
        c('SOC 2 Type II', 'Readiness in Phases 1 and 2; audit window in Phase 3', 'Phase 3', 'Tech lead', 'In progress')
      ] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"compliance"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Compliance and BAAs"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Business associate agreements with clinics and vendors, each clinic's data-use choices, and the compliance work that must be done before each phase."}
              </p>
            </header>
            <div role={"tablist"} aria-label={"Register"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} aria-labelledby={"bg"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"bg"} style={css("margin: 0; font-size: 17px")}>
                {"BAA register · "}{s(v.tabName)}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Party"}
                      </th>
                      <th>
                        {"Role"}
                      </th>
                      <th>
                        {"What it covers"}
                      </th>
                      <th>
                        {"Signed"}
                      </th>
                      <th>
                        {"Renews"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.baas || []).map((L2_b, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L2_b?.p)}
                          </td>
                          <td>
                            {s(L2_b?.role)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L2_b?.cov)}
                          </td>
                          <td style={css("white-space: nowrap")}>
                            {s(L2_b?.signed)}
                          </td>
                          <td style={css("white-space: nowrap")}>
                            {s(L2_b?.renew)}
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
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"No vendor gets patient data until its BAA is Active. Source: BAA register."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"du"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"du"} style={css("margin: 0; font-size: 17px")}>
                {"Clinic data-use choices"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Clinic"}
                      </th>
                      <th>
                        {"De-identification allowed"}
                      </th>
                      <th>
                        {"Pooled payer decision statistics"}
                      </th>
                      <th>
                        {"Training on its records"}
                      </th>
                      <th>
                        {"Offshore access"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Bright Steps ABA"}
                      </td>
                      <td>
                        {"Yes (Safe Harbor)"}
                      </td>
                      <td>
                        {"Opted in"}
                      </td>
                      <td>
                        {"Never (platform rule)"}
                      </td>
                      <td>
                        {"Not allowed; synthetic data only"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Lone Star Learning Center"}
                      </td>
                      <td>
                        {"Yes (Safe Harbor)"}
                      </td>
                      <td>
                        {"Opted out"}
                      </td>
                      <td>
                        {"Never (platform rule)"}
                      </td>
                      <td>
                        {"Not allowed; synthetic data only"}
                      </td>
                    </tr>
                    <tr>
                      <td style={css("font-weight: 600")}>
                        {"Gulf Coast Autism Partners"}
                      </td>
                      <td>
                        {"Pending BAA"}
                      </td>
                      <td>
                        {"Pending BAA"}
                      </td>
                      <td>
                        {"Never (platform rule)"}
                      </td>
                      <td>
                        {"Pending BAA"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Choices come from each clinic's signed BAA and change only by a new signed amendment."}
              </span>
            </section>
            <section className={"card"} aria-labelledby={"ck"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"ck"} style={css("margin: 0; font-size: 17px")}>
                {"Compliance checklist"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Requirement"}
                      </th>
                      <th>
                        {"What we do"}
                      </th>
                      <th>
                        {"Needed by"}
                      </th>
                      <th>
                        {"Owner"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.checks || []).map((L3_c, i3) => (
                      <React.Fragment key={i3}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L3_c?.r)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L3_c?.w)}
                          </td>
                          <td style={css("white-space: nowrap")}>
                            {s(L3_c?.by)}
                          </td>
                          <td>
                            {s(L3_c?.o)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L3_c?.ss)}>
                              {s(L3_c?.st)}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"} style={css("padding-bottom: 10px")}>
                {"Not legal advice; each item is confirmed with our US healthcare compliance advisor."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
