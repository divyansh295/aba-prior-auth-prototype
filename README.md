# ABA Prior Authorization Platform: clickable prototype

Seven views of the product (Super admin, Clinic admin, Coordinator, BCBA, Billing, Parent link, Doctor’s office), 66 screens, every button and tab working. All data is fictional and dated Mon 4 Jan 2027. There is no backend: checks, faxes, calls, imports and AI drafts are simulated, and each loading message names the service or rulebook the real product would use.

## View it

Double-click **index.html**. It opens the start page in your browser; everything else is linked from there. It is one self-contained file, so you can also email it or put it on a shared drive. (Fonts load from Google when you are online; offline it falls back to a system font.)

## Put it on Vercel

1. Create a GitHub repository and upload everything in this folder.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Leave every setting as it is (no build command is needed) and click **Deploy**.

Vercel serves `index.html`, and `vercel.json` makes every address work when opened directly or refreshed, for example `https://your-project.vercel.app/bcba/plan-drafter`. The `source` folder is not published.

Already deployed an earlier version? Replace the files in your repository with these; Vercel redeploys on its own.

## Change it

The editable React + Vite code is in `source/`. You need Node.js 18 or newer.

```bash
cd source
npm install
npm run dev        # live preview at http://localhost:5173
npm run release    # rebuilds the top-level index.html with your changes
```

Each screen is one file in `source/src/pages/`. Its sample data, tabs and button behaviour are in `renderVals()` near the top of the file, and the layout is in `render()` below it. Sidebars and their number badges are in `source/src/components/`. Addresses and titles are in `source/src/routes.js`.

## Addresses

On Vercel the addresses are clean, as below. When index.html is opened as a file, the same address follows a `#`, for example `index.html#/bcba/plan-drafter`.

| Address | Screen |
|---|---|
| `/` | Start page with all seven views |
| | **Super admin (Citrusbug, signed in as Divyansh)** |
| `/super-admin` | Overview |
| `/super-admin/clinics` | Clinics |
| `/super-admin/authorization-desk` | Authorization desk |
| `/super-admin/rulebook` | Rulebook |
| `/super-admin/rule-review` | Rule review |
| `/super-admin/test-a-case` | Test a case |
| `/super-admin/source-library` | Source library |
| `/super-admin/form-templates` | Form templates |
| `/super-admin/code-sets` | Code sets |
| `/super-admin/doctor-directory` | Doctor directory |
| `/super-admin/integrations` | Integrations |
| `/super-admin/ai-quality` | AI quality |
| `/super-admin/outreach-templates` | Outreach templates |
| `/super-admin/compliance` | Compliance and BAAs |
| `/super-admin/audit-and-access` | Audit and access |
| `/super-admin/team` | Team |
| | **Clinic admin (Bright Steps ABA, signed in as Kavya R.)** |
| `/clinic-admin` | Clinic home |
| `/clinic-admin/cases` | Cases |
| `/clinic-admin/approvals-and-renewals` | Approvals and renewals |
| `/clinic-admin/reports` | Reports |
| `/clinic-admin/setup-checklist` | Setup checklist |
| `/clinic-admin/clinic-profile` | Clinic profile |
| `/clinic-admin/providers` | Providers |
| `/clinic-admin/payers` | Payers |
| `/clinic-admin/team-and-roles` | Team and roles |
| `/clinic-admin/sending-approvals` | Sending approvals |
| `/clinic-admin/messages-and-calls` | Messages and calls |
| `/clinic-admin/imports` | Imports |
| `/clinic-admin/data-and-privacy` | Data and privacy |
| `/clinic-admin/activity-log` | Activity log |
| `/clinic-admin/plan-and-usage` | Plan and usage |
| | **Coordinator (Bright Steps ABA, signed in as Priya Shah)** |
| `/coordinator` | My work |
| `/coordinator/inbox` | Inbox |
| `/coordinator/new-referral` | New referral and coverage |
| `/coordinator/cases` | Case workspace |
| `/coordinator/doctors` | Doctors |
| `/coordinator/families` | Families |
| `/coordinator/calls` | Calls |
| `/coordinator/packets` | Packets |
| `/coordinator/decisions` | Decisions |
| `/coordinator/renewals` | Renewals |
| | **BCBA (Bright Steps ABA, signed in as Jordan Lee)** |
| `/bcba` | My work |
| `/bcba/caseload` | My caseload |
| `/bcba/assessments` | Assessments |
| `/bcba/plan-drafter` | Plan drafter |
| `/bcba/progress-reports` | Progress reports |
| `/bcba/payer-requests` | Payer requests |
| `/bcba/goal-library` | Goal library |
| | **Billing (Bright Steps ABA, signed in as Dana Brooks)** |
| `/billing` | My work |
| `/billing/holds-and-warnings` | Holds and warnings |
| `/billing/approval-ledger` | Approval ledger |
| `/billing/new-and-changed` | New and changed approvals |
| `/billing/units-import` | Units import |
| `/billing/fix-and-enter-units` | Fix and enter units |
| `/billing/units-report` | Units report |
| | **Parent link (opened as Gabriela Ortiz, Liam O.’s mother)** |
| `/parent` | Open the link |
| `/parent/checklist` | Liam’s checklist |
| `/parent/evaluation-report` | Add the missing pages |
| `/parent/your-answers` | Your answers about Liam |
| `/parent/signatures` | What you’ve signed |
| `/parent/where-things-are` | Where things are |
| | **Doctor’s office (Bayou Pediatrics, forms team)** |
| `/doctor` | Sign in |
| `/doctor/requests` | Requests for Bayou Pediatrics |
| `/doctor/ella-f-texas-medicaid-form` | Ella F. · Texas Medicaid form |
| `/doctor/elijah-w-prescription` | Elijah W. · Prescription |
| `/doctor/office-details` | Office details |

## Notes

- Names, children, IDs, NPIs, phone numbers and payer decisions are invented. Bayou Kids Health Plan and Example Blue PPO are demo payers from the sample pack.
- All seven views from the SOW roles are included.
- Parent link: open it with Liam's date of birth, 07/22/2020. Doctor's office: enter code 7QK-42M with 10/05/2021 or R3D-8WN with 11/09/2019, or sign in as the forms team with any 6-digit code.
