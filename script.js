/*
  ============================================================
  1) MIJENJANJE LINKOVA
  Dodavanje novog objekta u polje za novi oblačić
  ============================================================
*/
const socialLinks = [
  { label: "GitHub", url: "https://github.com/ibeusan20", icon: "github", relMe: true },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ivan-beusan/", icon: "linkedin", relMe: true },
  { labelHr: "Kontakt", labelEn: "Contact", action: "contact", icon: "contact" },
  { labelHr: "Podijeli", labelEn: "Share", action: "share", icon: "share" }
];

/*
  ============================================================
  2) HR i ENG TEXT
  ============================================================
*/
const translations = {
  hr: {
    eyebrow: "O meni",
    title: 'Bok, ja sam <span class="gradient-text">Ivan Beusan</span>',
    intro: "Dobrodošli na moju stranicu. Za sada je to jednostavna stranica s mojim kontakt informacijama, ali ostavlja prostor za buduće proširenje i novi sadržaj.",
    linksTitle: "Moji linkovi:",
    futureTitle: "Mjesto za proširenje",
    footerNote: "Stranica je organizirana tako da kasnije lako možeš dodati nove linkove, sekcije, tekstove i dodatne funkcionalnosti bez velikog preuređivanja koda.",
    contactButton: "Kontakt",
    animOn: "Ugasi animaciju",
    animOff: "Upali animaciju",
    contactTitle: "Kontakt forma",
    labelName: "Ime",
    labelEmail: "Email",
    labelMessage: "Poruka",
    contactNote: "Ako mislite da servis kontakt forme ne radi, kontaktirajte me preko LinkedIn profila.",
    cancel: "Odustani",
    send: "Pošalji email",
    sending: "Slanje...",
    sendSuccess: "Poruka je uspješno poslana.",
    sendError: "Poruku nije moguće poslati. Pokušajte ponovno.",
    sendNetworkError: "Nema veze sa servisom. Provjerite mrežnu povezanost i pokušajte ponovno.",
    pageTitle: "Ivan Beusan | Osobna stranica",
    ariaLangToggle: "Promijeni jezik",
    ariaAnimToggleOn: "Ugasi pozadinsku animaciju",
    ariaAnimToggleOff: "Upali pozadinsku animaciju",
    ariaContactOpen: "Otvori kontakt formu",
    ariaContactClose: "Zatvori kontakt formu",
    toastLanguageHr: "Jezik promijenjen na hrvatski",
    toastLanguageEn: "Language changed to English",
    toastAnimationOn: "Animacija uključena",
    toastAnimationOff: "Animacija isključena",
    toastContactOpened: "Kontakt forma otvorena",
    greetingMorning: "Dobro jutro",
    greetingAfternoon: "Dobar dan",
    greetingEvening: "Dobra večer",
    greetingNight: "Laku noć",
    toastLinkCopied: "Link stranice kopiran",
    toastShareOpened: "Otvoreno dijeljenje",
    toastShareFailed: "Dijeljenje nije uspjelo",
    themeLight: "Svijetla tema",
    themeDark: "Tamna tema",
    ariaThemeToLight: "Prebaci na svijetlu temu",
    ariaThemeToDark: "Prebaci na tamnu temu",
    toastThemeLight: "Uključena svijetla tema",
    toastThemeDark: "Uključena tamna tema",
    futureCards: []
  },
  en: {
    eyebrow: "About me",
    title: 'Hi, my name is <span class="gradient-text">Ivan Beusan</span>',
    intro: "Welcome to my website. For now it is a simple page for my contact information, but it leaves room for future expansion and new content.",
    linksTitle: "My links:",
    futureTitle: "Space for expansion",
    footerNote: "The page is organized so you can later add new links, sections, texts and extra features without heavily restructuring the code.",
    contactButton: "Contact",
    animOn: "Turn animation off",
    animOff: "Turn animation on",
    contactTitle: "Contact form",
    labelName: "Name",
    labelEmail: "Email",
    labelMessage: "Message",
    contactNote: "If you believe the contact form is not working, please contact me through my LinkedIn profile.",
    cancel: "Cancel",
    send: "Send email",
    sending: "Sending...",
    sendSuccess: "Your message was sent successfully.",
    sendError: "The message could not be sent. Please try again.",
    sendNetworkError: "Could not reach the service. Check your network connection and try again.",
    pageTitle: "Ivan Beusan | Personal Website",
    ariaLangToggle: "Change language",
    ariaAnimToggleOn: "Turn background animation off",
    ariaAnimToggleOff: "Turn background animation on",
    ariaContactOpen: "Open contact form",
    ariaContactClose: "Close contact form",
    toastLanguageHr: "Language changed to Croatian",
    toastLanguageEn: "Language changed to English",
    toastAnimationOn: "Animation turned on",
    toastAnimationOff: "Animation turned off",
    toastContactOpened: "Contact form opened",
    greetingMorning: "Good morning",
    greetingAfternoon: "Good afternoon",
    greetingEvening: "Good evening",
    greetingNight: "Good night",
    toastLinkCopied: "Page link copied",
    toastShareOpened: "Share opened",
    toastShareFailed: "Sharing failed",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    ariaThemeToLight: "Switch to light mode",
    ariaThemeToDark: "Switch to dark mode",
    toastThemeLight: "Light mode enabled",
    toastThemeDark: "Dark mode enabled",
    futureCards: []
  }
};

/*
  ============================================================
  3) OSNOVNO STANJE
  ============================================================
*/
function getInitialLanguage() {
  const savedLang = localStorage.getItem("siteLanguage");

  if (savedLang === "hr" || savedLang === "en") {
    return savedLang;
  }

  const browserLang = (navigator.language || navigator.userLanguage || "hr").toLowerCase();

  if (browserLang.startsWith("hr")) {
    return "hr";
  }

  return "en";
}

let currentLang = getInitialLanguage();

function getInitialTheme() {
  const savedTheme = localStorage.getItem("themePreference");

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return "dark";
}

let currentTheme = getInitialTheme();

function applyTheme(theme) {
  currentTheme = theme;
  document.body.classList.toggle("theme-light", theme === "light");
  document.documentElement.setAttribute("data-bs-theme", theme);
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

let titleTypingTimeout;
let scrollDepthTracked = new Set();
let pageStartTime = Date.now();

function trackUmamiEvent(eventName, eventData = {}) {
  if (typeof window === "undefined") return;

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
      trackUmamiEvent("scroll_depth", { percentage: threshold, language: currentLang });
    }
  });
}

function trackPageDuration() {
  const durationSeconds = Math.max(0, Math.round((Date.now() - pageStartTime) / 1000));
  trackUmamiEvent("page_duration", {
    seconds: durationSeconds,
    language: currentLang,
    theme: currentTheme
  });
}

function openContactModal() {
  bootstrap.Modal.getOrCreateInstance(contactModal).show();
}

function showToast(message, type = "") {
  toastMessage.textContent = message;
  toast.classList.toggle("toast-success", type === "success");
  toast.classList.toggle("toast-error", type === "error");
  bootstrap.Toast.getOrCreateInstance(toast, { delay: 2200 }).show();
}

function getLinkIcon(iconName) {
  switch (iconName) {
    case "github":
      return `
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M12 .7a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C15.8 5 16.8 5.3 16.8 5.3c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.5 5.7.5.4.9 1.1.9 2.3v3c0 .3.2.6.8.5A11.5 11.5 0 0 0 12 .7Z" />
        </svg>
      `;
    case "linkedin":
      return `
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#0a66c2"></rect>
          <circle cx="8" cy="8" r="1.3" fill="#ffffff"></circle>
          <rect x="6.8" y="10" width="2.4" height="7.2" rx="1.1" fill="#ffffff"></rect>
          <path d="M11.3 10h2.2v1c.4-.7 1.2-1.2 2.5-1.2 2.1 0 3 1.3 3 3.5v3.9h-2.4v-3.6c0-1.1-.2-1.9-1.4-1.9-1.1 0-1.5.8-1.5 1.8v3.7h-2.4z" fill="#ffffff"></path>
        </svg>
      `;
    case "contact":
      return `
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2"></rect>
          <path d="M3 7l9 6 9-6"></path>
        </svg>
      `;
    case "share":
      return `
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <path d="M8.7 10.7l6.6-3.4"></path>
          <path d="M8.7 13.3l6.6 3.4"></path>
        </svg>
      `;
    default:
      return "";
  }
}

async function sharePage() {
  const pageUrl = window.location.href;
  const pageTitle = document.title;
  const t = translations[currentLang];

  try {
    if (navigator.share) {
      await navigator.share({
        title: pageTitle,
        url: pageUrl
      });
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
    trackUmamiEvent("share_page_failed", { language: currentLang, error: String(error && error.name || "unknown") });
    showToast(t.toastShareFailed);
  }
}

function renderLinks() {
  cloudLinks.innerHTML = "";

  socialLinks.forEach(link => {
    const a = document.createElement("a");
    a.className = "cloud-link btn rounded-pill d-inline-flex align-items-center gap-2";

    const label = currentLang === "hr"
      ? (link.labelHr || link.label)
      : (link.labelEn || link.label);

    const iconHtml = `
      <span class="icon-wrap">
        ${getLinkIcon(link.icon)}
      </span>
    `;

    if (link.action === "contact") {
      a.href = "#";
      a.dataset.umamiEvent = "contact_modal_open";
      a.dataset.umamiEventValue = "header_action";
      a.innerHTML = `${iconHtml}<span>${label}</span>`;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        trackUmamiEvent("contact_modal_open", { source: "header_action", language: currentLang });
        openContactModal();
        showToast(translations[currentLang].toastContactOpened);
      });
    } else if (link.action === "share") {
      a.href = "#";
      a.dataset.umamiEvent = "share_action_click";
      a.dataset.umamiEventValue = "header_action";
      a.innerHTML = `${iconHtml}<span>${label}</span>`;
      a.addEventListener("click", async (e) => {
        e.preventDefault();
        trackUmamiEvent("share_action_click", { language: currentLang });
        await sharePage();
      });
    } else {
      a.href = link.url;
      a.target = link.url.startsWith("http") ? "_blank" : "_self";
      a.dataset.umamiEvent = "social_link_click";
      a.dataset.umamiEventValue = link.label || label;

      if (a.target === "_blank") {
        a.rel = link.relMe ? "me noopener noreferrer" : "noopener noreferrer";
      }

      a.innerHTML = `${iconHtml}<span>${label}</span>`;
      a.addEventListener("click", () => {
        trackUmamiEvent("social_link_click", {
          label: link.label || label,
          url: link.url,
          language: currentLang,
          target: "_blank"
        });
      });
    }

    cloudLinks.appendChild(a);
  });
}

function renderFutureCards() {
  futureGrid.innerHTML = "";
  translations[currentLang].futureCards.forEach(card => {
    const div = document.createElement("div");
    div.className = "future-card col-12 col-lg-4";
    div.innerHTML = `
      <h3>${card.title}</h3>
      <p>${card.text}</p>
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

  const plainText = stripHtml(finalHtml);
  const titleTemplate = document.createElement("div");
  titleTemplate.innerHTML = finalHtml;
  const highlightedText = titleTemplate.querySelector(".gradient-text")?.textContent || "";
  const highlightStart = highlightedText ? plainText.indexOf(highlightedText) : -1;
  const highlightEnd = highlightStart + highlightedText.length;
  let index = 0;

  heroTitle.innerHTML = `<span id="typingText"></span><span class="typing-cursor">|</span>`;
  const typingText = document.getElementById("typingText");

  function step() {
    const visibleText = plainText.slice(0, index);
    typingText.textContent = "";

    if (highlightStart >= 0 && visibleText.length > highlightStart) {
      typingText.append(visibleText.slice(0, highlightStart));
      const highlightedSpan = document.createElement("span");
      highlightedSpan.className = "gradient-text";
      highlightedSpan.textContent = visibleText.slice(highlightStart, highlightEnd);
      typingText.append(highlightedSpan);
      typingText.append(visibleText.slice(highlightEnd));
    } else {
      typingText.textContent = visibleText;
    }

    index++;

    if (index <= plainText.length) {
      titleTypingTimeout = setTimeout(step, 68);
    } else {
      heroTitle.innerHTML = finalHtml;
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
    heroTitle.innerHTML = t.title;
  }

  heroIntro.textContent = t.intro;
  linksTitle.textContent = t.linksTitle;
  futureTitle.textContent = t.futureTitle;
  footerNote.textContent = t.footerNote;

  contactOpenBtn.textContent = t.contactButton;
  langToggleBtn.textContent = currentLang === "hr" ? "ENG" : "HR";
  themeToggleBtn.textContent = currentTheme === "dark" ? t.themeLight : t.themeDark;
  animToggleBtn.textContent = animationEnabled ? t.animOn : t.animOff;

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
  localStorage.setItem("siteLanguage", currentLang);
  renderLanguage(true);
  trackUmamiEvent("language_toggle", { language: currentLang });

  const t = translations[currentLang];
  showToast(currentLang === "hr" ? t.toastLanguageHr : t.toastLanguageEn);
});

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("themePreference", nextTheme);
  renderLanguage(false);
  trackUmamiEvent("theme_toggle", { theme: nextTheme, language: currentLang });

  const t = translations[currentLang];
  showToast(nextTheme === "light" ? t.toastThemeLight : t.toastThemeDark);
});

animToggleBtn.addEventListener("click", () => {
  animationEnabled = !animationEnabled;
  localStorage.setItem("animationEnabled", String(animationEnabled));
  document.body.classList.toggle("anim-off", !animationEnabled);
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

const isMobileDevice = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;

document.querySelectorAll("a[target='_blank']").forEach(link => {
  link.addEventListener("click", () => {
    trackUmamiEvent("outbound_click", {
      url: link.href,
      language: currentLang,
      device: isMobileDevice ? "mobile" : "desktop"
    });
  }, { passive: true });
});

window.addEventListener("scroll", trackScrollDepth, { passive: true });
window.addEventListener("beforeunload", trackPageDuration);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    trackPageDuration();
  }
});

/*
  ============================================================
  4) BACKGROUND ANIMATION
  ============================================================
*/
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });

const isMobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;

function getInitialAnimationState() {
  const savedAnimation = localStorage.getItem("animationEnabled");

  if (savedAnimation === "true") return true;
  if (savedAnimation === "false") return false;

  return false;
}

let animationEnabled = getInitialAnimationState();
document.body.classList.toggle("anim-off", !animationEnabled);

const pixelRatio = isMobile
  ? 1
  : Math.min(window.devicePixelRatio || 1, 1.5);

let width = window.innerWidth;
let height = window.innerHeight;

canvas.width = Math.floor(width * pixelRatio);
canvas.height = Math.floor(height * pixelRatio);
canvas.style.width = `${width}px`;
canvas.style.height = `${height}px`;
ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

let pageVisible = true;

document.addEventListener("visibilitychange", () => {
  pageVisible = !document.hidden;
});

const mouse = {
  x: width / 2,
  y: height / 2,
  radius: isMobile ? 70 : 135
};

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.baseX = this.x;
    this.baseY = this.y;
    this.size = Math.random() * 4 + 1.5;
    this.speedX = (Math.random() - 0.5) * 0.45;
    this.speedY = (Math.random() - 0.5) * 0.45;
    this.alpha = Math.random() * 0.45 + 0.18;
    this.color = Math.random() > 0.3
      ? `rgba(125,211,252,${this.alpha})`
      : `rgba(232,173,103,${this.alpha * 0.65})`;
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;

    if (!isMobile) {
      ctx.shadowBlur = 18;
      ctx.shadowColor = this.color;
    } else {
      ctx.shadowBlur = 0;
    }

    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }

  update() {
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < mouse.radius) {
      const force = (mouse.radius - distance) / mouse.radius;
      const angle = Math.atan2(dy, dx);
      const pushStrength = isMobile ? 1.4 : 3.6;

      this.x -= Math.cos(angle) * force * pushStrength;
      this.y -= Math.sin(angle) * force * pushStrength;
    } else {
      this.x += this.speedX;
      this.y += this.speedY;

      this.x += (this.baseX - this.x) * 0.006;
      this.y += (this.baseY - this.y) * 0.006;
    }

    if (this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50) {
      this.reset();
    }

    this.draw();
  }
}

let particles = [];

function initParticles() {
  particles = [];
  const count = isMobile
    ? 24
    : Math.min(Math.floor((width * height) / 9500), 90);
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distSq = dx * dx + dy * dy;

      if (distSq < 14500) {
        const opacity = 1 - distSq / 14500;
        ctx.strokeStyle = `rgba(255,255,255,${opacity * 0.08})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  if (!pageVisible) {
    requestAnimationFrame(animate);
    return;
  }

  if (animationEnabled) {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.update();
    }

    if (!isMobile) {
      drawConnections();
    }
  } else {
    ctx.clearRect(0, 0, width, height);
  }

  requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
  width = window.innerWidth;
  height = window.innerHeight;

  const nextPixelRatio = isMobile
    ? 1
    : Math.min(window.devicePixelRatio || 1, 1.5);

  canvas.width = Math.floor(width * nextPixelRatio);
  canvas.height = Math.floor(height * nextPixelRatio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(nextPixelRatio, 0, 0, nextPixelRatio, 0, 0);

  initParticles();
});

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("touchmove", (e) => {
  if (e.touches.length > 0) {
    mouse.x = e.touches[0].clientX;
    mouse.y = e.touches[0].clientY;
  }
}, { passive: true });

renderLanguage(true);
trackUmamiEvent("page_engagement", {
  language: currentLang,
  theme: currentTheme,
  animation: animationEnabled,
  device: isMobile ? "mobile" : "desktop"
});
trackScrollDepth();
document.documentElement.classList.remove("language-loading");
initParticles();
animate();
