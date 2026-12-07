import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import BillNav from '../../components/BillNav.jsx';

// New and changed approvals
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.btn{height:40px;padding:0 14px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap}\n.btnp{height:40px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp:hover{background:#08467A}\n.btnp[disabled]{background:#94A3B8;border-color:#94A3B8;cursor:not-allowed}\n.btns{height:30px;padding:0 10px;border-radius:7px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap}\n.mono{font-family:'IBM Plex Mono',monospace}\n.it{display:flex;flex-direction:column;gap:4px;text-align:left;padding:12px 14px;border-radius:10px;font:inherit;cursor:pointer;width:100%}";

export default class BillChanges extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'open', sel: 0, done: {}, alert: false, copied: '' }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#DBEAFE;color:#1E40AF', neutral = 'background:#EEF2F6;color:#334155', bad = 'background:#FEE2E2;color:#991B1B';
    const P = (st, t) => ({ st, t, ss: st === 'Done' ? ok : st === 'Now' ? info : st === 'Waiting' ? warn : neutral });
    const F = (k, v) => ({ k, v });
    const list = [
      { key: 'max', child: 'Max L.', code: 'BS-C-000444', kind: 'New approval', ks: info, title: 'Max L. · PA-2027-000018', line: 'Bayou Kids · 11 Jan to 10 Apr 2027', sub: 'Bayou Kids Health Plan (demo) · STAR · renewal approved in full',
        steps: [P('Done', 'Letter arrived by fax, 4 Jan 8:14 am'), P('Done', 'Filed to Max L.: Medicaid ID and birth date match'), P('Waiting', 'Priya confirms the decision in her Decisions list'), P('Now', 'You enter it in CentralReach')],
        note: 'Every number was read with confidence 0.92 or higher, and the payer approved exactly what was asked. You can enter it now; if Priya changes anything when she confirms, you get an alert. The letter uses the legal first name Maximilian, and the case now matches, so check CentralReach uses the same name on claims.', noteBox: 'background:#F0F6FD;color:#0B4A84',
        fieldsTitle: 'Copy into CentralReach', fields: [F('Authorization #', 'PA-2027-000018'), F('Member name on letter', 'Maximilian Lopez'), F('Member ID', '900000144'), F('Start date', '01/11/2027'), F('End date', '04/10/2027'), F('97153 units', '1040'), F('97155 units', '104'), F('97156 units', '52')],
        source: 'Bayou Kids approval letter, fax of 4 Jan 2027, 3 pages, read by the letter reader v1.5.', cta: 'Mark as entered in CentralReach', ctaHint: 'Logged under your name.', canAct: true, canAlert: false,
        doneText: 'Marked entered just now and logged. Sessions from 11 Jan bill to PA-2027-000018; the ledger adds it on 11 Jan.', open: 'To enter', openStyle: 'color:#1E40AF' },
      { key: 'harper', child: 'Harper J.', code: 'BS-C-000488', kind: 'Units added', ks: warn, title: 'Harper J. · SHP-2026-55821', line: 'Superior · 520 more units of 97153', sub: 'Superior HealthPlan · STAR · extra units added to the existing approval',
        steps: [P('Done', 'Letter arrived 2 Jan'), P('Done', 'Filed to Harper J.'), P('Waiting', 'Priya checks one number and confirms'), P('Locked', 'You add the units in CentralReach')],
        note: 'The letter reader read the units as 52 with low confidence (0.62); the letter says 520. Wait for Priya to confirm before changing CentralReach, so a wrong number never reaches a claim.', noteBox: 'background:#FEF3F2;color:#7A271A',
        fieldsTitle: 'Copy into CentralReach once confirmed', fields: [F('Authorization #', 'SHP-2026-55821'), F('Member ID', '900000098'), F('97153 units added', '520'), F('New 97153 total', '1820'), F('Added units from', '01/02/2027'), F('Added units to', '01/27/2027')],
        source: 'Superior HealthPlan letter of 2 Jan 2027, read by the letter reader v1.5; one field below the 0.80 line.', cta: 'Mark as entered in CentralReach', ctaHint: 'Locked until Priya confirms the units.', canAct: false, canAlert: true,
        doneText: '', open: 'Waiting for Priya', openStyle: 'color:#92400E' },
      { key: 'zara', child: 'Zara H.', code: 'BS-C-000398', kind: 'Payer order', ks: bad, title: 'Zara H. · employer plan pays first', line: 'From 1 Jan · Medicaid now pays last', sub: 'From 1 Jan 2027 · BCBS of Texas Medicaid moves to last payer',
        steps: [P('Done', 'Monthly re-check found other coverage, 1 Jan (Availity)'), P('Done', 'Parent uploaded the card through the secure link, 4 Jan 6:50 am'), P('Now', 'You update the payer order in CentralReach'), P('Waiting', 'Priya checks whether the employer plan needs its own approval, by 8 Jan')],
        note: 'The card was read with confidence 0.99 and matches the eligibility response. Updating the payer order doesn’t release any claim: claims from 1 Jan stay on hold until Priya knows the employer plan’s rules.', noteBox: 'background:#FFF7E8;color:#7A4B00',
        fieldsTitle: 'Copy into CentralReach', fields: [F('Primary payer', 'UnitedHealthcare (employer plan, PPO)'), F('Member ID', 'U00000412 01'), F('Group', '0000876'), F('Effective from', '01/01/2027'), F('Provider services', '(800) 555-0142'), F('Secondary payer', 'BCBS of Texas, Medicaid (STAR)'), F('Medicaid ID', '900000061'), F('Medicaid approval', 'BTX-M-30318')],
        source: 'Availity eligibility response of 1 Jan 2027 and the card uploaded by Imani H. (mother).', cta: 'Mark payer order updated', ctaHint: 'Logged under your name.', canAct: true, canAlert: false,
        doneText: 'Payer order marked updated just now and logged. Claims from 1 Jan stay on hold in Holds and warnings until Priya confirms the employer plan’s rules.', open: 'To update', openStyle: 'color:#991B1B' }
    ];
    const doneMap = this.state.done;
    const openCount = list.filter((x) => !doneMap[x.key]).length;
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const doneHist = [
      { child: 'Theo M.', num: 'PA-2026-000718', kind: 'New approval, partly approved', detail: '97153 1,040 · 97155 104 · 97156 52 units · 22 Dec 2026 to 21 Mar 2027', when: '23 Dec, 9:40 am' },
      { child: 'Aiden P.', num: 'CHC-PA-77905', kind: 'Assessment approval', detail: '97151 32 units · 20 Dec 2026 to 19 Jan 2027', when: '21 Dec, 11:05 am' },
      { child: 'Isla R.', num: 'PA-2026-000701', kind: 'Assessment approval', detail: '97151 32 units · 14 Dec 2026 to 13 Jan 2027', when: '15 Dec, 10:30 am' },
      { child: 'Go-live', num: '19 approvals', kind: 'Checked against CentralReach', detail: 'Kavya loaded the active approvals; you checked each one. 2 fixed before import: an end date typo and a payer name.', when: '9 Dec, 2:15 pm' }
    ];
    const extra = Object.keys(doneMap).filter((k) => doneMap[k]).length;
    const defs = [['open', 'To set up · ' + openCount], ['done', 'Done · ' + (doneHist.length + extra)]];
    const tabs = defs.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const items = list.map((x, i) => ({ ...x, on: this.state.sel === i ? 'true' : 'false', pick: () => this.setState({ sel: i, copied: '' }), state: doneMap[x.key] ? 'Done' : x.open, stStyle: doneMap[x.key] ? 'color:#166534' : x.openStyle,
      style: this.state.sel === i ? 'border:2px solid #0B5FA5;background:#F0F6FD;color:#0F172A' : 'border:1px solid #E1E7EF;background:#FFFFFF;color:#0F172A' }));
    const s = list[this.state.sel];
    const isDone = !!doneMap[s.key];
    const copyText = (key, text) => () => {
      try { if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {}); } catch (e) { /* clipboard not available */ }
      clearTimeout(this.t);
      this.setState({ copied: key });
      this.t = setTimeout(() => this.setState({ copied: '' }), 1800);
    };
    const fields = s.fields.map((f) => ({ ...f, copy: copyText(s.key + f.k, f.v), label: this.state.copied === s.key + f.k ? 'Copied' : 'Copy', aria: 'Copy ' + f.k.toLowerCase() }));
    const act = () => { if (s.canAct) this.setState({ done: { ...doneMap, [s.key]: true } }); };
    const recent = Object.keys(doneMap).filter((k) => doneMap[k]).map((k) => { const x = list.find((y) => y.key === k); return { child: x.child, num: x.fields[0].v, kind: x.kind, detail: x.line, when: 'Just now' }; });
    const alertOn = s.key === 'harper' && this.state.alert;
    return { tabs, isOpen: this.state.tab === 'open', isDoneTab: this.state.tab === 'done', items, s, fields, act, actDisabled: !s.canAct, showAction: !isDone, isDone, done: recent.concat(doneHist),
      alert: () => this.setState({ alert: !this.state.alert }), alertOn, alertLabel: this.state.alert ? 'Alert set' : 'Alert me when Priya confirms' };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BillNav active={"changes"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"New and changed approvals"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px; max-width: 820px")}>
                {"When a payer approves, adds units, or a coverage change moves who pays first, set it up in CentralReach so claims carry the right numbers. The platform doesn't connect to CentralReach: copy the details from here, then mark each one done."}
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
            {truthy(v.isOpen) && (
              <>
                <div style={css("display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start")}>
                  <div style={css("display: flex; flex-direction: column; gap: 8px; flex: 1 1 260px; min-width: 0")}>
                    {(v.items || []).map((L2_i, i2) => (
                      <React.Fragment key={i2}>
                        <button type={"button"} className={"it"} onClick={L2_i?.pick} aria-pressed={L2_i?.on} style={css(L2_i?.style)}>
                          <span style={css("display: flex; justify-content: space-between; gap: 8px; align-items: center")}>
                            <strong style={css("font-size: 14px")}>
                              {s(L2_i?.child)}
                            </strong>
                            <span className={"pill"} style={css(L2_i?.ks)}>
                              {s(L2_i?.kind)}
                            </span>
                          </span>
                          <span style={css("font-size: 13px; color: #334155")}>
                            {s(L2_i?.line)}
                          </span>
                          <span style={css(`font-size: 12px; font-weight: 600; ${s(L2_i?.stStyle)}`)}>
                            {s(L2_i?.state)}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <section className={"card"} aria-labelledby={"dt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px; flex: 3 1 520px; min-width: 0")}>
                    <div style={css("display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; align-items: flex-start")}>
                      <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                        <h2 id={"dt"} style={css("margin: 0; font-size: 19px; font-family: 'Space Grotesk', Inter, sans-serif")}>
                          {s(v.s?.title)}
                        </h2>
                        <span style={css("font-size: 13px; color: #334155")}>
                          {"Case "}
                          <span className={"mono"}>
                            {s(v.s?.code)}
                          </span>
                          {" · "}{s(v.s?.sub)}
                        </span>
                      </div>
                      <span className={"pill"} style={css(v.s?.ks)}>
                        {s(v.s?.kind)}
                      </span>
                    </div>
                    <ol style={css("margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px")}>
                      {(v.s?.steps || []).map((L3_p, i3) => (
                        <React.Fragment key={i3}>
                          <li style={css("display: flex; gap: 10px; align-items: center; font-size: 13px")}>
                            <span className={"pill"} style={css(`${s(L3_p?.ss)}; min-width: 64px; text-align: center`)}>
                              {s(L3_p?.st)}
                            </span>
                            <span>
                              {s(L3_p?.t)}
                            </span>
                          </li>
                        </React.Fragment>
                      ))}
                    </ol>
                    <div style={css(`padding: 10px 12px; border-radius: 8px; font-size: 13px; ${s(v.s?.noteBox)}`)}>
                      {s(v.s?.note)}
                    </div>
                    <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                      <h3 style={css("margin: 0 0 4px; font-size: 15px")}>
                        {s(v.s?.fieldsTitle)}
                      </h3>
                      {(v.fields || []).map((L4_f, i4) => (
                        <React.Fragment key={i4}>
                          <div style={css("display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 0; border-bottom: 1px solid #EEF2F6; font-size: 13px")}>
                            <span style={css("color: #475569; flex: 0 0 170px")}>
                              {s(L4_f?.k)}
                            </span>
                            <span className={"mono"} style={css("flex: 1; font-weight: 600")}>
                              {s(L4_f?.v)}
                            </span>
                            <button type={"button"} className={"btns"} onClick={L4_f?.copy} aria-label={L4_f?.aria}>
                              {s(L4_f?.label)}
                            </button>
                          </div>
                        </React.Fragment>
                      ))}
                      <span className={"src"} style={css("margin-top: 6px")}>
                        {"Source: "}{s(v.s?.source)}
                      </span>
                    </div>
                    {truthy(v.showAction) && (
                      <>
                        <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>
                          <button type={"button"} className={"btnp"} onClick={v.act} disabled={v.actDisabled}>
                            {s(v.s?.cta)}
                          </button>
                          {truthy(v.s?.canAlert) && (
                            <>
                              <button type={"button"} className={"btn"} onClick={v.alert} aria-pressed={v.alertOn}>
                                {s(v.alertLabel)}
                              </button>
                            </>
                          )}
                          <span style={css("font-size: 12px; color: #475569")}>
                            {s(v.s?.ctaHint)}
                          </span>
                        </div>
                      </>
                    )}
                    {truthy(v.isDone) && (
                      <>
                        <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 13px; font-weight: 600")}>
                          {s(v.s?.doneText)}
                        </div>
                      </>
                    )}
                    {truthy(v.alertOn) && (
                      <>
                        <div role={"status"} style={css("padding: 10px 12px; border-radius: 8px; background: #F0F6FD; color: #0B4A84; font-size: 13px")}>
                          {"You'll get an in-app alert when Priya confirms the letter. The item stays here until you mark it entered."}
                        </div>
                      </>
                    )}
                  </section>
                </div>
              </>
            )}
            {truthy(v.isDoneTab) && (
              <>
                <section className={"card"} style={css("overflow: hidden")}>
                  {(v.done || []).map((L5_d, i5) => (
                    <React.Fragment key={i5}>
                      <div style={css("display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 12px 14px; border-bottom: 1px solid #EEF2F6")}>
                        <div style={css("display: flex; flex-direction: column; gap: 3px; min-width: 0")}>
                          <span style={css("font-size: 14px")}>
                            <strong>
                              {s(L5_d?.child)}
                            </strong>
                            {" · "}
                            <span className={"mono"}>
                              {s(L5_d?.num)}
                            </span>
                            {" · "}{s(L5_d?.kind)}
                          </span>
                          <span style={css("font-size: 12px; color: #475569")}>
                            {s(L5_d?.detail)}
                          </span>
                        </div>
                        <span style={css("font-size: 13px; color: #334155; white-space: nowrap")}>
                          {s(L5_d?.when)}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  <div className={"src"} style={css("padding: 10px 14px")}>
                    {"Source: activity log, your own actions since go-live on 9 Dec 2026."}
                  </div>
                </section>
              </>
            )}
          </main>
        </div>
      </>
    );
  }
}
