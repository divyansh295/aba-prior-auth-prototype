import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// Renewals
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.mono{font-family:'IBM Plex Mono',monospace}\n.board{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:12px;align-items:start}\n.bar{display:block;height:6px;border-radius:999px;background:#EEF2F6;overflow:hidden}";

export default class CoordRenewals extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 3, asked: false, chk: 0 }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B', info = 'background:#DBEAFE;color:#1E40AF';
    const S = (s, t, o) => ({ s, t, o, ss: s === 'Done' ? ok : s === 'Now' ? info : s === 'Blocked' || s === 'Late' ? bad : s === 'Waiting' ? warn : neutral });
    const R = (o) => ({ ...o, ps: o.pace === 'On pace' ? ok : o.pace === 'On hold' ? neutral : o.pace === 'Under-used' ? warn : bad, bs: 'display:block;height:6px;border-radius:999px;background:#2F7BD9;width:' + o.prog + '%' });
    const all = [
      R({ col: 'soon', child: 'Lucas D.', code: 'BS-C-000431', payer: 'Bayou Kids (demo)', num: 'PA-2026-000655', ends: '8 Feb', sendBy: '27 Jan', pace: 'On pace', prog: 0, next: 'Starts 9 Jan', bcba: 'Jordan Lee', started: 'Starts 9 Jan', startRule: '30 days before the end (Texas baseline)', units: '590 of 1,040', steps: [S('Not started', 'Coverage re-check', 'Platform, 9 Jan'), S('Not started', 'Session data to date', 'Billing import'), S('Not started', 'Progress report', 'Jordan Lee'), S('Not started', 'CCP form, no new physician signature (TX-003)', 'You')], askLabel: 'Remind Jordan on 9 Jan', askDone: 'Reminder set for Jordan on 9 Jan.', covBg: '#ECFDF3', covText: 'Active STAR; no change. Availity (live), just now.' }),
      R({ col: 'soon', child: 'Nora V.', code: 'BS-C-000434', payer: 'Superior HealthPlan', num: 'SHP-2026-56102', ends: '12 Feb', sendBy: '2 Feb', pace: 'On pace', prog: 0, next: 'Starts 13 Jan; hours request open', bcba: 'Jordan Lee', started: 'Starts 13 Jan', startRule: '30 days before the end (Superior rule in review)', units: '560 of 1,040', steps: [S('Waiting', 'Reply to the hours request (due 11 Jan)', 'Jordan Lee'), S('Not started', 'Coverage re-check', 'Platform, 13 Jan'), S('Not started', 'Progress report', 'Jordan Lee')], askLabel: 'Remind Jordan', askDone: 'Reminder sent to Jordan.', covBg: '#ECFDF3', covText: 'Active STAR; no change.' }),
      R({ col: 'soon', child: 'Mila K.', code: 'BS-C-000441', payer: 'Community Health Choice', num: 'CHC-PA-77544', ends: '15 Feb', sendBy: '3 Feb', pace: 'Under-used', prog: 0, next: 'Starts 16 Jan; ask why hours are low', bcba: 'Marcus Bell', started: 'Starts 16 Jan', startRule: '30 days before the end (verified)', units: '260 of 1,040 · 52% of planned', steps: [S('Now', 'Reason hours are under-used, for the report', 'Marcus Bell'), S('Not started', 'Coverage re-check', 'Platform, 16 Jan'), S('Not started', 'Progress report', 'Marcus Bell')], askLabel: 'Ask Marcus for the reason', askDone: 'Task sent to Marcus: "Why is Mila at 52% of planned hours? Payers ask at renewal."', covBg: '#ECFDF3', covText: 'Active STAR; no change.' }),
      R({ col: 'started', child: 'Grace L.', code: 'BS-C-000449', payer: 'Texas Children’s Health Plan', num: 'TCHP-26-40981', ends: '3 Feb', sendBy: '22 Jan', pace: 'On pace', prog: 15, next: 'Ask Marcus for the progress report', bcba: 'Marcus Bell', started: 'Today, 6:00 am', startRule: 'Texas baseline (Texas Children’s rules in review)', units: '400 of 624', steps: [S('Done', 'Renewal task created', 'Platform, today'), S('Now', 'Progress report from session data', 'Marcus Bell'), S('Not started', 'Coverage re-check 30 days before the end', 'Platform'), S('Not started', 'CCP form; physician signature only if the plan asks (rule in review)', 'You'), S('Not started', 'Approve and send', 'You, by 22 Jan')], askLabel: 'Ask Marcus for the progress report', askDone: 'Task sent to Marcus with a draft built from session data to 31 Dec. Due 11 Jan.', covBg: '#ECFDF3', covText: 'Active STAR Kids; no change. Availity (live), just now.' }),
      R({ col: 'started', child: 'Elijah W.', code: 'BS-C-000452', payer: 'UnitedHealthcare / Optum', num: 'A26-118842', ends: '1 Feb', sendBy: '20 Jan', pace: '5 days early', prog: 30, next: 'Session data import for the report', bcba: 'Jordan Lee', started: '2 Jan', startRule: '30 days before the end (found in source)', units: '2,634 of 3,120', steps: [S('Done', 'Coverage re-check', 'Availity, 1 Jan'), S('Now', 'Session data to date', 'Jordan Lee'), S('Not started', 'Progress report', 'Jordan Lee'), S('Not started', 'Portal submission through the desk', 'Citrusbug desk')], askLabel: 'Ask Jordan for the session data', askDone: 'Task sent to Jordan: import goal data from CentralReach.', covBg: '#ECFDF3', covText: 'Active employer plan; no change.' }),
      R({ col: 'started', child: 'Harper J.', code: 'BS-C-000488', payer: 'Superior HealthPlan', num: 'SHP-2026-55821', ends: '27 Jan', sendBy: '14 Jan', pace: '9 days early', prog: 60, next: 'Jordan to sign the progress report', bcba: 'Jordan Lee', started: '28 Dec', startRule: '30 days before the end', units: '1,012 of 1,300 (520 more approved 2 Jan, waiting your confirm)', steps: [S('Done', 'Coverage re-check', 'Availity, 28 Dec'), S('Done', 'Session data to 31 Dec', 'Dana Brooks'), S('Waiting', 'Progress report signature', 'Jordan Lee'), S('Late', 'Confirm the extra-units letter', 'You (Decisions)'), S('Not started', 'Approve and send', 'You, by 14 Jan')], askLabel: 'Nudge Jordan', askDone: 'Reminder sent to Jordan.', covBg: '#ECFDF3', covText: 'Active STAR; no change.' }),
      R({ col: 'sent', child: 'Ethan C.', code: 'BS-C-000457', payer: 'Bayou Kids (demo)', num: 'PA-2026-000612', ends: '16 Jan', sendBy: 'Sent 18 Dec', pace: '7 days early', prog: 85, next: 'Reply to more information: today', bcba: 'Jordan Lee', started: '17 Dec', startRule: '30 days before the end', units: '702 of 780', steps: [S('Done', 'Extension sent 18 Dec', 'You'), S('Done', 'Payer asked for more, 21 Dec', 'Letter'), S('Done', '3 items done by Jordan, 30 Dec', 'Jordan Lee'), S('Now', 'Approve and fax the reply', 'You, today')], askLabel: 'Open the reply packet', askDone: 'Open Packets to approve the reply.', covBg: '#ECFDF3', covText: 'Active STAR; no change.' }),
      R({ col: 'blocked', child: 'Owen R.', code: 'BS-C-000412', payer: 'Community Health Choice', num: 'CHC-PA-77120', ends: '22 Jan', sendBy: 'On hold', pace: 'On hold', prog: 10, next: 'Coverage inactive: call the family', bcba: 'Marcus Bell', started: '23 Dec', startRule: '30 days before the end', units: '610 of 780', steps: [S('Blocked', 'Coverage inactive from 1 Jan', 'Monthly re-check'), S('Now', 'Call the family', 'You, today')], askLabel: 'Open the call guide', askDone: 'Open Families for the call guide.', covBg: '#FEF3F2', covText: 'Still inactive. Availity (live), just now.' }),
      R({ col: 'blocked', child: 'Zara H.', code: 'BS-C-000398', payer: 'BCBS of Texas, Medicaid', num: 'BTX-M-30318', ends: '30 Jan', sendBy: '20 Jan', pace: 'On pace', prog: 20, next: 'New primary plan: re-route', bcba: 'Marcus Bell', started: '31 Dec', startRule: '30 days before the end', units: '626 of 936', steps: [S('Done', 'Card for the employer plan uploaded', 'Parent'), S('Now', 'Coverage check on the employer plan', 'You, by 8 Jan'), S('Blocked', 'How Medicaid’s approval works when it pays last', 'Rulebook team')], askLabel: 'Open the card in the inbox', askDone: 'Open the inbox to confirm the card.', covBg: '#FFF7E8', covText: 'Medicaid active; the employer plan is listed as primary.' })
    ];
    const C = [['soon', 'Starting in 14 days'], ['started', 'Started'], ['sent', 'Sent, waiting on the payer'], ['blocked', 'Blocked']];
    const cards = all.map((k, i) => ({ ...k, pick: () => this.setState({ sel: i, asked: false, chk: 0 }), style: 'display:flex;flex-direction:column;gap:5px;align-items:flex-start;text-align:left;width:100%;padding:12px;border-radius:10px;font:inherit;cursor:pointer;color:#0F172A;background:#FFFFFF;' + (this.state.sel === i ? 'border:2px solid #0B5FA5' : 'border:1px solid #E1E7EF') }));
    const cols = C.map(([c, t]) => ({ t, cards: cards.filter((k) => k.col === c), n: cards.filter((k) => k.col === c).length }));
    const recheck = () => { this.setState({ chk: 1 }); this.t = setTimeout(() => this.setState({ chk: 2 }), 1100); };
    return { cols, s: all[this.state.sel], ask: () => this.setState({ asked: true }), asked: this.state.asked, recheck, checking: this.state.chk === 1, checked: this.state.chk === 2 };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"renewals"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Renewals"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Approvals ending in the next 60 days. Each renewal starts on the date the payer's rule sets and has a \"send by\" date that leaves room for the decision time."}
              </p>
            </header>
            <div className={"board"}>
              {(v.cols || []).map((L1_c, i1) => (
                <React.Fragment key={i1}>
                  <section aria-label={L1_c?.t} style={css("background: #E8EDF3; border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px")}>
                    <div style={css("display: flex; justify-content: space-between; padding: 2px 4px")}>
                      <strong style={css("font-size: 13px")}>
                        {s(L1_c?.t)}
                      </strong>
                      <span style={css("font-size: 12px; font-weight: 700; color: #475569")}>
                        {s(L1_c?.n)}
                      </span>
                    </div>
                    {(L1_c?.cards || []).map((L2_k, i2) => (
                      <React.Fragment key={i2}>
                        <button type={"button"} onClick={L2_k?.pick} style={css(L2_k?.style)}>
                          <span style={css("display: flex; justify-content: space-between; gap: 6px; width: 100%")}>
                            <strong style={css("font-size: 14px")}>
                              {s(L2_k?.child)}
                            </strong>
                            <span className={"pill"} style={css(L2_k?.ps)}>
                              {s(L2_k?.pace)}
                            </span>
                          </span>
                          <span style={css("font-size: 12px; color: #334155")}>
                            {s(L2_k?.payer)}
                          </span>
                          <span style={css("font-size: 12px; color: #334155")}>
                            {"Ends "}{s(L2_k?.ends)}{" · send by "}{s(L2_k?.sendBy)}
                          </span>
                          <span className={"bar"} style={css("width: 100%")}>
                            <span style={css(L2_k?.bs)}></span>
                          </span>
                          <span style={css("font-size: 12px; font-weight: 600")}>
                            {s(L2_k?.next)}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </section>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} aria-labelledby={"rd"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: flex-start")}>
                <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                  <h2 id={"rd"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                    {s(v.s?.child)}{" · renewal"}
                  </h2>
                  <span style={css("font-size: 13px; color: #334155")}>
                    {"Case "}
                    <span className={"mono"}>
                      {s(v.s?.code)}
                    </span>
                    {" · "}{s(v.s?.payer)}{" · approval "}
                    <span className={"mono"}>
                      {s(v.s?.num)}
                    </span>
                    {" ends "}{s(v.s?.ends)}{" · BCBA "}{s(v.s?.bcba)}
                  </span>
                </div>
                <span className={"pill"} style={css(v.s?.ps)}>
                  {s(v.s?.pace)}
                </span>
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px; font-size: 13px")}>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC")}>
                  <div style={css("color: #475569; font-size: 12px")}>
                    {"Renewal started"}
                  </div>
                  <strong>
                    {s(v.s?.started)}
                  </strong>
                  <div className={"src"}>
                    {s(v.s?.startRule)}
                  </div>
                </div>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC")}>
                  <div style={css("color: #475569; font-size: 12px")}>
                    {"Send by"}
                  </div>
                  <strong>
                    {s(v.s?.sendBy)}
                  </strong>
                  <div className={"src"}>
                    {"End date minus 7 days for the decision, then 3 business days of room (closed days skipped)"}
                  </div>
                </div>
                <div style={css("padding: 10px 12px; border-radius: 8px; background: #F8FAFC")}>
                  <div style={css("color: #475569; font-size: 12px")}>
                    {"Units, 97153"}
                  </div>
                  <strong>
                    {s(v.s?.units)}
                  </strong>
                  <div className={"src"}>
                    {"CSV import to 31 Dec"}
                  </div>
                </div>
              </div>
              {(v.s?.steps || []).map((L3_x, i3) => (
                <React.Fragment key={i3}>
                  <div style={css("display: flex; gap: 10px; align-items: center; font-size: 13px; padding: 8px 10px; border: 1px solid #EEF2F6; border-radius: 8px; flex-wrap: wrap")}>
                    <span className={"pill"} style={css(L3_x?.ss)}>
                      {s(L3_x?.s)}
                    </span>
                    <span style={css("flex: 1 1 260px")}>
                      {s(L3_x?.t)}
                    </span>
                    <span style={css("color: #475569")}>
                      {s(L3_x?.o)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
              <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                <button type={"button"} className={"btnp"} onClick={v.ask}>
                  {s(v.s?.askLabel)}
                </button>
                <button type={"button"} className={"btn"} onClick={v.recheck}>
                  {"Re-check coverage now"}
                </button>
              </div>
              {truthy(v.asked) && (
                <>
                  <div style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px")}>
                    {s(v.s?.askDone)}
                  </div>
                </>
              )}
              {truthy(v.checking) && (
                <>
                  <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #EAF2FB; color: #0B4A80; font-size: 13px")}>
                    {"Checking coverage through Availity (live), service type BD then MH..."}
                  </div>
                </>
              )}
              {truthy(v.checked) && (
                <>
                  <div style={css(`padding: 10px 12px; border-radius: 8px; background: ${s(v.s?.covBg)}; font-size: 13px`)}>
                    {s(v.s?.covText)}
                  </div>
                </>
              )}
              <span className={"src"}>
                {"Renewal tasks are created on the start date by the renewal calendar. The progress report is drafted from imported session data for the BCBA to edit and sign."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
