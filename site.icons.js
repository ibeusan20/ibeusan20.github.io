const linkIcons = Object.freeze({
  github: "assets/icons/github.svg",
  linkedin: "assets/icons/linkedin.svg",
  contact: "assets/icons/contact.svg",
  share: "assets/icons/share.svg",
});

function getLinkIcon(iconName) {
  return linkIcons[iconName] || "";
}
