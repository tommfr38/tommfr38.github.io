// Prank "ban". ?gift sets a flag in this browser, ?ungift removes it.
// Load in <head> without defer/async so the real page never flashes.
// The flag stays in localStorage: nothing is collected or sent.
(function () {
  var KEY = 'tomm-banned';
  var params = new URLSearchParams(location.search);
  var banned = false;

  try {
    if (params.has('ungift')) localStorage.removeItem(KEY);
    else if (params.has('gift')) localStorage.setItem(KEY, '1');
    banned = localStorage.getItem(KEY) === '1';
  } catch (e) {
    // storage is blocked: leave the site as it is
  }

  if (!banned) return;

  // Hide the page while it is still loading
  var hide = document.createElement('style');
  hide.textContent = 'body > * { display: none !important; }';
  document.head.appendChild(hide);

  function showBan() {
    var message = document.createElement('p');
    message.textContent = 'fuck you!!!!';
    message.style.cssText = 'margin: 0; padding: 24px; font-size: 32px;';
    document.body.replaceChildren(message);
    hide.remove();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBan);
  else showBan();
})();
