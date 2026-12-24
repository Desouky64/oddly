'use strict';

// Run one instance per data folder. All writes are synchronous, after the
// whole request arrives, so two carts cannot both buy the same lucky bead.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomBytes } = require('node:crypto');
const Builder = require('./builder.js');

const root = fs.realpathSync(__dirname);
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3000);
const folder = path.resolve(process.env.ODDLY_DATA_DIR || path.join(root, '..', 'oddly-data'));
const file = path.join(folder, 'store.json');
const lucky = new Set(Object.keys(Builder.beads).filter(k => Builder.beads[k].category === 'Lucky'));
const id = () => randomBytes(16).toString('hex');
const isObject = x => x && typeof x === 'object' && !Array.isArray(x);

function check(ok, message, status = 400) {
  if (!ok) throw Object.assign(new Error(message), { status });
}

function save(state) {
  fs.mkdirSync(folder, { recursive: true, mode: 0o700 });
  fs.writeFileSync(file + '.tmp', JSON.stringify(state, null, 2), { mode: 0o600 });
  fs.renameSync(file + '.tmp', file);
}

function readState() {
  if (!fs.existsSync(file)) return { groups: {}, orders: [], unavailable: [] };
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function field(value, key, limit = 100, optional = false) {
  if (optional && value == null) return '';
  check(typeof value === 'string' && (optional || value.trim()), 'Please enter ' + key + '.');
  check(value.length <= limit, 'Please shorten ' + key + ' to ' + limit + ' characters.');
  return value.trim();
}

function item(raw) {
  check(isObject(raw), 'A charm is missing.');
  const { design, qty } = raw;
  check(Builder.valid(design), 'Please check the beads and clasp on this charm.');
  check(Number.isInteger(qty) && qty > 0 && qty <= 99, 'Choose a quantity between 1 and 99.');
  const price = Builder.price(design);
  check(Number.isFinite(price) && price === raw.price, 'The price changed. Please refresh your bag.', 409);
  const result = { title: field(raw.title, 'a charm name', 160), design, qty, price };
  for (const k of ['owner', 'note', 'sku']) {
    if (raw[k] != null) result[k] = field(raw[k], k, k === 'note' ? 1000 : 100, true);
  }
  return result;
}

function checkStock(items, unavailable) {
  const taken = new Set(unavailable);
  for (const { design, qty } of items) {
    for (const bead of design.strands.flat()) {
      if (!lucky.has(bead)) continue;
      check(!unavailable.includes(bead), 'This lucky bead has already sold. Choose another bead.', 409);
      check(qty === 1 && !taken.has(bead), 'A one-of-a-kind bead can only appear once in an order.', 409);
      taken.add(bead);
    }
  }
  return [...taken];
}

function room(state, key) {
  check(typeof key === 'string' && /^[a-f0-9]{32}$/.test(key) && state.groups[key],
    'We could not find this group. Check your invite link.', 404);
  return state.groups[key];
}

function ensureOpen(group) {
  check(!group.closed, 'This group has already checked out.', 409);
}

// A single checkout can include personal purchases alongside the group's
// selection. Catch a new addition made while the checkout form was open.
function checkSelection(group, items, entryIds) {
  ensureOpen(group);
  const changed = 'Your group changed. Refresh the group and review everyone’s charms.';
  if (entryIds !== undefined) {
    check(Array.isArray(entryIds) && entryIds.length === group.entries.length &&
      group.entries.every(e => entryIds.includes(e.id)), changed, 409);
  }
  const key = ({ design }) => JSON.stringify([design.clasp, design.strands]);
  const counts = new Map();
  for (const entry of items) counts.set(key(entry), (counts.get(key(entry)) || 0) + entry.qty);
  for (const { item } of group.entries) {
    const remaining = (counts.get(key(item)) || 0) - item.qty;
    check(remaining >= 0, changed, 409);
    counts.set(key(item), remaining);
  }
}

function checkout(state, body) {
  check(Array.isArray(body.items) && body.items.length && body.items.length <= 100,
    'An order needs between 1 and 100 items.');
  const items = body.items.map(item);
  const group = body.groupId ? room(state, body.groupId) : null;
  if (group) checkSelection(group, items, body.groupEntryIds);
  const c = body.customer;
  check(isObject(c), 'Please fill in your delivery details.');
  const customer = {
    name: field(c.name, 'your name', 120),
    phone: field(c.phone, 'your phone number', 40),
    city: field(c.city, 'your city', 120),
    address: field(c.address, 'your address', 500),
    notes: field(c.notes, 'delivery notes', 1000, true)
  };
  check((customer.phone.match(/\p{Nd}/gu) || []).length >= 7, 'Please check your phone number.');
  state.unavailable = checkStock(items, state.unavailable);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0);
  const discount = count >= 4 ? Math.round(subtotal / 10) : 0;
  const receipt = { id: 'OD-' + id().slice(0, 10).toUpperCase(), total: subtotal - discount };
  state.orders.push({
    ...receipt, created: new Date().toISOString(), groupId: group?.id || null,
    customer, subtotal, discount, currency: 'EGP',
    items: items.map(i => ({ ...i, description: Builder.describe(i.design) }))
  });
  if (group) group.closed = true;
  save(state);
  return receipt;
}

function api(method, url, body) {
  const state = readState();
  if (method === 'GET' && url === '/api/status') return { unavailable: state.unavailable };
  if (method === 'POST' && url === '/api/orders') return checkout(state, body);
  if (method === 'POST' && url === '/api/groups') {
    const group = { id: id(), entries: [] };
    state.groups[group.id] = group;
    save(state);
    return group;
  }
  const match = url.match(/^\/api\/groups\/([a-f0-9]{32})(?:\/([a-f0-9]{32}))?$/);
  check(match, 'Page not found.', 404);
  const group = room(state, match[1]);
  if (method === 'GET' && !match[2]) return group;
  ensureOpen(group);
  if (method === 'POST' && !match[2]) {
    check(group.entries.length < 50, 'This group is full.', 409);
    const name = field(body.name, 'your name');
    group.entries.push({ id: id(), name, item: item(body.item) });
    checkStock(group.entries.map(e => e.item), state.unavailable);
  } else if (method === 'DELETE' && match[2]) {
    const index = group.entries.findIndex(e => e.id === match[2]);
    check(index !== -1, 'This charm has already been removed.', 404);
    group.entries.splice(index, 1);
  } else check(false, 'Method unavailable.', 405);
  save(state);
  return group;
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    check(size <= 256 * 1024, 'Order too large.', 413);
    chunks.push(part);
  }
  if (!size) return {};
  check(/^application\/json\b/i.test(req.headers['content-type'] || ''), 'Please send JSON.', 415);
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { check(false, 'Invalid JSON.'); }
  check(isObject(body), 'Please send an object.');
  return body;
}

const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.png': 'image/png', '.avif': 'image/avif', '.gif': 'image/gif',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.ico': 'image/x-icon'
};

async function serve(url, res, head) {
  const relative = url === '/' ? 'index.html' : url.slice(1);
  const type = mime[path.extname(relative).toLowerCase()];
  check(type && relative.split('/').every(s => /^[a-z0-9_-][a-z0-9_. ()-]*$/i.test(s)), 'Page not found.', 404);
  const target = await fs.promises.realpath(path.join(root, relative));
  check(target.startsWith(root + path.sep) && (await fs.promises.stat(target)).isFile(), 'Page not found.', 404);
  const content = await fs.promises.readFile(target);
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': content.length, 'Cache-Control': 'no-cache' });
  res.end(head ? undefined : content);
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  try {
    let url;
    try { url = decodeURIComponent(req.url.split('?')[0]); }
    catch { check(false, 'Invalid URL.'); }
    if (!url.startsWith('/api/')) {
      check(['GET', 'HEAD'].includes(req.method), 'Method unavailable.', 405);
      return await serve(url, res, req.method === 'HEAD');
    }
    const origin = req.headers.origin;
    check(!origin || ['http://', 'https://'].some(p => origin === p + req.headers.host),
      'Please use the same site for this request.', 403);
    const body = req.method === 'POST' ? await readBody(req) : {};
    json(res, 200, api(req.method, url, body));
  } catch (err) {
    if (err.status) json(res, err.status, { error: err.message });
    else if (err.code === 'ENOENT' && !req.url.startsWith('/api/')) json(res, 404, { error: 'Page not found.' });
    else {
      console.error(err);
      json(res, 500, { error: 'The local store could not complete this request. Please try again.' });
    }
  }
});

server.listen(port, host, () => {
  console.log('Oddly is running at http://' + host + ':' + server.address().port + '/');
  console.log('Private demo data lives in ' + file);
});

