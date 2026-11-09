const {
  siteVersion,
  socialLinks,
  technologyIconFiles,
  storageKeys,
  analytics: analyticsConfig,
  typingInterval,
} = window.siteConfig;
const { translations } = window.siteContent;

/*
  ============================================================
  2) OSNOVNO STANJE
  ============================================================
*/
/* Runtime state starts here. Content lives in site.content.js. */
const storage = createSiteStorage();
const getStoredPreference = storage.get;
const savePreference = storage.set;

function getInitialLanguage() {
  const savedLang = getStoredPreference(storageKeys.language);
  if (savedLang === "hr" || savedLang === "en") return savedLang;
  return (navigator.language || navigator.userLanguage || "hr")
    .toLowerCase()
    .startsWith("hr")
    ? "hr"
    : "en";
}

let currentLang = getInitialLanguage();
const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: light)");
const savedTheme = getStoredPreference(storageKeys.theme);
let themePreference =
  savedTheme === "light" || savedTheme === "dark" ? savedTheme : "auto";
let currentTheme =
  themePreference === "auto"
    ? colorSchemeQuery.matches
      ? "light"
      : "dark"
    : themePreference;
const savedContrast = getStoredPreference(storageKeys.contrast);
let currentContrast =
  savedContrast === "high" ||
  (savedContrast !== "normal" &&
    window.matchMedia("(prefers-contrast: more)").matches)
    ? "high"
    : "normal";

function applyTheme(preference) {
  themePreference = preference;
  currentTheme =
    preference === "auto"
      ? colorSchemeQuery.matches
        ? "light"
        : "dark"
      : preference;
  document.documentElement.classList.toggle(
    "theme-light",
    currentTheme === "light",
  );
  document.body.classList.toggle("theme-light", currentTheme === "light");
  document.documentElement.setAttribute("data-bs-theme", currentTheme);
  updateBrowserThemeColor();
}

function applyContrast(contrast) {
  currentContrast = contrast;
  document.documentElement.classList.toggle(
    "contrast-high",
    contrast === "high",
  );
  document.body.classList.toggle("contrast-high", contrast === "high");
  updateBrowserThemeColor();
}

function updateBrowserThemeColor() {
  const color =
    currentContrast === "high"
      ? currentTheme === "light"
        ? "#ffffff"
        : "#000000"
      : currentTheme === "light"
        ? "#edf3f9"
        : "#07111f";
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", color);
}

function getNextThemePreference() {
  if (themePreference === "auto")
    return currentTheme === "light" ? "dark" : "light";
  return themePreference === "light" ? "dark" : "auto";
}

applyTheme(themePreference);
applyContrast(currentContrast);

const eyebrowText = document.getElementById("eyebrowText");
const heroTitle = document.getElementById("heroTitle");
const heroIntro = document.getElementById("heroIntro");
const linksTitle = document.getElementById("linksTitle");
const futureTitle = document.getElementById("futureTitle");
const footerNote = document.getElementById("footerNote");
const bballFooterLink = document.getElementById("bballFooterLink");
const musicnotesFooterLink = document.getElementById("musicnotesFooterLink");
const skipLink = document.getElementById("skipLink");
const cloudLinks = document.getElementById("cloudLinks");
const futureGrid = document.getElementById("futureGrid");
const langToggleBtn = document.getElementById("langToggleBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const contrastToggleBtn = document.getElementById("contrastToggleBtn");
const contactOpenBtn = document.getElementById("contactOpenBtn");
const themeToggleText = document.getElementById("themeToggleText");
const contrastToggleText = document.getElementById("contrastToggleText");
const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const contactCloseBtn = document.getElementById("contactCloseBtn");
const cancelContactBtn = document.getElementById("cancelContactBtn");
const sendMailBtn = document.getElementById("sendMailBtn");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");
const toastCloseBtn = document.getElementById("toastCloseBtn");
const contactModalTitle = document.getElementById("contactModalTitle");
const labelName = document.getElementById("labelName");
const labelEmail = document.getElementById("labelEmail");
const labelMessage = document.getElementById("labelMessage");
const contactNote = document.getElementById("contactNote");
const contactName = document.getElementById("contactName");
const timeWidget = document.getElementById("timeWidget");
const localTime = document.getElementById("localTime");
const scrollProgress = document.getElementById("scrollProgress");

let titleTypingFrame;
const analytics = createSiteAnalytics(analyticsConfig);
const trackUmamiEvent = analytics.track;
const trackScrollDepth = analytics.trackScrollDepth;
const trackPageDuration = analytics.trackPageDuration;
const privacy = createSitePrivacy({
  config: { ...analyticsConfig, storageKey: storageKeys.analyticsConsent },
  storage,
  translations,
  getLanguage: () => currentLang,
  onConsentChange: analytics.setEnabled,
});

function openContactModal() {
  bootstrap.Modal.getOrCreateInstance(contactModal).show();
}

function showToast(message, type = "") {
  const isError = type === "error";
  toast.setAttribute("role", isError ? "alert" : "status");
  toast.setAttribute("aria-live", isError ? "assertive" : "polite");
  toast.classList.toggle("toast-success", type === "success");
  toast.classList.toggle("toast-error", isError);
  toastMessage.textContent = message;
  bootstrap.Toast.getOrCreateInstance(toast, { delay: 7000 }).show();
}

async function sharePage() {
  const pageUrl = window.location.href;
  const pageTitle = document.title;
  const t = translations[currentLang];

  try {
    if (navigator.share) {
      await navigator.share({ title: pageTitle, url: pageUrl });
      trackUmamiEvent("share_page", { method: "native_share" });
      showToast(t.toastShareOpened);
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(pageUrl);
      trackUmamiEvent("share_page", { method: "clipboard" });
      showToast(t.toastLinkCopied);
      return;
    }

    const tempInput = document.createElement("input");
    tempInput.value = pageUrl;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    trackUmamiEvent("share_page", { method: "fallback_copy" });
    showToast(t.toastLinkCopied);
  } catch {
    showToast(t.toastShareFailed, "error");
  }
}

function renderLinks() {
  cloudLinks.innerHTML = "";
  socialLinks.forEach((link) => {
    const element = document.createElement(link.action ? "button" : "a");
    const label =
      currentLang === "hr"
        ? link.labelHr || link.label
        : link.labelEn || link.label;
    element.className =
      "cloud-link btn rounded-pill d-inline-flex align-items-center gap-2";
    element.innerHTML = `<span class="icon-wrap"><img src="${getLinkIcon(link.icon)}" alt="" width="20" height="20"></span><span>${label}</span>`;
    if (link.action === "contact") {
      element.type = "button";
      element.setAttribute("aria-controls", "contactModal");
      element.setAttribute("aria-haspopup", "dialog");
      element.addEventListener("click", () => {
        trackUmamiEvent("contact_modal_open", { source: "links" });
        openContactModal();
        showToast(translations[currentLang].toastContactOpened);
      });
    } else if (link.action === "share") {
      element.type = "button";
      element.addEventListener("click", sharePage);
    } else {
      element.href = link.url;
      element.target = link.url.startsWith("http") ? "_blank" : "_self";
      if (element.target === "_blank")
        element.rel = link.relMe
          ? "me noopener noreferrer"
          : "noopener noreferrer";
      if (element.target === "_blank") {
        const newTabText = document.createElement("span");
        newTabText.className = "visually-hidden";
        newTabText.textContent = ` (${translations[currentLang].opensNewTab})`;
        element.appendChild(newTabText);
      }
      element.addEventListener("click", () => {
        trackUmamiEvent("social_link_click", {
          destination: (link.label || label).toLowerCase(),
        });
      });
    }
    cloudLinks.appendChild(element);
  });
}

function renderFutureCards() {
  futureGrid.innerHTML = "";
  translations[currentLang].futureCards.forEach((card, index) => {
    const div = document.createElement("div");
    div.className = "col-12 col-md-6";
    const titleId = `expertiseTitle${index}`;
    const skillTags = card.skills
      .map((skill) => `<span class="skill-pill">${skill}</span>`)
      .join("");
    const secondarySkillTags = (card.secondarySkills || [])
      .map(
        (skill) =>
          `<span class="skill-pill skill-pill-secondary">${skill}</span>`,
      )
      .join("");
    const technologyIcons = card.icons
      .map(
        (icon) =>
          `<img src="${technologyIconFiles[icon]}" alt="" width="34" height="34" loading="lazy">`,
      )
      .join("");

    div.innerHTML = `
      <article class="expertise-card h-100" aria-labelledby="${titleId}">
        <div class="expertise-card-heading">
          <span class="expertise-icons" aria-hidden="true">${technologyIcons}</span>
          <h3 id="${titleId}">${card.title}</h3>
        </div>
        <p>${card.text}</p>
        <div class="d-flex flex-wrap gap-2 mt-auto" role="group" aria-label="${translations[currentLang].ariaTechnologies}">
          ${skillTags}${secondarySkillTags}
        </div>
      </article>
    `;
    futureGrid.appendChild(div);
  });
}

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
}

function typeHeroTitle(finalHtml) {
  cancelAnimationFrame(titleTypingFrame);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroTitle.classList.remove("is-typing");
    heroTitle.removeAttribute("aria-label");
    heroTitle.innerHTML = finalHtml;
    document.documentElement.classList.remove("language-loading");
    return;
  }

  heroTitle.classList.add("is-typing");

  const plainText = stripHtml(finalHtml);
  heroTitle.setAttribute("aria-label", plainText);
  const titleTemplate = document.createElement("div");
  titleTemplate.innerHTML = finalHtml;
  const highlightedText =
    titleTemplate.querySelector(".gradient-text")?.textContent || "";
  const highlightStart = highlightedText
    ? plainText.indexOf(highlightedText)
    : -1;
  const highlightEnd = highlightStart + highlightedText.length;
  let index = 0;
  let lastStepTime = performance.now();

  heroTitle.innerHTML = `<span id="typingText" aria-hidden="true"></span><span class="typing-cursor" aria-hidden="true">|</span>`;
  const typingText = document.getElementById("typingText");
  const beforeHighlight = document.createTextNode("");
  const highlightedTextNode = document.createElement("span");
  highlightedTextNode.className = "gradient-text";
  const afterHighlight = document.createTextNode("");
  typingText.replaceChildren(
    beforeHighlight,
    highlightedTextNode,
    afterHighlight,
  );

  function step(timestamp) {
    const elapsed = timestamp - lastStepTime;
    if (elapsed < typingInterval) {
      titleTypingFrame = requestAnimationFrame(step);
      return;
    }

    const charactersToAdd = Math.max(1, Math.floor(elapsed / typingInterval));
    index = Math.min(index + charactersToAdd, plainText.length);
    lastStepTime += charactersToAdd * typingInterval;
    const visibleText = plainText.slice(0, index);

    if (highlightStart >= 0 && visibleText.length > highlightStart) {
      beforeHighlight.data = visibleText.slice(0, highlightStart);
      highlightedTextNode.textContent = visibleText.slice(
        highlightStart,
        highlightEnd,
      );
      afterHighlight.data = visibleText.slice(highlightEnd);
    } else {
      beforeHighlight.data = visibleText;
      highlightedTextNode.textContent = "";
      afterHighlight.data = "";
    }

    if (index < plainText.length) {
      titleTypingFrame = requestAnimationFrame(step);
    } else {
      heroTitle.innerHTML = finalHtml;
      heroTitle.removeAttribute("aria-label");
      document.documentElement.classList.remove("language-loading");
    }
  }

  titleTypingFrame = requestAnimationFrame(step);
}

function getGreetingText() {
  const hour = new Date().getHours();
  const t = translations[currentLang];

  if (hour < 12) return t.greetingMorning;
  if (hour < 18) return t.greetingAfternoon;
  return t.greetingEvening;
}

function renderControls() {
  const t = translations[currentLang];

  contactOpenBtn.textContent = t.contactButton;
  skipLink.textContent = t.skipLink;
  toastCloseBtn.setAttribute("aria-label", t.ariaToastClose);
  langToggleBtn.textContent = currentLang === "hr" ? "ENG" : "HR";
  const nextTheme = getNextThemePreference();
  themeToggleText.textContent =
    nextTheme === "light"
      ? t.themeLight
      : nextTheme === "dark"
        ? t.themeDark
        : t.themeAuto;
  contrastToggleText.textContent =
    currentContrast === "high" ? t.contrastNormal : t.contrastHigh;

  langToggleBtn.setAttribute("aria-label", t.ariaLangToggle);
  themeToggleBtn.setAttribute(
    "aria-label",
    nextTheme === "light"
      ? t.ariaThemeToLight
      : nextTheme === "dark"
        ? t.ariaThemeToDark
        : t.ariaThemeToAuto,
  );
  contrastToggleBtn.setAttribute(
    "aria-label",
    currentContrast === "high" ? t.ariaContrastToNormal : t.ariaContrastToHigh,
  );
  contactOpenBtn.setAttribute("aria-label", t.ariaContactOpen);
  contrastToggleBtn.setAttribute(
    "aria-pressed",
    String(currentContrast === "high"),
  );
  timeWidget.setAttribute("aria-label", t.ariaLocalTime);
}

function renderLanguage(animateTitle = false) {
  const t = translations[currentLang];
  document.documentElement.lang = currentLang;

  eyebrowText.textContent = getGreetingText();

  if (animateTitle) {
    typeHeroTitle(t.title);
  } else {
    heroTitle.classList.remove("is-typing");
    heroTitle.removeAttribute("aria-label");
    heroTitle.innerHTML = t.title;
  }

  heroIntro.textContent = t.intro;
  linksTitle.textContent = t.linksTitle;
  futureTitle.textContent = t.futureTitle;
  footerNote.textContent = t.footerNote;
  bballFooterLink.textContent = "🏀 " + t.bballLink;
  musicnotesFooterLink.textContent = "🎵 " + t.musicnotesLink;
  privacy.renderLanguage();
  contactCloseBtn.setAttribute("aria-label", t.ariaContactClose);

  contactModalTitle.textContent = t.contactTitle;
  labelName.textContent = t.labelName;
  labelEmail.textContent = t.labelEmail;
  labelMessage.textContent = t.labelMessage;
  contactNote.textContent = t.contactNote;
  cancelContactBtn.textContent = t.cancel;
  sendMailBtn.textContent = t.send;

  renderLinks();
  renderFutureCards();
  renderControls();
  document.title = t.pageTitle;
  updateLocalTime();
  requestAnimationFrame(updateScrollProgress);
}

langToggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "hr" ? "en" : "hr";
  savePreference(storageKeys.language, currentLang);
  renderLanguage(true);

  const t = translations[currentLang];
  showToast(currentLang === "hr" ? t.toastLanguageHr : t.toastLanguageEn);
});

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = getNextThemePreference();
  applyTheme(nextTheme);
  savePreference(storageKeys.theme, nextTheme);
  renderControls();

  const t = translations[currentLang];
  showToast(
    nextTheme === "light"
      ? t.toastThemeLight
      : nextTheme === "dark"
        ? t.toastThemeDark
        : t.toastThemeAuto,
  );
});

colorSchemeQuery.addEventListener("change", () => {
  if (themePreference !== "auto") return;
  applyTheme("auto");
  renderControls();
});

contrastToggleBtn.addEventListener("click", () => {
  const nextContrast = currentContrast === "high" ? "normal" : "high";
  applyContrast(nextContrast);
  savePreference(storageKeys.contrast, nextContrast);
  renderControls();

  const t = translations[currentLang];
  showToast(
    nextContrast === "high" ? t.toastContrastHigh : t.toastContrastNormal,
  );
});

contactOpenBtn.addEventListener("click", () => {
  trackUmamiEvent("contact_modal_open", { source: "main_button" });
  openContactModal();
  showToast(translations[currentLang].toastContactOpened);
});

contactModal.addEventListener("shown.bs.modal", () => {
  contactName.focus();
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  contactForm.setAttribute("aria-busy", "true");
  sendMailBtn.disabled = true;
  sendMailBtn.textContent = translations[currentLang].sending;

  try {
    const response = await fetch(contactForm.action, {
      method: contactForm.method,
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      trackUmamiEvent("contact_form_submit", { status: "error" });
      showToast(translations[currentLang].sendError, "error");
      return;
    }

    trackUmamiEvent("contact_form_submit", { status: "success" });
    contactForm.reset();
    bootstrap.Modal.getOrCreateInstance(contactModal).hide();
    showToast(translations[currentLang].sendSuccess, "success");
  } catch {
    trackUmamiEvent("contact_form_submit", { status: "network_error" });
    showToast(translations[currentLang].sendNetworkError, "error");
  } finally {
    contactForm.removeAttribute("aria-busy");
    sendMailBtn.disabled = false;
    sendMailBtn.textContent = translations[currentLang].send;
  }
});

const yearElement = document.getElementById("current-year");
const versionElement = document.getElementById("site-version");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (versionElement) {
  versionElement.textContent = siteVersion;
}

let timeFormatter;
let timeFormatterLocale;

function updateLocalTime() {
  const now = new Date();
  const locale = currentLang === "hr" ? "hr-HR" : "en-GB";
  if (locale !== timeFormatterLocale) {
    timeFormatterLocale = locale;
    timeFormatter = new Intl.DateTimeFormat(locale, {
      timeZone: "Europe/Zagreb",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  }

  localTime.textContent = timeFormatter.format(now);
  localTime.dateTime = now.toISOString();
}

updateLocalTime();
setInterval(updateLocalTime, 1000);

let scrollTrackingFrame = null;

function updateScrollProgress() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress =
    scrollableHeight > 0
      ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
      : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
}

window.addEventListener(
  "scroll",
  () => {
    if (scrollTrackingFrame !== null) return;
    scrollTrackingFrame = requestAnimationFrame(() => {
      scrollTrackingFrame = null;
      updateScrollProgress();
      trackScrollDepth();
    });
  },
  { passive: true },
);
window.addEventListener("resize", updateScrollProgress, { passive: true });
window.addEventListener("pagehide", trackPageDuration);

renderLanguage(true);
privacy.init();
updateScrollProgress();
trackScrollDepth();
document.documentElement.classList.remove("language-loading");
