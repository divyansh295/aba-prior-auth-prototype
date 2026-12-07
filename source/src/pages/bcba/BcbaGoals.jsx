import React from 'react';
import { DCLogic, css, s, truthy } from '../../lib/ui.jsx';
import BcbaNav from '../../components/BcbaNav.jsx';

// Goal library
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}a:hover{color:#08467A}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:12px}\n.src{font-size:11px;color:#556274}\n.pill{display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#334155}\n.fld input{height:40px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font:inherit;font-weight:400;color:#0F172A;background:#FFFFFF}\n.btn{height:36px;padding:0 12px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer}\n.goal{border:1px solid #E1E7EF;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:6px}";

export default class BcbaGoals extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'all', added: [] }; }
  renderVals() {
    const ok = 'background:#DCFCE7;color:#166534', info = 'background:#DBEAFE;color:#1E40AF';
    const patterns = [
      { payer: 'Bayou Kids Health Plan (demo)', t: 'extensions sent without a graph and table for each goal got a request for more information. Drafts now add one for every goal.', s: 'Built into drafts', ss: ok, src: '1 of 1 extension here · rule suggestion sent 22 Dec' },
      { payer: 'Bayou Kids and Texas Children’s', t: 'both denials named caregiver goals that could not be measured. The plan check now needs a fidelity checklist, a baseline and a target for every caregiver goal.', s: 'Built into the check', ss: ok, src: '2 of 2 denials here' },
      { payer: 'Superior HealthPlan', t: 'a request to raise hours was answered with a request for caregiver training data. Drafts asking for more hours now attach it.', s: 'Suggested', ss: info, src: '1 of 1 here · rulebook team reviewing' }
    ];
    const G = (d, name, wording, measure, mastery, used, note) => ({ d, name, wording, measure, mastery, used, note });
    const all = [
      G('comm', 'Asks for items with words or signs', 'Asks for preferred items and activities using words or signs, without a prompt, at [target] per hour with 2 different adults.', 'Rate per hour', '3 sessions in a row, 2 adults, re-check after 2 weeks', 14, ''),
      G('comm', 'Answers simple "what" and "where" questions', 'Answers "what" and "where" questions about familiar items and places correctly in [target] of 10 trials across 2 adults.', 'Trials', '3 sessions in a row, 2 adults', 6, ''),
      G('safety', 'Stays near the adult in the community', 'Stays within 3 feet of the adult in parking lots and stores, with 0 instances of moving away without permission for 4 weeks in a row.', 'Count per week', '4 weeks at zero', 9, 'Needs a crisis plan section: the check blocks signing without one.'),
      G('safety', 'Reduces head hitting', 'Head hitting (hand or object to head, with force) reduces to [target] or fewer a day for 4 weeks in a row.', 'Count per day, caregiver log and sessions', '4 weeks at or below target', 4, 'Safety behavior: add crisis steps and a same-day report to the BCBA.'),
      G('daily', 'Asks to use the toilet', 'Asks to use the toilet with a word, sign or picture in [target]% of opportunities across home and clinic.', 'Opportunities', '3 sessions in a row, 2 settings', 7, 'Record a baseline probe during the assessment; drafts flag a missing one.'),
      G('play', 'Plays next to a peer', 'Plays next to another child with shared materials for [target] minutes without leaving or grabbing.', 'Duration', '3 sessions in a row', 8, ''),
      G('care', 'Caregiver runs the transition routine', 'Caregiver uses the 5-step transition routine (warning, visual timer, first-then card, prompt, praise) with [target]% of steps correct in 3 sessions in a row, measured with the fidelity checklist.', 'Fidelity checklist', '3 sessions in a row', 11, 'Wording that passed review at Bayou Kids after a denial.'),
      G('care', 'Caregiver blocks and redirects self-injury', 'Caregiver blocks and redirects self-injury within 3 seconds in [target]% of opportunities over 3 sessions in a row.', 'Fidelity checklist', '3 sessions in a row', 3, '')
    ];
    const pill = (on) => on ? 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:13px;font-weight:600;cursor:pointer' : 'height:36px;padding:0 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font:inherit;font-size:13px;font-weight:600;cursor:pointer';
    const T = [['all', 'All'], ['comm', 'Communication'], ['safety', 'Safety and behavior'], ['daily', 'Daily living'], ['play', 'Play and social'], ['care', 'Caregiver']];
    const tabs = T.map(([k, l]) => ({ label: l, on: this.state.tab === k ? 'true' : 'false', pick: () => this.setState({ tab: k }), style: pill(this.state.tab === k) }));
    const goals = all.map((g, i) => ({ ...g, add: () => this.setState({ added: this.state.added.concat([i]) }), addLabel: this.state.added.indexOf(i) >= 0 ? 'Added to Isla R.’s plan' : 'Add to Isla R.’s plan' })).filter((g) => this.state.tab === 'all' || g.d === this.state.tab);
    return { patterns, tabs, goals };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("display: flex; flex-wrap: wrap; min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9")}>
          <BcbaNav active={"goals"} />
          <main style={css("flex: 999 1 560px; min-width: 0; padding: 24px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; max-width: 1240px")}>
            <header style={css("display: flex; flex-direction: column; gap: 4px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 28px; font-weight: 700")}>
                {"Goal library"}
              </h1>
              <p style={css("margin: 0; color: #475569; font-size: 14px")}>
                {"Goal wording, measures and mastery rules the plan drafter starts from, with what payers have said about them. Your edits here change future drafts, never signed plans."}
              </p>
            </header>
            <section className={"card"} aria-labelledby={"pt"} style={css("padding: 18px; display: flex; flex-direction: column; gap: 8px")}>
              <h2 id={"pt"} style={css("margin: 0; font-size: 17px")}>
                {"What payers have taught us"}
              </h2>
              {(v.patterns || []).map((L1_p, i1) => (
                <React.Fragment key={i1}>
                  <div style={css("display: flex; gap: 10px; align-items: flex-start; font-size: 13px; padding: 8px 0; border-bottom: 1px solid #EEF2F6; flex-wrap: wrap")}>
                    <span className={"pill"} style={css(L1_p?.ss)}>
                      {s(L1_p?.s)}
                    </span>
                    <span style={css("flex: 1 1 320px")}>
                      <strong>
                        {s(L1_p?.payer)}{":"}
                      </strong>
                      {" "}{s(L1_p?.t)}
                    </span>
                    <span className={"src"}>
                      {s(L1_p?.src)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
              <span className={"src"}>
                {"Learned from payer letters with names and IDs removed. Your clinic shares pooled counts only (data and privacy choice)."}
              </span>
            </section>
            <div style={css("display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end")}>
              <label className={"fld"} style={css("flex: 1 1 260px")}>
                {"Search goals"}
                <input defaultValue={""} placeholder={"e.g. toilet, mand, transition"} />
              </label>
              <div role={"tablist"} aria-label={"Domain"} style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                {(v.tabs || []).map((L2_t, i2) => (
                  <React.Fragment key={i2}>
                    <button type={"button"} role={"tab"} aria-selected={L2_t?.on} onClick={L2_t?.pick} style={css(L2_t?.style)}>
                      {s(L2_t?.label)}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <section aria-label={"Goals"} style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 12px")}>
              {(v.goals || []).map((L3_g, i3) => (
                <React.Fragment key={i3}>
                  <div className={"goal"} style={css("background: #FFFFFF")}>
                    <div style={css("display: flex; justify-content: space-between; gap: 8px; align-items: flex-start")}>
                      <strong style={css("font-size: 14px")}>
                        {s(L3_g?.name)}
                      </strong>
                      <span style={css("font-size: 12px; color: #475569; white-space: nowrap")}>
                        {"in "}{s(L3_g?.used)}{" plans"}
                      </span>
                    </div>
                    <span style={css("font-size: 13px; line-height: 1.5")}>
                      {s(L3_g?.wording)}
                    </span>
                    <span style={css("font-size: 12px; color: #334155")}>
                      <strong>
                        {"Measure:"}
                      </strong>
                      {" "}{s(L3_g?.measure)}{" · "}
                      <strong>
                        {"Mastery:"}
                      </strong>
                      {" "}{s(L3_g?.mastery)}
                    </span>
                    {truthy(L3_g?.note) && (
                      <>
                        <span style={css("font-size: 12px; padding: 6px 8px; border-radius: 6px; background: #FFF7E8; color: #7A4B00")}>
                          {s(L3_g?.note)}
                        </span>
                      </>
                    )}
                    <div style={css("display: flex; gap: 8px; flex-wrap: wrap")}>
                      <button type={"button"} className={"btn"} onClick={L3_g?.add}>
                        {s(L3_g?.addLabel)}
                      </button>
                      <button type={"button"} className={"btn"}>
                        {"Edit wording"}
                      </button>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </section>
          </main>
        </div>
      </>
    );
  }
}
