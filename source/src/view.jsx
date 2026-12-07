import React from 'react';
import { Link } from 'react-router-dom';
import { PANELS } from './routes.js';

// Which page this file was built as: 'all' (npm run dev, every screen),
// 'home' (the open Start page) or one view's key (each view is its own locked page).
export const VIEW = __VIEW__;

// File name of each view's page, used when the prototype is opened from disk.
const FILES = { home: 'index', admin: 'super-admin', clinic: 'clinic-admin', coord: 'coordinator', bcba: 'bcba', billing: 'billing', parent: 'parent', doctor: 'doctor' };

export function panelOf(path) {
  const p = PANELS.find((x) => path === x.base || path.startsWith(x.base + '/'));
  return p ? p.key : 'home';
}

// Where a view starts: '/' for the Start page, '/coordinator' for the coordinator, and so on.
export function baseOf(key) {
  const p = PANELS.find((x) => x.key === key);
  return p ? p.base : '/';
}

// Links inside this page move without reloading; links to another view load that view's
// own page, so it can ask for that view's password.
function inThisPage(path) {
  return VIEW === 'all' || panelOf(path) === VIEW;
}

function pageHref(path) {
  if (window.location.protocol !== 'file:') return path;
  const key = panelOf(path);
  return FILES[key] + '.html' + (key === 'home' ? '' : '#' + path);
}

export function ViewLink({ to, children, ...rest }) {
  if (inThisPage(to)) {
    return (
      <Link to={to} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={pageHref(to)} {...rest}>
      {children}
    </a>
  );
}
