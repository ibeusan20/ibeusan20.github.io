"use strict";
const $ = (id) => document.getElementById(id);
const siteStorage = createSiteStorage();
const keys = window.siteConfig.storageKeys;
const dictionary = window.bballContent;
const DEFAULTS = Object.freeze({
  ballRadius: 22,
  hoopWidth: 96,
  hoopHeight: 300,
  gravity: 1025,
  power: 5,
  preview: 0.45,
  rimBounce: 0.7,
  randomPosition: true,

  // moving hoop settings
  movingHoop: false,
  hoopAmplitude: 45,
  hoopSpeed: 1.25,
});
const WORLD = Object.freeze({
  width: 1000,
  height: 600,
  floor: 536,
  hoopX: 807,
});
const RIM_RADIUS = 7,
  STEP = 1 / 120,
  MAX_SPEED = 1650,
  MIN_SWIPE = 18;
const GAME_STORAGE = "bballSettings",
  BEST_STORAGE = "bballSessionBestStreak";
const canvas = $("game"),
  ctx = canvas.getContext("2d");
const config = { ...DEFAULTS },
  stats = { made: 0, attempts: 0, streak: 0, best: 0 };
const lightQuery = matchMedia("(prefers-color-scheme: light)");
const contrastQuery = matchMedia("(prefers-contrast: more)");
let currentLang = "hr",
  themePreference = "auto",
  currentTheme = "dark",
  currentContrast = "normal";
let scale = 1,
  offsetX = 0,
  offsetY = 0,
  ball,
  drag = null;
let state = "ready",
  lastPosition = null,
  elapsedFlight = 0,
  resultDelay = 0;
let lastFrame = 0,
  accumulator = 0,
  toastUntil = 0;
let palette = {};
let hoopTime = 0;

const net = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  touching: false,
};

function animateNet(dt) {
  const h = hoop();
  const top = h.y + 6;
  const bottom = h.y + 86;

  const f = Math.max(0, Math.min(1, (ball.y - top) / (bottom - top)));

  const left = h.innerLeft + 3 + 18 * f;
  const right = h.innerRight - 3 - 18 * f;

  const touching =
    state !== "ready" &&
    ball.y + ball.r >= top &&
    ball.y - ball.r <= bottom + 4 &&
    ball.x + ball.r >= left &&
    ball.x - ball.r <= right;

  // impluse and velocity change when ball touches net
  if (touching && !net.touching) {
    const center = (left + right) / 2;

    net.vx += Math.max(
      -230,
      Math.min(
        230,
        ball.vx * 0.25 + (ball.x - center) * 1.25, // horizontal push + ball position relative to center
      ),
    );

    net.vy += Math.max(
      -280,
      Math.min(
        330,
        ball.vy * 0.38, // vertical push + ball position relative to center
      ),
    );
  }

  net.touching = touching;

  // Spring + damping for net movement
  net.vx += (-70 * net.x - 10 * net.vx) * dt; // net rigid body spring + damping
  net.vy += (-90 * net.y - 12 * net.vy) * dt; // rebound speed + swing damping

  net.x = Math.max(-22, Math.min(22, net.x + net.vx * dt)); // max horizontal net displacement
  net.y = Math.max(-14, Math.min(28, net.y + net.vy * dt)); // max vertical net displacement
}

function t(key) {
  return dictionary[currentLang][key];
}
function safeBest() {
  try {
    return Math.max(0, parseInt(sessionStorage.getItem(BEST_STORAGE), 10) || 0);
  } catch {
    return 0;
  }
}
function saveBest() {
  try {
    sessionStorage.setItem(BEST_STORAGE, String(stats.best));
  } catch {
    /* neobavezno */
  }
}
function loadConfig() {
  try {
    const saved = JSON.parse(siteStorage.get(GAME_STORAGE) || "{}");
    document.querySelectorAll("[data-setting]").forEach((input) => {
      const key = input.dataset.setting,
        number = Number(saved[key]);
      if (saved[key] !== undefined && Number.isFinite(number)) {
        config[key] = Math.max(
          Number(input.min),
          Math.min(Number(input.max), number),
        );
      }
    });
    if (typeof saved.randomPosition === "boolean")
      config.randomPosition = saved.randomPosition;
    if (typeof saved.movingHoop === "boolean") {
      config.movingHoop = saved.movingHoop;
    }
  } catch {
    /* bad/disabled storage */
  }
}
function saveConfig() {
  siteStorage.set(GAME_STORAGE, JSON.stringify(config));
}
function refreshControls() {
  document.querySelectorAll("[data-setting]").forEach((input) => {
    const key = input.dataset.setting;
    input.value = config[key];
    document.querySelector('[data-output="' + key + '"]').textContent =
      key === "preview" || key === "rimBounce"
        ? Math.round(config[key] * 100) + " %"
        : String(config[key]);
  });
  $("randomPosition").checked = config.randomPosition;
  $("movingHoop").checked = config.movingHoop;
  $("warning").textContent =
    2 * config.ballRadius >= config.hoopWidth ? t("impossible") : "";
}
function localize() {
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  $("languageButton").textContent = currentLang === "hr" ? "ENG" : "HR";
  $("languageButton").setAttribute("aria-label", t("languageAria"));
  $("themeButton").setAttribute("aria-label", t("themeAria"));
  $("contrastButton").setAttribute("aria-label", t("contrastAria"));
  $("themeButton").title = currentTheme === "light" ? "Light" : "Dark";
  $("contrastButton").setAttribute(
    "aria-pressed",
    String(currentContrast === "high"),
  );
  refreshControls();
}
function readPreferences() {
  const savedLang = siteStorage.get(keys.language);
  currentLang =
    savedLang === "hr" || savedLang === "en"
      ? savedLang
      : (navigator.language || "en").toLowerCase().startsWith("hr")
        ? "hr"
        : "en";
  const savedTheme = siteStorage.get(keys.theme);
  themePreference =
    savedTheme === "dark" || savedTheme === "light" ? savedTheme : "auto";
  const savedContrast = siteStorage.get(keys.contrast);
  currentContrast =
    savedContrast === "high" ||
    (savedContrast !== "normal" && contrastQuery.matches)
      ? "high"
      : "normal";
  applyAppearance();
}
function applyAppearance() {
  currentTheme =
    themePreference === "auto"
      ? lightQuery.matches
        ? "light"
        : "dark"
      : themePreference;
  const light = currentTheme === "light",
    high = currentContrast === "high";
  for (const node of [document.documentElement, document.body]) {
    node.classList.toggle("theme-light", light);
    node.classList.toggle("contrast-high", high);
  }
  document.documentElement.setAttribute("data-bs-theme", currentTheme);
  $("themeButton").setAttribute("aria-pressed", String(light));
  document.querySelector('meta[name="theme-color"]').content = high
    ? light
      ? "#ffffff"
      : "#000000"
    : light
      ? "#edf3f9"
      : "#07111f";
  const css = getComputedStyle(document.documentElement);
  const value = (key) => css.getPropertyValue(key).trim();
  palette = {
    bg: value("--page-bg-color"),
    accent: value("--accent"),
    accent2: value("--accent-secondary"),
    line: value("--line"),
    muted: value("--text-muted"),
    text: value("--text-main"),
  };
}
function updateStats() {
  ["made", "attempts", "streak", "best"].forEach((key) => {
    $(key).textContent = stats[key];
  });
  $("accuracy").textContent =
    stats.attempts > 0
      ? Math.round((100 * stats.made) / stats.attempts) + " %"
      : "0 %";
}
function hoop() {
  const movement = config.movingHoop
    ? Math.sin(hoopTime * config.hoopSpeed) * config.hoopAmplitude
    : 0;

  const y = WORLD.floor - config.hoopHeight + movement;

  const left = WORLD.hoopX - config.hoopWidth / 2 - RIM_RADIUS;
  const right = WORLD.hoopX + config.hoopWidth / 2 + RIM_RADIUS;

  return {
    y,
    left,
    right,
    innerLeft: left + RIM_RADIUS,
    innerRight: right - RIM_RADIUS,
    board: {
      x: right + 20,
      y: y - 124,
      w: 12,
      h: 137,
    },
  };
}
function randomStart() {
  const r = config.ballRadius;
  const fixed = { x: 165, y: WORLD.floor - r };
  if (!config.randomPosition) return fixed;
  const minX = 145,
    maxX = 415,
    minY = 322,
    maxY = WORLD.floor - r - 8;
  let pos = fixed;
  for (let i = 0; i < 12; i++) {
    pos = {
      x: minX + Math.random() * (maxX - minX),
      y: minY + Math.random() * Math.max(0, maxY - minY),
    };
    if (
      !lastPosition ||
      Math.hypot(pos.x - lastPosition.x, pos.y - lastPosition.y) >= 70
    )
      break;
  }
  return pos;
}
function resetBall() {
  const start = randomStart();
  lastPosition = start;
  ball = {
    ...start,
    r: config.ballRadius,
    vx: 0,
    vy: 0,
    rotation: 0,
    touchedFloor: false,
  };
  state = "ready";
  drag = null;
  elapsedFlight = 0;
  resultDelay = 0;
  accumulator = 0;
}
function showMessage(text, seconds = 1.1) {
  $("toast").textContent = text;
  $("toast").classList.add("visible");
  toastUntil = performance.now() + seconds * 1000;
}
function resize() {
  const bounds = canvas.getBoundingClientRect(),
    dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(bounds.width * dpr));
  canvas.height = Math.max(1, Math.round(bounds.height * dpr));
  scale = Math.min(bounds.width / WORLD.width, bounds.height / WORLD.height);
  offsetX = (bounds.width - WORLD.width * scale) / 2;
  offsetY = (bounds.height - WORLD.height * scale) / 2;
}
function pointerPosition(event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left - offsetX) / scale,
    y: (event.clientY - bounds.top - offsetY) / scale,
  };
}
function velocity() {
  if (!drag) return { vx: 0, vy: 0 };
  let vx = drag.dx * config.power,
    vy = drag.dy * config.power;
  const speed = Math.hypot(vx, vy);
  if (speed > MAX_SPEED) {
    vx *= MAX_SPEED / speed;
    vy *= MAX_SPEED / speed;
  }
  return { vx, vy };
}
canvas.addEventListener("pointerdown", (event) => {
  if (state !== "ready" || !$("settingsPanel").hidden || event.button !== 0)
    return;
  const p = pointerPosition(event);
  if (Math.hypot(p.x - ball.x, p.y - ball.y) > Math.max(85, ball.r + 42))
    return;
  event.preventDefault();
  canvas.setPointerCapture(event.pointerId);
  drag = { id: event.pointerId, x: p.x, y: p.y, dx: 0, dy: 0 };
});
canvas.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  event.preventDefault();
  const p = pointerPosition(event);
  drag.dx = p.x - drag.x;
  drag.dy = p.y - drag.y;
});
function endGesture(event, cancelled = false) {
  if (!drag || drag.id !== event.pointerId) return;
  if (!cancelled) {
    const p = pointerPosition(event);
    drag.dx = p.x - drag.x;
    drag.dy = p.y - drag.y;
  }
  const distance = Math.hypot(drag.dx, drag.dy);
  if (!cancelled && distance >= MIN_SWIPE) {
    const v = velocity();
    ball.vx = v.vx;
    ball.vy = v.vy;
    stats.attempts++;
    updateStats();
    state = "flight";
    elapsedFlight = 0;
  }
  drag = null;
}
canvas.addEventListener("pointerup", (event) => endGesture(event));
canvas.addEventListener("pointercancel", (event) => endGesture(event, true));
window.addEventListener("blur", () => {
  drag = null;
});

function collideCircle(cx, cy, radius, bounce) {
  const dx = ball.x - cx,
    dy = ball.y - cy,
    dist = Math.hypot(dx, dy);
  const gap = radius + ball.r;
  if (dist >= gap) return;
  const nx = dist > 0.0001 ? dx / dist : -1,
    ny = dist > 0.0001 ? dy / dist : -1;
  ball.x += nx * (gap - dist + 0.02);
  ball.y += ny * (gap - dist + 0.02);
  const inward = ball.vx * nx + ball.vy * ny;
  if (inward < 0) {
    ball.vx -= (1 + bounce) * inward * nx;
    ball.vy -= (1 + bounce) * inward * ny;
  }
}
function collideBoard(rect) {
  const px = Math.max(rect.x, Math.min(ball.x, rect.x + rect.w));
  const py = Math.max(rect.y, Math.min(ball.y, rect.y + rect.h));
  const dx = ball.x - px,
    dy = ball.y - py,
    dist = Math.hypot(dx, dy);
  if (dist >= ball.r) return;
  let nx, ny;
  if (dist > 0.0001) {
    nx = dx / dist;
    ny = dy / dist;
  } else {
    const options = [
      { d: Math.abs(ball.x - rect.x), x: -1, y: 0 },
      { d: Math.abs(rect.x + rect.w - ball.x), x: 1, y: 0 },
      { d: Math.abs(ball.y - rect.y), x: 0, y: -1 },
      { d: Math.abs(rect.y + rect.h - ball.y), x: 0, y: 1 },
    ].sort((a, b) => a.d - b.d);
    nx = options[0].x;
    ny = options[0].y;
  }
  ball.x += nx * (ball.r - dist + 0.02);
  ball.y += ny * (ball.r - dist + 0.02);
  const inward = ball.vx * nx + ball.vy * ny;
  if (inward < 0) {
    ball.vx -= 1.7 * inward * nx;
    ball.vy -= 1.7 * inward * ny;
  }
}
function finishShot(scored) {
  if (state !== "flight") return;
  if (scored) {
    stats.made++;
    stats.streak++;
    if (stats.streak > stats.best) {
      stats.best = stats.streak;
      saveBest();
    }
    showMessage(
      stats.streak >= 3
        ? t("streakMessage").replace("{count}", stats.streak)
        : t("basket"),
    );
    resultDelay = 1.2;
  } else {
    stats.streak = 0;
    showMessage(t("miss"));
    resultDelay = 0.8;
  }
  state = "result";
  updateStats();
}
function physics(dt) {
  const previousHoop = hoop();

  if (config.movingHoop) {
    hoopTime += dt;
  }

  const h = hoop();
  const hoopVy = (h.y - previousHoop.y) / dt;

  // existing net animation code
  animateNet(dt);

  if (state === "ready") return;

  if (state === "result") {
    resultDelay -= dt;

    if (resultDelay <= 0) {
      resetBall();
      return;
    }
  }

  elapsedFlight += dt;

  const prevX = ball.x;
  const prevY = ball.y;
  const oldVy = ball.vy;

  // ball movemement
  ball.vy += config.gravity * dt;
  ball.x += ball.vx * dt;
  ball.y += (oldVy + ball.vy) * 0.5 * dt;

  ball.rotation += ((ball.vx * dt) / Math.max(ball.r, 1)) * 0.2;

  // check for score in relation to moving hoop position
  const prevRelY = prevY - previousHoop.y;
  const relY = ball.y - h.y;

  if (
    state === "flight" &&
    !ball.touchedFloor &&
    prevRelY < 0 &&
    relY >= 0 &&
    ball.vy > 0 &&
    ball.vy - hoopVy > 0 &&
    2 * ball.r < config.hoopWidth
  ) {
    const fraction = -prevRelY / (relY - prevRelY);

    const crossX = prevX + (ball.x - prevX) * fraction;

    if (crossX >= h.innerLeft + ball.r && crossX <= h.innerRight - ball.r) {
      finishShot(true);
    }
  }

  // Collisions use the ball's velocity relative to the hoop.
  ball.vy -= hoopVy;

  collideBoard(h.board);

  collideCircle(h.left, h.y, RIM_RADIUS, config.rimBounce);

  collideCircle(h.right, h.y, RIM_RADIUS, config.rimBounce);

  ball.vy += hoopVy;

  // Collision with the floor.
  if (ball.y + ball.r >= WORLD.floor) {
    ball.y = WORLD.floor - ball.r;

    if (ball.vy > 0) {
      ball.vy *= -0.32;
      ball.vx *= 0.7;
      ball.touchedFloor = true;

      if (state === "flight") {
        finishShot(false);
      }
    }
  }

  // End of a failed shot.
  if (
    state === "flight" &&
    (elapsedFlight > 5.5 ||
      ball.x > WORLD.width + 130 ||
      ball.x < -130 ||
      ball.y > WORLD.height + 130)
  ) {
    finishShot(false);
  }
}
function ellipse(x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}
function drawScene() {
  const g = ctx.createLinearGradient(0, 0, WORLD.width, WORLD.floor);
  g.addColorStop(0, palette.bg);
  g.addColorStop(1, palette.accent);
  ctx.globalAlpha = 0.95;
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, WORLD.width, WORLD.floor);
  ctx.globalAlpha = 1;
  ctx.fillStyle = palette.bg;
  ctx.globalAlpha = 0.83;
  ctx.fillRect(0, 356, WORLD.width, WORLD.floor - 356);
  ctx.globalAlpha = 1;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 356, WORLD.width, WORLD.floor - 356);
  ctx.clip();
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < Math.ceil(WORLD.width / 17); col++) {
      ellipse(
        col * 17 + (row % 2) * 8,
        378 + row * 30,
        5,
        5,
        (row + col) % 6 === 0 ? palette.accent2 : palette.line,
      );
    }
  }
  ctx.restore();
  ctx.fillStyle = "#ac7649";
  ctx.fillRect(0, WORLD.floor, WORLD.width, WORLD.height - WORLD.floor);
  for (let x = 0; x < WORLD.width; x += 66) {
    ctx.fillStyle = "#e7b17d45";
    ctx.fillRect(x, WORLD.floor, 3, 64);
  }
  ctx.restore();
  ctx.fillStyle = palette.accent;
  ctx.fillRect(0, WORLD.floor, WORLD.width, 4);
  ctx.strokeStyle = "#ffe7ba9e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(165, WORLD.floor, 105, Math.PI, 2 * Math.PI);
  ctx.stroke();
}
function drawHoopBack(h) {
  ctx.lineCap = "round";
  ctx.lineWidth = 10;
  ctx.strokeStyle = palette.muted;
  ctx.beginPath();
  ctx.moveTo(h.board.x + 6, h.y - 65);
  ctx.lineTo(977, h.y - 65);
  ctx.lineTo(977, WORLD.floor);
  ctx.stroke();
  ctx.fillStyle = "#c4e5eeab";
  ctx.fillRect(h.board.x, h.board.y, h.board.w, h.board.h);
  ctx.strokeStyle = palette.text;
  ctx.lineWidth = 3;
  ctx.strokeRect(h.board.x, h.board.y, h.board.w, h.board.h);
  const topL = h.innerLeft + 3;
  const topR = h.innerRight - 3;
  const bottomL = topL + 18;
  const bottomR = topR - 18;

  ctx.strokeStyle = palette.text;
  ctx.globalAlpha = 0.67;
  ctx.lineWidth = 2;

  // net: upper threads follow the rim, lower threads follow the net deformation
  for (let i = 0; i <= 6; i++) {
    const startX = topL + ((topR - topL) * i) / 6;
    const endX = bottomL + ((bottomR - bottomL) * i) / 6;

    ctx.beginPath();

    for (let j = 0; j <= 8; j++) {
      const f = j / 8;
      const bend = f * f;

      const x = startX + (endX - startX) * f + net.x * bend;

      const y = h.y + 5 + 81 * f + net.y * bend;

      if (j === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.stroke();
  }

  // lower threads follow the net deformation, upper threads follow the rim
  for (let row = 1; row <= 4; row++) {
    const f = row / 5;
    const bend = f * f;

    const left = topL + (bottomL - topL) * f + net.x * bend;

    const right = topR + (bottomR - topR) * f + net.x * bend;

    const y = h.y + 5 + 81 * f + net.y * bend;

    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;
}
function drawHoopFront(h) {
  ctx.lineWidth = 7;
  ctx.strokeStyle = palette.accent2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(h.left - 10, h.y);
  ctx.lineTo(h.left + 9, h.y);
  ctx.moveTo(h.right - 9, h.y);
  ctx.lineTo(h.right + 10, h.y);
  ctx.stroke();
  ellipse(h.left, h.y - 1, RIM_RADIUS, 4, palette.accent2);
  ellipse(h.right, h.y - 1, RIM_RADIUS, 4, palette.accent2);
}
function drawBall() {
  const height = Math.max(0, WORLD.floor - ball.y - ball.r);
  const opacity = Math.max(0.18, 1 - height / 350);
  ellipse(
    ball.x,
    WORLD.floor + 2,
    ball.r * (1.35 + (1 - opacity) * 0.4),
    ball.r * 0.24,
    `rgba(0, 0, 0, ${0.35 * opacity})`,
  );
  // x/y position markers for debugging
  // if (height > 12) {
  //   ctx.strokeStyle = palette.accent; ctx.globalAlpha = .45; ctx.lineWidth = 1.6;
  //   ctx.setLineDash([4, 7]); ctx.beginPath(); ctx.moveTo(ball.x, ball.y + ball.r + 5);
  //   ctx.lineTo(ball.x, WORLD.floor - 5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  // }
  ctx.save();
  ctx.translate(ball.x, ball.y);
  ctx.rotate(ball.rotation);
  const grad = ctx.createRadialGradient(
    -ball.r * 0.33,
    -ball.r * 0.4,
    1,
    0,
    0,
    ball.r,
  );
  grad.addColorStop(0, "#ffcd7b");
  grad.addColorStop(0.5, "#e98533");
  grad.addColorStop(1, "#a04420");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, ball.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, ball.r - 1, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = "#5a2a1d";
  ctx.lineWidth = Math.max(1.5, ball.r * 0.095);
  ctx.beginPath();
  ctx.moveTo(-ball.r, 0);
  ctx.lineTo(ball.r, 0);
  ctx.moveTo(0, -ball.r);
  ctx.lineTo(0, ball.r);
  ctx.moveTo(-ball.r * 0.62, -ball.r);
  ctx.bezierCurveTo(
    ball.r * 0.5,
    -ball.r * 0.35,
    ball.r * 0.5,
    ball.r * 0.35,
    -ball.r * 0.62,
    ball.r,
  );
  ctx.moveTo(ball.r * 0.62, -ball.r);
  ctx.bezierCurveTo(
    -ball.r * 0.5,
    -ball.r * 0.35,
    -ball.r * 0.5,
    ball.r * 0.35,
    ball.r * 0.62,
    ball.r,
  );
  ctx.stroke();
  ctx.restore();
}
function drawAim() {
  if (!drag) return;
  const v = velocity(),
    endX = ball.x + v.vx / config.power,
    endY = ball.y + v.vy / config.power;
  ctx.lineCap = "round";
  ctx.strokeStyle = palette.accent2;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(ball.x, ball.y);
  ctx.lineTo(endX, endY);
  ctx.stroke();
  if (v.vx <= 10 || config.preview <= 0) return;
  const timeToHoop = (WORLD.hoopX - ball.x) / v.vx;
  const duration = Math.min(3, Math.max(0, timeToHoop) * config.preview);
  ctx.beginPath();
  for (let i = 0; i <= 45; i++) {
    const time = (duration * i) / 45;
    const x = ball.x + v.vx * time;
    const y = ball.y + v.vy * time + 0.5 * config.gravity * time * time;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 4;
  ctx.setLineDash([5, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
}
function draw() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
  ctx.setTransform(
    dpr * scale,
    0,
    0,
    dpr * scale,
    dpr * offsetX,
    dpr * offsetY,
  );
  drawScene();
  const h = hoop();
  drawHoopBack(h);
  drawAim();
  drawBall();
  drawHoopFront(h);
}
function animate(now) {
  if (!lastFrame) lastFrame = now;
  accumulator += Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  while (accumulator >= STEP) {
    physics(STEP);
    accumulator -= STEP;
  }
  if (toastUntil && now > toastUntil) {
    $("toast").classList.remove("visible");
    toastUntil = 0;
  }
  draw();
  requestAnimationFrame(animate);
}

$("settingsButton").addEventListener("click", () => {
  $("settingsPanel").hidden = !$("settingsPanel").hidden;
  $("settingsButton").setAttribute(
    "aria-expanded",
    String(!$("settingsPanel").hidden),
  );
});
function closeSettings() {
  $("settingsPanel").hidden = true;
  $("settingsButton").setAttribute("aria-expanded", "false");
  $("settingsButton").focus();
}
$("closeSettings").addEventListener("click", closeSettings);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !$("settingsPanel").hidden) closeSettings();
});
$("restartButton").addEventListener("click", () => {
  stats.made = stats.attempts = stats.streak = 0;
  updateStats();
  resetBall();
  showMessage(t("newGame"));
});
$("randomPosition").addEventListener("change", (event) => {
  config.randomPosition = event.target.checked;
  saveConfig();
  resetBall();
});
$("movingHoop").addEventListener("change", (event) => {
  config.movingHoop = event.target.checked;

  if (config.movingHoop) {
    hoopTime = 0;
  }
  saveConfig();
});
document.querySelectorAll("[data-setting]").forEach((input) => {
  input.addEventListener("input", () => {
    config[input.dataset.setting] = Number(input.value);
    saveConfig();
    refreshControls();
    resetBall();
  });
});
$("defaultsButton").addEventListener("click", () => {
  Object.assign(config, DEFAULTS);
  saveConfig();
  refreshControls();
  resetBall();
  showMessage(t("resetSettings"));
});
$("languageButton").addEventListener("click", () => {
  currentLang = currentLang === "hr" ? "en" : "hr";
  siteStorage.set(keys.language, currentLang);
  localize();
});
$("themeButton").addEventListener("click", () => {
  themePreference =
    themePreference === "auto"
      ? currentTheme === "light"
        ? "dark"
        : "light"
      : themePreference === "light"
        ? "dark"
        : "auto";
  siteStorage.set(keys.theme, themePreference);
  applyAppearance();
  localize();
});
$("contrastButton").addEventListener("click", () => {
  currentContrast = currentContrast === "high" ? "normal" : "high";
  siteStorage.set(keys.contrast, currentContrast);
  applyAppearance();
  localize();
});
lightQuery.addEventListener("change", () => {
  if (themePreference === "auto") {
    applyAppearance();
    localize();
  }
});
contrastQuery.addEventListener("change", () => {
  if (!siteStorage.get(keys.contrast)) {
    currentContrast = contrastQuery.matches ? "high" : "normal";
    applyAppearance();
    localize();
  }
});
window.addEventListener("storage", (event) => {
  if ([keys.language, keys.theme, keys.contrast].includes(event.key)) {
    readPreferences();
    localize();
  }
});
window.addEventListener("resize", resize);
loadConfig();
stats.best = safeBest();
readPreferences();
localize();
resetBall();
updateStats();
resize();
requestAnimationFrame(animate);
