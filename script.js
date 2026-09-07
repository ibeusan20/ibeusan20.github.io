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

const technologyIconFiles = {
  dotnetcore: "assets/icons/dotnetcore-original.svg",
  java: "assets/icons/java-original.svg",
  angular: "assets/icons/angular-original.svg",
  javascript: "assets/icons/javascript-original.svg",
  kotlin: "assets/icons/kotlin-original.svg",
  android: "assets/icons/android-original.svg",
  flutter: "assets/icons/flutter-original.svg",
  python: "assets/icons/python-original.svg",
  cplusplus: "assets/icons/cplusplus-original.svg",
  security: "assets/icons/security.svg",
  biometrics: "assets/icons/biometrics.svg",
  engineering: "assets/icons/engineering.svg"
};

/*
  ============================================================
  2) HR i ENG TEXT
  ============================================================
*/
const translations = {
  hr: {
    eyebrow: "Softverski developer u razvoju",
    title: 'Bok, ja sam <span class="gradient-text">Ivan Beusan</span>',
    intro: "Završio sam diplomski studij Informacijsko i programsko inženjerstvo (IPI) na Fakultetu organizacije i informatike Sveučilišta u Zagrebu, u Varaždinu. Razvoju pristupam inženjerski — od analize problema i oblikovanja rješenja do implementacije, testiranja i održavanja. Radim na full-stack, backend i mobilnim rješenjima te razvijam API-je i povezujem sustave integracijama s vanjskim servisima.",
    linksTitle: "Moji linkovi:",
    futureTitle: "Područja rada i tehnologije",
    footerNote: "Tehnologije i alati koje koristim za izradu backend, web, mobilnih i specijaliziranih rješenja.",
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
    pageTitle: "Ivan Beusan | Softverski developer u razvoju",
    ariaLangToggle: "Promijeni jezik",
    ariaAnimToggleOn: "Ugasi pozadinsku animaciju",
    ariaAnimToggleOff: "Upali pozadinsku animaciju",
    ariaContactOpen: "Otvori kontakt formu",
    ariaContactClose: "Zatvori kontakt formu",
    ariaLocalTime: "Trenutačno lokalno vrijeme u Zagrebu",
    ariaTechnologies: "Korištene tehnologije",
    toastLanguageHr: "Jezik promijenjen na hrvatski",
    toastLanguageEn: "Language changed to English",
    toastAnimationOn: "Animacija uključena",
    toastAnimationOff: "Animacija isključena",
    toastContactOpened: "Kontakt forma otvorena",
    greetingMorning: "Dobro jutro",
    greetingAfternoon: "Dobar dan",
    greetingEvening: "Dobra večer",
    toastLinkCopied: "Link stranice kopiran",
    toastShareOpened: "Otvoreno dijeljenje",
    toastShareFailed: "Dijeljenje nije uspjelo",
    themeLight: "Svijetla tema",
    themeDark: "Tamna tema",
    ariaThemeToLight: "Prebaci na svijetlu temu",
    ariaThemeToDark: "Prebaci na tamnu temu",
    toastThemeLight: "Uključena svijetla tema",
    toastThemeDark: "Uključena tamna tema",
    futureCards: [
      {
        icons: ["dotnetcore", "java"],
        title: "Backend, API-ji i podaci",
        text: "Razvoj backend servisa i poslovne logike, izrada i integracija REST API-ja te rad s relacijskim bazama podataka.",
        skills: [".NET / .NET Framework", "ASP.NET Core", "C#", "Java / Spring Boot", "REST APIs", "SQL"],
        secondarySkills: ["Node.js"]
      },
      {
        icons: ["angular", "javascript"],
        title: "Frontend i interaktivni web",
        text: "Razvoj web-sučelja i interaktivnih iskustava, uključujući grafiku i vizualizaciju algoritama.",
        skills: ["Angular", "JavaScript", "HTML/CSS", "WebGL", "Vizualizacija algoritama"]
      },
      {
        icons: ["kotlin", "android", "flutter"],
        title: "Mobilne i povezane aplikacije",
        text: "Razvoj nativnih i višeplatformskih mobilnih aplikacija povezanih s API-jima, bazama podataka i vanjskim servisima.",
        skills: ["Kotlin", "Jetpack Compose", "Flutter", "Firebase / Firestore", "Retrofit"]
      },
      {
        icons: ["python", "cplusplus"],
        title: "AI, podaci i ugrađeni sustavi",
        text: "Primjena Pythona u obradi podataka, automatizaciji i AI/ML rješenjima te C++-a u radu s mikrokontrolerima i ugrađenim sustavima.",
        skills: ["Python", "AI/ML", "C++", "Arduino / IoT"]
      },
      {
        icons: ["security", "biometrics"],
        title: "Sigurnost i biometrija",
        text: "Rad sa sigurnosnim i biometrijskim funkcionalnostima, uključujući autentikaciju, kriptografske koncepte, prepoznavanje lica te QR/bar-kod identifikaciju.",
        skills: ["Sigurnost aplikacija", "Kriptografija", "Autentikacija", "Biometrija", "Prepoznavanje lica"]
      },
      {
        icons: ["engineering"],
        title: "Softversko inženjerstvo i kvaliteta",
        text: "Strukturiran pristup razvoju — od analize i objektno orijentiranog dizajna do verzioniranja, testiranja, timske isporuke i održavanja.",
        skills: ["OOP", "Git", "Software Testing", "Agile Development", "Project Management", "UI Design & Prototyping"]
      }
    ]
  },
  en: {
    eyebrow: "Aspiring Software Developer",
    title: 'Hi, my name is <span class="gradient-text">Ivan Beusan</span>',
    intro: "I completed the graduate study programme in Information and Software Engineering (IPI) at the University of Zagreb Faculty of Organization and Informatics in Varaždin. I take an engineering approach to development — from analysing a problem and designing a solution to implementation, testing and maintenance. I work on full-stack, backend and mobile solutions, building APIs and connecting systems through integrations with external services.",
    linksTitle: "My links:",
    futureTitle: "Areas of expertise and technologies",
    footerNote: "Technologies and tools I use to build backend, web, mobile and specialised solutions.",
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
    pageTitle: "Ivan Beusan | Aspiring Software Developer",
    ariaLangToggle: "Change language",
    ariaAnimToggleOn: "Turn background animation off",
    ariaAnimToggleOff: "Turn background animation on",
    ariaContactOpen: "Open contact form",
    ariaContactClose: "Close contact form",
    ariaLocalTime: "Current local time in Zagreb",
    ariaTechnologies: "Technologies used",
    toastLanguageHr: "Language changed to Croatian",
    toastLanguageEn: "Language changed to English",
    toastAnimationOn: "Animation turned on",
    toastAnimationOff: "Animation turned off",
    toastContactOpened: "Contact form opened",
    greetingMorning: "Good morning",
    greetingAfternoon: "Good afternoon",
    greetingEvening: "Good evening",
    toastLinkCopied: "Page link copied",
    toastShareOpened: "Share opened",
    toastShareFailed: "Sharing failed",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    ariaThemeToLight: "Switch to light mode",
    ariaThemeToDark: "Switch to dark mode",
    toastThemeLight: "Light mode enabled",
    toastThemeDark: "Dark mode enabled",
    futureCards: [
      {
        icons: ["dotnetcore", "java"],
        title: "Backend, APIs and data",
        text: "Developing backend services and business logic, building and integrating REST APIs, and working with relational databases.",
        skills: [".NET / .NET Framework", "ASP.NET Core", "C#", "Java / Spring Boot", "REST APIs", "SQL"],
        secondarySkills: ["Node.js"]
      },
      {
        icons: ["angular", "javascript"],
        title: "Frontend and interactive web",
        text: "Developing web interfaces and interactive experiences, including graphics and algorithm visualisation.",
        skills: ["Angular", "JavaScript", "HTML/CSS", "WebGL", "Algorithm visualisation"]
      },
      {
        icons: ["kotlin", "android", "flutter"],
        title: "Mobile and connected applications",
        text: "Developing native and cross-platform mobile applications connected to APIs, databases and external services.",
        skills: ["Kotlin", "Jetpack Compose", "Flutter", "Firebase / Firestore", "Retrofit"]
      },
      {
        icons: ["python", "cplusplus"],
        title: "AI, data and embedded systems",
        text: "Using Python for data processing, automation and AI/ML solutions, and C++ for work with microcontrollers and embedded systems.",
        skills: ["Python", "AI/ML", "C++", "Arduino / IoT"]
      },
      {
        icons: ["security", "biometrics"],
        title: "Security and biometrics",
        text: "Working with security and biometric features, including authentication, cryptographic concepts, facial recognition and QR/barcode identification.",
        skills: ["Application Security", "Cryptography", "Authentication", "Biometrics", "Facial Recognition"]
      },
      {
        icons: ["engineering"],
        title: "Software engineering and quality",
        text: "A structured approach to development — from analysis and object-oriented design to version control, testing, team delivery and maintenance.",
        skills: ["OOP", "Git", "Software Testing", "Agile Development", "Project Management", "UI Design & Prototyping"]
      }
    ]
  }
};

/*
  ============================================================
  3) OSNOVNO STANJE
  ============================================================
*/
function getStoredPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current session still works when persistent storage is unavailable.
  }
}

function getInitialLanguage() {
  const savedLang = getStoredPreference("siteLanguage");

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
  const savedTheme = getStoredPreference("themePreference");

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return "dark";
}

let currentTheme = getInitialTheme();

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.classList.toggle("theme-light", theme === "light");
  document.body.classList.toggle("theme-light", theme === "light");
  document.documentElement.setAttribute("data-bs-theme", theme);
  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "light" ? "#edf3f9" : "#07111f");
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
    const a = document.createElement(link.action === "contact" ? "button" : "a");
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
      a.type = "button";
      a.dataset.umamiEvent = "contact_modal_open";
      a.dataset.umamiEventValue = "header_action";
      a.innerHTML = `${iconHtml}<span>${label}</span>`;
      a.addEventListener("click", (e) => {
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

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroTitle.innerHTML = finalHtml;
    return;
  }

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
  savePreference("siteLanguage", currentLang);
  renderLanguage(true);
  trackUmamiEvent("language_toggle", { language: currentLang });

  const t = translations[currentLang];
  showToast(currentLang === "hr" ? t.toastLanguageHr : t.toastLanguageEn);
});

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  savePreference("themePreference", nextTheme);
  renderLanguage(false);
  trackUmamiEvent("theme_toggle", { theme: nextTheme, language: currentLang });

  const t = translations[currentLang];
  showToast(nextTheme === "light" ? t.toastThemeLight : t.toastThemeDark);
});

animToggleBtn.addEventListener("click", () => {
  animationEnabled = !animationEnabled;
  savePreference("animationEnabled", String(animationEnabled));
  document.body.classList.toggle("anim-off", !animationEnabled);
  if (animationEnabled) {
    startAnimation();
  } else {
    stopAnimation();
  }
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
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  const savedAnimation = getStoredPreference("animationEnabled");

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
let animationFrameId = null;

document.addEventListener("visibilitychange", () => {
  pageVisible = !document.hidden;

  if (pageVisible) {
    startAnimation();
  } else {
    stopAnimation();
  }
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
  if (!pageVisible || !animationEnabled) {
    animationFrameId = null;
    return;
  }

  ctx.clearRect(0, 0, width, height);

  for (const p of particles) {
    p.update();
  }

  if (!isMobile) {
    drawConnections();
  }

  animationFrameId = requestAnimationFrame(animate);
}

function startAnimation() {
  if (animationEnabled && pageVisible && animationFrameId === null) {
    animationFrameId = requestAnimationFrame(animate);
  }
}

function stopAnimation() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  ctx.clearRect(0, 0, width, height);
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
startAnimation();
