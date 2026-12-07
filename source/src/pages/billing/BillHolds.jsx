import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import BillNav from '../../components/BillNav.jsx';

// Holds and warnings
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp:hover{background:#08467A}\n.mono{font-family:'IBM Plex Mono',monospace}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:22px;font-weight:700;line-height:1.1}\n.bar{display:block;height:8px;border-radius:999px;background:#EEF2F6;overflow:hidden}";

export default class BillHolds extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'hold', done: {} }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', bad = 'background:#FEE2E2;color:#991B1B';
    const Fa = (k, v, sub, vs) => ({ k, v, sub, vs: vs || '' });
    const all = [
      { key: 'zara', g: 'hold', child: 'Zara H.', code: 'BS-C-000398', title: 'an employer plan pays first from 1 Jan', payer: 'BCBS of Texas, Medicaid', num: 'BTX-M-30318', dates: '1 Nov 2026 to 30 Jan 2027', state: 'Hold overdue since 2 Jan', ps: bad, edge: '#B42318',
        facts: [Fa('Hold claims from', '1 Jan 2027', 'sessions on or after this date', 'color:#B42318'), Fa('Primary now', 'UHC PPO', 'member U00000412 01'), Fa('Medicaid', 'Pays last', 'BTX-M-30318 stays on file')],
        what: 'The 1 Jan coverage re-check through Availity found other coverage: a UnitedHealthcare employer plan. Medicaid pays last, so a claim sent to Medicaid first would be denied. The parent uploaded the card this morning. Priya checks by 8 Jan whether the employer plan needs its own approval for ABA.',
        todo: ['Hold every Zara H. claim for a session from 1 Jan in CentralReach.', 'Update the payer order (New and changed has the details to copy).', 'Release the claims to the employer plan once Priya confirms its rules; send them to Medicaid after the employer plan pays.'],
        cta: 'I set the hold in CentralReach', doneText: 'Hold recorded just now · Priya and Marcus can see it', href: 'BillChanges.dc.html', linkText: 'Update the payer order', src: 'Availity eligibility response of 1 Jan 2027; card uploaded through the secure link 4 Jan, 6:50 am.' },
      { key: 'owen', g: 'hold', child: 'Owen R.', code: 'BS-C-000412', title: 'coverage inactive from 1 Jan', payer: 'Community Health Choice', num: 'CHC-PA-77120', dates: '24 Oct 2026 to 22 Jan 2027', state: 'Hold due today', ps: bad, edge: '#B42318',
        facts: [Fa('Hold claims from', '1 Jan 2027', 'sessions on or after this date', 'color:#B42318'), Fa('Sessions', 'On hold', 'since 1 Jan'), Fa('97153 left', '170 units', 'of 780, to 31 Dec')],
        what: 'Community Health Choice shows Owen’s plan inactive from 1 Jan. Sessions are on hold, and Priya is calling his grandmother today about a renewal letter or a new plan. If Medicaid is renewed back to 1 Jan, held claims can go as normal; don’t write anything off yet.',
        todo: ['Hold any Owen R. claim for a session from 1 Jan in CentralReach. This week’s import shows one, on 2 Jan.', 'Wait for the coordinator’s update on coverage before releasing or writing off.'],
        cta: 'I set the hold in CentralReach', doneText: 'Hold recorded just now · Priya and Marcus can see it', href: '', linkText: '', src: 'Monthly coverage re-check, Availity eligibility (live), 1 Jan 2027.' },
      { key: 'ethan', g: 'pace', child: 'Ethan C.', code: 'BS-C-000457', title: '97153 runs out about 9 Jan', payer: 'Bayou Kids Health Plan (demo)', num: 'PA-2026-000612', dates: '19 Oct 2026 to 16 Jan 2027', state: '7 days early', ps: bad, edge: '#D9480F',
        facts: [Fa('97153 left', '78 units', 'of 780, to 31 Dec', 'color:#B42318'), Fa('Recent use', '66 a week', 'planned 60'), Fa('Runs out', 'About 9 Jan', 'approval ends 16 Jan')], hasBar: true, pct: 90, barText: '702 of 780 units used (90%)',
        what: 'The extension asks for 20 hours a week from 17 Jan. The payer asked for more information on 21 Dec and the reply goes today. Until a decision, no 97153 claim can go past 780 units on this approval.',
        todo: ['Watch the units after this week’s import; at 0 left, hold further 97153 claims.', 'Check with Priya before holding: the BCBA may slow sessions instead.'],
        cta: 'Alert me at 20 units left', doneText: 'Alert set at 20 units left', href: 'BillLedger.dc.html', linkText: 'Open in the ledger', src: 'Authorization ledger; units from the CentralReach import of 2 Jan 2027.' },
      { key: 'harper', g: 'pace', child: 'Harper J.', code: 'BS-C-000488', title: '97153 runs out about 18 Jan', payer: 'Superior HealthPlan', num: 'SHP-2026-55821', dates: '29 Oct 2026 to 27 Jan 2027', state: '9 days early', ps: bad, edge: '#D9480F',
        facts: [Fa('97153 left', '288 units', 'of 1,300, to 31 Dec', 'color:#B76E00'), Fa('Recent use', '112 a week', 'planned 100'), Fa('Extra approved', '520 units', '2 to 27 Jan, to confirm')], hasBar: true, pct: 78, barText: '1,012 of 1,300 units used (78%)',
        what: 'Sessions ran above plan in December because school was out. Superior approved 520 more units on 2 Jan; once Priya confirms the letter and you add them in CentralReach, there are enough units to the end date and this warning clears.',
        todo: ['Add the 520 units once Priya confirms (New and changed).', 'Nothing to hold now.'],
        cta: 'Alert me at 20 units left', doneText: 'Alert set at 20 units left', href: 'BillChanges.dc.html', linkText: 'See the 520 units', src: 'Authorization ledger; Superior letter of 2 Jan 2027.' },
      { key: 'elijah', g: 'pace', child: 'Elijah W.', code: 'BS-C-000452', title: '97153 runs out about 27 Jan', payer: 'UnitedHealthcare / Optum', num: 'A26-118842', dates: '3 Aug 2026 to 1 Feb 2027', state: '5 days early', ps: bad, edge: '#D9480F',
        facts: [Fa('97153 left', '486 units', 'of 3,120, to 31 Dec', 'color:#B76E00'), Fa('Recent use', '126 a week', 'planned 120'), Fa('Runs out', 'About 27 Jan', 'approval ends 1 Feb')], hasBar: true, pct: 84, barText: '2,634 of 3,120 units used (84%)',
        what: 'The renewal started on 2 Jan and the request goes by 20 Jan through the desk. If the renewal is approved from 2 Feb, sessions between about 27 Jan and 1 Feb would have no units.',
        todo: ['Watch the units after each import.', 'If no units are added by 25 Jan, tell Priya which sessions to hold.'],
        cta: 'Alert me at 20 units left', doneText: 'Alert set at 20 units left', href: 'BillLedger.dc.html', linkText: 'Open in the ledger', src: 'Authorization ledger; units from the CentralReach import of 2 Jan 2027.' },
      { key: 'mila', g: 'under', child: 'Mila K.', code: 'BS-C-000441', title: 'using 52% of planned hours', payer: 'Community Health Choice', num: 'CHC-PA-77544', dates: '17 Nov 2026 to 15 Feb 2027', state: 'Under-used', ps: warn, edge: '#B76E00',
        facts: [Fa('97153 used', '260 units', 'of 1,040, to 31 Dec'), Fa('Recent use', '38 a week', 'planned 80'), Fa('Renewal starts', '16 Jan', 'Marcus Bell, BCBA')], hasBar: true, pct: 25, barText: '260 of 1,040 units used (25%)',
        what: 'Mostly cancellations. Nothing to hold, but payers ask about low use at renewal, so Priya asked Marcus for the reason to put in the progress report.',
        todo: ['Nothing for billing now.'],
        cta: 'Mark as seen', doneText: 'Marked as seen', href: '', linkText: '', src: 'Authorization ledger; units from the CentralReach import of 2 Jan 2027.' }
    ];
    const done = this.state.done;
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const openHolds = all.filter((c) => c.g === 'hold' && !done[c.key]).length;
    const defs = [['hold', 'Claims to hold · ' + openHolds], ['pace', 'Running out early · 3'], ['under', 'Under-used · 1']];
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const cards = all.filter((c) => c.g === this.state.tab).map((c) => ({ ...c, aria: c.child + ', ' + c.title, isDone: !!done[c.key], open: !done[c.key], hasLink: !!c.href, hasBar: !!c.hasBar,
      bs: 'display:block;height:8px;border-radius:999px;background:' + (c.g === 'under' ? '#B76E00' : '#D9480F') + ';width:' + (c.pct || 0) + '%',
      state: done[c.key] && c.g === 'hold' ? 'Hold set' : c.state, ps: done[c.key] && c.g === 'hold' ? ok : c.ps,
      act: () => this.setState({ done: { ...done, [c.key]: true } }) }));
    return { tabs, cards };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BillNav active={"holds"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Holds and warnings"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px; max-width: 820px")}>
                {"Claims to hold after a coverage change, and approvals that will run out of units before their end date. Holds are set in CentralReach; marking them here tells the coordinator and BCBA where things stand."}
              </p>
            </header>
            <div role={"tablist"} aria-label={"Show"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {(v.cards || []).map((L2_c, i2) => (
              <React.Fragment key={i2}>
                <section className={"card"} aria-label={L2_c?.aria} style={css(`padding: 18px; display: flex; flex-direction: column; gap: 12px; border-left: 4px solid ${s(L2_c?.edge)}`)}>
                  <div style={css("display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; align-items: flex-start")}>
                    <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                      <h2 style={css("margin: 0; font-size: 18px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                        {s(L2_c?.child)}{" · "}{s(L2_c?.title)}
                      </h2>
                      <span style={css("font-size: 13px; color: #334155")}>
                        {"Case "}
                        <span className={"mono"}>
                          {s(L2_c?.code)}
                        </span>
                        {" · "}{s(L2_c?.payer)}{" · "}
                        <span className={"mono"}>
                          {s(L2_c?.num)}
                        </span>
                        {" · "}{s(L2_c?.dates)}
                      </span>
                    </div>
                    <span className={"pill"} style={css(L2_c?.ps)}>
                      {s(L2_c?.state)}
                    </span>
                  </div>
                  <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 10px")}>
                    {(L2_c?.facts || []).map((L3_f, i3) => (
                      <React.Fragment key={i3}>
                        <div style={css("padding: 10px 12px; border-radius: 10px; background: #F8FAFC; display: flex; flex-direction: column; gap: 2px")}>
                          <span style={css("font-size: 12px; color: #475569; font-weight: 600")}>
                            {s(L3_f?.k)}
                          </span>
                          <span className={"kv"} style={css(L3_f?.vs)}>
                            {s(L3_f?.v)}
                          </span>
                          <span style={css("font-size: 12px; color: #334155")}>
                            {s(L3_f?.sub)}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  {truthy(L2_c?.hasBar) && (
                    <>
                      <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                        <span className={"bar"}>
                          <span style={css(L2_c?.bs)}></span>
                        </span>
                        <span style={css("font-size: 12px; color: #475569")}>
                          {s(L2_c?.barText)}
                        </span>
                      </div>
                    </>
                  )}
                  <span style={css("font-size: 14px; color: #334155; line-height: 1.6")}>
                    {s(L2_c?.what)}
                  </span>
                  <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                    <h3 style={css("margin: 0; font-size: 14px")}>
                      {"What billing does"}
                    </h3>
                    <ol style={css("margin: 0; padding-left: 20px; font-size: 13px; color: #334155; line-height: 1.7")}>
                      {(L2_c?.todo || []).map((L4_d, i4) => (
                        <React.Fragment key={i4}>
                          <li>
                            {s(L4_d)}
                          </li>
                        </React.Fragment>
                      ))}
                    </ol>
                  </div>
                  <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                    {truthy(L2_c?.open) && (
                      <>
                        <button type={"button"} className={"btnp"} onClick={L2_c?.act}>
                          {s(L2_c?.cta)}
                        </button>
                      </>
                    )}
                    {truthy(L2_c?.isDone) && (
                      <>
                        <span role={"status"} className={"pill"} style={css("background: #DCFCE7; color: #166534; font-size: 13px; padding: 6px 12px")}>
                          {s(L2_c?.doneText)}
                        </span>
                      </>
                    )}
                    {truthy(L2_c?.hasLink) && (
                      <>
                        <A href={L2_c?.href} className={"btn"}>
                          {s(L2_c?.linkText)}
                        </A>
                      </>
                    )}
                  </div>
                  <span className={"src"}>
                    {"Source: "}{s(L2_c?.src)}
                  </span>
                </section>
              </React.Fragment>
            ))}
          </main>
        </div>
      </>
    );
  }
}
