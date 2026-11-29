// Google Analytics - GTM-T7QKVMFS
// Loads only after the visitor grants consent (ePrivacy Art. 5(3)).
// Consent choice is stored in localStorage (not a cookie) and persists
// across pages and sessions. A "Cookie settings" link is injected into
// the footer so visitors can change their choice at any time.
(function () {
  var CONSENT_KEY = 'vx-analytics-consent';
  var GTM_ID = 'GTM-T7QKVMFS';
  var isEs = /^\/es\//.test(location.pathname) || document.documentElement.lang === 'es';

  function loadGA() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
    var banner = document.getElementById('vx-consent');
    if (banner) banner.parentNode.removeChild(banner);
    if (value === 'granted') loadGA();
  }

  var consent = getConsent();
  if (consent === 'granted') { loadGA(); return; }
  if (consent === 'denied') { injectSettingsLink(); return; }

  injectStyles();
  injectBanner();
  injectSettingsLink();

  function injectStyles() {
    var css = ''
      + '#vx-consent{position:fixed;left:0;right:0;bottom:0;z-index:9999;'
      + 'background:#111;color:#eee;font:14px/1.5 system-ui,-apple-system,sans-serif;'
      + 'padding:14px 20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;'
      + 'justify-content:center;box-shadow:0 -2px 12px rgba(0,0,0,.35)}'
      + '#vx-consent p{margin:0;max-width:60ch;flex:1 1 320px}'
      + '#vx-consent a{color:#d4af6a}'
      + '#vx-consent .vx-btn{border:0;border-radius:6px;padding:8px 16px;font:inherit;'
      + 'cursor:pointer;font-weight:600}#vx-consent .vx-accept{background:#d4af6a;color:#111}'
      + '#vx-consent .vx-decline{background:transparent;color:#eee;border:1px solid #666}'
      + '#vx-cookie-settings{background:none;border:0;color:inherit;font:inherit;'
      + 'text-decoration:underline;cursor:pointer;padding:0}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }

  function injectBanner() {
    var privacyHref = isEs ? '/es/privacy/' : '/privacy/';
    var privacyLabel = isEs ? 'Política de Privacidad' : 'Privacy Policy';
    var text = isEs
      ? 'Usamos Google Analytics para entender cómo se usa este sitio. Solo instala cookies si aceptas.'
      : 'We use Google Analytics to understand how this site is used. It sets cookies only if you accept.';

    var banner = document.createElement('div');
    banner.id = 'vx-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', isEs ? 'Preferencias de cookies' : 'Cookie preferences');

    var p = document.createElement('p');
    p.textContent = text + ' ';
    var a = document.createElement('a');
    a.href = privacyHref;
    a.textContent = privacyLabel;
    p.appendChild(a);

    var accept = document.createElement('button');
    accept.className = 'vx-btn vx-accept';
    accept.textContent = isEs ? 'Aceptar' : 'Accept';
    accept.addEventListener('click', function () { setConsent('granted'); });

    var decline = document.createElement('button');
    decline.className = 'vx-btn vx-decline';
    decline.textContent = isEs ? 'Rechazar' : 'Decline';
    decline.addEventListener('click', function () { setConsent('denied'); });

    banner.appendChild(p);
    banner.appendChild(accept);
    banner.appendChild(decline);
    document.body.appendChild(banner);
  }

  function injectSettingsLink() {
    function attach() {
      var links = document.querySelector('footer .foot-links');
      if (!links || document.getElementById('vx-cookie-settings')) return;
      var btn = document.createElement('button');
      btn.id = 'vx-cookie-settings';
      btn.textContent = isEs ? 'Configuración de cookies' : 'Cookie settings';
      btn.addEventListener('click', function () {
        try { localStorage.removeItem(CONSENT_KEY); } catch (e) {}
        location.reload();
      });
      links.appendChild(btn);
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', attach);
    } else {
      attach();
    }
  }
})();
