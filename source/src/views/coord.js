import { lazy } from 'react';

// Coordinator screens only.
export const PAGES = {
  CoordHome: lazy(() => import('../pages/coordinator/CoordHome.jsx')),
  CoordInbox: lazy(() => import('../pages/coordinator/CoordInbox.jsx')),
  CoordIntake: lazy(() => import('../pages/coordinator/CoordIntake.jsx')),
  CoordCase: lazy(() => import('../pages/coordinator/CoordCase.jsx')),
  CoordDoctors: lazy(() => import('../pages/coordinator/CoordDoctors.jsx')),
  CoordFamilies: lazy(() => import('../pages/coordinator/CoordFamilies.jsx')),
  CoordCalls: lazy(() => import('../pages/coordinator/CoordCalls.jsx')),
  CoordPackets: lazy(() => import('../pages/coordinator/CoordPackets.jsx')),
  CoordDecisions: lazy(() => import('../pages/coordinator/CoordDecisions.jsx')),
  CoordRenewals: lazy(() => import('../pages/coordinator/CoordRenewals.jsx')),
};
