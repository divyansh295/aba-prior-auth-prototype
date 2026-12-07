// Builds the open Start page and the seven views, then locks each view with its own password.
//
//   ABA_PASSWORDS=/path/outside/the/repo/passwords.json npm run release
//
// passwords.json holds one password per view:
//   { "admin": "...", "clinic": "...", "coord": "...", "bcba": "...", "billing": "...", "parent": "...", "doctor": "..." }
// Keep that file out of the repository. The passwords are never written into the pages:
// each view is encrypted (AES-256-GCM, key from PBKDF2-SHA-256) and opens only with its password.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = path.join(ROOT, 'dist', 'site');
const ITERATIONS = 600000;
const { subtle } = webcrypto;

const VIEWS = [
  { key: 'admin', file: 'super-admin', base: '/super-admin', label: 'Super admin' },
  { key: 'clinic', file: 'clinic-admin', base: '/clinic-admin', label: 'Clinic admin' },
  { key: 'coord', file: 'coordinator', base: '/coordinator', label: 'Coordinator' },
  { key: 'bcba', file: 'bcba', base: '/bcba', label: 'BCBA' },
  { key: 'billing', file: 'billing', base: '/billing', label: 'Billing' },
  { key: 'parent', file: 'parent', base: '/parent', label: 'Parent link' },
  { key: 'doctor', file: 'doctor', base: '/doctor', label: "Doctor's office" },
];

function fail(text) {
  console.error(text);
  process.exit(1);
}

const pwFile = process.env.ABA_PASSWORDS;
if (!pwFile || !existsSync(pwFile)) {
  fail('Set ABA_PASSWORDS to a JSON file (outside the repository) with one password per view: ' + VIEWS.map((v) => v.key).join(', '));
}
const passwords = JSON.parse(readFileSync(pwFile, 'utf8'));
for (const v of VIEWS) {
  if (typeof passwords[v.key] !== 'string' || passwords[v.key].trim().length < 12) {
    fail(`The password for "${v.key}" is missing or shorter than 12 characters.`);
  }
}

function build(view) {
  const vite = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  const run = spawnSync(process.execPath, [vite, 'build', '--logLevel', 'error'], {
    cwd: ROOT,
    env: { ...process.env, VIEW: view },
    encoding: 'utf8',
  });
  if (run.status !== 0) fail(run.stdout + run.stderr);
  return readFileSync(path.join(ROOT, 'dist', view, 'index.html'), 'utf8');
}

async function encrypt(text, password) {
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const base = await subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const data = await subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text));
  const b64 = (u) => Buffer.from(u).toString('base64');
  return { v: 1, iter: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function nav(current) {
  const items = [{ file: 'index', base: '/', label: 'Start' }, ...VIEWS];
  return items
    .map((v) => `        <a href="${v.base}" data-file="${v.file}"${v.file === current ? ' aria-current="page"' : ''}>${esc(v.label)}</a>`)
    .join('\n');
}

const template = readFileSync(path.join(ROOT, 'scripts', 'lock-page.html'), 'utf8');

rmSync(SITE, { recursive: true, force: true });
mkdirSync(SITE, { recursive: true });

writeFileSync(path.join(SITE, 'index.html'), build('home'));
console.log('Start page: open');

for (const v of VIEWS) {
  const sealed = await encrypt(build(v.key), passwords[v.key].trim());
  const page = template
    .replaceAll('__LABEL__', esc(v.label))
    .replace('__NAV__', nav(v.file))
    .replace('__BASE__', v.base)
    .replace('__FILE__', v.file)
    .replace('__DATA__', JSON.stringify(sealed));
  writeFileSync(path.join(SITE, `${v.file}.html`), page);
  console.log(`${v.label}: locked (${v.file}.html)`);
}

// Inside the repository (source/ next to vercel.json), put the pages where Vercel serves them.
if (existsSync(path.join(ROOT, '..', 'vercel.json'))) {
  for (const f of ['index', ...VIEWS.map((v) => v.file)]) {
    copyFileSync(path.join(SITE, `${f}.html`), path.join(ROOT, '..', `${f}.html`));
  }
  console.log('Copied the pages next to vercel.json.');
}
