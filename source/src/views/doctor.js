import { lazy } from 'react';

// Doctor's office screens only.
export const PAGES = {
  DocOpen: lazy(() => import('../pages/doctor/DocOpen.jsx')),
  DocHome: lazy(() => import('../pages/doctor/DocHome.jsx')),
  DocForm: lazy(() => import('../pages/doctor/DocForm.jsx')),
  DocSign: lazy(() => import('../pages/doctor/DocSign.jsx')),
  DocOffice: lazy(() => import('../pages/doctor/DocOffice.jsx')),
};
