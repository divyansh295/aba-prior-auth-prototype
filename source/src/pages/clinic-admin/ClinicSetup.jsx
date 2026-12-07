import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ClinicNav from '../../components/ClinicNav.jsx';

// Setup checklist
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.step{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1px solid #EEF2F6;border-radius:10px;flex-wrap:wrap}";

export default class ClinicSetup extends DCLogic {
  constructor(props) { super(props); this.state = { k: -1 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', neutral = 'background:#EEF2F6;color:#334155', run = 'background:#E0F2FE;color:#075985';
    const S = (state, title, detail, src, href, cta) => ({ state, title, detail, src, href, cta, ss: state === 'Done' ? ok : state === 'To do' ? neutral : warn });
    const groups = [
      { title: 'Needed to go live', sub: 'Set by the platform for every clinic', steps: [
        S('Done', 'Business associate agreement signed', 'Signed 2 Dec 2026 by Kavya R.; renews 2 Dec 2027. Includes the de-identification clause.', 'Source: BAA register', 'ClinicPrivacy.dc.html', 'View'),
        S('Done', 'Inbound fax number live', '(713) 555-0100, live since 3 Dec 2026. Old fax number forwards here.', 'Source: fax API number registry', 'ClinicProfile.dc.html', 'Fax lines'),
        S('Done', 'First payer list confirmed', '8 Texas payers confirmed 7 Dec 2026, plus 2 demo payers used for training.', 'Source: rulebook coverage for your payers', 'ClinicPayers.dc.html', 'Payers'),
        S('Done', 'Test case run end to end', '10 Dec 2026 with Divyansh (Citrusbug): 7 of 7 steps passed.', 'Source: activity log', 'ClinicActivity.dc.html', 'Log')
      ] },
      { title: 'Recommended', sub: 'Makes the platform do more of the work', steps: [
        S('Done', 'Clinic profile, providers and team', 'Profile 2 Dec; 6 users invited 4 Dec; 2 BCBAs and 10 RBTs added with NPIs and licences 5 Dec.', 'Source: clinic settings', 'ClinicTeam.dc.html', 'Team'),
        S('Done', 'Sending approvals set', 'Coordinator approves every fax and packet; you approve appeals and requests at 30 hours a week or more.', 'Source: clinic settings, 8 Dec 2026', 'ClinicRules.dc.html', 'Rules'),
        S('Done', 'Sender names, languages and AI disclosure', 'English and Spanish on; Texas AI disclosure wording reviewed 8 Dec.', 'Source: clinic settings', 'ClinicMessages.dc.html', 'Messages'),
        S('In progress', 'Portal access for the Citrusbug desk', '4 of 6 payers that use portals: named login added. UnitedHealthcare Community Plan requested 28 Dec; Aetna not requested yet.', 'Source: payer delegation records', 'ClinicPayers.dc.html', 'Payers'),
        S('Done', 'Active approvals imported', '19 approvals from your CentralReach export, 9 Dec 2026; 0 errors after 2 fixes.', 'Source: import history', 'ClinicImports.dc.html', 'Imports'),
        S('Done', 'Weekly units import set', 'Dana Brooks, every Monday. Next due today.', 'Source: import schedule', 'ClinicImports.dc.html', 'Imports'),
        S('Done', 'Before-platform baseline entered', 'Referral to first session: 63 days (your estimate). Reports compare against it.', 'Source: onboarding answers', 'ClinicReports.dc.html', 'Reports')
      ] },
      { title: 'Katy location · opens 1 Feb 2027', sub: 'Second site under the same group NPI', steps: [
        S('In progress', 'Add the service location with each payer', 'Address added 4 Jan. Fax line (713) 555-0177 reserved. 0 of 6 payers updated with the new service location. Target 25 Jan.', 'Source: clinic profile; payer enrolment is done by you in each payer’s portal', 'ClinicProfile.dc.html', 'Locations'),
        S('To do', 'Credential Rosa Martinez, BCBA, with payers', 'Invite sent 2 Jan; licence and NPI added. Payer credentialing pending for all 8.', 'Source: providers', 'ClinicProviders.dc.html', 'Providers')
      ] }
    ];
    const T = [
      ['Creating fictional test child "Test T." in a sandbox case', 'Case data, test flag'],
      ['Checking coverage via Stedi (test mode), service type BD then MH', 'Stedi (test mode)'],
      ['Applying payer rulebook: Bayou Kids Health Plan, assessment request', 'Rulebook, Texas baseline v4'],
      ['Building the packet and faxing it to the sandbox number', 'Fax API (sandbox)'],
      ['Placing a follow-up call to the voice agent test number', 'Retell AI (test)'],
      ['Reading a sample approval letter with document AI', 'Sample S02 · document AI'],
      ['Creating the ledger entry and renewal date', 'Authorization ledger']
    ];
    const k = this.state.k;
    const tests = T.map(([label, src], i) => ({ label, src, state: k === -1 ? 'Passed 10 Dec' : i < k || k === 99 ? 'Passed' : i === k ? 'Running...' : 'Waiting', ss: k === -1 || i < k || k === 99 ? ok : i === k ? run : neutral }));
    const go = (i) => { this.setState({ k: i }); this.t = setTimeout(() => (i + 1 < T.length ? go(i + 1) : this.setState({ k: 99 })), 700); };
    return { groups, tests, run: () => go(0), finished: k === 99 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ClinicNav active={"setup"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Setup checklist"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"What has to be in place before cases run on their own, and what is left for the Katy location. Citrusbug sees the same checklist without any patient details."}
              </p>
            </header>
            <section className={"card"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: baseline")}>
                <h2 style={css("margin: 0; font-size: 17px")}>
                  {"13 of 15 done"}
                </h2>
                <span style={css("font-size: 13px; color: #334155")}>
                  {"Live since 10 Dec 2026 · pilot plan"}
                </span>
              </div>
              <div style={css("height: 12px; border-radius: 999px; background: #EEF2F6; overflow: hidden")}>
                <div style={css("height: 12px; width: 87%; background: #2E9D5B; border-radius: 999px")}></div>
              </div>
            </section>
            {(v.groups || []).map((L1_g, i1) => (
              <React.Fragment key={i1}>
                <section className={"card"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 10px")}>
                  <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                    <h2 style={css("margin: 0; font-size: 17px")}>
                      {s(L1_g?.title)}
                    </h2>
                    <span style={css("font-size: 13px; color: #475569")}>
                      {s(L1_g?.sub)}
                    </span>
                  </div>
                  {(L1_g?.steps || []).map((L2_s, i2) => (
                    <React.Fragment key={i2}>
                      <div className={"step"}>
                        <span className={"pill"} style={css(L2_s?.ss)}>
                          {s(L2_s?.state)}
                        </span>
                        <div style={css("flex: 1 1 320px; display: flex; flex-direction: column; gap: 3px")}>
                          <span style={css("font-size: 14px; font-weight: 600")}>
                            {s(L2_s?.title)}
                          </span>
                          <span style={css("font-size: 13px; color: #334155")}>
                            {s(L2_s?.detail)}
                          </span>
                          <span className={"src"}>
                            {s(L2_s?.src)}
                          </span>
                        </div>
                        <A href={L2_s?.href} className={"btn"} style={css("height: 34px; font-size: 13px")}>
                          {s(L2_s?.cta)}
                        </A>
                      </div>
                    </React.Fragment>
                  ))}
                </section>
              </React.Fragment>
            ))}
            <section className={"card"} aria-labelledby={"tc"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center")}>
                <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                  <h2 id={"tc"} style={css("margin: 0; font-size: 17px")}>
                    {"End-to-end test case"}
                  </h2>
                  <span style={css("font-size: 13px; color: #475569")}>
                    {"A fictional child runs through every step with sandbox and test connections. Nothing reaches a payer, doctor or family. Last run 10 Dec 2026: 7 of 7 passed."}
                  </span>
                </div>
                <button type={"button"} className={"btnp"} onClick={v.run}>
                  {"Run the test case again"}
                </button>
              </div>
              {(v.tests || []).map((L3_t, i3) => (
                <React.Fragment key={i3}>
                  <div style={css("display: flex; gap: 10px; align-items: center; font-size: 13px; padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px")}>
                    <span className={"pill"} style={css(L3_t?.ss)}>
                      {s(L3_t?.state)}
                    </span>
                    <span style={css("flex: 1")}>
                      {s(L3_t?.label)}
                    </span>
                    <span className={"src"}>
                      {s(L3_t?.src)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
              {truthy(v.finished) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {"7 of 7 passed just now. The test child was removed; the run is kept in the activity log."}
                  </div>
                </>
              )}
            </section>
          </main>
        </div>
      </>
    );
  }
}
