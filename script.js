const { socialLinks, technologyIconFiles, storageKeys, analytics: analyticsConfig, animation: animationConfig } = window.siteConfig;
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
  return (navigator.language || navigator.userLanguage || "hr").toLowerCase().startsWith("hr") ? "hr" : "en";
}

let currentLang = getInitialLanguage();
let currentTheme = getStoredPreference(storageKeys.theme) === "light" ? "light" : "dark";

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.classList.toggle("theme-light", theme === "light");
  document.body.classList.toggle("theme-light", theme === "light");
  document.documentElement.setAttribute("data-bs-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#edf3f9" : "#07111f");
}

applyTheme(currentTheme);

const eyebrowText = document.getElementById("eyebrowText");
const heroTitle = document.getElementById("heroTitle");
const heroIntro = document.getElementById("heroIntro");
const linksTitle = document.getElementById("linksTitle");
const futureTitle = document.getElementById("futureTitle");
const footerNote = document.getElementById("footerNote");
const cloudLinks = document.getElementById("cloudLinks");
const futureGrid = document.getElementById("futureGrid");
const langToggleBtn = document.getElementById("langToggleBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const animToggleBtn = document.getElementById("animToggleBtn");
const contactOpenBtn = document.getElementById("contactOpenBtn");
const themeToggleText = document.getElementById("themeToggleText");
const animToggleText = document.getElementById("animToggleText");
const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const contactCloseBtn = document.getElementById("contactCloseBtn");
const cancelContactBtn = document.getElementById("cancelContactBtn");
const sendMailBtn = document.getElementById("sendMailBtn");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");
const contactModalTitle = document.getElementById("contactModalTitle");
const labelName = document.getElementById("labelName");
const labelEmail = document.getElementById("labelEmail");
const labelMessage = document.getElementById("labelMessage");
const contactNote = document.getElementById("contactNote");
const contactName = document.getElementById("contactName");
const timeWidget = document.getElementById("timeWidget");
const localTime = document.getElementById("localTime");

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
  onConsentChange: analytics.setEnabled
});

function openContactModal() { bootstrap.Modal.getOrCreateInstance(contactModal).show(); }

function showToast(message, type = "") {
  toastMessage.textContent = message;
  toast.classList.toggle("toast-success", type === "success");
  toast.classList.toggle("toast-error", type === "error");
  bootstrap.Toast.getOrCreateInstance(toast, { delay: 2200 }).show();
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
    showToast(t.toastShareFailed);
  }
}

function renderLinks() {
  cloudLinks.innerHTML = "";
  socialLinks.forEach(link => {
    const element = document.createElement(link.action === "contact" ? "button" : "a");
    const label = currentLang === "hr" ? (link.labelHr || link.label) : (link.labelEn || link.label);
    element.className = "cloud-link btn rounded-pill d-inline-flex align-items-center gap-2";
    element.innerHTML = `<span class="icon-wrap"><img src="${getLinkIcon(link.icon)}" alt="" width="20" height="20"></span><span>${label}</span>`;
    if (link.action === "contact") {
      element.type = "button";
      element.addEventListener("click", () => {
        trackUmamiEvent("contact_modal_open", { source: "links" });
        openContactModal();
        showToast(translations[currentLang].toastContactOpened);
      });
    } else if (link.action === "share") {
      element.href = "#";
      element.addEventListener("click", event => {
        event.preventDefault();
        sharePage();
      });
    } else {
      element.href = link.url;
      element.target = link.url.startsWith("http") ? "_blank" : "_self";
      if (element.target === "_blank") element.rel = link.relMe ? "me noopener noreferrer" : "noopener noreferrer";
      element.addEventListener("click", () => {
        trackUmamiEvent("social_link_click", {
          destination: (link.label || label).toLowerCase()
        });
      });
    }
    cloudLinks.appendChild(element);
  });
}

function renderFutureCards() {
  futureGrid.innerHTML = "";
  translations[currentLang].futureCards.forEach(card => {
    const div = document.createElement("div");
    div.className = "col-12 col-md-6";
    const skillTags = card.skills
      .map(skill => `<span class="skill-pill">${skill}</span>`)
      .join("");
    const secondarySkillTags = (card.secondarySkills || [])
      .map(skill => `<span class="skill-pill skill-pill-secondary">${skill}</span>`)
      .join("");
    const technologyIcons = card.icons
      .map(icon => `<img src="${technologyIconFiles[icon]}" alt="" width="34" height="34" loading="lazy">`)
      .join("");

    div.innerHTML = `
      <article class="expertise-card h-100">
        <div class="expertise-card-heading">
          <span class="expertise-icons" aria-hidden="true">${technologyIcons}</span>
          <h3>${card.title}</h3>
        </div>
        <p>${card.text}</p>
        <div class="d-flex flex-wrap gap-2 mt-auto" aria-label="${translations[currentLang].ariaTechnologies}">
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
    heroTitle.innerHTML = finalHtml;
    document.documentElement.classList.remove("language-loading");
    return;
  }

  heroTitle.classList.add("is-typing");

  const plainText = stripHtml(finalHtml);
  const titleTemplate = document.createElement("div");
  titleTemplate.innerHTML = finalHtml;
  const highlightedText = titleTemplate.querySelector(".gradient-text")?.textContent || "";
  const highlightStart = highlightedText ? plainText.indexOf(highlightedText) : -1;
  const highlightEnd = highlightStart + highlightedText.length;
  let index = 0;
  let lastStepTime = performance.now();

  heroTitle.innerHTML = `<span id="typingText"></span><span class="typing-cursor">|</span>`;
  const typingText = document.getElementById("typingText");
  const beforeHighlight = document.createTextNode("");
  const highlightedTextNode = document.createElement("span");
  highlightedTextNode.className = "gradient-text";
  const afterHighlight = document.createTextNode("");
  typingText.replaceChildren(beforeHighlight, highlightedTextNode, afterHighlight);

  function step(timestamp) {
    const elapsed = timestamp - lastStepTime;
    if (elapsed < animationConfig.typingInterval) {
      titleTypingFrame = requestAnimationFrame(step);
      return;
    }

    const charactersToAdd = Math.max(1, Math.floor(elapsed / animationConfig.typingInterval));
    index = Math.min(index + charactersToAdd, plainText.length);
    lastStepTime += charactersToAdd * animationConfig.typingInterval;
    const visibleText = plainText.slice(0, index);

    if (highlightStart >= 0 && visibleText.length > highlightStart) {
      beforeHighlight.data = visibleText.slice(0, highlightStart);
      highlightedTextNode.textContent = visibleText.slice(highlightStart, highlightEnd);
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
  langToggleBtn.textContent = currentLang === "hr" ? "ENG" : "HR";
  themeToggleText.textContent = currentTheme === "dark" ? t.themeLight : t.themeDark;
  animToggleText.textContent = animationEnabled ? t.animOn : t.animOff;

  langToggleBtn.setAttribute("aria-label", t.ariaLangToggle);
  themeToggleBtn.setAttribute(
    "aria-label",
    currentTheme === "dark" ? t.ariaThemeToLight : t.ariaThemeToDark
  );
  animToggleBtn.setAttribute(
    "aria-label",
    animationEnabled ? t.ariaAnimToggleOn : t.ariaAnimToggleOff
  );
  contactOpenBtn.setAttribute("aria-label", t.ariaContactOpen);
  themeToggleBtn.setAttribute("aria-pressed", String(currentTheme === "light"));
  animToggleBtn.setAttribute("aria-pressed", String(animationEnabled));
  timeWidget.setAttribute("aria-label", t.ariaLocalTime);
}

function renderLanguage(animateTitle = false) {
  const t = translations[currentLang];

  eyebrowText.textContent = getGreetingText();

  if (animateTitle) {
    typeHeroTitle(t.title);
  } else {
    heroTitle.classList.remove("is-typing");
    heroTitle.innerHTML = t.title;
  }

  heroIntro.textContent = t.intro;
  linksTitle.textContent = t.linksTitle;
  futureTitle.textContent = t.futureTitle;
  footerNote.textContent = t.footerNote;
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
  document.documentElement.lang = currentLang;
  document.title = t.pageTitle;
  updateLocalTime();
}

langToggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "hr" ? "en" : "hr";
  savePreference(storageKeys.language, currentLang);
  renderLanguage(true);

  const t = translations[currentLang];
  showToast(currentLang === "hr" ? t.toastLanguageHr : t.toastLanguageEn);
});

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  savePreference(storageKeys.theme, nextTheme);
  renderControls();

  const t = translations[currentLang];
  showToast(nextTheme === "light" ? t.toastThemeLight : t.toastThemeDark);
});

animToggleBtn.addEventListener("click", () => {
  animationEnabled = !animationEnabled;
  savePreference(storageKeys.animation, String(animationEnabled));
  document.body.classList.toggle("anim-off", !animationEnabled);
  animationController.setEnabled(animationEnabled);
  renderControls();

  const t = translations[currentLang];
  showToast(animationEnabled ? t.toastAnimationOn : t.toastAnimationOff);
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

  sendMailBtn.disabled = true;
  sendMailBtn.textContent = translations[currentLang].sending;

  try {
    const response = await fetch(contactForm.action, {
      method: contactForm.method,
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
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
    sendMailBtn.disabled = false;
    sendMailBtn.textContent = translations[currentLang].send;
  }
});

const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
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
      hour12: false
    });
  }

  localTime.textContent = timeFormatter.format(now);
  localTime.dateTime = now.toISOString();
}

updateLocalTime();
setInterval(updateLocalTime, 1000);

let scrollTrackingFrame = null;
window.addEventListener("scroll", () => {
  if (scrollTrackingFrame !== null) return;
  scrollTrackingFrame = requestAnimationFrame(() => {
    scrollTrackingFrame = null;
    trackScrollDepth();
  });
}, { passive: true });
window.addEventListener("pagehide", trackPageDuration);

const animationController = createBackgroundAnimation(
  document.getElementById("bgCanvas"),
  animationConfig
);
const isMobile = animationController.isMobile;

function getInitialAnimationState() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  return getStoredPreference(storageKeys.animation) === "true";
}

function getInitialAnimationState() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
/////////////////////////////////////////////////////////////////////////////////// animacija
  const savedState = getStoredPreference(storageKeys.animation);
  return savedState === null ? true : savedState === "true";
}

let animationEnabled = getInitialAnimationState();

function startAnimation() {
  animationController.start();
}

function stopAnimation() {
  animationController.stop();
}

document.body.classList.toggle("anim-off", !animationEnabled);
animationController.setEnabled(animationEnabled);

renderLanguage(true);
privacy.init();
trackScrollDepth();
document.documentElement.classList.remove("language-loading");
startAnimation();
