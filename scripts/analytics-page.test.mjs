// Run with Node 22.18+ via node --test scripts/analytics-page.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageContext, beginPage, eventContext } from '../lib/analytics-page.ts';

const origin = 'https://site.example';
const paths = ['/', '/fees', '/contact', '/guides/lease/deposit'];
const secret = 'not-for-analytics';
const search = '?q=' + secret + '&email=test%40example.org&phone=01000000000&gclid=AbCdE_1234567890-1';

test('report only registered paths and marketing IDs, never submitted text', () => {
  const ctx = pageContext(paths[3], paths, origin, search, 'https://search.example/search?q=' + secret);
  assert.equal(ctx.page.page_location, origin + paths[3] + '?gclid=AbCdE_1234567890-1');
  assert.equal(ctx.page.page_referrer, 'https://search.example/');
  assert.equal(ctx.page.page_title, paths[3]);
  assert.equal(ctx.source, paths[3]);
});
test('unknown paths, malformed click IDs and external referrers cannot become page names', () => {
  const ctx = pageContext('/contact/' + secret, paths, origin,
    '?gclid=01000000000&gbraid=test%40example.org&gad_campaignid=01000000000',
    origin + '/search/' + secret);
  assert.equal(ctx.path, '/other');
  assert.equal(ctx.source, '/other');
  assert.equal(ctx.page.page_location, origin + '/other');
  assert.equal(ctx.page.page_referrer, origin + '/');
  assert.equal(pageContext('/', paths, origin, '', 'invalid').source, '/');
});
test('form on the home page and direct visits use the correct source', () => {
  assert.equal(pageContext('/', paths, origin, '', origin + '/fees?name=' + secret + '#phone').source, '/fees');
  assert.equal(pageContext('/contact', paths, origin, '', '').source, '/contact');
});
test('only a successful request carries the immediate internal path, not a history', () => {
  globalThis.window = { location: { origin, search } };
  globalThis.document = { referrer: '' };
  beginPage(paths[3], paths);
  window.location.search = '';
  beginPage('/fees', paths);
  beginPage('/contact', paths);
  assert.equal(eventContext(false).consult_source_page, undefined);
  assert.deepEqual(eventContext(true), {
    page_location: origin + '/contact', page_title: '/contact', page_referrer: origin + '/fees',
    consult_source_page: '/fees',
  });
  delete globalThis.window;
  delete globalThis.document;
});
