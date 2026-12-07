import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ParentNav from '../../components/ParentNav.jsx';

// Your answers about Liam
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:14px}\n.btnp{min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btn{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:3px 10px;white-space:nowrap}\n.sec{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;min-height:56px;padding:12px 18px;border:0;background:none;font:inherit;color:#0F172A;text-align:left;cursor:pointer}\n.row{display:flex;gap:12px;padding:9px 0;border-bottom:1px solid #EEF2F6;font-size:14px}\n.row span:first-child{flex:0 0 150px;color:#475569}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;color:#334155}\n.fld input,.fld select{height:46px;border:1px solid #CBD5E1;border-radius:10px;padding:0 12px;font:inherit;font-size:16px;font-weight:400;color:#0F172A;background:#FFFFFF;min-width:0}\n@media(max-width:520px){.row{flex-direction:column;gap:2px}.row span:first-child{flex:none}}";

export default class ParentIntake extends DCLogic {
  constructor(props) { super(props); this.state = { open: -1, edit: -1, vals: {}, draft: {}, saved: {}, msg: '' }; }
  renderVals() {
    const st = this.state;
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', info = 'background:#DBEAFE;color:#1E40AF';
    const V = (k, d) => (st.vals[k] != null ? st.vals[k] : d);
    const R = (k, v) => ({ k, v });
    const D = {
      gm: '(713) 555-0164', ge: 'gabriela.o@example.com', gc: 'Text and email', wk: '3:30 to 6:30 pm', sat: 'Mornings', place: 'Houston clinic on weekdays, home on Saturdays'
    };
    const raw = [
      { title: 'About Liam', sum: 'Name, birth date, languages, address', rows: [R('Full name', 'Liam Ortiz'), R('Date of birth', '07/22/2020'), R('Languages at home', 'English and Spanish'), R('Address', '1200 Example St, Houston, TX 77008')], note: 'Liam’s insurance card shows “LIAM A ORTIZ”. Priya will add the middle initial so the names match; you don’t need to do anything.' },
      { title: 'Parents and guardians', sum: 'Gabriela Ortiz and Carlos Ortiz', rows: [R('Gabriela Ortiz', 'Mother, legal guardian'), R('Mobile', V('gm', D.gm)), R('Email', V('ge', D.ge)), R('How to reach you', V('gc', D.gc)), R('Carlos Ortiz', 'Father, legal guardian · (713) 555-0165')],
        fields: [{ k: 'gm', label: 'Your mobile', type: 'text' }, { k: 'ge', label: 'Your email', type: 'text' }, { k: 'gc', label: 'How should we reach you?', type: 'sel', opts: ['Text and email', 'Email only', 'Phone calls only'] }] },
      { title: 'Insurance', sum: 'Example Blue PPO, through Carlos’s employer', rows: [R('Plan', 'Example Blue PPO (employer plan)'), R('Member ID', 'XBP 4470921 02'), R('Group', '20417'), R('Policyholder', 'Carlos Ortiz'), R('Second insurance', 'None'), R('Medicaid or CHIP', 'No')], note: 'Checked with your plan on 21 Dec: active, and ABA needs the plan’s approval first.' },
      { title: 'Doctors and diagnosis', sum: 'Dr. Rahman; diagnosed June 2025', rows: [R('Pediatrician', 'Dr. Aisha Rahman, Northside Pediatrics, (713) 555-0225'), R('Diagnosis', 'Autism spectrum disorder'), R('Diagnosed by', 'Daniel Brooks, PhD, Gulf Coast Developmental Center, June 2025'), R('Hearing and vision', 'Checked at the 5-year checkup, July 2025')] },
      { title: 'School and other therapy', sum: 'Kindergarten, speech at school', rows: [R('School', 'Kindergarten, Example Elementary, 7:45 am to 2:50 pm'), R('IEP', 'Yes, with speech therapy'), R('Speech therapy', '30 minutes, twice a week at school'), R('Other therapy', 'None')] },
      { title: 'Your concerns', sum: 'In your own words', rows: [R('What worries you', 'Liam leads us by the hand instead of asking. He runs off in parking lots. Big meltdowns when plans change.'), R('What you hope for', 'That he can ask for what he needs, stay safe outside, and cope when things change.')] },
      { title: 'Times that work', sum: 'Weekdays ' + V('wk', D.wk) + ' · Saturdays: ' + V('sat', D.sat), rows: [R('Weekdays', V('wk', D.wk)), R('Saturdays', V('sat', D.sat)), R('Where', V('place', D.place)), R('Start', 'As soon as it’s approved')],
        fields: [{ k: 'wk', label: 'Weekdays', type: 'sel', opts: ['3:30 to 6:30 pm', '3:00 to 6:00 pm', '4:00 to 7:00 pm', 'Not on weekdays'] }, { k: 'sat', label: 'Saturdays', type: 'sel', opts: ['Mornings', 'Afternoons', 'Not on Saturdays'] }, { k: 'place', label: 'Where', type: 'sel', opts: ['Houston clinic on weekdays, home on Saturdays', 'Houston clinic only', 'Home only'] }] },
      { title: 'Documents', sum: '1 item needed', need: true, rows: [R('Insurance card, both sides', 'Sent 21 Dec'), R('Evaluation report', '3 of 12 pages: pages 3 to 11 needed'), R('Doctor’s referral', 'We asked Dr. Rahman; it arrived 4 Jan')], href: 'ParentUpload.dc.html', cta: 'Add the missing pages' },
      { title: 'Permissions and consents', sum: '6 signed on 21 Dec', rows: [R('Signed', '6 of 6, on 21 Dec 2026 at 8:12 pm'), R('Signed by', 'Gabriela Ortiz')], href: 'ParentSign.dc.html', cta: 'See what you signed' }
    ];
    const secs = raw.map((s, i) => {
      const open = st.open === i, editing = st.edit === i;
      const state = s.need ? 'Needed' : st.saved[i] ? 'Updated' : 'Done';
      const fields = (s.fields || []).map((f) => ({ label: f.label, isText: f.type === 'text', isSel: f.type === 'sel', opts: f.opts || [], val: st.draft[f.k] != null ? st.draft[f.k] : V(f.k, D[f.k]), set: (e) => this.setState({ draft: { ...this.state.draft, [f.k]: e.target.value } }) }));
      return { ...s, num: String(i + 1), state, ps: s.need ? warn : st.saved[i] ? info : ok, numStyle: 'display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:999px;font-size:14px;font-weight:700;flex:0 0 auto;' + (s.need ? 'background:#FEF3C7;color:#92400E' : 'background:#DCFCE7;color:#166534'),
        exp: open || editing ? 'true' : 'false', sign: open || editing ? '−' : '+', showView: open && !editing, showEdit: editing, note: s.note || '', canEdit: !!s.fields, hasLink: !!s.href, href: s.href || '', cta: s.cta || '', fields,
        toggle: () => this.setState({ open: open || editing ? -1 : i, edit: -1, draft: {}, msg: '' }),
        edit: () => this.setState({ edit: i, draft: {} }),
        cancel: () => this.setState({ edit: -1, draft: {} }),
        save: () => this.setState({ vals: { ...this.state.vals, ...this.state.draft }, draft: {}, edit: -1, open: i, saved: { ...this.state.saved, [i]: true }, msg: 'Saved. Priya can see the change to “' + s.title + '” now.' }) };
    });
    return { secs, savedMsg: st.msg };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ParentNav active={"answers"} />
          <main style={css("max-width: 720px; margin: 0 auto; padding: 20px 16px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px")}>
            <header style={css("display: flex; flex-direction: column; gap: 6px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                {"Your answers about Liam"}
              </h1>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.55")}>
                {"8 of 9 parts done. Open a part to check it, and change anything that’s out of date. Some answers came from Dr. Rahman’s referral; you confirmed them on 21 Dec."}
              </span>
            </header>
            {(v.secs || []).map((L1_s, i1) => (
              <React.Fragment key={i1}>
                <section className={"card"} style={css("overflow: hidden")}>
                  <button type={"button"} className={"sec"} onClick={L1_s?.toggle} aria-expanded={L1_s?.exp}>
                    <span style={css("display: flex; align-items: center; gap: 12px")}>
                      <span aria-hidden={"true"} style={css(L1_s?.numStyle)}>
                        {s(L1_s?.num)}
                      </span>
                      <span style={css("display: flex; flex-direction: column; gap: 2px")}>
                        <strong style={css("font-size: 16px")}>
                          {s(L1_s?.title)}
                        </strong>
                        <span style={css("font-size: 13px; color: #475569")}>
                          {s(L1_s?.sum)}
                        </span>
                      </span>
                    </span>
                    <span style={css("display: flex; align-items: center; gap: 10px")}>
                      <span className={"pill"} style={css(L1_s?.ps)}>
                        {s(L1_s?.state)}
                      </span>
                      <span aria-hidden={"true"} style={css("font-size: 20px; color: #475569")}>
                        {s(L1_s?.sign)}
                      </span>
                    </span>
                  </button>
                  {truthy(L1_s?.showView) && (
                    <>
                      <div style={css("padding: 0 18px 16px; display: flex; flex-direction: column; gap: 10px")}>
                        <div>
                          {(L1_s?.rows || []).map((L2_r, i2) => (
                            <React.Fragment key={i2}>
                              <div className={"row"}>
                                <span>
                                  {s(L2_r?.k)}
                                </span>
                                <span style={css("font-weight: 500")}>
                                  {s(L2_r?.v)}
                                </span>
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                        {truthy(L1_s?.note) && (
                          <>
                            <span style={css("font-size: 13px; color: #475569; line-height: 1.5")}>
                              {s(L1_s?.note)}
                            </span>
                          </>
                        )}
                        <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                          {truthy(L1_s?.canEdit) && (
                            <>
                              <button type={"button"} className={"btn"} onClick={L1_s?.edit}>
                                {"Change"}
                              </button>
                            </>
                          )}
                          {truthy(L1_s?.hasLink) && (
                            <>
                              <A href={L1_s?.href} className={"btnp"}>
                                {s(L1_s?.cta)}
                              </A>
                            </>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                  {truthy(L1_s?.showEdit) && (
                    <>
                      <form onSubmit={(e) => { e.preventDefault(); if (typeof L1_s?.save === 'function') L1_s?.save(e); }} style={css("padding: 0 18px 16px; display: flex; flex-direction: column; gap: 12px")}>
                        {(L1_s?.fields || []).map((L3_f, i3) => (
                          <React.Fragment key={i3}>
                            {truthy(L3_f?.isText) && (
                              <>
                                <label className={"fld"}>
                                  {s(L3_f?.label)}
                                  <input defaultValue={L3_f?.val} onChange={L3_f?.set} key={L3_f?.val} />
                                </label>
                              </>
                            )}
                            {truthy(L3_f?.isSel) && (
                              <>
                                <label className={"fld"}>
                                  {s(L3_f?.label)}
                                  <select defaultValue={L3_f?.val} onChange={L3_f?.set} key={L3_f?.val}>
                                    {(L3_f?.opts || []).map((L4_o, i4) => (
                                      <React.Fragment key={i4}>
                                        <option value={L4_o}>
                                          {s(L4_o)}
                                        </option>
                                      </React.Fragment>
                                    ))}
                                  </select>
                                </label>
                              </>
                            )}
                          </React.Fragment>
                        ))}
                        <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                          <button type={"submit"} className={"btnp"}>
                            {"Save changes"}
                          </button>
                          <button type={"button"} className={"btn"} onClick={L1_s?.cancel}>
                            {"Cancel"}
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                </section>
              </React.Fragment>
            ))}
            {truthy(v.savedMsg) && (
              <>
                <div role={"status"} style={css("padding: 12px 14px; border-radius: 10px; background: #ECFDF3; color: #166534; font-size: 14px; font-weight: 600")}>
                  {s(v.savedMsg)}
                </div>
              </>
            )}
            <span style={css("font-size: 12px; color: #556274; text-align: center")}>
              {"Changes go to Priya straight away and are kept with a date. Nothing here is shared outside Bright Steps ABA without your permission."}
            </span>
          </main>
        </div>
      </>
    );
  }
}
