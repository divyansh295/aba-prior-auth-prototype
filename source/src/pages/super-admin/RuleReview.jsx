import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Rule review
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 10px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 10px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld textarea{min-height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:8px 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF;box-sizing:border-box}\n.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}";

export default class RuleReview extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 3, checks: {}, busy: false, msg: '', tone: 'ok' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const R = 'background:#FEF3C7;color:#92400E', U = 'background:#FEE2E2;color:#991B1B';
    const items = [
      { id: 'TX-004', ver: 1, status: 'Unknown', ps: U, critical: true, title: 'Physician signature: evaluation and 180-day recertification', why: 'Blocks 3 packets', keys: 'Texas · all Medicaid plans · CCP form · request types: evaluation, 180-day recertification', value: 'Not confirmed', eff: '1 Apr 2025', next: 'After payer call', draftNote: 'AI found no sentence that answers this in 4 documents.', srcTitle: 'TMPPM Children’s Services Handbook 2.3.11; TCHP alert of April 2025', srcMeta: 'Fetched 12 Dec 2026', hasExcerpt: false, hasDiff: false, noSource: true, history: [{ v: 1, when: '12 Dec 2026', who: 'AI extraction', what: 'Created as Unknown', st: 'Unknown' }] },
      { id: 'TX-008', ver: 2, status: 'Needs review', ps: R, critical: false, title: 'Community Health Choice decision time', why: 'Source is from 2022', keys: 'Texas · Community Health Choice · Medicaid · all ABA requests', value: '3 business days', eff: '22 Jul 2022', next: '1 Feb 2027', draftNote: 'Source older than 24 months. Confirm on the next payer call.', srcTitle: 'CHC Medicaid ABA Services quick reference', srcMeta: 'Updated 07/2022 · fetched 12 Dec 2026 · page 1', hasExcerpt: true, excerpt: 'Turnaround time for an authorization decision: 3 business days.', hasDiff: false, noSource: false, history: [{ v: 1, when: '12 Dec 2026', who: 'AI extraction', what: 'Drafted from quick reference', st: 'Found in source' }, { v: 2, when: '15 Dec 2026', who: 'Ravi P.', what: 'Flagged: source older than 24 months', st: 'Needs review' }] },
      { id: 'TX-014', ver: 1, status: 'Needs review', ps: R, critical: false, title: 'BCBSTX Medicaid re-evaluation timing', why: 'Source is from 2022', keys: 'Texas · BCBS of Texas · Medicaid · 180-day extension', value: 'Re-evaluation within 60 days of the extension request', eff: '1 Feb 2022', next: '1 Feb 2027', draftNote: 'Check against the 2025 signature change for extensions.', srcTitle: 'BCBSTX Medicaid news archive, ABA for ASD', srcMeta: '2022 article · fetched 12 Dec 2026', hasExcerpt: true, excerpt: 'Re-evaluation must be done within 60 days of the 180-day extension request.', hasDiff: false, noSource: false, history: [{ v: 1, when: '12 Dec 2026', who: 'AI extraction', what: 'Drafted', st: 'Needs review' }] },
      { id: 'TX-015', ver: 2, status: 'Needs review', ps: R, critical: true, title: 'Superior HealthPlan required templates', why: 'Critical: needs second check', keys: 'Texas · Superior HealthPlan (Centene) · Medicaid and CHIP · evaluation and treatment', value: 'Use Superior’s ABA Initial Evaluation Template and Initial/Continued Treatment Plan template for every request.', eff: '24 Mar 2022', next: '1 Mar 2027', draftNote: 'Drafted by AI, edited by Ravi P. Form templates must be loaded in Form templates before publish.', srcTitle: 'Superior Medicaid ABA provider orientation', srcMeta: 'Dated December 2021 · fetched 12 Dec 2026 · slide 4', hasExcerpt: true, excerpt: 'Forms for requesting authorization: ABA Initial Evaluation Template and Initial/Continued Treatment Plan.', hasDiff: false, noSource: false, history: [{ v: 1, when: '12 Dec 2026', who: 'AI extraction', what: 'Drafted from orientation deck', st: 'Found in source' }, { v: 2, when: '14 Dec 2026', who: 'Ravi P.', what: 'Added "for every request"; source older than 24 months', st: 'Needs review' }] },
      { id: 'FL-004', ver: 1, status: 'Needs review', ps: R, critical: true, title: 'Sunshine Health submission channel', why: 'Source page changed 2 Jan', keys: 'Florida · Sunshine Health (Centene) · Medicaid SMMC · all BA requests', value: 'Secure Provider Portal or Availity. Fax with the Treatment/Service Request Form.', eff: '1 Feb 2025', next: 'Now', draftNote: 'Monitor found a change in the sentence this rule cites.', srcTitle: 'Sunshine Health BA provider quick reference guide', srcMeta: 'Change detected 2 Jan 2027 · stored copy 18 Dec 2026', hasExcerpt: false, hasDiff: true, diffOld: 'BA fax 1-844-208-9113', diffNew: 'BA fax [demo: new number]', noSource: false, history: [{ v: 1, when: '18 Dec 2026', who: 'AI extraction', what: 'Drafted', st: 'Found in source' }, { v: 1, when: '2 Jan 2027', who: 'Source monitor', what: 'Cited sentence changed', st: 'Needs review' }] },
      { id: 'FL-006', ver: 1, status: 'Needs review', ps: R, critical: false, title: 'Sunshine Health authorization length', why: 'Source page changed 2 Jan', keys: 'Florida · Sunshine Health · Medicaid SMMC · all BA requests', value: 'Up to 6 months per request', eff: '1 Feb 2025', next: 'Now', draftNote: 'The cited sentence did not change; quick re-verify.', srcTitle: 'Sunshine Health BA provider quick reference guide', srcMeta: 'Change detected 2 Jan 2027 elsewhere on the page', hasExcerpt: true, excerpt: 'Requests can cover up to 6 months of services.', hasDiff: false, noSource: false, history: [{ v: 1, when: '18 Dec 2026', who: 'AI extraction', what: 'Drafted', st: 'Found in source' }] }
    ];
    const i = this.state.sel, s = items[i], ck = this.state.checks[i] || {};
    const queue = items.map((it, k) => ({ ...it, pick: () => this.setState({ sel: k, msg: '' }), style: 'display:flex;flex-direction:column;gap:4px;align-items:flex-start;width:100%;padding:10px;border-radius:10px;font:inherit;cursor:pointer;text-align:left;' + (k === i ? 'border:1px solid #0B5FA5;background:#F0F6FD' : 'border:1px solid #E1E7EF;background:#FFFFFF') }));
    const set = (patch, msg, tone) => this.setState({ checks: { ...this.state.checks, [i]: { ...ck, ...patch } }, msg, tone: tone || 'ok' });
    const first = () => set({ c1: true }, 'First check recorded: Divyansh, just now.');
    const second = () => (ck.c1 ? set({ c2: true }, 'Second check recorded: Divyansh, just now.') : this.setState({ msg: 'Do the first check before the second.', tone: 'bad' }));
    const publish = () => { if (s.noSource) return this.setState({ msg: 'Cannot publish: answer the payer call task first.', tone: 'bad' }); if (!ck.c1 || (s.critical && !ck.c2)) return this.setState({ msg: s.critical ? 'Critical field: both checks are needed before publishing.' : 'Do the first check before publishing.', tone: 'bad' }); set({ pub: true }, 'Published v' + (s.ver + 1) + '. New requests use it now; 3 open cases re-ran their completeness check.'); };
    const reextract = () => { this.setState({ busy: true, msg: '' }); this.t = setTimeout(() => this.setState({ busy: false, msg: 'Re-extracted: same value found. Source excerpt refreshed.', tone: 'ok' }), 1300); };
    return { queue, s, nextVer: s.ver + 1, c1: ck.c1 ? 'Done · Divyansh, just now' : (s.ver > 1 ? 'Done · Ravi P., 14 Dec' : 'Not yet'), c2: ck.c2 ? 'Done · Divyansh, just now' : (s.critical ? 'Needed' : 'Not needed'), c3: ck.pub ? 'v' + (s.ver + 1) + ' live' : 'Not yet', first, second, publish, reextract, busy: this.state.busy, busyLabel: 'Re-reading the stored source with AI extraction (LLM, zero retention)...', msg: this.state.msg, msgBg: this.state.tone === 'bad' ? '#FEF3F2' : '#ECFDF3', msgFg: this.state.tone === 'bad' ? '#991B1B' : '#166534' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"review"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Rule review"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Check each AI-drafted or changed rule against its source. Channel, form, signature and document rules need a second analyst before they publish."}
              </p>
            </header>
            <div style={css("display: flex; flex-wrap: wrap; gap: 18px; align-items: flex-start")}>
              <section className={"card"} aria-labelledby={"q"} style={css("flex: 1 1 300px; max-width: 360px; padding: 14px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"q"} style={css("margin: 0 0 4px; font-size: 15px")}>
                  {"Queue · 6"}
                </h2>
                {(v.queue || []).map((L1_i, i1) => (
                  <React.Fragment key={i1}>
                    <button type={"button"} onClick={L1_i?.pick} style={css(L1_i?.style)}>
                      <span style={css("display: flex; justify-content: space-between; gap: 8px; width: 100%")}>
                        <span style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                          {s(L1_i?.id)}
                        </span>
                        <span className={"pill"} style={css(L1_i?.ps)}>
                          {s(L1_i?.status)}
                        </span>
                      </span>
                      <span style={css("font-size: 13px; font-weight: 600; text-align: left")}>
                        {s(L1_i?.title)}
                      </span>
                      <span className={"src"} style={css("text-align: left")}>
                        {s(L1_i?.why)}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </section>
              <section className={"card"} aria-labelledby={"rt"} style={css("flex: 999 1 560px; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 16px")}>
                <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; align-items: flex-start")}>
                  <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                    <div style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>
                      <span style={css("font-family: 'IBM Plex Mono', monospace; font-size: 13px")}>
                        {s(v.s?.id)}{" · v"}{s(v.s?.ver)}
                      </span>
                      <span className={"pill"} style={css(v.s?.ps)}>
                        {s(v.s?.status)}
                      </span>
                      {truthy(v.s?.critical) && (
                        <>
                          <span className={"pill"} style={css("background: #FCE7F3; color: #9D174D")}>
                            {"Critical field · 2 checks"}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 id={"rt"} style={css("margin: 0; font-size: 20px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                      {s(v.s?.title)}
                    </h2>
                    <span style={css("font-size: 13px; color: #334155")}>
                      {s(v.s?.keys)}
                    </span>
                  </div>
                  <button type={"button"} className={"btn"} onClick={v.reextract}>
                    {"Re-extract with AI"}
                  </button>
                </div>
                {truthy(v.busy) && (
                  <>
                    <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                      {s(v.busyLabel)}
                    </div>
                  </>
                )}
                <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 14px")}>
                  <div style={css("display: flex; flex-direction: column; gap: 10px; padding: 14px; border: 1px solid #E1E7EF; border-radius: 10px")}>
                    <h3 style={css("margin: 0; font-size: 14px")}>
                      {"Rule as drafted"}
                    </h3>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-size: 12px; font-weight: 600; color: #475569")}>
                        {"Value"}
                      </span>
                      <p style={css("margin: 0; padding: 10px 12px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px")}>
                        {s(v.s?.value)}
                      </p>
                    </div>
                    <div style={css("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; font-size: 13px")}>
                      <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                        <span style={css("font-size: 12px; font-weight: 600; color: #475569")}>
                          {"Effective from"}
                        </span>
                        <span>
                          {s(v.s?.eff)}
                        </span>
                      </div>
                      <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                        <span style={css("font-size: 12px; font-weight: 600; color: #475569")}>
                          {"Next review"}
                        </span>
                        <span>
                          {s(v.s?.next)}
                        </span>
                      </div>
                    </div>
                    <button type={"button"} className={"btn"} style={css("align-self: flex-start")}>
                      {"Edit value"}
                    </button>
                    <span className={"src"}>
                      {s(v.s?.draftNote)}
                    </span>
                  </div>
                  <div style={css("display: flex; flex-direction: column; gap: 10px; padding: 14px; border: 1px solid #E1E7EF; border-radius: 10px; background: #FBFCFE")}>
                    <h3 style={css("margin: 0; font-size: 14px")}>
                      {"Source"}
                    </h3>
                    <span style={css("font-size: 13px; font-weight: 600")}>
                      {s(v.s?.srcTitle)}
                    </span>
                    <span className={"src"}>
                      {s(v.s?.srcMeta)}
                    </span>
                    {truthy(v.s?.hasExcerpt) && (
                      <>
                        <p style={css("margin: 0; padding: 10px 12px; border-radius: 8px; background: #FFF7D6; font-size: 13px; color: #3D3000")}>
                          {s(v.s?.excerpt)}
                        </p>
                      </>
                    )}
                    {truthy(v.s?.hasDiff) && (
                      <>
                        <div style={css("display: flex; flex-direction: column; gap: 6px; font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                          <span style={css("padding: 6px 8px; border-radius: 6px; background: #FEE2E2; color: #7F1D1D")}>
                            {"- "}{s(v.s?.diffOld)}
                          </span>
                          <span style={css("padding: 6px 8px; border-radius: 6px; background: #DCFCE7; color: #14532D")}>
                            {"+ "}{s(v.s?.diffNew)}
                          </span>
                          <span className={"src"} style={css("font-family: Inter, sans-serif")}>
                            {"Demo change for the prototype, not a real update to this payer's page."}
                          </span>
                        </div>
                      </>
                    )}
                    {truthy(v.s?.noSource) && (
                      <>
                        <p style={css("margin: 0; font-size: 13px; color: #334155")}>
                          {"No public document answers this. A payer call task has the questions below."}
                        </p>
                      </>
                    )}
                  </div>
                </div>
                {truthy(v.s?.noSource) && (
                  <>
                    <div style={css("display: flex; flex-direction: column; gap: 10px; padding: 14px; border: 1px solid #E1E7EF; border-radius: 10px")}>
                      <h3 style={css("margin: 0; font-size: 14px")}>
                        {"Payer call task · assigned to Ravi P."}
                      </h3>
                      <ol style={css("margin: 0; padding-left: 18px; font-size: 13px; display: flex; flex-direction: column; gap: 4px")}>
                        <li>
                          {"Does the CCP form for an ABA evaluation need the prescribing provider's signature?"}
                        </li>
                        <li>
                          {"Does the 180-day recertification need a new signed CCP form?"}
                        </li>
                        <li>
                          {"Ask for the rep's name, the call reference number and where this is written."}
                        </li>
                      </ol>
                      <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px")}>
                        <label className={"fld"}>
                          {"Answer"}
                          <input placeholder={"Record the answer"} />
                        </label>
                        <label className={"fld"}>
                          {"Call reference"}
                          <input placeholder={"Reference number"} />
                        </label>
                        <label className={"fld"}>
                          {"Rep name"}
                          <input placeholder={"First name"} />
                        </label>
                      </div>
                    </div>
                  </>
                )}
                <div style={css("display: flex; flex-direction: column; gap: 10px")}>
                  <h3 style={css("margin: 0; font-size: 14px")}>
                    {"Checks"}
                  </h3>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 10px; font-size: 13px")}>
                    <div style={css("padding: 10px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"First check"}
                      </span>
                      <span>
                        {s(v.c1)}
                      </span>
                    </div>
                    <div style={css("padding: 10px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"Second check"}
                      </span>
                      <span>
                        {s(v.c2)}
                      </span>
                    </div>
                    <div style={css("padding: 10px; border-radius: 8px; background: #F8FAFC; display: flex; flex-direction: column; gap: 4px")}>
                      <span style={css("font-weight: 600")}>
                        {"Published"}
                      </span>
                      <span>
                        {s(v.c3)}
                      </span>
                    </div>
                  </div>
                  <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btn"} onClick={v.first}>
                      {"Verify as first checker"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.second}>
                      {"Second check"}
                    </button>
                    <button type={"button"} className={"btnp"} onClick={v.publish}>
                      {"Publish v"}{s(v.nextVer)}
                    </button>
                    <button type={"button"} className={"btn"}>
                      {"Mark conflicting"}
                    </button>
                    <button type={"button"} className={"btn"}>
                      {"Create payer call task"}
                    </button>
                  </div>
                  {truthy(v.msg) && (
                    <>
                      <div style={css(`padding: 10px 12px; border-radius: 8px; background: ${s(v.msgBg)}; color: ${s(v.msgFg)}; font-size: 13px`)}>
                        {s(v.msg)}
                      </div>
                    </>
                  )}
                </div>
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  <h3 style={css("margin: 0; font-size: 14px")}>
                    {"Version history"}
                  </h3>
                  <div style={css("overflow-x: auto")}>
                    <table className={"tb"}>
                      <thead>
                        <tr>
                          <th>
                            {"Version"}
                          </th>
                          <th>
                            {"When"}
                          </th>
                          <th>
                            {"Who"}
                          </th>
                          <th>
                            {"Change"}
                          </th>
                          <th>
                            {"Status after"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.s?.history || []).map((L2_h, i2) => (
                          <React.Fragment key={i2}>
                            <tr>
                              <td>
                                {"v"}{s(L2_h?.v)}
                              </td>
                              <td>
                                {s(L2_h?.when)}
                              </td>
                              <td>
                                {s(L2_h?.who)}
                              </td>
                              <td>
                                {s(L2_h?.what)}
                              </td>
                              <td>
                                {s(L2_h?.st)}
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
