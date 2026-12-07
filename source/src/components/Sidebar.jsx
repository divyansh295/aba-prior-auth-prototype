import React from 'react';
import { DCLogic, css, s, truthy, A } from '../lib/ui.jsx';

// Super admin navigation

export default class Sidebar extends DCLogic {
  renderVals() {
    const active = this.props.active ?? 'overview';
    const mk = (key, label, href, badge) => ({ label, href, badge: badge || '', active: key === active, inactive: key !== active });
    return {
      groups: [
        { label: 'Platform', items: [mk('overview', 'Overview', 'Main.dc.html')] },
        { label: 'Operations', items: [mk('clinics', 'Clinics', 'Clinics.dc.html'), mk('desk', 'Authorization desk', 'AuthDesk.dc.html', '7')] },
        { label: 'Payer knowledge', items: [mk('rulebook', 'Rulebook', 'Rulebook.dc.html'), mk('review', 'Rule review', 'RuleReview.dc.html', '6'), mk('test', 'Test a case', 'RuleTest.dc.html'), mk('sources', 'Source library', 'Sources.dc.html', '2'), mk('forms', 'Form templates', 'Forms.dc.html'), mk('codes', 'Code sets', 'CodeSets.dc.html')] },
        { label: 'Network', items: [mk('directory', 'Doctor directory', 'Directory.dc.html'), mk('integrations', 'Integrations', 'Integrations.dc.html')] },
        { label: 'AI and content', items: [mk('ai', 'AI quality', 'AIQuality.dc.html'), mk('templates', 'Outreach templates', 'Templates.dc.html')] },
        { label: 'Governance', items: [mk('compliance', 'Compliance and BAAs', 'Compliance.dc.html'), mk('audit', 'Audit and access', 'Audit.dc.html'), mk('team', 'Team', 'Team.dc.html')] }
      ]
    };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <nav aria-label={"Super admin"} style={css("width: 248px; min-height: 100%; box-sizing: border-box; background: #0E1A2B; color: #C9D4E3; font-family: Inter, system-ui, sans-serif; padding: 20px 14px 28px; display: flex; flex-direction: column; gap: 18px")}>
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
                {"Citrusbug · Super admin"}
              </span>
            </div>
          </div>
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
              {"Divyansh"}
            </span>
            <span style={css("font-size: 12px; color: #9FB0C6")}>
              {"Super admin · MFA on"}
            </span>
          </div>
        </nav>
      </>
    );
  }
}
