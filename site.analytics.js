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
  document.getElementById("umami-script")?.remove();
}

function loadSiteAnalytics(config, onUmamiReady) {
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

  const umamiScript = appendAnalyticsScript(
    "umami-script",
    "https://cloud.umami.is/script.js",
    (script) => {
      script.dataset.websiteId = config.umamiWebsiteId;
      script.dataset.domains = config.allowedHosts.join(",");
      script.dataset.excludeSearch = "true";
      script.dataset.excludeHash = "true";
      script.dataset.doNotTrack = "true";
    },
  );
  if (typeof window.umami?.track === "function") {
    onUmamiReady();
  } else {
    umamiScript.addEventListener("load", onUmamiReady, { once: true });
  }

  return true;
}

function createSiteAnalytics(config) {
  const scrollDepthTracked = new Set();
  const pendingEvents = [];
  let enabled = false;
  let pageStartTime = Date.now();

  function flushPendingEvents() {
    if (!enabled || typeof window.umami?.track !== "function") return;

    while (pendingEvents.length > 0) {
      const event = pendingEvents.shift();
      try {
        window.umami.track(event.name, event.data);
      } catch (error) {
        console.warn("Umami tracking failed:", error);
      }
    }
  }

  function track(eventName, eventData = {}) {
    if (!enabled) return;

    if (typeof window.umami?.track === "function") {
      try {
        window.umami.track(eventName, eventData);
      } catch (error) {
        console.warn("Umami tracking failed:", error);
      }
      return;
    }

    if (pendingEvents.length < 50) {
      pendingEvents.push({ name: eventName, data: eventData });
    }
  }

  function trackScrollDepth() {
    if (!enabled) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const depth =
      maxScroll <= 0
        ? 0
        : Math.min(100, Math.round((scrollTop / maxScroll) * 100));

    [25, 50, 75, 100].forEach((threshold) => {
      if (depth >= threshold && !scrollDepthTracked.has(threshold)) {
        scrollDepthTracked.add(threshold);
        track("scroll_depth", { percentage: threshold });
      }
    });
  }

  function trackPageDuration() {
    if (!enabled) return;

    track("page_duration", {
      seconds: Math.max(0, Math.round((Date.now() - pageStartTime) / 1000)),
    });
  }

  function setEnabled(nextEnabled) {
    const shouldEnable =
      Boolean(nextEnabled) &&
      isSiteAnalyticsHostAllowed(config) &&
      !isDoNotTrackEnabled();

    if (!shouldEnable) {
      enabled = false;
      pendingEvents.length = 0;
      scrollDepthTracked.clear();
      removeAnalyticsScripts();
      return;
    }

    if (enabled) return;

    enabled = true;
    pageStartTime = Date.now();
    scrollDepthTracked.clear();
    if (!loadSiteAnalytics(config, flushPendingEvents)) {
      enabled = false;
    }
  }

  return { track, trackScrollDepth, trackPageDuration, setEnabled };
}
