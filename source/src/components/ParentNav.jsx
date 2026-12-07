import React from 'react';
import { DCLogic, css, s, truthy, A } from '../lib/ui.jsx';

// Parent link navigation

export default class ParentNav extends DCLogic {
  renderVals() {
    const active = this.props.active ?? 'home';
    const mk = (key, label, href, badge) => ({ label, href, badge: badge || '', active: key === active, inactive: key !== active });
    return { tabs: [mk('home', 'Checklist', 'ParentHome.dc.html', '1'), mk('answers', 'Your answers', 'ParentIntake.dc.html'), mk('sign', 'Signatures', 'ParentSign.dc.html'), mk('status', 'Where things are', 'ParentStatus.dc.html')] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <nav aria-label={"Parent link"} style={css("background: #FFFFFF; border-bottom: 1px solid #E1E7EF; font-family: Inter, system-ui, sans-serif; color: #0F172A")}>
          <div style={css("max-width: 720px; margin: 0 auto; padding: 14px 16px 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px")}>
            <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap")}>
              <div style={css("display: flex; align-items: center; gap: 10px")}>
                <div aria-hidden={"true"} style={css("width: 38px; height: 38px; border-radius: 10px; background: #0B5FA5; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700; font-size: 15px")}>
                  {"BS"}
                </div>
                <div style={css("display: flex; flex-direction: column")}>
                  <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700; font-size: 16px")}>
                    {"Bright Steps ABA"}
                  </span>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {"Liam’s secure checklist · for Gabriela Ortiz"}
                  </span>
                </div>
              </div>
              <div style={css("display: flex; align-items: center; gap: 8px")}>
                <span style={css("display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: #166534; background: #ECFDF3; border-radius: 999px; padding: 4px 10px; font-weight: 600")}>
                  <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#166534"} strokeWidth={"2.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <rect x={"5"} y={"11"} width={"14"} height={"10"} rx={"2"}></rect>
                    <path d={"M8 11V7a4 4 0 0 1 8 0v4"}></path>
                  </svg>
                  {"Secure · works until 9 Jan"}
                </span>
                <A href={"ParentOpen.dc.html"} style={css("font-size: 13px; font-weight: 600; color: #0B5FA5")}>
                  {"Save and close"}
                </A>
              </div>
            </div>
            <div style={css("display: flex; gap: 4px; overflow-x: auto; white-space: nowrap")}>
              {(v.tabs || []).map((L1_t, i1) => (
                <React.Fragment key={i1}>
                  {truthy(L1_t?.active) && (
                    <>
                      <A href={L1_t?.href} aria-current={"page"} style={css("display: inline-flex; align-items: center; gap: 6px; padding: 10px 12px; border-bottom: 3px solid #0B5FA5; color: #0B5FA5; font-size: 14px; font-weight: 700; text-decoration: none")}>
                        {s(L1_t?.label)}
                        {truthy(L1_t?.badge) && (
                          <>
                            <span style={css("font-size: 11px; font-weight: 700; background: #F2A33A; color: #1B1203; border-radius: 999px; padding: 1px 7px")}>
                              {s(L1_t?.badge)}
                            </span>
                          </>
                        )}
                      </A>
                    </>
                  )}
                  {truthy(L1_t?.inactive) && (
                    <>
                      <A href={L1_t?.href} style={css("display: inline-flex; align-items: center; gap: 6px; padding: 10px 12px; border-bottom: 3px solid transparent; color: #334155; font-size: 14px; font-weight: 600; text-decoration: none")}>
                        {s(L1_t?.label)}
                        {truthy(L1_t?.badge) && (
                          <>
                            <span style={css("font-size: 11px; font-weight: 700; background: #F2A33A; color: #1B1203; border-radius: 999px; padding: 1px 7px")}>
                              {s(L1_t?.badge)}
                            </span>
                          </>
                        )}
                      </A>
                    </>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </nav>
      </>
    );
  }
}
