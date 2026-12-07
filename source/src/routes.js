// Every screen, its address and the panel it belongs to.
export const PANELS = [
  {
    "key": "admin",
    "base": "/super-admin",
    "label": "Super admin"
  },
  {
    "key": "clinic",
    "base": "/clinic-admin",
    "label": "Clinic admin"
  },
  {
    "key": "coord",
    "base": "/coordinator",
    "label": "Coordinator"
  },
  {
    "key": "bcba",
    "base": "/bcba",
    "label": "BCBA"
  },
  {
    "key": "billing",
    "base": "/billing",
    "label": "Billing"
  },
  {
    "key": "parent",
    "base": "/parent",
    "label": "Parent link"
  },
  {
    "key": "doctor",
    "base": "/doctor",
    "label": "Doctor's office"
  }
];

export const ROUTES = [
  {"stem": "Main", "path": "/super-admin", "panel": "admin", "title": "Super admin overview", "label": "Overview"},
  {"stem": "Clinics", "path": "/super-admin/clinics", "panel": "admin", "title": "Clinics", "label": "Clinics"},
  {"stem": "AuthDesk", "path": "/super-admin/authorization-desk", "panel": "admin", "title": "Authorization desk", "label": "Authorization desk"},
  {"stem": "Rulebook", "path": "/super-admin/rulebook", "panel": "admin", "title": "Rulebook", "label": "Rulebook"},
  {"stem": "RuleReview", "path": "/super-admin/rule-review", "panel": "admin", "title": "Rule review", "label": "Rule review"},
  {"stem": "RuleTest", "path": "/super-admin/test-a-case", "panel": "admin", "title": "Test a case", "label": "Test a case"},
  {"stem": "Sources", "path": "/super-admin/source-library", "panel": "admin", "title": "Source library", "label": "Source library"},
  {"stem": "Forms", "path": "/super-admin/form-templates", "panel": "admin", "title": "Form templates", "label": "Form templates"},
  {"stem": "CodeSets", "path": "/super-admin/code-sets", "panel": "admin", "title": "Code sets", "label": "Code sets"},
  {"stem": "Directory", "path": "/super-admin/doctor-directory", "panel": "admin", "title": "Doctor directory", "label": "Doctor directory"},
  {"stem": "Integrations", "path": "/super-admin/integrations", "panel": "admin", "title": "Integrations", "label": "Integrations"},
  {"stem": "AIQuality", "path": "/super-admin/ai-quality", "panel": "admin", "title": "AI quality", "label": "AI quality"},
  {"stem": "Templates", "path": "/super-admin/outreach-templates", "panel": "admin", "title": "Outreach templates", "label": "Outreach templates"},
  {"stem": "Compliance", "path": "/super-admin/compliance", "panel": "admin", "title": "Compliance and BAAs", "label": "Compliance and BAAs"},
  {"stem": "Audit", "path": "/super-admin/audit-and-access", "panel": "admin", "title": "Audit and access", "label": "Audit and access"},
  {"stem": "Team", "path": "/super-admin/team", "panel": "admin", "title": "Team", "label": "Team"},
  {"stem": "ClinicHome", "path": "/clinic-admin", "panel": "clinic", "title": "Clinic home", "label": "Clinic home"},
  {"stem": "ClinicCases", "path": "/clinic-admin/cases", "panel": "clinic", "title": "Cases", "label": "Cases"},
  {"stem": "ClinicApprovals", "path": "/clinic-admin/approvals-and-renewals", "panel": "clinic", "title": "Approvals and renewals", "label": "Approvals and renewals"},
  {"stem": "ClinicReports", "path": "/clinic-admin/reports", "panel": "clinic", "title": "Reports", "label": "Reports"},
  {"stem": "ClinicSetup", "path": "/clinic-admin/setup-checklist", "panel": "clinic", "title": "Setup checklist", "label": "Setup checklist"},
  {"stem": "ClinicProfile", "path": "/clinic-admin/clinic-profile", "panel": "clinic", "title": "Clinic profile", "label": "Clinic profile"},
  {"stem": "ClinicProviders", "path": "/clinic-admin/providers", "panel": "clinic", "title": "Providers", "label": "Providers"},
  {"stem": "ClinicPayers", "path": "/clinic-admin/payers", "panel": "clinic", "title": "Payers", "label": "Payers"},
  {"stem": "ClinicTeam", "path": "/clinic-admin/team-and-roles", "panel": "clinic", "title": "Team and roles", "label": "Team and roles"},
  {"stem": "ClinicRules", "path": "/clinic-admin/sending-approvals", "panel": "clinic", "title": "Sending approvals", "label": "Sending approvals"},
  {"stem": "ClinicMessages", "path": "/clinic-admin/messages-and-calls", "panel": "clinic", "title": "Messages and calls", "label": "Messages and calls"},
  {"stem": "ClinicImports", "path": "/clinic-admin/imports", "panel": "clinic", "title": "Imports", "label": "Imports"},
  {"stem": "ClinicPrivacy", "path": "/clinic-admin/data-and-privacy", "panel": "clinic", "title": "Data and privacy", "label": "Data and privacy"},
  {"stem": "ClinicActivity", "path": "/clinic-admin/activity-log", "panel": "clinic", "title": "Activity log", "label": "Activity log"},
  {"stem": "ClinicPlan", "path": "/clinic-admin/plan-and-usage", "panel": "clinic", "title": "Plan and usage", "label": "Plan and usage"},
  {"stem": "CoordHome", "path": "/coordinator", "panel": "coord", "title": "My work", "label": "My work"},
  {"stem": "CoordInbox", "path": "/coordinator/inbox", "panel": "coord", "title": "Inbox", "label": "Inbox"},
  {"stem": "CoordIntake", "path": "/coordinator/new-referral", "panel": "coord", "title": "New referral", "label": "New referral and coverage"},
  {"stem": "CoordCase", "path": "/coordinator/cases", "panel": "coord", "title": "Case", "label": "Case workspace"},
  {"stem": "CoordDoctors", "path": "/coordinator/doctors", "panel": "coord", "title": "Doctors", "label": "Doctors"},
  {"stem": "CoordFamilies", "path": "/coordinator/families", "panel": "coord", "title": "Families", "label": "Families"},
  {"stem": "CoordCalls", "path": "/coordinator/calls", "panel": "coord", "title": "Calls", "label": "Calls"},
  {"stem": "CoordPackets", "path": "/coordinator/packets", "panel": "coord", "title": "Packets", "label": "Packets"},
  {"stem": "CoordDecisions", "path": "/coordinator/decisions", "panel": "coord", "title": "Decisions", "label": "Decisions"},
  {"stem": "CoordRenewals", "path": "/coordinator/renewals", "panel": "coord", "title": "Renewals", "label": "Renewals"},
  {"stem": "BcbaHome", "path": "/bcba", "panel": "bcba", "title": "My work", "label": "My work"},
  {"stem": "BcbaCaseload", "path": "/bcba/caseload", "panel": "bcba", "title": "My caseload", "label": "My caseload"},
  {"stem": "BcbaAssessment", "path": "/bcba/assessments", "panel": "bcba", "title": "Assessments", "label": "Assessments"},
  {"stem": "BcbaPlan", "path": "/bcba/plan-drafter", "panel": "bcba", "title": "Plan drafter", "label": "Plan drafter"},
  {"stem": "BcbaProgress", "path": "/bcba/progress-reports", "panel": "bcba", "title": "Progress reports", "label": "Progress reports"},
  {"stem": "BcbaPayer", "path": "/bcba/payer-requests", "panel": "bcba", "title": "Payer requests", "label": "Payer requests"},
  {"stem": "BcbaGoals", "path": "/bcba/goal-library", "panel": "bcba", "title": "Goal library", "label": "Goal library"},
  {"stem": "BillHome", "path": "/billing", "panel": "billing", "title": "My work", "label": "My work"},
  {"stem": "BillHolds", "path": "/billing/holds-and-warnings", "panel": "billing", "title": "Holds and warnings", "label": "Holds and warnings"},
  {"stem": "BillLedger", "path": "/billing/approval-ledger", "panel": "billing", "title": "Approval ledger", "label": "Approval ledger"},
  {"stem": "BillChanges", "path": "/billing/new-and-changed", "panel": "billing", "title": "New and changed approvals", "label": "New and changed approvals"},
  {"stem": "BillImport", "path": "/billing/units-import", "panel": "billing", "title": "Units import", "label": "Units import"},
  {"stem": "BillEntry", "path": "/billing/fix-and-enter-units", "panel": "billing", "title": "Fix and enter units", "label": "Fix and enter units"},
  {"stem": "BillReport", "path": "/billing/units-report", "panel": "billing", "title": "Units report", "label": "Units report"},
  {"stem": "ParentOpen", "path": "/parent", "panel": "parent", "title": "Open the secure link", "label": "Open the link"},
  {"stem": "ParentHome", "path": "/parent/checklist", "panel": "parent", "title": "Liam’s checklist", "label": "Liam’s checklist"},
  {"stem": "ParentUpload", "path": "/parent/evaluation-report", "panel": "parent", "title": "Add the missing pages", "label": "Add the missing pages"},
  {"stem": "ParentIntake", "path": "/parent/your-answers", "panel": "parent", "title": "Your answers about Liam", "label": "Your answers about Liam"},
  {"stem": "ParentSign", "path": "/parent/signatures", "panel": "parent", "title": "What you’ve signed", "label": "What you’ve signed"},
  {"stem": "ParentStatus", "path": "/parent/where-things-are", "panel": "parent", "title": "Where things are", "label": "Where things are"},
  {"stem": "DocOpen", "path": "/doctor", "panel": "doctor", "title": "Forms from Bright Steps ABA", "label": "Sign in"},
  {"stem": "DocHome", "path": "/doctor/requests", "panel": "doctor", "title": "Requests for Bayou Pediatrics", "label": "Requests for Bayou Pediatrics"},
  {"stem": "DocForm", "path": "/doctor/ella-f-texas-medicaid-form", "panel": "doctor", "title": "Ella F. · Texas Medicaid form", "label": "Ella F. · Texas Medicaid form"},
  {"stem": "DocSign", "path": "/doctor/elijah-w-prescription", "panel": "doctor", "title": "Elijah W. · Prescription", "label": "Elijah W. · Prescription"},
  {"stem": "DocOffice", "path": "/doctor/office-details", "panel": "doctor", "title": "Office details", "label": "Office details"},
];

export const PATH_BY_STEM = Object.fromEntries(ROUTES.map((r) => [r.stem, r.path]));
