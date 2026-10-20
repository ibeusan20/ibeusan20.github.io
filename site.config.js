/*
 * Uredive postavke stranice.
 * Sadržaj na dva jezika nalazi se u site.content.js kako bi
 * postojeće ponašanje ostalo jednostavno za pratiti bez build koraka.
 */
window.siteConfig = Object.freeze({
  siteVersion: "2.1.0",

  socialLinks: [
    {
      label: "GitHub",
      url: "https://github.com/ibeusan20",
      icon: "github",
      relMe: true,
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ivan-beusan/",
      icon: "linkedin",
      relMe: true,
    },
    {
      labelHr: "Kontakt",
      labelEn: "Contact",
      action: "contact",
      icon: "contact",
    },
    { labelHr: "Podijeli", labelEn: "Share", action: "share", icon: "share" },
  ],

  technologyIconFiles: {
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
    engineering: "assets/icons/engineering.svg",
  },

  storageKeys: {
    language: "siteLanguage",
    theme: "themePreference",
    contrast: "contrastPreference",
    analyticsConsent: "analyticsConsent",
  },

  analytics: {
    allowedHosts: ["ivanbeusan.from.hr", "ibeusan20.github.io"],
    consentVersion: 3,
    consentMaxAgeDays: 180,
    goatCounterEndpoint: "https://ibeusan20.goatcounter.com/count",
    umamiWebsiteId: "aa2fbb23-b41a-4238-9a8b-187ae09af4c6",
  },

  typingInterval: 50,
});
