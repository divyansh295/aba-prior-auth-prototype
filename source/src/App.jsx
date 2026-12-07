import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { ROUTES } from './routes.js';
import { PAGES } from './pages.js';
import Lobby from './Lobby.jsx';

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
      <Link className="brand" to="/">
        <span className="mark">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12l5 5L20 6"></path>
          </svg>
        </span>
        ABA Auth Platform
      </Link>
      <nav aria-label="Panels">
        <Link to="/" aria-current={cur('home')}>Start</Link>
        <Link to="/super-admin" aria-current={cur('admin')}>Super admin</Link>
        <Link to="/clinic-admin" aria-current={cur('clinic')}>Clinic admin</Link>
        <Link to="/coordinator" aria-current={cur('coord')}>Coordinator</Link>
        <Link to="/bcba" aria-current={cur('bcba')}>BCBA</Link>
        <Link to="/billing" aria-current={cur('billing')}>Billing</Link>
        <Link to="/parent" aria-current={cur('parent')}>Parent link</Link>
        <Link to="/doctor" aria-current={cur('doctor')}>Doctor's office</Link>
      </nav>
      <span className="note">Clickable prototype · fictional data · dated Mon 4 Jan 2027</span>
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
          <Route path="/" element={<StartTitle />} />
          {ROUTES.map((r) => (
            <Route key={r.path} path={r.path} element={<Screen route={r} />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
