import assert from 'node:assert/strict';
import worker from '../src/worker.js';

const requestedPaths = [];
const env = {
  ASSETS: {
    async fetch(input) {
      const url = new URL(input.url);
      requestedPaths.push(url.pathname);
      return new Response(`asset:${url.pathname}`, { status: 200 });
    },
  },
};

const better = await worker.fetch(new Request('http://icandobetter.tech/'), env);
assert.equal(better.status, 200);
assert.equal(requestedPaths.at(-1), '/better/');

const portfolio = await worker.fetch(new Request('https://sarthi.fly/'), env);
assert.equal(portfolio.status, 200);
assert.equal(requestedPaths.at(-1), '/');

const redirect = await worker.fetch(new Request('http://www.sarthi.fly/work?x=1'), env);
assert.equal(redirect.status, 301);
assert.equal(redirect.headers.get('location'), 'https://sarthi.fly/work?x=1');

console.log('Worker routing checks passed.');
