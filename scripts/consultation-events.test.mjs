// node --test scripts/*.test.mjs (Node 22.18+). No third-party scripts or network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { beginPage, homeEntry } from '../lib/analytics-page.ts';

const hooks = registerHooks({
  resolve(id, context, next) {
    return next(id === './analytics-page' ? './analytics-page.ts' : id, context);
  },
});
const { onPublicLinkClick, trackEvent } = await import('../lib/analytics.ts');
hooks.deregister();

test('only classify known homepage landings', () => {
  assert.equal(homeEntry('/', '?entry=pt1', '#situations'), 'choice_test');
  assert.equal(homeEntry('/', '?entry=private', '#situations'), 'choice');
  assert.equal(homeEntry('/', '', '#situations'), 'choice');
  assert.equal(homeEntry('/', '?entry=pt1', '#private'), 'top');
  assert.equal(homeEntry('/consultation', '?entry=pt1', '#situations'), undefined);
});

test('carry the first landing across internal routes, never labels or input', t => {
  const events = [];
  const origin = 'https://site.example';
  const paths = ['/', '/practice/civil', '/consultation'];
  const location = { origin, search: '?entry=pt1&email=private&gclid=AbCdE_1234567890-1', hash: '#situations' };
  const previous = process.env.NEXT_PUBLIC_GA_ID;
  process.env.NEXT_PUBLIC_GA_ID = 'G-TEST';
  globalThis.window = { location, gtag: (...args) => events.push(args) };
  globalThis.document = { referrer: 'https://search.example/?q=private' };
  globalThis.Element = class {};
  t.after(() => {
    delete globalThis.Element;
    delete globalThis.window;
    delete globalThis.document;
    if (previous === undefined) delete process.env.NEXT_PUBLIC_GA_ID;
    else process.env.NEXT_PUBLIC_GA_ID = previous;
  });
  function click(href, choice = false, bookingPosition) {
    const link = {
      getAttribute: key => key === 'href' ? href : null, textContent: 'private',
      closest: selector => selector === '#situations nav' && choice ? {} : null,
      dataset: { bookingPosition },
    };
    const target = new Element();
    target.closest = selector => selector === 'a' ? link : null;
    onPublicLinkClick({ target });
  }
  beginPage('/', paths);
  trackEvent('page_view');
  click('#situations');
  click('/practice/civil#private', true);
  location.hash = location.search = '';
  beginPage('/practice/civil', paths);
  click('/consultation', false, 'practice_cta');
  beginPage('/consultation', paths);
  trackEvent('consultation_view');
  trackEvent('consultation_start');
  trackEvent('consultation_input', { content: 'private' });
  trackEvent('consult_submit', { receiptId: 'private' });
  assert.deepEqual(events.map(e => e[1]), ['page_view', 'situation_open', 'situation_select',
    'booking_click', 'consultation_view', 'consultation_start', 'consultation_input', 'consult_submit']);
  assert.equal(events[0][2].page_location, origin + '/?gclid=AbCdE_1234567890-1');
  assert.equal(events[3][2].booking_position, 'practice_cta');
  assert.equal(events.at(-1)[2].consult_source_page, '/practice/civil');
  assert.equal(events.filter(e => e[2].consult_source_page).length, 1);
  beginPage('/', paths);
  click('/consultation', true);
  assert.deepEqual(events.slice(-2).map(e => e[1]), ['situation_select', 'booking_click']);
  assert.equal(events.at(-1)[2].booking_position, 'situations');
  click('/consultation', false, 'private');
  assert.equal(events.at(-1)[2].booking_position, undefined);
  assert.ok(events.every(([type, , data]) => type === 'event' && data.home_entry === 'choice_test' && data.send_to === 'G-TEST'));
  assert.doesNotMatch(JSON.stringify(events), /private|entry=|pt1|#situations/);
});
