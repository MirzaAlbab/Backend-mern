import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import UserRoute from '../routes/UserRoute.js';
import User from '../models/UserModel.js';
import { corsOptions } from '../cors-options.js';

test('user routes reject anonymous requests before database calls', async () => {
  process.env.API_TOKEN = 'test-only-token';
  const app = express(); app.use(express.json()); app.use(UserRoute);
  const server = app.listen(0);
  try {
    for (const method of ['GET', 'POST', 'PATCH', 'DELETE']) {
      const response = await fetch(`http://127.0.0.1:${server.address().port}/users${method === 'PATCH' || method === 'DELETE' ? '/id' : ''}`, { method, headers: { 'content-type': 'application/json' }, body: method === 'POST' || method === 'PATCH' ? '{}' : undefined });
      assert.equal(response.status, 401, method);
    }
    delete process.env.API_TOKEN;
    const response = await fetch(`http://127.0.0.1:${server.address().port}/users`, { headers: { authorization: 'Bearer test-only-token' } });
    assert.equal(response.status, 401);
  } finally { delete process.env.API_TOKEN; server.close(); }
});

test('CORS allows only explicit origins and does not use wildcard', () => {
  process.env.CORS_ORIGIN = 'https://frontend.example';
  assert.equal(corsOptions.origin('https://frontend.example'), true);
  assert.equal(corsOptions.origin('https://other.example'), false);
  assert.equal(corsOptions.origin(undefined), false);
  delete process.env.CORS_ORIGIN;
});

test('authorized user creation reaches the controller', async () => {
  process.env.API_TOKEN = 'test-only-token';
  const original = User.prototype.save;
  User.prototype.save = async function () { return { name: this.name }; };
  const app = express(); app.use(express.json()); app.use(UserRoute);
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/users`, {
      method: 'POST', headers: { authorization: 'Bearer test-only-token', 'content-type': 'application/json' },
      body: JSON.stringify({ name: 'Alice' }),
    });
    assert.equal(response.status, 201);
  } finally { User.prototype.save = original; delete process.env.API_TOKEN; server.close(); }
});
