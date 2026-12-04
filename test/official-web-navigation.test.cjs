'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { appleNavigation } = require('../src/official-web/navigation.cjs');
test('ordinary Apple TV and Apple ID HTTPS navigation is admitted', () => {
  for (const value of ['https://tv.apple.com/', 'https://idmsa.apple.com/appleauth/auth/authorize/signin', 'https://account.apple.com/'])
    assert.equal(appleNavigation(value), true);
});
test('foreign, credential-bearing and insecure navigation is rejected', () => {
  for (const value of ['https://apple.com.attacker.invalid/', 'https://notapple.com/', 'https://user:password@tv.apple.com/', 'http://tv.apple.com/', 'file:///tmp/test', 'javascript:alert(1)', 'https://tv.apple.com:444/'])
    assert.equal(appleNavigation(value), false);
});
test('only an explicitly admitted blank popup can initialize', () => {
  assert.equal(appleNavigation('about:blank'), false);
  assert.equal(appleNavigation('about:blank', {blankPopup: true}), true);
  assert.equal(appleNavigation('about:config', {blankPopup: true}), false);
});
