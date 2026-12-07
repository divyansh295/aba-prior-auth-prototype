import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Form templates
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class Forms extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 0, busy: false, msg: '' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#E0F2FE;color:#075985';
    const we = (label) => ({ label, bg: '#E6F0FB', fg: '#0B4A80' }), doc = (label) => ({ label, bg: '#EEF2F6', fg: '#334155' });
    const fx = (f, by, from, check) => ({ f, by, from, check });
    const ccp = { name: 'Texas CCP Prior Authorization Request Form', owner: 'Texas Medicaid', status: 'Current', ss: ok, meta: 'TMHP form F00012 · all Texas Medicaid plans · ABA evaluation, initial treatment, extension, recertification', rules: 'TX-001, TX-002, TX-003', mapped: '38 of 41 fields',
      sections: [we('Request type'), we('A. Child'), we('B. Requesting provider'), we('C. Services and dates'), doc('D. Diagnosis and medical necessity (physician)'), we('E. Codes and quantities'), doc('F. Certification, signature and date (physician)')],
      fields: [fx('Request type', 'Platform', 'Request type on the case', 'Matches the rulebook request type'), fx('Member name', 'Platform', '271 eligibility response', 'Exactly as on the insurance card'), fx('Medicaid ID', 'Platform', '271 eligibility response', 'Same as the eligibility check'), fx('Date of birth', 'Platform', 'Short intake, confirmed by 271', 'Same on every document'), fx('Provider name, NPI, Texas provider ID', 'Platform', 'Clinic settings', 'NPI passes check digit'), fx('Service dates', 'Platform', 'Request dates', 'In the future; same in C and E'), fx('Codes and units', 'Platform', 'Request lines', '2027 code set; units = hours x 4 x weeks'), fx('Diagnosis, medical necessity', 'Physician', 'Left blank and marked', 'Complete when returned'), fx('Signature and date', 'Physician', 'Left blank and marked', 'Signed and dated; no stamp')],
      versions: [{ v: 'v2', d: 'Form as published, fetched 12 Dec 2026', l: '12 Dec 2026', by: 'Ananya K.', s: 'In use' }, { v: 'v1', d: 'Form as published, Feb 2022', l: '30 Nov 2026', by: 'Ananya K.', s: 'Retired' }] };
    const forms = [
      ccp,
      { name: 'BCBSTX Autism Service Benefit Initial/Continued Treatment Plan Template', owner: 'BCBS of Texas', status: 'Newer version reported', ss: warn, meta: 'Medicaid STAR and STAR Kids · fax 1-888-530-9809 · 03/2024 version on file', rules: 'TX-011, TX-013', mapped: '52 of 60 fields', sections: [we('Basic information'), we('Treatment history'), we('Diagnosis and diagnostician'), we('Assessment results'), we('Goals and progress'), we('Services requested'), we('Signatures')], fields: [fx('Member name, DOB', 'Platform', 'Case', 'Matches 271'), fx('Diagnostician and date', 'Platform', 'Evaluation report', 'Under 3 years or re-assessed'), fx('Goals with baselines', 'Plan drafter', 'Signed plan', 'Every goal has a baseline'), fx('Services requested', 'Platform', 'Request lines', '2027 code set')], versions: [{ v: 'v1', d: '03/2024', l: '12 Dec 2026', by: 'Ananya K.', s: 'In use; clinic flagged a Nov 2026 version' }] },
      { name: 'Superior ABA Initial Evaluation Template', owner: 'Superior HealthPlan', status: 'In review', ss: warn, meta: 'Medicaid and CHIP · tied to rule TX-015 (needs second check)', rules: 'TX-015', mapped: 'Not mapped yet', sections: [we('Member and provider'), we('Evaluation findings'), we('Recommendations')], fields: [fx('All fields', 'Mapping pending', 'Upload the current PDF', 'Blocked until TX-015 is published')], versions: [{ v: 'v1', d: 'Dec 2021 deck reference', l: 'Not loaded', by: '-', s: 'Waiting for the PDF' }] },
      { name: 'Sunshine Health Treatment/Service Request Form', owner: 'Sunshine Health', status: 'Current', ss: ok, meta: 'Florida SMMC · fax requests only', rules: 'FL-004', mapped: '33 of 33 fields', sections: [we('Member'), we('Provider'), we('Services and units'), we('Clinical attachments list')], fields: [fx('Units requested', 'Platform', 'Request lines', 'Up to 6 months')], versions: [{ v: 'v1', d: 'Fetched 18 Dec 2026', l: '18 Dec 2026', by: 'Ravi P.', s: 'In use' }] },
      { name: 'Sunshine PCP Acknowledgement and Care Coordination Form', owner: 'Sunshine Health', status: 'Current', ss: ok, meta: 'Required for new BA requests from 1 Aug 2026 · sent to the PCP office by fax', rules: 'FL-005', mapped: '14 of 18 fields', sections: [we('Member and BA provider'), doc('PCP acknowledgement and signature')], fields: [fx('PCP signature', 'PCP office', 'Left blank and marked', 'Signed and dated')], versions: [{ v: 'v1', d: 'Fetched 18 Dec 2026', l: '18 Dec 2026', by: 'Ravi P.', s: 'In use' }] },
      { name: 'Anthem Blue Cross Medi-Cal Treatment Plan Request Form for ASD', owner: 'Anthem Blue Cross (CA)', status: 'Current', ss: ok, meta: 'Medi-Cal · comprehensive or focused ABA · Availity preferred', rules: 'CA-002', mapped: '44 of 50 fields', sections: [we('Request type: comprehensive or focused'), we('Member and provider'), we('Units by code per period')], fields: [fx('Comprehensive or focused', 'BCBA', 'Signed plan', 'Matches hours requested')], versions: [{ v: 'v1', d: 'Fetched 19 Dec 2026', l: '19 Dec 2026', by: 'Ananya K.', s: 'In use' }] },
      { name: 'Fax cover sheet with case barcode', owner: 'Platform', status: 'Current', ss: info, meta: 'Every outbound fax · minimum necessary information · barcode on every page footer', rules: 'Platform', mapped: '9 of 9 fields', sections: [we('To, from, pages'), we('What we need'), we('Case code and barcode'), we('Confidentiality notice')], fields: [fx('Patient', 'Platform', 'First name, last initial, DOB', 'No diagnosis on the cover'), fx('Case code', 'Platform', 'Case ID and document ID', 'Barcode reads back in test')], versions: [{ v: 'v3', d: 'Platform', l: '20 Dec 2026', by: 'Divyansh', s: 'In use' }] },
      { name: 'Continued treatment plan (payer-neutral)', owner: 'Platform', status: 'Current', ss: info, meta: 'Used when a payer has no template of its own · structure of sample S08', rules: 'Platform', mapped: '17 sections', sections: [we('Request, member, providers'), we('Diagnosis and history'), we('Assessment and goals'), we('Progress data'), we('Services and hours rationale'), we('Crisis and discharge'), we('Signatures and AI disclosure')], fields: [fx('Goals', 'Plan drafter', 'Scores and session data', 'Baseline, target, mastery criterion')], versions: [{ v: 'v2', d: 'Platform', l: '28 Dec 2026', by: 'Divyansh', s: 'In use' }] },
      { name: 'Peer-to-peer prep sheet', owner: 'Platform', status: 'Current', ss: info, meta: 'Built from the structured denial reasons · sample S03', rules: 'Platform', mapped: '6 sections', sections: [we('Case and deadline'), we('Reason-by-reason answers'), we('After the call')], fields: [fx('Answers', 'AI draft, BCBA edits', 'Denial reasons and case data', 'Every reason answered')], versions: [{ v: 'v1', d: 'Platform', l: '20 Dec 2026', by: 'Divyansh', s: 'In use' }] },
      { name: 'Appeal letter', owner: 'Platform', status: 'Current', ss: info, meta: 'Provider appeal with member consent · sample S03', rules: 'Platform', mapped: '8 sections', sections: [we('Header and member'), we('Answer per reason'), we('Attachments')], fields: [fx('Signature', 'BCBA', 'E-signature', 'Signed before sending')], versions: [{ v: 'v1', d: 'Platform', l: '20 Dec 2026', by: 'Divyansh', s: 'In use' }] }
    ];
    const list = forms.map((f, k) => ({ ...f, pick: () => this.setState({ sel: k, msg: '' }), style: 'display:flex;flex-direction:column;gap:6px;align-items:flex-start;width:100%;padding:10px;border-radius:10px;font:inherit;cursor:pointer;' + (k === this.state.sel ? 'border:1px solid #0B5FA5;background:#F0F6FD' : 'border:1px solid #E1E7EF;background:#FFFFFF') }));
    const upload = () => { this.setState({ busy: true, msg: '' }); this.t = setTimeout(() => this.setState({ busy: false, msg: 'New version read: 41 fields found, 3 new fields need mapping before it can replace the current version.' }), 1300); };
    return { forms: list, f: forms[this.state.sel], count: forms.length, upload, busy: this.state.busy, msg: this.state.msg };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"forms"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Form templates"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Payer forms and our own documents, versioned, with every field mapped to where its value comes from."}
                </p>
              </div>
              <button type={"button"} className={"btnp"} onClick={v.upload}>
                {"Upload new version"}
              </button>
            </header>
            {truthy(v.busy) && (
              <>
                <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                  {"Reading the PDF's fields with document AI..."}
                </div>
              </>
            )}
            {truthy(v.msg) && (
              <>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #FFFAEB; color: #92400E; font-size: 13px")}>
                  {s(v.msg)}
                </div>
              </>
            )}
            <div style={css("display: flex; flex-wrap: wrap; gap: 18px; align-items: flex-start")}>
              <section className={"card"} aria-labelledby={"ls"} style={css("flex: 1 1 300px; max-width: 380px; padding: 14px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"ls"} style={css("margin: 0 0 4px; font-size: 15px")}>
                  {"Templates · "}{s(v.count)}
                </h2>
                {(v.forms || []).map((L1_f, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} onClick={L1_f?.pick} style={css(L1_f?.style)}>
                      <span style={css("font-size: 13px; font-weight: 600; text-align: left")}>
                        {s(L1_f?.name)}
                      </span>
                      <span style={css("display: flex; gap: 6px; flex-wrap: wrap")}>
                        <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                          {s(L1_f?.owner)}
                        </span>
                        <span className={"pill"} style={css(L1_f?.ss)}>
                          {s(L1_f?.status)}
                        </span>
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </section>
              <section className={"card"} aria-labelledby={"fd"} style={css("flex: 999 1 560px; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 16px")}>
                <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                  <h2 id={"fd"} style={css("margin: 0; font-size: 20px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.f?.name)}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {s(v.f?.meta)}
                  </span>
                  <span className={"src"}>
                    {"Used by rules: "}{s(v.f?.rules)}
                  </span>
                </div>
                <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 14px")}>
                  <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                    <h3 style={css("margin: 0; font-size: 14px")}>
                      {"Layout preview"}
                    </h3>
                    <div style={css("border: 1px solid #CBD5E1; border-radius: 8px; padding: 12px; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px")}>
                      {(v.f?.sections || []).map((L2_s, i2) => (
                        <React.Fragment key={i2}>
                          <div style={css(`padding: 8px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; background: ${s(L2_s?.bg)}; color: ${s(L2_s?.fg)}`)}>
                            {s(L2_s?.label)}
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <span className={"src"}>
                      {"Simplified preview of sections, not the official layout. Blue: we fill. Grey: physician only."}
                    </span>
                  </div>
                  <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                    <h3 style={css("margin: 0; font-size: 14px")}>
                      {"Field mapping · "}{s(v.f?.mapped)}
                    </h3>
                    <div style={css("overflow-x: auto")}>
                      <table className={"tb"}>
                        <thead>
                          <tr>
                            <th>
                              {"Field"}
                            </th>
                            <th>
                              {"Filled by"}
                            </th>
                            <th>
                              {"Comes from"}
                            </th>
                            <th>
                              {"Check before sending"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {(v.f?.fields || []).map((L3_x, i3) => (
                            <React.Fragment key={i3}>
                              <tr>
                                <td style={css("font-weight: 600")}>
                                  {s(L3_x?.f)}
                                </td>
                                <td>
                                  {s(L3_x?.by)}
                                </td>
                                <td style={css("color: #334155")}>
                                  {s(L3_x?.from)}
                                </td>
                                <td style={css("color: #334155")}>
                                  {s(L3_x?.check)}
                                </td>
                              </tr>
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  <h3 style={css("margin: 0; font-size: 14px")}>
                    {"Versions"}
                  </h3>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Version"}
                          </th>
                          <th>
                            {"Source date"}
                          </th>
                          <th>
                            {"Loaded"}
                          </th>
                          <th>
                            {"By"}
                          </th>
                          <th>
                            {"Status"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.f?.versions || []).map((L4_v, i4) => (
                          <React.Fragment key={i4}>
                            <tr>
                              <td>
                                {s(L4_v?.v)}
                              </td>
                              <td>
                                {s(L4_v?.d)}
                              </td>
                              <td>
                                {s(L4_v?.l)}
                              </td>
                              <td>
                                {s(L4_v?.by)}
                              </td>
                              <td>
                                {s(L4_v?.s)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
