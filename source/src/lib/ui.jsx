import React from 'react';
import { Link } from 'react-router-dom';
import { PATH_BY_STEM } from '../routes.js';

// Base class for every screen: React's class component with an empty starting state.
export class DCLogic extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
}

// Turns a CSS declaration string ("height: 36px; color: #fff") into a React style object.
const cache = new Map();
export function css(str) {
  if (typeof str !== 'string' || str.trim() === '') return undefined;
  const hit = cache.get(str);
  if (hit) return hit;
  const out = {};
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ';' && depth === 0) {
      parts.push(str.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(str.slice(start));
  for (const part of parts) {
    const k = part.indexOf(':');
    if (k < 0) continue;
    const prop = part.slice(0, k).trim();
    const val = part.slice(k + 1).trim();
    if (!prop || !val) continue;
    const key = prop.startsWith('--')
      ? prop
      : prop
          .replace(/^-(webkit|moz)-/, (m, p) => p.charAt(0).toUpperCase() + p.slice(1) + '-')
          .replace(/^-ms-/, 'ms-')
          .replace(/-([a-z])/g, (m, ch) => ch.toUpperCase());
    out[key] = val;
  }
  cache.set(str, out);
  return out;
}

// Text for a value: nothing for null or undefined, otherwise the value as text.
export const s = (x) => (x == null ? '' : String(x));

// Whether a condition shows its block.
export const truthy = (x) => !!x && x !== 'false';

// Screen links ("ClinicCases.dc.html") become in-app routes.
export function toRoute(href) {
  if (typeof href !== 'string') return null;
  const m = href.match(/^\.?\/?([A-Za-z0-9_]+)\.dc\.html$/);
  return m && PATH_BY_STEM[m[1]] ? PATH_BY_STEM[m[1]] : null;
}

export function A({ href, children, ...rest }) {
  const to = toRoute(href);
  if (to) {
    return (
      <Link to={to} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
