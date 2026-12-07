import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';
import ParentNav from '../../components/ParentNav.jsx';

// Add the missing pages
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:14px}\n.btnp{min-height:48px;padding:0 18px;border-radius:10px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btnp[disabled]{background:#94A3B8;border-color:#94A3B8;cursor:not-allowed}\n.btn{min-height:48px;padding:0 16px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:3px 10px;white-space:nowrap}\n.prog{display:block;height:8px;border-radius:999px;background:#E1E7EF;overflow:hidden}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;color:#334155}\n.fld input{height:48px;border:1px solid #CBD5E1;border-radius:10px;padding:0 14px;font:inherit;font-size:16px;font-weight:400;color:#0F172A;background:#FFFFFF}\n.kv{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #EEF2F6;font-size:14px}\n.kv span:first-child{flex:0 0 96px;color:#475569}";

export default class ParentUpload extends DCLogic {
  constructor(props) { super(props); this.state = { st: 'idle', step: 0, name: '', agree: false, asked: false }; }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const st = this.state;
    const S1 = ['Uploading 9 photos over an encrypted connection...', 'Reading each page...', 'Checking page numbers and that it’s the same report (Dr. Brooks, June 2025)...'];
    const S2 = ['Uploading page 7...', 'Reading page 7...'];
    const steps = st.st === 'redo' ? S2 : S1;
    const run = (seq, end) => { const go = (i) => { this.setState({ st: seq === S2 ? 'redo' : 'up', step: i }); this.t = setTimeout(() => (i + 1 < seq.length ? go(i + 1) : this.setState({ st: end })), 750); }; go(0); };
    const got = st.st === 'retake' || st.st === 'redo' ? [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12] : st.st === 'done' ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 2, 12];
    const pages = Array.from({ length: 12 }, (_, i) => {
      const n = i + 1; const h = got.indexOf(n) >= 0; const blur = n === 7 && (st.st === 'retake' || st.st === 'redo');
      return { n: String(n), title: 'Page ' + n + (h ? ': we have it' : blur ? ': too blurry, please retake' : ': still needed'), style: 'display:inline-flex;align-items:center;justify-content:center;width:34px;height:42px;border-radius:6px;font-size:13px;font-weight:700;' + (h ? 'background:#DCFCE7;color:#166534;border:1px solid #86EFAC' : blur ? 'background:#FEF3C7;color:#92400E;border:1px solid #F2A33A' : 'background:#F1F5F9;color:#475569;border:1px dashed #94A3B8') };
    });
    const nameOk = st.name.trim().toLowerCase().replace(/\s+/g, ' ') === 'gabriela ortiz';
    const pct = Math.round(((st.step + 1) / steps.length) * 100);
    const ok = 'background:#DCFCE7;color:#166534', warn = 'background:#FEF3C7;color:#92400E', neutral = 'background:#EEF2F6;color:#334155';
    return {
      pages, legend: st.st === 'done' ? 'All 12 pages are here.' : st.st === 'retake' || st.st === 'redo' ? 'Green: we have it. Amber: please retake.' : 'Green: we have it. Grey: still needed.',
      idle: st.st === 'idle', busy: st.st === 'up' || st.st === 'redo', retake: st.st === 'retake', complete: st.st === 'done',
      upload: () => run(S1, 'retake'), redo: () => run(S2, 'done'), stepLabel: steps[Math.min(st.step, steps.length - 1)], progStyle: 'display:block;height:8px;border-radius:999px;background:#0B5FA5;width:' + pct + '%',
      upState: st.st === 'done' ? 'Done' : st.st === 'retake' ? '1 page to retake' : 'Needed', upPill: st.st === 'done' ? ok : warn,
      askOpen: !st.asked, asked: st.asked, askState: st.asked ? 'Requested' : st.st === 'done' ? 'Not needed now' : 'Optional', askPill: st.asked ? ok : neutral,
      setName: (e) => this.setState({ name: e.target.value }), setAgree: (e) => this.setState({ agree: e.target.checked }),
      cantSign: !(nameOk && st.agree), signHint: !nameOk ? 'Type your name as Gabriela Ortiz.' : !st.agree ? 'Tick the box to agree.' : 'Ready to sign.',
      sign: () => { if (nameOk && st.agree) this.setState({ asked: true }); }, signedName: st.name.trim()
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <ParentNav active={"home"} />
          <main style={css("max-width: 720px; margin: 0 auto; padding: 20px 16px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px")}>
            <A href={"ParentHome.dc.html"} style={css("font-size: 14px; font-weight: 600; text-decoration: none")}>
              {"← Back to the checklist"}
            </A>
            <header style={css("display: flex; flex-direction: column; gap: 6px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                {"Liam’s evaluation report"}
              </h1>
              <span style={css("font-size: 15px; color: #334155; line-height: 1.55")}>
                {"Add pages 3 to 11 yourself, or let us ask Dr. Brooks’s office for the report. Either is fine."}
              </span>
            </header>
            <section className={"card"} aria-labelledby={"up"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; align-items: flex-start; gap: 10px")}>
                <h2 id={"up"} style={css("margin: 0; font-size: 18px")}>
                  {"Send the missing pages"}
                </h2>
                <span className={"pill"} style={css(v.upPill)}>
                  {s(v.upState)}
                </span>
              </div>
              <div style={css("display: flex; gap: 6px; flex-wrap: wrap")} aria-label={"Pages of the report"}>
                {(v.pages || []).map((L1_p, i1) => (
                  <React.Fragment key={i1}>
                    <span title={L1_p?.title} style={css(L1_p?.style)}>
                      {s(L1_p?.n)}
                    </span>
                  </React.Fragment>
                ))}
              </div>
              <span style={css("font-size: 12px; color: #475569")}>
                {s(v.legend)}
              </span>
              {truthy(v.idle) && (
                <>
                  <span style={css("font-size: 14px; color: #334155; line-height: 1.55")}>
                    {"Lay each page flat in good light. Photos or a PDF both work, in any order; we sort them by page number."}
                  </span>
                  <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                    <button type={"button"} className={"btnp"} onClick={v.upload}>
                      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M4 8h3l2-3h6l2 3h3v11H4z"}></path>
                        <circle cx={"12"} cy={"13"} r={"3.5"}></circle>
                      </svg>
                      {"Take photos"}
                    </button>
                    <button type={"button"} className={"btn"} onClick={v.upload}>
                      {"Choose files"}
                    </button>
                  </div>
                  <span style={css("font-size: 12px; color: #556274")}>
                    {"Prototype: both buttons send 9 sample photos of pages 3 to 11."}
                  </span>
                </>
              )}
              {truthy(v.busy) && (
                <>
                  <div role={"status"} aria-live={"polite"} style={css("display: flex; flex-direction: column; gap: 8px")}>
                    <span style={css("font-size: 15px; font-weight: 600")}>
                      {s(v.stepLabel)}
                    </span>
                    <span className={"prog"}>
                      <span style={css(v.progStyle)}></span>
                    </span>
                  </div>
                </>
              )}
              {truthy(v.retake) && (
                <>
                  <div role={"alert"} style={css("padding: 12px 14px; border-radius: 10px; background: #FFF7E8; color: #7A4B00; font-size: 14px; line-height: 1.55")}>
                    {"Pages 3 to 11 arrived. "}
                    <strong>
                      {"Page 7 is too blurry to read"}
                    </strong>
                    {" (the scores table). Please take it again, flat and in good light."}
                  </div>
                  <div>
                    <button type={"button"} className={"btnp"} onClick={v.redo}>
                      {"Retake page 7"}
                    </button>
                  </div>
                </>
              )}
              {truthy(v.complete) && (
                <>
                  <div role={"status"} style={css("padding: 12px 14px; border-radius: 10px; background: #ECFDF3; color: #166534; font-size: 15px; line-height: 1.55")}>
                    <strong>
                      {"Thank you, Gabriela. The report is complete: 12 of 12 pages."}
                    </strong>
                    {" Priya will check it and let you know if anything else is needed. You don’t need to do anything else for now."}
                  </div>
                  <div>
                    <A href={"ParentHome.dc.html"} className={"btnp"}>
                      {"Back to the checklist"}
                    </A>
                  </div>
                </>
              )}
            </section>
            <section className={"card"} aria-labelledby={"ask"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; justify-content: space-between; align-items: flex-start; gap: 10px")}>
                <h2 id={"ask"} style={css("margin: 0; font-size: 18px")}>
                  {"Don’t have it? We’ll ask for you"}
                </h2>
                <span className={"pill"} style={css(v.askPill)}>
                  {s(v.askState)}
                </span>
              </div>
              {truthy(v.askOpen) && (
                <>
                  <span style={css("font-size: 15px; color: #334155; line-height: 1.55")}>
                    {"Dr. Brooks’s office can send the report straight to us, but they need your permission first. Here is exactly what you’d be agreeing to:"}
                  </span>
                  <div>
                    <div className={"kv"}>
                      <span>
                        {"From"}
                      </span>
                      <span>
                        {"Gulf Coast Developmental Center, Daniel Brooks, PhD"}
                      </span>
                    </div>
                    <div className={"kv"}>
                      <span>
                        {"What"}
                      </span>
                      <span>
                        {"Liam’s diagnostic evaluation report from June 2025, and nothing else"}
                      </span>
                    </div>
                    <div className={"kv"}>
                      <span>
                        {"To"}
                      </span>
                      <span>
                        {"Bright Steps ABA"}
                      </span>
                    </div>
                    <div className={"kv"}>
                      <span>
                        {"Why"}
                      </span>
                      <span>
                        {"To ask Liam’s insurance to approve ABA therapy"}
                      </span>
                    </div>
                    <div className={"kv"}>
                      <span>
                        {"Until"}
                      </span>
                      <span>
                        {"4 Jan 2028, or sooner if you tell us to stop"}
                      </span>
                    </div>
                  </div>
                  <form onSubmit={(e) => { e.preventDefault(); if (typeof v.sign === 'function') v.sign(e); }} style={css("display: flex; flex-direction: column; gap: 12px")}>
                    <label className={"fld"}>
                      {"Type your full name to sign"}
                      <input defaultValue={""} autoComplete={"name"} placeholder={"Gabriela Ortiz"} onChange={v.setName} />
                    </label>
                    <label style={css("display: flex; gap: 10px; align-items: flex-start; font-size: 14px; color: #334155; line-height: 1.5")}>
                      <input type={"checkbox"} onChange={v.setAgree} style={css("width: 22px; height: 22px; margin: 0; flex: 0 0 auto")} />
                      {"I’m Liam’s parent or legal guardian, and I allow Gulf Coast Developmental Center to send this report to Bright Steps ABA."}
                    </label>
                    <div style={css("display: flex; gap: 10px; align-items: center; flex-wrap: wrap")}>
                      <button type={"submit"} className={"btnp"} disabled={v.cantSign}>
                        {"Sign and send the request"}
                      </button>
                      <span style={css("font-size: 13px; color: #475569")}>
                        {s(v.signHint)}
                      </span>
                    </div>
                  </form>
                </>
              )}
              {truthy(v.asked) && (
                <>
                  <div role={"status"} style={css("padding: 12px 14px; border-radius: 10px; background: #ECFDF3; color: #166534; font-size: 15px; line-height: 1.55")}>
                    <strong>
                      {"Signed by "}{s(v.signedName)}{" just now."}
                    </strong>
                    {" We’re faxing the request to Dr. Brooks’s office today with your permission attached. Offices usually send reports in 3 to 7 days, and we’ll text you when it arrives. A copy of what you signed is under Signatures."}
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
