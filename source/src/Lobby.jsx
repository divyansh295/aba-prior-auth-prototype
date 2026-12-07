import React from 'react';
import { ViewLink } from './view.jsx';
import { ROUTES } from './routes.js';

const DOORS = [
  { key: 'admin', who: 'Citrusbug team · signed in as Divyansh', title: 'Super admin', text: 'Clinics, the authorization desk, the payer rulebook, integrations, AI quality, templates, compliance and audit across the whole platform.', to: '/super-admin', cta: 'Open super admin' },
  { key: 'clinic', who: 'Bright Steps ABA, Houston · signed in as Kavya R.', title: 'Clinic admin', text: "One clinic's home, cases, approvals and renewals, reports, setup, payers, team, sending approvals, messages, imports and privacy.", to: '/clinic-admin', cta: 'Open clinic admin' },
  { key: 'coord', who: 'Bright Steps ABA · signed in as Priya Shah', title: 'Coordinator', text: 'The daily work: queue, inbox, new referrals and coverage, cases, doctor faxes, families, calls, packets, decisions and renewals.', to: '/coordinator', cta: 'Open coordinator' },
  { key: 'bcba', who: 'Bright Steps ABA · signed in as Jordan Lee, BCBA', title: 'BCBA', text: 'The clinical side: caseload, assessments, the treatment plan drafter with its payer criteria check, progress reports, payer requests and the goal library.', to: '/bcba', cta: 'Open BCBA' },
  { key: 'billing', who: 'Bright Steps ABA · signed in as Dana Brooks, Billing', title: 'Billing', text: 'Approvals and units only: claim holds after coverage changes, units running out, the approval ledger, new approvals to set up in CentralReach, the weekly units import, fixes and the units report.', to: '/billing', cta: 'Open billing' },
  { key: 'parent', who: 'For families · opened as Gabriela Ortiz, Liam O.’s mother', title: 'Parent link', text: 'The secure link a family gets by text and email, opened with the child’s date of birth: checklist, uploading the missing evaluation pages, the nine-part intake, signed consents, where the request is and what they may pay. Works on a phone; the first screen is in English and Spanish.', to: '/parent', cta: 'Open the parent link' },
  { key: 'doctor', who: 'For doctors’ offices · Bayou Pediatrics, signed in as the forms team', title: "Doctor's office", text: 'Requests from the clinic to a physician’s office: fill in and upload a signed Texas Medicaid form instead of faxing, e-sign a prescription where the payer accepts it, and keep the office’s fax and call preferences right.', to: '/doctor', cta: 'Open the doctor’s office view' },
];

export default function Lobby() {
  return (
    <section className="lobby">
      <h1>ABA prior authorization platform</h1>
      <p className="lede">Seven views of the product, every screen clickable: five staff panels, plus what families and doctors’ offices see. Use the menu inside each view to move around, and the bar at the top to switch views. Buttons that check, send or import show which service or rulebook is being used.</p>
      <div className="doors">
        {DOORS.map((d) => (
          <article className="door" key={d.key}>
            <div className="head">
              <span className="who">{d.who}</span>
              <h2>{d.title}</h2>
              <p>{d.text}</p>
            </div>
            <div className="body">
              <ul>
                {ROUTES.filter((r) => r.panel === d.key).map((r) => (
                  <li key={r.path}><ViewLink to={r.path}>{r.label}</ViewLink></li>
                ))}
              </ul>
              <ViewLink className="go" to={d.to}>{d.cta}</ViewLink>
            </div>
          </article>
        ))}
      </div>
      <p className="how">All people, children, IDs and numbers are invented. Bayou Kids Health Plan and Example Blue PPO are demo payers from the sample pack.</p>
    </section>
  );
}
