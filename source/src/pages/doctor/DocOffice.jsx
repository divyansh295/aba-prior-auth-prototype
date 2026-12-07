import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import DocNav from '../../components/DocNav.jsx';

// Office details
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.tb{width:100%;border-collapse:collapse;font-size:13px}\n.tb th{text-align:left;font-weight:600;color:#475569;font-size:12px;padding:9px 12px;border-bottom:1px solid #E1E7EF;background:#F8FAFC;white-space:nowrap}\n.tb td{padding:9px 12px;border-bottom:1px solid #EEF2F6;color:#0F172A;vertical-align:top}\n.btnp{height:42px;padding:0 16px;border-radius:8px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n.btnp:hover{background:#08467A}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.mono{font-family:'IBM Plex Mono',monospace}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input,.fld select{height:42px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-size:14px;font-weight:400;color:#0F172A;background:#FFFFFF;min-width:0}\n.chk{display:flex;gap:10px;align-items:flex-start;font-size:14px;color:#334155;line-height:1.5}\n.chk input{width:20px;height:20px;margin:0;flex:0 0 auto}";

export default class DocOffice extends DCLogic {
  constructor(props) { super(props); this.state = { fax: '(713) 555-0240', calls: 'auto', saved: '' }; }
  renderVals() {
    const st = this.state;
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E';
    const same = st.fax.replace(/[^0-9]/g, '') === '7135550240';
    const log = [
      { w: 'Today 9:58 am', t: 'Signed form received by fax, matched by barcode', p: 'Benjamin K.' },
      { w: 'Today 9:20 am', t: 'Automated call: your front desk said Dr. Nguyen would sign this morning', p: 'Benjamin K.' },
      { w: 'Today 8:40 am', t: 'Prescription faxed, 2 pages, with online code', p: 'Elijah W.' },
      { w: 'Today 7:52 am', t: 'Your referral fax received, 4 pages', p: 'Emma S.' },
      { w: '31 Dec 10:15 am', t: 'Automated call: your office said the form would be signed by 6 Jan', p: 'Ella F.' },
      { w: '30 Dec', t: 'Two forms faxed, 3 pages each', p: 'Ella F., Benjamin K.' }
    ];
    const save = () => this.setState({ saved: same ? 'Saved. Your fax stays Verified, so clinics keep using it.' + (st.calls === 'people' ? ' Follow-up calls will come from people only.' : st.calls === 'after2' ? ' Automated calls will come after 2 pm only.' : '') : 'Saved. The new fax number is a Lead until a test fax goes through; we send one within the hour and keep using (713) 555-0240 until then.' });
    return { log, save, saved: st.saved, setFax: (e) => this.setState({ fax: e.target.value, saved: '' }), faxState: same ? 'Verified' : 'New', faxPill: same ? ok : warn, faxNote: same ? 'A test fax went through on 3 Dec.' : 'Checked with a test fax before clinics use it.',
      setCalls: (e) => this.setState({ calls: e.target.value }), peopleNote: st.calls === 'people', noop: () => {} };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <DocNav active={"office"} />
          <main style={css("max-width: 1160px; margin: 0 auto; padding: 22px 24px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Office details"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px; max-width: 820px")}>
                {"How ABA clinics on this platform reach Bayou Pediatrics. Keeping these right means forms reach the right fax and calls come at times that suit you. Patient details are never part of this."}
              </p>
            </header>
            <form onSubmit={(e) => { e.preventDefault(); if (typeof v.save === 'function') v.save(e); }} style={css("display: flex; flex-direction: column; gap: 16px")}>
              <section className={"card"} aria-labelledby={"ct"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 14px")}>
                <h2 id={"ct"} style={css("margin: 0; font-size: 17px")}>
                  {"Contact for forms"}
                </h2>
                <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 14px")}>
                  <div className={"fld"}>
                    <span>
                      {"Fax for forms"}
                    </span>
                    <div style={css("display: flex; gap: 8px; align-items: center")}>
                      <input className={"mono"} defaultValue={"(713) 555-0240"} onChange={v.setFax} aria-label={"Fax for forms"} style={css("flex: 1")} />
                      <span className={"pill"} style={css(v.faxPill)}>
                        {s(v.faxState)}
                      </span>
                    </div>
                    <span style={css("font-size: 12px; font-weight: 400; color: #475569")}>
                      {s(v.faxNote)}
                    </span>
                  </div>
                  <label className={"fld"}>
                    {"Phone for forms"}
                    <input className={"mono"} defaultValue={"(713) 555-0245"} />
                  </label>
                  <label className={"fld"}>
                    {"Forms contact"}
                    <input defaultValue={"Teresa Gomez, medical assistant"} />
                  </label>
                  <label className={"fld"}>
                    {"Email for new-request alerts"}
                    <input defaultValue={"forms@bayoupeds.example"} />
                  </label>
                  <label className={"fld"}>
                    {"Office hours"}
                    <input defaultValue={"Monday to Friday, 8 am to 5 pm"} />
                  </label>
                </div>
              </section>
              <section className={"card"} aria-labelledby={"pf"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
                <h2 id={"pf"} style={css("margin: 0; font-size: 17px")}>
                  {"How you’d like to be reached"}
                </h2>
                <label className={"chk"}>
                  <input type={"checkbox"} defaultChecked={true} onChange={v.noop} />
                  {"Email us when a new request arrives (the email has no patient details, just a link here)"}
                </label>
                <label className={"chk"}>
                  <input type={"checkbox"} defaultChecked={true} onChange={v.noop} />
                  {"Put the online code on every fax cover, so we can upload or e-sign instead of faxing back"}
                </label>
                <label className={"fld"} style={css("max-width: 420px")}>
                  {"Follow-up calls about forms"}
                  <select onChange={v.setCalls}>
                    <option value={"auto"}>
                      {"Automated assistant is fine, 9:30 am to 4 pm"}
                    </option>
                    <option value={"after2"}>
                      {"Automated assistant, after 2 pm only"}
                    </option>
                    <option value={"people"}>
                      {"People only, please"}
                    </option>
                  </select>
                </label>
                {truthy(v.peopleNote) && (
                  <>
                    <span style={css("font-size: 13px; color: #334155")}>
                      {"Clinics will skip the automated calls and have a person from their team or the Citrusbug desk call you instead. It may take a little longer."}
                    </span>
                  </>
                )}
              </section>
              <section className={"card"} aria-labelledby={"dr"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
                <h2 id={"dr"} style={css("margin: 0; font-size: 17px")}>
                  {"Physicians who sign forms here"}
                </h2>
                <div style={css("overflow-x: auto")}>
                  <table className={"tb"}>
                    <thead>
                      <tr>
                        <th>
                          {"Physician"}
                        </th>
                        <th>
                          {"NPI"}
                        </th>
                        <th>
                          {"E-signature"}
                        </th>
                        <th>
                          {"Mobile for signing codes"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={css("font-weight: 600")}>
                          {"Lisa Nguyen, MD"}
                        </td>
                        <td className={"mono"}>
                          {"1555014707"}
                        </td>
                        <td>
                          <span className={"pill"} style={css("background: #DCFCE7; color: #166534")}>
                            {"Set up"}
                          </span>
                        </td>
                        <td className={"mono"}>
                          {"(•••) •••-0193"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <span style={css("font-size: 12px; color: #556274; padding-bottom: 10px")}>
                  {"Names and NPIs come from the NPPES registry. E-signature is only offered when the patient’s insurance accepts it for that form."}
                </span>
              </section>
              <div style={css("display: flex; gap: 12px; align-items: center; flex-wrap: wrap")}>
                <button type={"submit"} className={"btnp"}>
                  {"Save office details"}
                </button>
                <span style={css("font-size: 13px; color: #475569")}>
                  {"Changes are checked before clinics use them."}
                </span>
              </div>
            </form>
            {truthy(v.saved) && (
              <>
                <div role={"status"} style={css("padding: 12px 14px; border-radius: 8px; background: #ECFDF3; color: #166534; font-size: 14px; font-weight: 600")}>
                  {s(v.saved)}
                </div>
              </>
            )}
            <section className={"card"} aria-labelledby={"lg"} style={css("padding: 18px 18px 8px; display: flex; flex-direction: column; gap: 10px")}>
              <h2 id={"lg"} style={css("margin: 0; font-size: 17px")}>
                {"Your office’s recent activity with Bright Steps"}
              </h2>
              <div style={css("overflow-x: auto")}>
                <table className={"tb"}>
                  <thead>
                    <tr>
                      <th>
                        {"When"}
                      </th>
                      <th>
                        {"What"}
                      </th>
                      <th>
                        {"Patient"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.log || []).map((L1_l, i1) => (
                      <React.Fragment key={i1}>
                        <tr>
                          <td style={css("white-space: nowrap")}>
                            {s(L1_l?.w)}
                          </td>
                          <td>
                            {s(L1_l?.t)}
                          </td>
                          <td>
                            {s(L1_l?.p)}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <span style={css("font-size: 12px; color: #556274; padding-bottom: 10px")}>
                {"Source: Bright Steps’ fax, call and link records for your office."}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
