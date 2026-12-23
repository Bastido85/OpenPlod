import { afterEach, expect, test } from 'bun:test';
import { fetchPlaudAuthorization } from './plaud-http';

const original = globalThis.fetch;
afterEach(() => { globalThis.fetch = original; });

test.skipIf(process.platform === 'darwin')('names the client and keeps the authorization headers', async () => {
  let sent = new Headers();
  globalThis.fetch = (async (_url: string, init: RequestInit) => { sent = new Headers(init.headers); return new Response('{}'); }) as unknown as typeof fetch;
  await fetchPlaudAuthorization('https://api.plaud.ai/x', { method: 'POST', headers: { Authorization: 'Bearer t' } });
  expect(sent.get('user-agent')).toBe('OpenPlod');
  expect(sent.get('authorization')).toBe('Bearer t');
});
