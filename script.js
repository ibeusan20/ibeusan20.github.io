const { socialLinks, technologyIconFiles, storageKeys, animation: animationConfig } = window.siteConfig;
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

let titleTypingTimeout;
const analytics = createSiteAnalytics(() => currentLang, () => currentTheme);
const trackUmamiEvent = analytics.track;
const trackScrollDepth = analytics.trackScrollDepth;
const trackPageDuration = analytics.trackPageDuration;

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
      trackUmamiEvent("share_page", { method: "native_share", language: currentLang });
      showToast(t.toastShareOpened);
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(pageUrl);
      trackUmamiEvent("share_page", { method: "clipboard", language: currentLang });
      showToast(t.toastLinkCopied);
      return;
    }

    const tempInput = document.createElement("input");
    tempInput.value = pageUrl;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    trackUmamiEvent("share_page", { method: "fallback_copy", language: currentLang });
    showToast(t.toastLinkCopied);
  } catch (error) {
    trackUmamiEvent("share_page_failed", { language: currentLang, error: String(error?.name || "unknown") });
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
      element.dataset.umamiEvent = "contact_modal_open";
      element.dataset.umamiEventValue = "header_action";
      element.addEventListener("click", () => {
        trackUmamiEvent("contact_modal_open", { source: "header_action", language: currentLang });
        openContactModal();
        showToast(translations[currentLang].toastContactOpened);
      });
    } else if (link.action === "share") {
      element.href = "#";
      element.dataset.umamiEvent = "share_action_click";
      element.dataset.umamiEventValue = "header_action";
      element.addEventListener("click", event => {
        event.preventDefault();
        trackUmamiEvent("share_action_click", { language: currentLang });
        sharePage();
      });
    } else {
      element.href = link.url;
      element.target = link.url.startsWith("http") ? "_blank" : "_self";
      element.dataset.umamiEvent = "social_link_click";
      element.dataset.umamiEventValue = link.label || label;
      if (element.target === "_blank") element.rel = link.relMe ? "me noopener noreferrer" : "noopener noreferrer";
      element.addEventListener("click", () => {
        trackUmamiEvent("social_link_click", {
          label: link.label || label,
          url: link.url,
          language: currentLang,
          target: "_blank"
        });
        if (element.target === "_blank") {
          trackUmamiEvent("outbound_click", {
            url: element.href,
            language: currentLang,
            device: isMobile ? "mobile" : "desktop"
          });
        }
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
  clearTimeout(titleTypingTimeout);
  heroTitle.classList.add("is-typing");

  const plainText = stripHtml(finalHtml);
  const titleTemplate = document.createElement("div");
  titleTemplate.innerHTML = finalHtml;
  const highlightedText = titleTemplate.querySelector(".gradient-text")?.textContent || "";
  const highlightStart = highlightedText ? plainText.indexOf(highlightedText) : -1;
  const highlightEnd = highlightStart + highlightedText.length;
  let index = 0;

  heroTitle.innerHTML = `<span id="typingText"></span><span class="typing-cursor">|</span>`;
  const typingText = document.getElementById("typingText");
  const beforeHighlight = document.createTextNode("");
  const highlightedTextNode = document.createElement("span");
  highlightedTextNode.className = "gradient-text";
  const afterHighlight = document.createTextNode("");
  typingText.replaceChildren(beforeHighlight, highlightedTextNode, afterHighlight);

  function step() {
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

    index++;

    if (index <= plainText.length) {
      titleTypingTimeout = setTimeout(step, animationConfig.typingInterval);
    } else {
      heroTitle.innerHTML = finalHtml;
      document.documentElement.classList.remove("language-loading");
    }
  }

  step();
}

function getGreetingText() {
  const hour = new Date().getHours();
  const t = translations[currentLang];

  if (hour < 12) return t.greetingMorning;
  if (hour < 18) return t.greetingAfternoon;
  return t.greetingEvening;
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
  contactCloseBtn.setAttribute("aria-label", t.ariaContactClose);
  themeToggleBtn.setAttribute("aria-pressed", String(currentTheme === "light"));
  animToggleBtn.setAttribute("aria-pressed", String(animationEnabled));
  timeWidget.setAttribute("aria-label", t.ariaLocalTime);

  contactModalTitle.textContent = t.contactTitle;
  labelName.textContent = t.labelName;
  labelEmail.textContent = t.labelEmail;
  labelMessage.textContent = t.labelMessage;
  contactNote.textContent = t.contactNote;
  cancelContactBtn.textContent = t.cancel;
  sendMailBtn.textContent = t.send;

  renderLinks();
  renderFutureCards();
  document.documentElement.lang = currentLang;
  document.title = t.pageTitle;
}

langToggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "hr" ? "en" : "hr";
  savePreference(storageKeys.language, currentLang);
  renderLanguage(true);
  trackUmamiEvent("language_toggle", { language: currentLang });

  const t = translations[currentLang];
  showToast(currentLang === "hr" ? t.toastLanguageHr : t.toastLanguageEn);
});

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  savePreference(storageKeys.theme, nextTheme);
  renderLanguage(false);
  trackUmamiEvent("theme_toggle", { theme: nextTheme, language: currentLang });

  const t = translations[currentLang];
  showToast(nextTheme === "light" ? t.toastThemeLight : t.toastThemeDark);
});

animToggleBtn.addEventListener("click", () => {
  animationEnabled = !animationEnabled;
  savePreference(storageKeys.animation, String(animationEnabled));
  document.body.classList.toggle("anim-off", !animationEnabled);
  animationController.setEnabled(animationEnabled);
  renderLanguage(false);
  trackUmamiEvent("animation_toggle", { enabled: animationEnabled, language: currentLang });

  const t = translations[currentLang];
  showToast(animationEnabled ? t.toastAnimationOn : t.toastAnimationOff);
});

contactOpenBtn.addEventListener("click", () => {
  trackUmamiEvent("contact_modal_open", { source: "main_button", language: currentLang });
  openContactModal();
  showToast(translations[currentLang].toastContactOpened);
});

contactModal.addEventListener("shown.bs.modal", () => {
  contactName.focus();
  trackUmamiEvent("contact_form_engaged", { language: currentLang, source: "modal" });
});

contactName.addEventListener("input", () => {
  if (contactName.value.trim().length > 0) {
    trackUmamiEvent("contact_form_field_filled", { field: "name", language: currentLang });
  }
}, { passive: true });

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  sendMailBtn.disabled = true;
  sendMailBtn.textContent = translations[currentLang].sending;

  try {
    trackUmamiEvent("contact_form_submit", { status: "attempt", language: currentLang });

    const response = await fetch(contactForm.action, {
      method: contactForm.method,
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      trackUmamiEvent("contact_form_submit", { status: "error", language: currentLang });
      showToast(translations[currentLang].sendError, "error");
      return;
    }

    trackUmamiEvent("contact_form_submit", { status: "success", language: currentLang });
    contactForm.reset();
    bootstrap.Modal.getOrCreateInstance(contactModal).hide();
    showToast(translations[currentLang].sendSuccess, "success");
  } catch (error) {
    trackUmamiEvent("contact_form_submit", { status: "network_error", language: currentLang });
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

function updateLocalTime() {
  const now = new Date();
  const locale = currentLang === "hr" ? "hr-HR" : "en-GB";
  const formatter = new Intl.DateTimeFormat(locale, {
    timeZone: "Europe/Zagreb",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  localTime.textContent = formatter.format(now);
  localTime.dateTime = now.toISOString();
}

updateLocalTime();
setInterval(updateLocalTime, 1000);

window.addEventListener("scroll", trackScrollDepth, { passive: true });
window.addEventListener("beforeunload", trackPageDuration);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    trackPageDuration();
  }
});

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
trackUmamiEvent("page_engagement", {
  language: currentLang,
  theme: currentTheme,
  animation: animationEnabled,
  device: isMobile ? "mobile" : "desktop"
});
trackScrollDepth();
document.documentElement.classList.remove("language-loading");
startAnimation();
