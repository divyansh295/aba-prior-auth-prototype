import { lazy } from 'react';

// Billing screens only.
export const PAGES = {
  BillHome: lazy(() => import('../pages/billing/BillHome.jsx')),
  BillHolds: lazy(() => import('../pages/billing/BillHolds.jsx')),
  BillLedger: lazy(() => import('../pages/billing/BillLedger.jsx')),
  BillChanges: lazy(() => import('../pages/billing/BillChanges.jsx')),
  BillImport: lazy(() => import('../pages/billing/BillImport.jsx')),
  BillEntry: lazy(() => import('../pages/billing/BillEntry.jsx')),
  BillReport: lazy(() => import('../pages/billing/BillReport.jsx')),
};
