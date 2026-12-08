import assert from 'node:assert/strict';
import test from 'node:test';
import { customerBack, rememberCustomerRoute } from '../src/lib/customerBackNavigation.js';

test('Back unwinds visited screens and replaces a missing destination', () => {
  const route = (idx, pathname, action = 'PUSH', search = '') => {
    globalThis.window = { history: { state: { idx } }, location: { pathname } };
    rememberCustomerRoute(idx, { pathname, search, hash: '' }, action);
  };
  const back = (...args) => {
    let captured;
    customerBack((...result) => { captured = result; }, ...args);
    return captured;
  };
  try {
    route(0, '/account/settings');
    assert.deepEqual(back('/account'), ['/account', { replace: true }]);
    route(1, '/shop', 'PUSH', '?category=apparel');
    route(2, '/product/tee');
    route(3, '/product/tee', 'PUSH', '?color=white');
    assert.deepEqual(back('/shop'), [-2]);
    route(4, '/cart');
    route(5, '/checkout');
    assert.deepEqual(back('/cart', true), [-1]);
    assert.deepEqual(back('/shop?category=apparel', true), [-4]);
    route(1, '/shop', 'POP', '?category=apparel');
    route(2, '/support');
    assert.deepEqual(back('/cart', true), ['/cart', { replace: true }]);
  } finally {
    delete globalThis.window;
  }
});
