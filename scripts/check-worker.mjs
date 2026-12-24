import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import worker from '../src/worker.js';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
assert.match(html, /rel="canonical" href="https:\/\/sarthi\.fly\/"/);
assert.doesNotMatch(html, /data-redirect|better\/site\.js|http-equiv="refresh"/i);
const env = { ASSETS: { fetch: request => new Response(new URL(request.url).pathname) } };
for (const host of ['sarthi.fly', 'icandobetter.tech']) {
  const get = url => worker.fetch(new Request(`https://${url}`), env);
  for (const path of ['/', '/index.html', '/assets/journey/sunset.webp', '/better/raptor-engine-light.html']) {
    const response = await get(host + path);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), path);
  }
  for (const path of ['/better', '/better/', '/better/index.html']) {
    assert.equal((await get(host + path + '?a=1')).headers.get('location'), `https://${host}/?a=1`);
  }
  const www = await get(`www.${host}/assets/file.svg?v=1`);
  assert.equal(www.status, 301);
  assert.equal(www.headers.get('location'), `https://${host}/assets/file.svg?v=1`);
}
console.log('Both domains use the shared portfolio.');
