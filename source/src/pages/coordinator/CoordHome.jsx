import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import CoordNav from '../../components/CoordNav.jsx';

// My work
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}\n.btnp:hover{color:#FFFFFF;background:#08467A}\n.kpi{padding:14px 16px;display:flex;flex-direction:column;gap:4px}\n.kv{font-family:'Space Grotesk',Inter,sans-serif;font-size:28px;font-weight:700;line-height:1.1}\n.mono{font-family:'IBM Plex Mono',monospace}\n.q{display:grid;grid-template-columns:108px minmax(0,1fr) 120px auto;gap:12px;align-items:center;padding:12px 14px;border-bottom:1px solid #EEF2F6}\n@media(max-width:760px){.q{grid-template-columns:1fr}}";

export default class CoordHome extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all' }; }
  renderVals() {
    const K = { Approve: 'background:#DBEAFE;color:#1E40AF', Inbox: 'background:#E0F2FE;color:#075985', Decision: 'background:#FEE2E2;color:#991B1B', Family: 'background:#FCE7F3;color:#9D174D', Intake: 'background:#EEF2F6;color:#334155', Packet: 'background:#EDE9FE;color:#5B21B6', Renewal: 'background:#FEF3C7;color:#92400E', Doctor: 'background:#DCFCE7;color:#166534' };
    const H = { Approve: 'CoordPackets.dc.html', Inbox: 'CoordInbox.dc.html', Decision: 'CoordDecisions.dc.html', Family: 'CoordFamilies.dc.html', Intake: 'CoordIntake.dc.html', Packet: 'CoordPackets.dc.html', Renewal: 'CoordRenewals.dc.html', Doctor: 'CoordDoctors.dc.html' };
    const I = (g, kind, child, code, what, why, due, cta, href) => ({ g, kind, child, code, what, why, due, cta, href: href || H[kind], ks: K[kind], dueStyle: due.indexOf('Overdue') === 0 ? 'color:#B42318;font-weight:700' : due === 'Today' ? 'font-weight:700' : 'color:#334155', rowStyle: kind === 'Approve' ? 'background:#F5F9FF' : '' });
    const items = [
      I('approve', 'Approve', 'Ethan C.', 'BS-C-000457', 'Approve and fax the reply to UM-2026-118734', 'The plan asked for 3 items on 21 Dec. All 3 are ready; the decision clock restarts when the plan receives them.', 'Today', 'Review packet'),
      I('approve', 'Approve', 'Mason T.', 'BS-C-000479', 'Approve the re-fax of the Superior form to Westside’s new number', 'The desk got (713) 555-0262 by phone on 2 Jan. It stays a Lead until a fax goes through.', 'Today', 'Review fax', 'CoordDoctors.dc.html'),
      I('approve', 'Approve', 'Chloe N.', 'BS-C-000477', 'Approve the physician signature fax to Dr. Omar Haddad', 'BCBSTX form pre-filled from the plan draft; physician sections left blank.', '6 Jan', 'Review fax', 'CoordDoctors.dc.html'),
      I('late', 'Decision', 'Harper J.', 'BS-C-000488', 'Confirm the approval letter: units read as 52, the letter says 520', 'Kavya has a support request from Citrusbug for this. You can also correct it by hand.', 'Overdue · 2 Jan', 'Open letter'),
      I('late', 'Family', 'Liam O.', 'BS-C-000471', 'Day-5 call to Liam’s mother about evaluation pages 3 to 11', 'Text on day 2 and email on day 4 brought no upload.', 'Overdue · 3 Jan', 'Call guide'),
      I('today', 'Inbox', 'Benjamin K.', 'BS-C-000495', 'Signed CCP form from Bayou Pediatrics, matched by barcode', 'Check the signature and date, then file.', 'Today', 'Review'),
      I('today', 'Inbox', 'Max L.', 'BS-C-000444', 'Bayou Kids letter matched by Medicaid ID and birth date (0.94)', 'Below the 0.95 auto-file line, so it needs your check. Then confirm the approval in Decisions.', 'Today', 'Review'),
      I('today', 'Inbox', 'Liam O.', 'BS-C-000471', 'Email PDF from Northside Pediatrics matched by name and birth date (0.88)', 'Could be the signed referral the desk is chasing.', 'Today', 'Review'),
      I('today', 'Inbox', 'Zara H.', 'BS-C-000398', 'Parent uploaded the employer plan card', 'Check what the card reader found.', 'Today', 'Review'),
      I('today', 'Family', 'Owen R.', 'BS-C-000412', 'Call the family: Community Health Choice inactive from 1 Jan', 'Monthly re-check through Availity. Sessions are on hold.', 'Today', 'Call guide'),
      I('today', 'Family', 'Sofia G.', 'BS-C-000455', 'Let the family know the decision is late', 'The plan’s 7-day clock passed on 29 Dec; the desk is calling the plan.', 'Today', 'Send update'),
      I('later', 'Intake', 'Emma S.', 'BS-C-000503', 'Check coverage and send the family the secure link', 'Ana started the short intake from the referral fax this morning.', '5 Jan', 'Open intake'),
      I('later', 'Intake', 'Mateo G.', 'BS-C-000501', 'Review the Spanish full intake when it comes back', 'Coverage check queued for the 10 am batch.', '6 Jan', 'Open intake'),
      I('later', 'Doctor', 'Ella F.', 'BS-C-000490', 'Bayou Pediatrics promised the signed form by 6 Jan', 'AI call 2 is booked for 6 Jan at 10 am if nothing arrives.', '6 Jan', 'Open'),
      I('later', 'Renewal', 'Harper J.', 'BS-C-000488', 'Build the renewal packet after Jordan signs the progress report', 'Approval ends 27 Jan; units running out about 18 Jan.', '7 Jan', 'Open'),
      I('later', 'Packet', 'Chloe N.', 'BS-C-000477', 'Build the treatment packet when the plan is signed and the form is back', 'BCBSTX Medicaid template; 2 plan checks still open with Marcus.', '8 Jan', 'Open'),
      I('later', 'Packet', 'Benjamin K.', 'BS-C-000495', 'Build the treatment packet now the physician form is in', 'Plan signed by Jordan Lee on 30 Dec.', '8 Jan', 'Open'),
      I('later', 'Renewal', 'Elijah W.', 'BS-C-000452', 'Ask Jordan to import session data for the progress report', 'Approval ends 1 Feb; units running out about 27 Jan.', '8 Jan', 'Open'),
      I('later', 'Family', 'Zara H.', 'BS-C-000398', 'Re-run coverage on the employer plan, then re-route the renewal', 'The employer plan pays first now; Medicaid pays last.', '8 Jan', 'Open'),
      I('later', 'Renewal', 'Lucas D.', 'BS-C-000431', 'Renewal starts: open the checklist', 'Approval ends 8 Feb.', '9 Jan', 'Open'),
      I('later', 'Packet', 'Nora V.', 'BS-C-000434', 'Reply to the request for more information', 'Waiting for Jordan to add caregiver data for goals 2 and 4.', '11 Jan', 'Open'),
      I('later', 'Renewal', 'Grace L.', 'BS-C-000449', 'Renewal started today: ask Marcus for the progress report', 'Approval ends 3 Feb.', '11 Jan', 'Open'),
      I('later', 'Packet', 'Aiden P.', 'BS-C-000492', 'Treatment packet after the assessment', 'Vineland-3 scores due from Marcus on 8 Jan.', '15 Jan', 'Open'),
      I('later', 'Renewal', 'Mila K.', 'BS-C-000441', 'Ask Marcus why hours are under-used, for the progress report', 'Using 52% of planned hours; payers ask at renewal.', '15 Jan', 'Open')
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const kinds = [['all', 'All'], ['Approve', 'To approve'], ['Inbox', 'Inbox'], ['Family', 'Families'], ['Packet', 'Packets'], ['Renewal', 'Renewals'], ['Decision', 'Decisions'], ['other', 'Intake and doctors']];
    const match = (i, k) => k === 'all' || i.kind === k || (k === 'other' && (i.kind === 'Intake' || i.kind === 'Doctor'));
    const tabs = kinds.map(([k, l]) => ({ label: l + ' · ' + items.filter((i) => match(i, k)).length, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const shown = items.filter((i) => match(i, this.state.tab));
    const G = [['approve', 'WAITING FOR YOUR APPROVAL', '#1E40AF'], ['late', 'OVERDUE', '#B42318'], ['today', 'DUE TODAY', '#0F172A'], ['later', 'COMING UP', '#475569']];
    const groups = G.map(([g, title, color]) => ({ title, color, items: shown.filter((i) => i.g === g), n: shown.filter((i) => i.g === g).length })).filter((g) => g.n > 0);
    const desk = [
      { c: 'Mason T.', s: 'Westside Family Medicine gave a new fax number. Re-fax waits for your approval.' },
      { c: 'Liam O.', s: 'Calling Northside Pediatrics: promised 30 Dec, passed. Call 1 today: office manager checking with Dr. Rahman.' },
      { c: 'Aria K.', s: 'Calling Gulfgate Children’s Clinic after 2 voicemails.' },
      { c: 'Ivy M.', s: 'Kids Development Center asked for a person about the records request.' },
      { c: 'Sofia G.', s: 'Payer status call to Bayou Kids: UM-2026-119002, 13 days.' },
      { c: 'Leo B.', s: 'Payer status call to Bayou Kids: UM-2026-119140, 11 days.' },
      { c: 'Jade P.', s: 'Submitting the assessment request in Provider Express under your delegation.' }
    ];
    const others = [
      { c: 'Noah W.', s: 'Treatment packet waits for Kavya (30 hours a week rule)', w: 'Kavya R.' },
      { c: 'Ruby A.', s: 'Appeal waits for Kavya; due 27 Jan', w: 'Kavya R.' },
      { c: 'Harper J.', s: 'Progress report to sign', w: 'Jordan Lee' },
      { c: 'Chloe N.', s: 'Plan: crisis plan and caregiver goal 2 still open', w: 'Marcus Bell' },
      { c: 'Nora V.', s: 'Caregiver data for goals 2 and 4', w: 'Jordan Lee' }
    ];
    return { tabs, groups, desk, others };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <CoordNav active={"home"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; justify-content: space-between")}>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                  {"Good morning, Priya"}
                </h1>
                <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                  {"Monday 4 January 2027 · 24 open items, sorted by deadline with your approvals first."}
                </p>
              </div>
              <A href={"CoordPackets.dc.html"} className={"btnp"}>
                {"Start next: Ethan C.'s reply"}
              </A>
            </header>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr)); gap: 12px")}>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Waiting for your approval"}
                </span>
                <span className={"kv"} style={css("color: #0B5FA5")}>
                  {"3"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"1 packet, 2 doctor faxes"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Due today"}
                </span>
                <span className={"kv"}>
                  {"8"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"4 of them in the inbox"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Overdue"}
                </span>
                <span className={"kv"} style={css("color: #B42318")}>
                  {"2"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"Harper J. letter, Liam O. call"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Sent since 28 Dec"}
                </span>
                <span className={"kv"}>
                  {"9"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"6 fax, 3 through the desk's portal logins"}
                </span>
              </div>
              <div className={"card kpi"}>
                <span style={css("font-size: 13px; font-weight: 600; color: #334155")}>
                  {"Your time per request"}
                </span>
                <span className={"kv"} style={css("color: #166534")}>
                  {"47 min"}
                </span>
                <span style={css("font-size: 12px; color: #334155")}>
                  {"2 h 10 min before the platform"}
                </span>
              </div>
            </div>
            <div role={"tablist"} aria-label={"Filter"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  <button type={"button"} role={"tab"} aria-selected={L1_t?.on} onClick={L1_t?.pick} style={css(L1_t?.style)}>
                    {s(L1_t?.label)}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <section className={"card"} aria-label={"Work queue"} style={css("overflow: hidden")}>
              {(v.groups || []).map((L2_g, i2) => (
                <React.Fragment key={i2}>
                  <div style={css(`padding: 10px 14px; background: #F8FAFC; border-bottom: 1px solid #E1E7EF; font-size: 12px; font-weight: 700; color: ${s(L2_g?.color)}; letter-spacing: 0.02em`)}>
                    {s(L2_g?.title)}{" · "}{s(L2_g?.n)}
                  </div>
                  {(L2_g?.items || []).map((L3_i, i3) => (
                    <React.Fragment key={i3}>
                      <div className={"q"} style={css(L3_i?.rowStyle)}>
                        <span className={"pill"} style={css(L3_i?.ks)}>
                          {s(L3_i?.kind)}
                        </span>
                        <div style={css("display: flex; flex-direction: column; gap: 3px; min-width: 0")}>
                          <span style={css("font-size: 14px")}>
                            <strong>
                              {s(L3_i?.child)}
                            </strong>
                            {" "}
                            <span className={"mono"} style={css("font-size: 12px; color: #475569")}>
                              {s(L3_i?.code)}
                            </span>
                            {" · "}{s(L3_i?.what)}
                          </span>
                          <span style={css("font-size: 12px; color: #475569")}>
                            {s(L3_i?.why)}
                          </span>
                        </div>
                        <span style={css(`font-size: 13px; ${s(L3_i?.dueStyle)}`)}>
                          {s(L3_i?.due)}
                        </span>
                        <A href={L3_i?.href} className={"btn"} style={css("height: 36px; font-size: 13px")}>
                          {s(L3_i?.cta)}
                        </A>
                      </div>
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
              <div className={"src"} style={css("padding: 10px 14px")}>
                {"Source: your work queue. Items are created by the completeness check, the rulebook, reminders, decision clocks and the renewal calendar."}
              </div>
            </section>
            <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 16px")}>
              <section className={"card"} aria-labelledby={"dk"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"dk"} style={css("margin: 0; font-size: 17px")}>
                  {"With the Citrusbug desk · 7"}
                </h2>
                <span style={css("font-size: 13px; color: #475569")}>
                  {"Escalated after 2 AI calls, a passed promise date, a payer clock, or a portal. You'll get each one back when it's done."}
                </span>
                {(v.desk || []).map((L4_d, i4) => (
                  <React.Fragment key={i4}>
                    <div style={css("display: flex; gap: 10px; font-size: 13px; padding: 8px 0; border-bottom: 1px solid #EEF2F6")}>
                      <span style={css("flex: 0 0 82px; font-weight: 600")}>
                        {s(L4_d?.c)}
                      </span>
                      <span style={css("flex: 1")}>
                        {s(L4_d?.s)}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
                <A href={"CoordCalls.dc.html"} style={css("font-size: 13px; font-weight: 600")}>
                  {"See calls and desk logs"}
                </A>
              </section>
              <section className={"card"} aria-labelledby={"ot"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
                <h2 id={"ot"} style={css("margin: 0; font-size: 17px")}>
                  {"Waiting on someone else"}
                </h2>
                {(v.others || []).map((L5_o, i5) => (
                  <React.Fragment key={i5}>
                    <div style={css("display: flex; gap: 10px; font-size: 13px; padding: 8px 0; border-bottom: 1px solid #EEF2F6")}>
                      <span style={css("flex: 0 0 82px; font-weight: 600")}>
                        {s(L5_o?.c)}
                      </span>
                      <span style={css("flex: 1")}>
                        {s(L5_o?.s)}
                      </span>
                      <span style={css("color: #475569; white-space: nowrap")}>
                        {s(L5_o?.w)}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </section>
            </div>
          </main>
        </div>
      </>
    );
  }
}
