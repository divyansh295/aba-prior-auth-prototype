import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from './routes.js';
import { PAGES } from 'view-pages';
import { VIEW, ViewLink, baseOf } from './view.jsx';
import Lobby from './Lobby.jsx';

// The screens built into this page: every screen in development, otherwise one view's screens.
const MINE = ROUTES.filter((r) => VIEW === 'all' || r.panel === VIEW);
const HAS_START = VIEW === 'all' || VIEW === 'home';

function TopBar() {
  const { pathname } = useLocation();
  const panel = pathname.startsWith('/super-admin')
    ? 'admin'
    : pathname.startsWith('/clinic-admin')
      ? 'clinic'
      : pathname.startsWith('/coordinator')
        ? 'coord'
        : pathname.startsWith('/bcba')
          ? 'bcba'
          : pathname.startsWith('/billing')
            ? 'billing'
            : pathname.startsWith('/parent')
              ? 'parent'
              : pathname.startsWith('/doctor')
                ? 'doctor'
                : 'home';
  const cur = (k) => (panel === k ? 'page' : undefined);
  return (
    <header className="top">
      <ViewLink className="brand" to="/">
        <span className="mark">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12l5 5L20 6"></path>
          </svg>
        </span>
        ABA Auth Platform
      </ViewLink>
      <nav aria-label="Panels">
        <ViewLink to="/" aria-current={cur('home')}>Start</ViewLink>
        <ViewLink to="/super-admin" aria-current={cur('admin')}>Super admin</ViewLink>
        <ViewLink to="/clinic-admin" aria-current={cur('clinic')}>Clinic admin</ViewLink>
        <ViewLink to="/coordinator" aria-current={cur('coord')}>Coordinator</ViewLink>
        <ViewLink to="/bcba" aria-current={cur('bcba')}>BCBA</ViewLink>
        <ViewLink to="/billing" aria-current={cur('billing')}>Billing</ViewLink>
        <ViewLink to="/parent" aria-current={cur('parent')}>Parent link</ViewLink>
        <ViewLink to="/doctor" aria-current={cur('doctor')}>Doctor's office</ViewLink>
      </nav>
    </header>
  );
}

function Screen({ route }) {
  const Page = PAGES[route.stem];
  useEffect(() => {
    document.title = route.title + ' · ABA Auth Platform';
    window.scrollTo(0, 0);
  }, [route.stem, route.title]);
  return <Page key={route.stem} />;
}

function StartTitle() {
  useEffect(() => {
    document.title = 'ABA Auth Platform prototype';
    window.scrollTo(0, 0);
  }, []);
  return <Lobby />;
}

export default function App() {
  return (
    <>
      <TopBar />
      <Suspense fallback={<div className="state"><p>Loading the screen...</p></div>}>
        <Routes>
          {HAS_START && <Route path="/" element={<StartTitle />} />}
          {MINE.map((r) => (
            <Route key={r.path} path={r.path} element={<Screen route={r} />} />
          ))}
          <Route path="*" element={<Navigate to={HAS_START ? '/' : baseOf(VIEW)} replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
