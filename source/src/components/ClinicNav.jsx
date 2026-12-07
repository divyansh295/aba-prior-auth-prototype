import React from 'react';
import { DCLogic, css, s, truthy, A } from '../lib/ui.jsx';

// Clinic admin navigation

export default class ClinicNav extends DCLogic {
  renderVals() {
    const active = this.props.active ?? 'home';
    const mk = (key, label, href, badge) => ({ label, href, badge: badge || '', active: key === active, inactive: key !== active });
    return {
      groups: [
        { label: 'Clinic', items: [mk('home', 'Home', 'ClinicHome.dc.html'), mk('cases', 'Cases', 'ClinicCases.dc.html'), mk('approvals', 'Approvals and renewals', 'ClinicApprovals.dc.html', '6'), mk('reports', 'Reports', 'ClinicReports.dc.html')] },
        { label: 'Setup', items: [mk('setup', 'Setup checklist', 'ClinicSetup.dc.html', '2'), mk('profile', 'Clinic profile', 'ClinicProfile.dc.html'), mk('providers', 'Providers', 'ClinicProviders.dc.html', '2'), mk('payers', 'Payers', 'ClinicPayers.dc.html'), mk('team', 'Team and roles', 'ClinicTeam.dc.html')] },
        { label: 'Rules and messages', items: [mk('rules', 'Sending approvals', 'ClinicRules.dc.html'), mk('messages', 'Messages and calls', 'ClinicMessages.dc.html')] },
        { label: 'Data', items: [mk('imports', 'Imports', 'ClinicImports.dc.html', '1'), mk('privacy', 'Data and privacy', 'ClinicPrivacy.dc.html', '1'), mk('activity', 'Activity log', 'ClinicActivity.dc.html')] },
        { label: 'Account', items: [mk('plan', 'Plan and usage', 'ClinicPlan.dc.html')] }
      ]
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <nav aria-label={"Clinic admin"} style={css("width: 248px; min-height: 100%; box-sizing: border-box; background: #0E1A2B; color: #C9D4E3; font-family: Inter, system-ui, sans-serif; padding: 20px 14px 28px; display: flex; flex-direction: column; gap: 18px")}>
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
                {"Bright Steps ABA · Clinic admin"}
              </span>
            </div>
          </div>
          <label style={css("display: flex; flex-direction: column; gap: 6px; padding: 0 8px; font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #8597AE")}>
            {"Location "}
            <select style={css("height: 36px; border-radius: 8px; border: 1px solid #2B4263; background: #142640; color: #FFFFFF; font: inherit; font-size: 13px; font-weight: 500; letter-spacing: 0; text-transform: none; padding: 0 8px")}>
              <option>
                {"All locations"}
              </option>
              <option>
                {"Houston (main)"}
              </option>
              <option>
                {"Katy (opens 1 Feb 2027)"}
              </option>
            </select>
          </label>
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
              {"Kavya R."}
            </span>
            <span style={css("font-size: 12px; color: #9FB0C6")}>
              {"Clinic admin · MFA on"}
            </span>
            <span style={css("font-size: 12px; color: #9FB0C6")}>
              {"Central Time · Houston, TX"}
            </span>
          </div>
        </nav>
      </>
    );
  }
}
