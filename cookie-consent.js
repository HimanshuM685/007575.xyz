/* cookie-consent.js — cookie consent banner and AdSense NPA signal
   Loaded on every page BEFORE the AdSense <script async> tag.
   
   Behaviour:
   - If consent = 'denied' (from a prior session): sets requestNonPersonalizedAds
     on window.adsbygoogle before AdSense initialises.
   - If consent is not yet recorded: injects the banner.
   - Accept: stores 'granted', hides banner. AdSense runs normally.
   - Reject:  stores 'denied',  hides banner, sets NPA flag immediately.
   
   Testing helper:
   - window.__resetCookieConsent() — clears the flag and reloads the page.
*/
(function () {
  "use strict";

  var CONSENT_KEY = "cookie_consent";

  /* ---- NPA pre-signal (runs before AdSense loads) ---- */
  var stored = localStorage.getItem(CONSENT_KEY);
  if (stored === "denied") {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.requestNonPersonalizedAds = 1;
  }

  /* ---- testing helper ---- */
  window.__resetCookieConsent = function () {
    localStorage.removeItem(CONSENT_KEY);
    location.reload();
  };

  /* ---- if already decided, nothing left to do ---- */
  if (stored !== null) return;

  /* ---- inject banner after DOM is ready ---- */
  function injectBanner() {
    var banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.id = "cookieBanner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.setAttribute("aria-live", "polite");

    banner.innerHTML =
      '<p>We use cookies to serve ads and improve your experience. ' +
      '<a href="/cookies.html">Cookie policy</a> &middot; ' +
      '<a href="/privacy.html">Privacy policy</a></p>' +
      '<div class="cb-actions">' +
      '<button class="cookie-reject" id="cookieReject" type="button">Reject</button>' +
      '<button class="cookie-accept" id="cookieAccept" type="button">Accept</button>' +
      "</div>";

    document.body.appendChild(banner);

    document.getElementById("cookieAccept").addEventListener("click", function () {
      localStorage.setItem(CONSENT_KEY, "granted");
      banner.classList.add("cookie-banner--hidden");
    });

    document.getElementById("cookieReject").addEventListener("click", function () {
      localStorage.setItem(CONSENT_KEY, "denied");
      /* Signal NPA for any ad slots that haven't rendered yet */
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.requestNonPersonalizedAds = 1;
      banner.classList.add("cookie-banner--hidden");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectBanner);
  } else {
    injectBanner();
  }
})();
