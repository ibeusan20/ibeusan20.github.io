function isSiteAnalyticsHostAllowed(config) {
  return (
    Array.isArray(config.allowedHosts) &&
    config.allowedHosts.includes(window.location.hostname)
  );
}

function isDoNotTrackEnabled() {
  return [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack].some(
    (value) => value === "1" || value === "yes",
  );
}

function appendAnalyticsScript(id, src, configure) {
  const existing = document.getElementById(id);
  if (existing) return existing;

  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = true;
  if (configure) configure(script);
  document.head.appendChild(script);
  return script;
}

function removeAnalyticsScripts() {
  document.getElementById("goatcounter-script")?.remove();
}

function loadSiteAnalytics(config) {
  if (!isSiteAnalyticsHostAllowed(config) || isDoNotTrackEnabled())
    return false;

  appendAnalyticsScript(
    "goatcounter-script",
    "https://gc.zgo.at/count.js",
    (script) => {
      script.dataset.goatcounter = config.goatCounterEndpoint;
      script.dataset.goatcounterSettings = JSON.stringify({
        no_events: true,
        path: window.location.pathname,
      });
    },
  );

  return true;
}

function createSiteAnalytics(config) {
  let enabled = false;

  function setEnabled(nextEnabled) {
    const shouldEnable =
      Boolean(nextEnabled) &&
      isSiteAnalyticsHostAllowed(config) &&
      !isDoNotTrackEnabled();

    if (!shouldEnable) {
      enabled = false;
      removeAnalyticsScripts();
      return;
    }

    if (enabled) return;

    enabled = loadSiteAnalytics(config);
  }

  return { setEnabled };
}
