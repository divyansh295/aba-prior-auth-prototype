import { lazy } from 'react';

// Super admin screens only.
export const PAGES = {
  Main: lazy(() => import('../pages/super-admin/Main.jsx')),
  Clinics: lazy(() => import('../pages/super-admin/Clinics.jsx')),
  AuthDesk: lazy(() => import('../pages/super-admin/AuthDesk.jsx')),
  Rulebook: lazy(() => import('../pages/super-admin/Rulebook.jsx')),
  RuleReview: lazy(() => import('../pages/super-admin/RuleReview.jsx')),
  RuleTest: lazy(() => import('../pages/super-admin/RuleTest.jsx')),
  Sources: lazy(() => import('../pages/super-admin/Sources.jsx')),
  Forms: lazy(() => import('../pages/super-admin/Forms.jsx')),
  CodeSets: lazy(() => import('../pages/super-admin/CodeSets.jsx')),
  Directory: lazy(() => import('../pages/super-admin/Directory.jsx')),
  Integrations: lazy(() => import('../pages/super-admin/Integrations.jsx')),
  AIQuality: lazy(() => import('../pages/super-admin/AIQuality.jsx')),
  Templates: lazy(() => import('../pages/super-admin/Templates.jsx')),
  Compliance: lazy(() => import('../pages/super-admin/Compliance.jsx')),
  Audit: lazy(() => import('../pages/super-admin/Audit.jsx')),
  Team: lazy(() => import('../pages/super-admin/Team.jsx')),
};
