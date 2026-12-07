import { lazy } from 'react';

// Clinic admin screens only.
export const PAGES = {
  ClinicHome: lazy(() => import('../pages/clinic-admin/ClinicHome.jsx')),
  ClinicCases: lazy(() => import('../pages/clinic-admin/ClinicCases.jsx')),
  ClinicApprovals: lazy(() => import('../pages/clinic-admin/ClinicApprovals.jsx')),
  ClinicReports: lazy(() => import('../pages/clinic-admin/ClinicReports.jsx')),
  ClinicSetup: lazy(() => import('../pages/clinic-admin/ClinicSetup.jsx')),
  ClinicProfile: lazy(() => import('../pages/clinic-admin/ClinicProfile.jsx')),
  ClinicProviders: lazy(() => import('../pages/clinic-admin/ClinicProviders.jsx')),
  ClinicPayers: lazy(() => import('../pages/clinic-admin/ClinicPayers.jsx')),
  ClinicTeam: lazy(() => import('../pages/clinic-admin/ClinicTeam.jsx')),
  ClinicRules: lazy(() => import('../pages/clinic-admin/ClinicRules.jsx')),
  ClinicMessages: lazy(() => import('../pages/clinic-admin/ClinicMessages.jsx')),
  ClinicImports: lazy(() => import('../pages/clinic-admin/ClinicImports.jsx')),
  ClinicPrivacy: lazy(() => import('../pages/clinic-admin/ClinicPrivacy.jsx')),
  ClinicActivity: lazy(() => import('../pages/clinic-admin/ClinicActivity.jsx')),
  ClinicPlan: lazy(() => import('../pages/clinic-admin/ClinicPlan.jsx')),
};
