import { lazy } from 'react';

// BCBA screens only.
export const PAGES = {
  BcbaHome: lazy(() => import('../pages/bcba/BcbaHome.jsx')),
  BcbaCaseload: lazy(() => import('../pages/bcba/BcbaCaseload.jsx')),
  BcbaAssessment: lazy(() => import('../pages/bcba/BcbaAssessment.jsx')),
  BcbaPlan: lazy(() => import('../pages/bcba/BcbaPlan.jsx')),
  BcbaProgress: lazy(() => import('../pages/bcba/BcbaProgress.jsx')),
  BcbaPayer: lazy(() => import('../pages/bcba/BcbaPayer.jsx')),
  BcbaGoals: lazy(() => import('../pages/bcba/BcbaGoals.jsx')),
};
