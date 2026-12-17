import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { corsOrigins } from '../cors_origins.js';

async function allowedOrigin(env: NodeJS.ProcessEnv, origin: string) {
  const app = Fastify();
  await app.register(cors, { origin: corsOrigins(env), credentials: true });
  app.get('/', async () => 'ok');
  const res = await app.inject({ url: '/', headers: { origin } });
  await app.close();
  return res.headers['access-control-allow-origin'];
}

test('only the configured public URLs may read responses cross-origin', async () => {
  const env = { APP_URL: 'https://kanban.example/app/', PUBLIC_APP_URL: '' };
  assert.equal(await allowedOrigin(env, 'https://kanban.example'), 'https://kanban.example');
  assert.equal(await allowedOrigin(env, 'https://evil.example'), undefined);
  assert.equal(await allowedOrigin(env, 'https://kanban.example.evil.example'), undefined);
});

test('no origin is allowed when no public URL is configured', async () => {
  assert.equal(await allowedOrigin({ APP_URL: 'not a url' }, 'https://evil.example'), undefined);
});
