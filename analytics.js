/* El Saadany booking app — lightweight counting.
   No cookies, no personal data, no third-party tracker: one anonymous event
   per app open / install / booking, posted to a counter running in the
   business's own Google account. Counting never blocks the booking flow. */
(function () {
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbwEPoU05B0vTia3Vc_eJcxFvcASuxLXQwoY0mzYeMiYOJPh4QA3g6GA26fKLc8Q4Rah/exec";

  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true;
    } catch (e) { return false; }
  }

  function send(event, extra) {
    try {
      var body = JSON.stringify({
        e: event,
        p: String(location.pathname || "/").slice(0, 120),
        m: isStandalone() ? "standalone" : "browser",
        l: String(document.documentElement.lang || "").slice(0, 8),
        s: String((extra && extra.s) || "").slice(0, 24),
        c: String((extra && extra.c) || "").slice(0, 24),
        n: String((extra && extra.n) || "").slice(0, 40)
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      } else {
        fetch(ENDPOINT, { method: "POST", mode: "no-cors", body: body, keepalive: true });
      }
    } catch (e) { /* counting must never break the app */ }
  }

  function lastBookingLabels() {
    try {
      var all = JSON.parse(localStorage.getItem("sd_bookings_v1") || "[]");
      var b = all && all[0];
      if (b) return { s: b.serviceLabel || "", c: b.carLabel || "" };
    } catch (e) {}
    return {};
  }

  /* 1. every app open */
  send("open");
  /* 2. opens that come from the home-screen app (the only install signal on iOS) */
  if (isStandalone()) send("standalone");
  /* 3. real install events (Chromium browsers only; iOS never fires this) */
  window.addEventListener("appinstalled", function () { send("install", { n: "appinstalled" }); });

  /* 4. a booking actually sent from the app: wrap the review screen's send() */
  function hook() {
    if (typeof window.send !== "function" || window.send.__counted) return false;
    var original = window.send;
    var wrapped = function () {
      var out = original.apply(this, arguments);
      var labels = lastBookingLabels();
      send("booking", { s: labels.s, c: labels.c });
      return out;
    };
    wrapped.__counted = true;
    window.send = wrapped;
    return true;
  }
  if (!hook()) {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (hook() || tries > 40) clearInterval(timer);
    }, 50);
  }
})();
