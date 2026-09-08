function createSiteAnalytics(getLanguage, getTheme) {
  const scrollDepthTracked = new Set();
  const pageStartTime = Date.now();

  function track(eventName, eventData = {}) {
    const umami = window.umami;
    if (umami && typeof umami.track === "function") {
      try {
        umami.track(eventName, eventData);
      } catch (error) {
        console.warn("Umami tracking failed:", error);
      }
    }
  }

  function trackScrollDepth() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const depth = maxScroll <= 0 ? 0 : Math.min(100, Math.round((scrollTop / maxScroll) * 100));

    [25, 50, 75, 100].forEach(threshold => {
      if (depth >= threshold && !scrollDepthTracked.has(threshold)) {
        scrollDepthTracked.add(threshold);
        track("scroll_depth", { percentage: threshold, language: getLanguage() });
      }
    });
  }

  function trackPageDuration() {
    track("page_duration", {
      seconds: Math.max(0, Math.round((Date.now() - pageStartTime) / 1000)),
      language: getLanguage(),
      theme: getTheme()
    });
  }

  return { track, trackScrollDepth, trackPageDuration };
}