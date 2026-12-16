function createSitePrivacy({
  config,
  storage,
  translations,
  getLanguage,
  onConsentChange,
}) {
  const banner = document.getElementById("privacyBanner");
  const modalElement = document.getElementById("privacyModal");
  const openButton = document.getElementById("privacyOpenBtn");
  const detailsButton = document.getElementById("privacyDetailsBtn");
  const rejectButton = document.getElementById("privacyRejectBtn");
  const acceptButton = document.getElementById("privacyAcceptBtn");
  const modalRejectButton = document.getElementById("privacyModalRejectBtn");
  const modalAcceptButton = document.getElementById("privacyModalAcceptBtn");
  const closeButton = document.getElementById("privacyCloseBtn");
  const closeIcon = document.getElementById("privacyCloseIcon");
  const status = document.getElementById("privacyStatus");

  const textElements = {
    bannerTitle: document.getElementById("privacyBannerTitle"),
    bannerText: document.getElementById("privacyBannerText"),
    modalTitle: document.getElementById("privacyModalTitle"),
    summary: document.getElementById("privacySummary"),
    controllerTitle: document.getElementById("privacyControllerTitle"),
    controllerText: document.getElementById("privacyControllerText"),
    necessaryTitle: document.getElementById("privacyNecessaryTitle"),
    necessaryText: document.getElementById("privacyNecessaryText"),
    necessaryDeliveryText: document.getElementById(
      "privacyNecessaryDeliveryText",
    ),
    analyticsTitle: document.getElementById("privacyAnalyticsTitle"),
    analyticsText: document.getElementById("privacyAnalyticsText"),
    analyticsConsentText: document.getElementById(
      "privacyAnalyticsConsentText",
    ),
    goatCounterTitle: document.getElementById("privacyGoatCounterTitle"),
    goatCounterText: document.getElementById("privacyGoatCounterText"),
    contactTitle: document.getElementById("privacyContactTitle"),
    contactText: document.getElementById("privacyContactText"),
    contactBasisText: document.getElementById("privacyContactBasisText"),
    providersTitle: document.getElementById("privacyProvidersTitle"),
    providersText: document.getElementById("privacyProvidersText"),
    providersRetentionText: document.getElementById(
      "privacyProvidersRetentionText",
    ),
    rightsTitle: document.getElementById("privacyRightsTitle"),
    rightsText: document.getElementById("privacyRightsText"),
    rightsConsentText: document.getElementById("privacyRightsConsentText"),
    rightsAuthorityText: document.getElementById("privacyRightsAuthorityText"),
    rightsLink: document.getElementById("privacyRightsLink"),
  };

  let currentChoice = null;
  let initialized = false;
  let bannerObserver = null;

  function updateBannerSpace() {
    const spacing = Math.ceil(banner.getBoundingClientRect().height + 32);
    document.documentElement.style.setProperty(
      "--privacy-banner-space",
      `${spacing}px`,
    );
  }

  function setBannerVisible(visible) {
    banner.hidden = !visible;
    document.body.classList.toggle("privacy-banner-open", visible);

    if (visible) {
      updateBannerSpace();
      if (typeof ResizeObserver === "function") {
        bannerObserver ??= new ResizeObserver(updateBannerSpace);
        bannerObserver.observe(banner);
      }
      return;
    }

    bannerObserver?.disconnect();
    document.documentElement.style.removeProperty("--privacy-banner-space");
  }

  function readChoice() {
    const rawValue = storage.get(config.storageKey);
    if (!rawValue) return null;

    try {
      const saved = JSON.parse(rawValue);
      const maxAge = config.consentMaxAgeDays * 24 * 60 * 60 * 1000;
      const isCurrentVersion = saved.version === config.consentVersion;
      const isValidChoice =
        saved.choice === "granted" || saved.choice === "denied";
      const age = Date.now() - saved.savedAt;
      const isFresh =
        Number.isFinite(saved.savedAt) && age >= 0 && age < maxAge;

      // ---------------------------------------
      if (isCurrentVersion && isValidChoice && isFresh) return saved.choice;
      // a bit better --------------------------
      if (
        isValidChoice &&
        (saved.choice === "denied" || (isCurrentVersion && isFresh))
      ) {
        return saved.choice;
      }
      // ---------------------------------------
    } catch {
      // Invalid consent data is treated as no decision.
    }

    storage.remove(config.storageKey);
    return null;
  }

  function saveChoice(choice) {
    storage.set(
      config.storageKey,
      JSON.stringify({
        version: config.consentVersion,
        choice,
        savedAt: Date.now(),
      }),
    );
  }

  function renderLanguage() {
    const t = translations[getLanguage()].privacy;

    openButton.textContent = t.open;
    detailsButton.textContent = t.details;
    rejectButton.textContent = t.reject;
    acceptButton.textContent = t.accept;
    modalRejectButton.textContent = t.reject;
    modalAcceptButton.textContent = t.accept;
    closeButton.textContent = t.close;
    closeIcon.setAttribute("aria-label", t.close);

    Object.entries(textElements).forEach(([key, element]) => {
      element.textContent = t[key];
    });

    status.textContent =
      currentChoice === "granted"
        ? t.statusGranted
        : currentChoice === "denied"
          ? t.statusDenied
          : t.statusPending;
  }

  function openSettings() {
    bootstrap.Modal.getOrCreateInstance(modalElement).show();
  }

  function choose(choice) {
    const wasGranted = currentChoice === "granted";
    currentChoice = choice;
    saveChoice(choice);
    onConsentChange(choice === "granted");
    setBannerVisible(false);
    renderLanguage();
    bootstrap.Modal.getOrCreateInstance(modalElement).hide();

    if (wasGranted && choice === "denied" && readChoice() === "denied") {
      window.location.reload();
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    currentChoice = readChoice();

    ///////////////////////////////////////////////////
    if (currentChoice === null) {
      currentChoice = "granted";
      saveChoice("granted");
    }

    onConsentChange(currentChoice === "granted");
    banner.hidden = currentChoice !== null;
    renderLanguage();

    openButton.addEventListener("click", openSettings);
    detailsButton.addEventListener("click", openSettings);
    rejectButton.addEventListener("click", () => choose("denied"));
    acceptButton.addEventListener("click", () => choose("granted"));
    modalRejectButton.addEventListener("click", () => choose("denied"));
    modalAcceptButton.addEventListener("click", () => choose("granted"));

    if (window.location.hash === "#privacy") {
      openSettings();
    }
  }

  return { init, renderLanguage };
}
