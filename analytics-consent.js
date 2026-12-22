/* Optional GA4. No Google tag is fetched until the visitor opts in. */
(() => {
  'use strict';
  if (window.XFDAnalyticsConsent) return;
  const ID = 'G-F1K33T8TD6';
  const KEY = 'xfd-analytics-consent-v1';
  const TTL = 180 * 86400000;
  let loaded = false;
  let panel, returnFocus;
  window['ga-disable-' + ID] = true;
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      return v && ['accepted', 'declined'].includes(v.choice) && v.expires > Date.now() ? v.choice : null;
    } catch (_) { return null; }
  }
  function clearCookies() {
    document.cookie.split(';').forEach(part => {
      const name = part.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      const host = location.hostname;
      ['', '; domain=' + host, '; domain=.' + host].forEach(domain => {
        document.cookie = name + '=; Max-Age=0; path=/' + domain + '; SameSite=Lax';
      });
    });
  }
  function start() {
    if (loaded || read() !== 'accepted') return;
    loaded = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('set', {allow_google_signals: false, allow_ad_personalization_signals: false});
    window.gtag('js', new Date());
    // Strip query strings/fragments; never pass form fields, search terms or user IDs.
    window.gtag('config', ID, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_domain: location.hostname, cookie_expires: TTL / 1000,
      page_location: location.origin + location.pathname,
      page_referrer: '',
      page_title: document.title,
      send_page_view: true
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    script.id = 'xfd-google-analytics';
    document.head.appendChild(script);
  }
  function choose(choice) {
    // A denied/withdrawn choice takes effect before any UI/navigation work.
    if (choice !== 'accepted') {
      window['ga-disable-' + ID] = true;
      clearCookies();
    }
    try { localStorage.setItem(KEY, JSON.stringify({choice, expires: Date.now() + TTL})); }
    catch (_) {
      // Fail closed when a durable choice cannot be stored.
      window['ga-disable-' + ID] = true;
      clearCookies();
      panel.querySelector('[data-status]').textContent = 'Your browser could not save this choice. Analytics stays off.';
      return;
    }
    dismiss();
    if (choice === 'accepted') start();
    else if (loaded) location.reload(); // Unload all Google timers/listeners after withdrawal.
  }
  function dismiss() {
    panel.hidden = true; panel.className = 'xfd-consent';
    if (returnFocus?.isConnected) returnFocus.focus({preventScroll: true});
    returnFocus = null;
  }
  function show(event) {
    const trigger = event?.currentTarget || document.activeElement;
    if (trigger && !panel.contains(trigger)) returnFocus = trigger;
    panel.className = 'xfd-consent xfd-full'; // opened from Analytics choices: show everything, over the page
    panel.hidden = false;
    panel.querySelector('button').focus({preventScroll: true});
  }
  function init() {
    const style = document.createElement('style');
    style.textContent = '.xfd-consent{margin:0;box-sizing:border-box;background:#111b2a;color:#fff;font:14px/1.35 system-ui;border-bottom:2px solid #6bbfff;padding:.55rem .8rem}.xfd-consent[hidden]{display:none}.xfd-consent a{color:#a7d9ff}.xfd-consent p{margin:0}.xfd-consent-buttons{display:flex;gap:.45rem}.xfd-consent button,.xfd-analytics-settings{font:inherit;cursor:pointer;border:2px solid #92cfff;border-radius:6px;padding:.3rem .8rem;min-height:44px;background:#152e46;color:#fff}.xfd-analytics-settings{font-size:16px;margin:.7rem}.xfd-consent button:focus-visible,.xfd-analytics-settings:focus-visible{outline:3px solid #fff;outline-offset:3px}.xfd-consent:not(.xfd-full) h2,.xfd-consent:not(.xfd-full) .xfd-more{display:none}.xfd-consent:not(.xfd-full) p{display:inline}.xfd-consent:not(.xfd-full) p[data-status]:empty{display:none}.xfd-consent:not(.xfd-full) .xfd-consent-buttons{margin-top:.5rem}.xfd-consent:not(.xfd-full) button{flex:1}@media (min-width:48rem){.xfd-consent:not(.xfd-full){display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.3rem .8rem}.xfd-consent:not(.xfd-full)[hidden]{display:none}.xfd-consent:not(.xfd-full) .xfd-consent-buttons{margin:0}.xfd-consent:not(.xfd-full) button{flex:none}}.xfd-consent.xfd-full{position:fixed;bottom:var(--xfd-consent-bottom,1rem);left:1rem;right:1rem;max-width:40rem;max-height:calc(100vh - var(--xfd-consent-bottom,1rem) - 1rem);max-height:calc(100dvh - var(--xfd-consent-bottom,1rem) - 1rem);overflow:auto;margin:auto;z-index:10000;border:2px solid #6bbfff;border-radius:12px;padding:1rem;box-shadow:0 4px 24px #0008;font-size:16px;line-height:1.5}.xfd-consent.xfd-full p{margin:.4rem 0 .8rem}.xfd-consent.xfd-full .xfd-consent-buttons{gap:.75rem;flex-wrap:wrap}';
    document.head.appendChild(style);
    const settings = document.createElement('button');
    settings.type = 'button'; settings.className = 'xfd-analytics-settings';
    settings.textContent = 'Analytics choices'; settings.addEventListener('click', show);
    (document.querySelector('footer') || document.body).appendChild(settings);
    panel = document.createElement('section');
    panel.className = 'xfd-consent'; panel.setAttribute('aria-label', 'Optional analytics');
    panel.innerHTML = '<h2 style="font-size:1.1rem;margin:0">Optional analytics</h2><p class="xfd-ask">May XFD use Google Analytics cookies to measure page visits and outgoing link clicks?<span class="xfd-more"> Advertising features are off. Declining will not affect the site. You can change or withdraw your choice at any time using Analytics choices.</span></p> <p class="xfd-privacy"><a href="/privacy.html">Privacy details</a></p><div class="xfd-consent-buttons"><button type="button" data-choice="accepted" aria-label="Accept analytics">Accept<span class="xfd-more"> analytics</span></button><button type="button" data-choice="declined" aria-label="Decline / withdraw">Decline<span class="xfd-more"> / withdraw</span></button><button type="button" data-close aria-label="Close without changing">Close<span class="xfd-more"> without changing</span></button></div><p data-status role="status"></p>';
    panel.querySelectorAll('[data-choice]').forEach(b => b.addEventListener('click', () => choose(b.dataset.choice)));
    panel.querySelector('[data-close]').addEventListener('click', dismiss);
    panel.addEventListener('keydown', e => { if (e.key === 'Escape') dismiss(); });
    document.body.insertBefore(panel, document.body.firstChild); // first on the page, in its own space
    const choice = read(); panel.hidden = choice !== null;
    if (choice === 'accepted') start(); else clearCookies();
  }
  window.XFDAnalyticsConsent = {open: show};
  window.addEventListener('storage', e => {
    if (e.key === KEY && read() !== 'accepted') {
      window['ga-disable-' + ID] = true; clearCookies();
      if (loaded) location.reload();
    }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
