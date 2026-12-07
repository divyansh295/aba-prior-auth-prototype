import React from 'react';
import { DCLogic, css, s, truthy, A } from '../lib/ui.jsx';

// Coordinator navigation

export default class CoordNav extends DCLogic {
  renderVals() {
    const active = this.props.active ?? 'home';
    const mk = (key, label, href, badge) => ({ label, href, badge: badge || '', active: key === active, inactive: key !== active });
    return {
      groups: [
        { label: 'Work', items: [mk('home', 'My work', 'CoordHome.dc.html', '24'), mk('inbox', 'Inbox', 'CoordInbox.dc.html', '4'), mk('cases', 'Cases', 'CoordCase.dc.html')] },
        { label: 'Outreach', items: [mk('doctors', 'Doctors', 'CoordDoctors.dc.html', '2'), mk('families', 'Families', 'CoordFamilies.dc.html', '4'), mk('calls', 'Calls', 'CoordCalls.dc.html')] },
        { label: 'Payers', items: [mk('packets', 'Packets', 'CoordPackets.dc.html', '1'), mk('decisions', 'Decisions', 'CoordDecisions.dc.html', '2'), mk('renewals', 'Renewals', 'CoordRenewals.dc.html', '5')] }
      ]
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <nav aria-label={"Coordinator"} style={css("width: 248px; min-height: 100%; box-sizing: border-box; background: #0E1A2B; color: #C9D4E3; font-family: Inter, system-ui, sans-serif; padding: 20px 14px 28px; display: flex; flex-direction: column; gap: 18px")}>
          <div style={css("display: flex; align-items: center; gap: 10px; padding: 0 8px")}>
            <div style={css("width: 32px; height: 32px; border-radius: 8px; background: #2F7BD9; display: flex; align-items: center; justify-content: center")}>
              <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg>
            </div>
            <div style={css("display: flex; flex-direction: column")}>
              <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700; font-size: 15px; color: #FFFFFF")}>
                {"ABA Auth Platform"}
              </span>
              <span style={css("font-size: 11px; color: #9FB0C6")}>
                {"Bright Steps ABA · Coordinator"}
              </span>
            </div>
          </div>
          <A href={"CoordIntake.dc.html"} style={css("display: flex; align-items: center; justify-content: center; gap: 8px; height: 40px; margin: 0 8px; border-radius: 8px; background: #2F7BD9; color: #FFFFFF; font-size: 14px; font-weight: 600; text-decoration: none")}>
            <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"2.4"} strokeLinecap={"round"} aria-hidden={"true"}>
              <path d={"M12 5v14M5 12h14"}></path>
            </svg>
            {"New referral "}
          </A>
          {(v.groups || []).map((L1_g, i1) => (
            <React.Fragment key={i1}>
              <div style={css("display: flex; flex-direction: column; gap: 2px")}>
                <span style={css("font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #8597AE; padding: 0 10px 4px")}>
                  {s(L1_g?.label)}
                </span>
                {(L1_g?.items || []).map((L2_it, i2) => (
                  <React.Fragment key={i2}>
                    {truthy(L2_it?.active) && (
                      <>
                        <A href={L2_it?.href} aria-current={"page"} style={css("display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 8px; background: #1F3456; color: #FFFFFF; font-size: 14px; font-weight: 600; text-decoration: none")}>
                          <span>
                            {s(L2_it?.label)}
                          </span>
                          {truthy(L2_it?.badge) && (
                            <>
                              <span style={css("font-size: 11px; font-weight: 700; background: #F2A33A; color: #1B1203; border-radius: 999px; padding: 1px 7px")}>
                                {s(L2_it?.badge)}
                              </span>
                            </>
                          )}
                        </A>
                      </>
                    )}
                    {truthy(L2_it?.inactive) && (
                      <>
                        <A href={L2_it?.href} style={css("display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 8px; color: #C9D4E3; font-size: 14px; text-decoration: none")}>
                          <span>
                            {s(L2_it?.label)}
                          </span>
                          {truthy(L2_it?.badge) && (
                            <>
                              <span style={css("font-size: 11px; font-weight: 700; background: #F2A33A; color: #1B1203; border-radius: 999px; padding: 1px 7px")}>
                                {s(L2_it?.badge)}
                              </span>
                            </>
                          )}
                        </A>
                      </>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </React.Fragment>
          ))}
          <div style={css("margin-top: auto; border-top: 1px solid #23344D; padding: 14px 10px 0; display: flex; flex-direction: column; gap: 4px")}>
            <span style={css("font-size: 13px; color: #FFFFFF; font-weight: 600")}>
              {"Priya Shah"}
            </span>
            <span style={css("font-size: 12px; color: #9FB0C6")}>
              {"Authorization coordinator · MFA on"}
            </span>
            <span style={css("font-size: 12px; color: #9FB0C6")}>
              {"Bright Steps ABA · Houston"}
            </span>
          </div>
        </nav>
      </>
    );
  }
}
