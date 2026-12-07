import React from 'react';
import { DCLogic, css, s, truthy, A } from '../lib/ui.jsx';

// Doctor's office navigation

export default class DocNav extends DCLogic {
  renderVals() {
    const active = this.props.active ?? 'requests';
    const mk = (key, label, href, badge) => ({ label, href, badge: badge || '', active: key === active, inactive: key !== active });
    return { tabs: [mk('requests', 'Requests', 'DocHome.dc.html', '2'), mk('office', 'Office details', 'DocOffice.dc.html')] };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <nav aria-label={"Doctor's office"} style={css("background: #FFFFFF; border-bottom: 1px solid #E1E7EF; font-family: Inter, system-ui, sans-serif; color: #0F172A")}>
          <div style={css("max-width: 1160px; margin: 0 auto; padding: 14px 24px 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px")}>
            <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap")}>
              <div style={css("display: flex; align-items: center; gap: 10px")}>
                <div aria-hidden={"true"} style={css("width: 38px; height: 38px; border-radius: 10px; background: #0B5FA5; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700; font-size: 15px")}>
                  {"BS"}
                </div>
                <div style={css("display: flex; flex-direction: column")}>
                  <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700; font-size: 16px")}>
                    {"Bright Steps ABA · forms for Bayou Pediatrics"}
                  </span>
                  <span style={css("font-size: 12px; color: #475569")}>
                    {"Secure link for Dr. Lisa Nguyen’s office · every view is logged"}
                  </span>
                </div>
              </div>
              <div style={css("display: flex; align-items: center; gap: 12px; font-size: 13px")}>
                <span style={css("color: #334155")}>
                  {"Teresa Gomez, forms team"}
                </span>
                <A href={"DocOpen.dc.html"} style={css("font-weight: 600; color: #0B5FA5")}>
                  {"Sign out"}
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
