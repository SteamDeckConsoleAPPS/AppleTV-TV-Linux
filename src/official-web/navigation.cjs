'use strict';
function appleNavigation(value, { blankPopup = false } = {}) {
  if (blankPopup && value === 'about:blank') return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password &&
      !url.port && (url.hostname === 'apple.com' || url.hostname.endsWith('.apple.com'));
  } catch { return false; }
}
module.exports = { appleNavigation };
