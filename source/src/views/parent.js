import { lazy } from 'react';

// Parent link screens only.
export const PAGES = {
  ParentOpen: lazy(() => import('../pages/parent/ParentOpen.jsx')),
  ParentHome: lazy(() => import('../pages/parent/ParentHome.jsx')),
  ParentUpload: lazy(() => import('../pages/parent/ParentUpload.jsx')),
  ParentIntake: lazy(() => import('../pages/parent/ParentIntake.jsx')),
  ParentSign: lazy(() => import('../pages/parent/ParentSign.jsx')),
  ParentStatus: lazy(() => import('../pages/parent/ParentStatus.jsx')),
};
