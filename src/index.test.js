const { describe, it, before, after } = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const app = require('./index');

let server;
let port;

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const options = {
      hostname: '127.0.0.1',
      port,
      path,
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

before(() => new Promise((resolve) => {
  server = http.createServer(app);
  server.listen(0, '127.0.0.1', () => {
    port = server.address().port;
    resolve();
  });
}));

after(() => new Promise((resolve) => server.close(resolve)));

describe('POST /register', () => {
  it('should register a user with a valid email', async () => {
    const res = await request('POST', '/register', { name: 'Alice', email: 'alice@example.com' });
    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.message, 'User registered');
  });

  it('should reject a missing name with 400', async () => {
    const res = await request('POST', '/register', { email: 'alice@example.com' });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error, 'Name is required');
  });

  it('should reject an invalid email with 400', async () => {
    const res = await request('POST', '/register', { name: 'Alice', email: 'not-an-email' });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error, 'Invalid email address');
  });

  it('should reject a missing email with 400', async () => {
    const res = await request('POST', '/register', { name: 'Alice' });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error, 'Invalid email address');
  });
});
