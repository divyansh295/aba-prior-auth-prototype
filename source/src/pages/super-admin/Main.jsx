import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import Sidebar from '../../components/Sidebar.jsx';

// Super admin overview
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:10px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:11px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}";

export default class Main extends DCLogic {
  constructor(props) { super(props); this.state = { checking: false, step: 0, checkedAt: 'Mon 4 Jan 2027, 10:30 CT' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', bad = 'background:#FEE2E2;color:#991B1B', info = 'background:#E0F2FE;color:#075985', neutral = 'background:#EEF2F6;color:#334155', mock = 'background:#F3E8FF;color:#6B21A8';
    const steps = ['Pinging Availity eligibility (live) and service reviews (sandbox)...', 'Pinging Stedi eligibility (test mode)...', 'Checking fax API webhooks and inbound numbers (live)...', 'Calling voice agent health endpoint, Retell AI (live)...', 'Querying NPPES NPI Registry (live)...', 'Reading payer FHIR endpoints from the integration registry...'];
    const runCheck = () => {
      if (this.state.checking) return;
      this.setState({ checking: true, step: 0 });
      const tick = (i) => { this.t = setTimeout(() => { if (i + 1 < steps.length) { this.setState({ step: i + 1 }); tick(i + 1); } else { this.setState({ checking: false, checkedAt: 'Mon 4 Jan 2027, 10:31 CT' }); } }, 700); };
      tick(0);
    };
    return {
      checking: this.state.checking, checkLabel: steps[this.state.step], checkedAt: this.state.checkedAt, runCheck,
      kpis: [
        { label: 'Clinics', value: '1 live', sub: '2 onboarding', src: 'clinic registry', color: '#0F172A' },
        { label: 'Children with open requests', value: '38', sub: 'Bright Steps ABA only (pilot)', src: 'case data', color: '#0F172A' },
        { label: 'Requests sent, last 7 days', value: '14', sub: '10 fax · 4 portal · 278 still in sandbox', src: 'submission log', color: '#0F172A' },
        { label: 'Decisions past the 7-day clock', value: '2', sub: 'Bayou Kids Health Plan, standard requests', src: 'decision clocks (CMS-0057-F)', color: '#B42318' },
        { label: 'Wave 1 critical fields ready', value: '81%', sub: 'Verified or found in source', src: 'rulebook', color: '#0F172A' },
        { label: 'Open escalations', value: '7', sub: 'Oldest waiting 26 hours', src: 'authorization desk queue', color: '#B54708' }
      ],
      health: [
        { name: 'Availity', use: 'Eligibility (live); IsAuthRequired and 278 (sandbox)', mode: 'Live', modeStyle: ok, metric: '99.2% success · 412 calls', status: 'Healthy', statusStyle: ok },
        { name: 'Stedi', use: 'Backup eligibility, prototype', mode: 'Test mode', modeStyle: mock, metric: '100% · 38 checks', status: 'Healthy', statusStyle: ok },
        { name: 'Fax API', use: 'Doctor forms, packets, inbound faxes', mode: 'Live', modeStyle: ok, metric: '97.8% delivered · 2 failed of 91', status: 'Warning', statusStyle: warn },
        { name: 'Voice agent (Retell AI)', use: 'Doctor follow-up calls', mode: 'Live', modeStyle: ok, metric: '71% calls with a clear outcome · 24 calls', status: 'Healthy', statusStyle: ok },
        { name: 'Document AI', use: 'Read, classify and match faxes', mode: 'Live', modeStyle: ok, metric: '94% auto-matched · 6 in review', status: 'Healthy', statusStyle: ok },
        { name: 'LLM, zero retention', use: 'Drafts, rule extraction, letter parsing', mode: 'Live', modeStyle: ok, metric: 'p95 6.2 s · 0 errors', status: 'Healthy', statusStyle: ok },
        { name: 'NPPES NPI Registry', use: 'Doctor directory', mode: 'Live', modeStyle: ok, metric: '52 lookups', status: 'Healthy', statusStyle: ok },
        { name: 'Email and SMS', use: 'Parent secure links, staff notices', mode: 'Live', modeStyle: ok, metric: '99.6% delivered · 1 bounce', status: 'Healthy', statusStyle: ok },
        { name: 'Payer FHIR APIs', use: 'CRD, DTR, PAS from 2027', mode: 'Registry', modeStyle: neutral, metric: '0 of 12 live · first deadline 1 Sep 2027', status: 'Not started', statusStyle: neutral }
      ],
      alerts: [
        { level: 'Blocking', style: bad, title: 'Rule TX-004 is Unknown and blocks 3 cases', body: 'Physician signature on the CCP form for the evaluation and the 180-day recertification is not confirmed.', src: 'rulebook · blocked packets', href: 'RuleReview.dc.html', cta: 'Review rule' },
        { level: 'Decision late', style: bad, title: '2 decisions past the 7-day clock', body: 'Bayou Kids Health Plan: UM-2026-119002 (sent 22 Dec) and UM-2026-119140 (sent 24 Dec).', src: 'decision clocks', href: 'AuthDesk.dc.html', cta: 'Open desk' },
        { level: 'Re-verify', style: warn, title: 'Sunshine Health behavior analysis page changed', body: 'Detected 2 Jan 2027. Rules FL-004 and FL-006 need re-verification.', src: 'source monitor', href: 'Sources.dc.html', cta: 'See change' },
        { level: 'Directory', style: warn, title: 'Fax to Heights Family Pediatrics failed twice', body: '(713) 555-0401 marked Unverified. 1 case waiting on a referral letter.', src: 'fax API delivery receipts', href: 'Directory.dc.html', cta: 'Fix number' },
        { level: 'AI', style: info, title: 'Plan draft prompt v1.4 held back', body: 'Scored 6 points lower than v1.3 on "every goal has a baseline". Production stays on v1.3.', src: 'evaluation run 3 Jan 2027', href: 'AIQuality.dc.html', cta: 'Compare' },
        { level: 'BAA', style: neutral, title: 'Fax vendor BAA renews in 21 days', body: 'Renewal date 25 Jan 2027.', src: 'BAA register', href: 'Compliance.dc.html', cta: 'Open register' }
      ],
      waves: [
        { name: 'Wave 1 · Texas · 8 rule sets', note: 'In progress', pct: '81%', detail: '81% of critical fields verified or found · 4 in review · 8 Unknown with call tasks' },
        { name: 'Wave 2 · Florida · 6 rule sets', note: 'Starts Jul 2027', pct: '18%', detail: 'Starter rules only (15 of about 85)' },
        { name: 'Wave 3 · California · 6 rule sets', note: 'Starts Sep 2027', pct: '9%', detail: 'Starter rules only (7 of about 80)' }
      ],
      ai: [
        { name: 'Faxes matched without staff help', value: '94%', target: '90%' },
        { name: 'Field extraction accuracy', value: '97.1%', target: '97%' },
        { name: 'Plan drafts needing only minor edits', value: '8 of 10', target: '8 of 10' },
        { name: 'Decision letters parsed correctly', value: '96%', target: '95%' }
      ],
      clinics: [
        { name: 'Bright Steps ABA', state: 'TX · Houston', status: 'Live pilot', style: ok, kids: '46', open: '38', fax: '(713) 555-0100', baa: 'Signed 2 Dec 2026', last: '3 minutes ago' },
        { name: 'Lone Star Learning Center', state: 'TX · San Antonio', status: 'Onboarding 3 of 4', style: info, kids: '0', open: '0', fax: '(210) 555-0140', baa: 'Signed 28 Dec 2026', last: 'Yesterday' },
        { name: 'Gulf Coast Autism Partners', state: 'FL · Tampa', status: 'Onboarding 1 of 4', style: warn, kids: '0', open: '0', fax: 'Not provisioned', baa: 'Out for signature', last: '30 Dec 2026' }
      ]
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <Sidebar active={"overview"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 20px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Overview"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Health of clinics, the payer rulebook and every integration, in one place."}
                </p>
              </div>
              <div style={css("display: flex; flex-wrap: wrap; gap: 10px; align-items: center")}>
                <label htmlFor={"q"} style={css("position: absolute; left: -9999px")}>
                  {"Search"}
                </label>
                <input id={"q"} type={"search"} placeholder={"Search clinics, payers, rules, NPIs"} style={css("width: 280px; height: 40px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 0 12px; font: inherit; font-size: 14px; background: #FFFFFF")} />
                <span className={"pill"} style={css("background: #F3E8FF; color: #6B21A8")}>
                  {"Demo · fictional data"}
                </span>
                <span className={"pill"} style={css("background: #EEF2F6; color: #334155")}>
                  {"As of Mon 4 Jan 2027, 10:30 CT"}
                </span>
              </div>
            </header>
            <section aria-label={"Key numbers"} style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 12px")}>
              {(v.kpis || []).map((L1_k, i1) => (
                <React.Fragment key={i1}>
                  <div className={"card"} style={css("padding: 16px; display: flex; flex-direction: column; gap: 6px")}>
                    <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                      {s(L1_k?.label)}
                    </span>
                    <span style={css(`font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700; color: ${s(L1_k?.color)}`)}>
                      {s(L1_k?.value)}
                    </span>
                    <span style={css("font-size: 12px; color: #334155")}>
                      {s(L1_k?.sub)}
                    </span>
                    <span className={"src"}>
                      {"Source: "}{s(L1_k?.src)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </section>
            <section className={"card"} aria-labelledby={"ih"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between")}>
                <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                  <h2 id={"ih"} style={css("margin: 0; font-size: 17px; font-weight: 700")}>
                    {"Integration health, last 24 hours"}
                  </h2>
                  <span className={"src"}>
                    {"Last checked "}{s(v.checkedAt)}{" · modes: Live, Sandbox, Test mode, Mock"}
                  </span>
                </div>
                <button type={"button"} onClick={v.runCheck} style={css("height: 40px; padding: 0 16px; border-radius: 8px; border: 1px solid #0B5FA5; background: #0B5FA5; color: #FFFFFF; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer")}>
                  {"Re-run health checks"}
                </button>
              </div>
              {truthy(v.checking) && (
                <>
                  <div role={"status"} style={css("display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px; font-weight: 500")}>
                    <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#0B4A80"} strokeWidth={"2.4"} aria-hidden={"true"}>
                      <path d={"M12 3a9 9 0 1 0 9 9"}></path>
                    </svg>
                    {" "}{s(v.checkLabel)}{" "}
                  </div>
                </>
              )}
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"Integration"}
                      </th>
                      <th>
                        {"Used for"}
                      </th>
                      <th>
                        {"Mode"}
                      </th>
                      <th>
                        {"Last 24 hours"}
                      </th>
                      <th>
                        {"Status"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.health || []).map((L2_h, i2) => (
                      <React.Fragment key={i2}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L2_h?.name)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L2_h?.use)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L2_h?.modeStyle)}>
                              {s(L2_h?.mode)}
                            </span>
                          </td>
                          <td>
                            {s(L2_h?.metric)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L2_h?.statusStyle)}>
                              {s(L2_h?.status)}
                            </span>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"na"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                <h2 id={"na"} style={css("margin: 0; font-size: 17px; font-weight: 700")}>
                  {"Needs attention"}
                </h2>
                {(v.alerts || []).map((L3_a, i3) => (
                  <React.Fragment key={i3}>
                    <div style={css("display: flex; gap: 12px; align-items: flex-start; padding: 12px; border: 1px solid #EEF2F6; border-radius: 10px")}>
                      <span className={"pill"} style={css(L3_a?.style)}>
                        {s(L3_a?.level)}
                      </span>
                      <div style={css("display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 0")}>
                        <span style={css("font-size: 14px; font-weight: 600")}>
                          {s(L3_a?.title)}
                        </span>
                        <span style={css("font-size: 13px; color: #334155")}>
                          {s(L3_a?.body)}
                        </span>
                        <span className={"src"}>
                          {"Source: "}{s(L3_a?.src)}
                        </span>
                      </div>
                      <A href={L3_a?.href} style={css("font-size: 13px; font-weight: 600; white-space: nowrap; padding: 4px 0")}>
                        {s(L3_a?.cta)}
                      </A>
                    </div>
                  </React.Fragment>
                ))}
              </section>
              <div style={css("display: flex; flex-direction: column; gap: 16px")}>
                <section className={"card"} aria-labelledby={"rb"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
                  <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 12px")}>
                    <h2 id={"rb"} style={css("margin: 0; font-size: 17px; font-weight: 700")}>
                      {"Rulebook by wave"}
                    </h2>
                    <A href={"Rulebook.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                      {"Open rulebook"}
                    </A>
                  </div>
                  {(v.waves || []).map((L4_w, i4) => (
                    <React.Fragment key={i4}>
                      <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                        <div style={css("display: flex; justify-content: space-between; gap: 8px; font-size: 13px")}>
                          <span style={css("font-weight: 600")}>
                            {s(L4_w?.name)}
                          </span>
                          <span style={css("color: #334155")}>
                            {s(L4_w?.note)}
                          </span>
                        </div>
                        <div style={css("height: 8px; border-radius: 999px; background: #E6ECF3; overflow: hidden")}>
                          <div style={css(`height: 8px; width: ${s(L4_w?.pct)}; background: #0B5FA5`)}></div>
                        </div>
                        <span className={"src"}>
                          {s(L4_w?.detail)}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </section>
                <section className={"card"} aria-labelledby={"ad"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                  <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 12px")}>
                    <h2 id={"ad"} style={css("margin: 0; font-size: 17px; font-weight: 700")}>
                      {"Authorization desk"}
                    </h2>
                    <A href={"AuthDesk.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                      {"Open queue"}
                    </A>
                  </div>
                  <div style={css("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px")}>
                    <div style={css("padding: 10px; border-radius: 8px; background: #F8FAFC")}>
                      <div style={css("font-size: 22px; font-weight: 700")}>
                        {"4"}
                      </div>
                      <div style={css("font-size: 12px; color: #334155")}>
                        {"Doctor follow-ups after 2 AI calls"}
                      </div>
                    </div>
                    <div style={css("padding: 10px; border-radius: 8px; background: #F8FAFC")}>
                      <div style={css("font-size: 22px; font-weight: 700")}>
                        {"2"}
                      </div>
                      <div style={css("font-size: 12px; color: #334155")}>
                        {"Payer status calls"}
                      </div>
                    </div>
                    <div style={css("padding: 10px; border-radius: 8px; background: #F8FAFC")}>
                      <div style={css("font-size: 22px; font-weight: 700")}>
                        {"1"}
                      </div>
                      <div style={css("font-size: 12px; color: #334155")}>
                        {"Portal submission"}
                      </div>
                    </div>
                  </div>
                  <span className={"src"}>
                    {"Oldest item waiting 26 hours · source: escalation queue"}
                  </span>
                </section>
                <section className={"card"} aria-labelledby={"aq"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                  <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 12px")}>
                    <h2 id={"aq"} style={css("margin: 0; font-size: 17px; font-weight: 700")}>
                      {"AI quality, last 30 days"}
                    </h2>
                    <A href={"AIQuality.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                      {"Details"}
                    </A>
                  </div>
                  {(v.ai || []).map((L5_q, i5) => (
                    <React.Fragment key={i5}>
                      <div style={css("display: flex; justify-content: space-between; gap: 12px; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #EEF2F6")}>
                        <span>
                          {s(L5_q?.name)}
                        </span>
                        <span style={css("font-weight: 600")}>
                          {s(L5_q?.value)}{" "}
                          <span style={css("font-weight: 400; color: #556274")}>
                            {"target "}{s(L5_q?.target)}
                          </span>
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  <span className={"src"}>
                    {"Source: evaluation runs and staff corrections in the review queue"}
                  </span>
                </section>
              </div>
            </div>
            <section className={"card"} aria-labelledby={"cl"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 12px")}>
                <h2 id={"cl"} style={css("margin: 0; font-size: 17px; font-weight: 700")}>
                  {"Clinics"}
                </h2>
                <A href={"Clinics.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                  {"Manage clinics"}
                </A>
              </div>
              <div style={css("overflow-x: auto")}>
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
                        {"Active children"}
                      </th>
                      <th>
                        {"Open requests"}
                      </th>
                      <th>
                        {"Inbound fax line"}
                      </th>
                      <th>
                        {"BAA"}
                      </th>
                      <th>
                        {"Last activity"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.clinics || []).map((L6_c, i6) => (
                      <React.Fragment key={i6}>
                        <tr>
                          <td style={css("font-weight: 600")}>
                            {s(L6_c?.name)}
                          </td>
                          <td>
                            {s(L6_c?.state)}
                          </td>
                          <td>
                            <span className={"pill"} style={css(L6_c?.style)}>
                              {s(L6_c?.status)}
                            </span>
                          </td>
                          <td>
                            {s(L6_c?.kids)}
                          </td>
                          <td>
                            {s(L6_c?.open)}
                          </td>
                          <td style={css("font-family: 'IBM Plex Mono', monospace; font-size: 12px")}>
                            {s(L6_c?.fax)}
                          </td>
                          <td>
                            {s(L6_c?.baa)}
                          </td>
                          <td style={css("color: #334155")}>
                            {s(L6_c?.last)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span className={"src"}>
                {"Source: clinic registry and case data"}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
