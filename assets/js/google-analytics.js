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
      + 'background:#111;color:#eee;font:14px/1.5 system-ui,-apple-system,sans-serif;padding:16px 0;'
      + 'box-shadow:0 -2px 12px rgba(0,0,0,.35)}'
      + '#vx-consent .vx-inner{max-width:1160px;margin:0 auto;padding:0 28px;width:100%;box-sizing:border-box;'
      + 'display:flex;flex-wrap:wrap;gap:12px;align-items:center}'
      + '@media(max-width:640px){#vx-consent .vx-inner{padding:0 18px}}'
      + '#vx-consent p{margin:0;flex:1 1 320px}'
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
    var privacyLabel = isEs ? 'política de privacidad' : 'privacy policy';
    var pre = isEs
      ? 'Usamos cookies para mejorar tu experiencia de navegación y analizar el tráfico de nuestro sitio web. Al hacer clic en Aceptar, aceptas el uso de las cookies según los términos descritos en nuestra '
      : 'We use cookies to enhance your browsing experience and analyze our website traffic. By clicking "Accept", you consent to our use of cookies in accordance with the terms described in our ';
    var post = isEs
      ? ' Si no deseas aceptarlas, puedes hacer opt out haciendo clic en el botón Rechazar.'
      : ' If you do not wish to accept, you can opt out by clicking "Opt out".';

    var banner = document.createElement('div');
    banner.id = 'vx-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', isEs ? 'Preferencias de cookies' : 'Cookie preferences');

    var p = document.createElement('p');
    p.textContent = pre;
    var a = document.createElement('a');
    a.href = privacyHref;
    a.textContent = privacyLabel;
    p.appendChild(a);
    p.appendChild(document.createTextNode('.' + post));

    var accept = document.createElement('button');
    accept.className = 'vx-btn vx-accept';
    accept.textContent = isEs ? 'Aceptar' : 'Accept';
    accept.addEventListener('click', function () { setConsent('granted'); });

    var decline = document.createElement('button');
    decline.className = 'vx-btn vx-decline';
    decline.textContent = isEs ? 'Rechazar' : 'Opt out';
    decline.addEventListener('click', function () { setConsent('denied'); });

    var inner = document.createElement('div');
    inner.className = 'vx-inner';
    inner.appendChild(p);
    inner.appendChild(accept);
    inner.appendChild(decline);
    banner.appendChild(inner);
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
