"use strict";

const builds = {
  windows: {
    url: "https://github.com/SoloMainDeveloper/freeze-frame-site/releases/download/v1.1.0/StopKadr-Setup-1.1.0.exe",
    label: "Windows x64",
    description: "Установщик · EXE",
  },
  "mac-arm": {
    url: "https://github.com/SoloMainDeveloper/freeze-frame-site/releases/download/v1.1.0/StopKadr-1.1.0-macos-arm64.dmg",
    label: "Apple Silicon",
    description: "Образ диска · DMG",
  },
  "mac-intel": {
    url: "https://github.com/SoloMainDeveloper/freeze-frame-site/releases/download/v1.1.0/StopKadr-1.1.0-macos-intel.dmg",
    label: "Intel",
    description: "Образ диска · DMG",
  },
};

for (const [id, build] of Object.entries(builds)) {
  if (!build || !build.url.startsWith("https://")) continue;
  const slot = document.querySelector(`[data-build="${id}"]`);
  const link = document.createElement("a");
  link.className = "build__link";
  link.href = build.url;
  link.setAttribute("aria-label", `Скачать для ${build.label}`);
  const copy = document.createElement("span");
  const title = document.createElement("strong");
  title.textContent = build.label;
  const details = document.createElement("small");
  details.textContent = build.description;
  copy.append(title, details);
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("width", "20");
  icon.setAttribute("height", "20");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4");
  icon.append(path);
  link.append(copy, icon);
  slot.replaceChildren(link);
}

const shots = [
  {
    file: "game-editor.png?v=68660dcd135f",
    title: "Редактор ведущего",
    caption: "Ведущий заранее загружает фотографии, выбирает фрагменты и вписывает ответы.",
    alt: "Редактор со списком фотографий, рамками фрагментов и полями ответов",
  },
  {
    file: "game-music.png?v=72b28ade960f",
    title: "Настройте музыку",
    caption: "Соберите плейлист, прослушайте композиции и расставьте их в нужном порядке.",
    alt: "Вкладка «Музыка» со списком композиций и проигрывателем",
  },
  {
    file: "game-themes.png?v=4fd39155b381",
    title: "Темы оформления",
    caption: "Выберите одну из шести тем и посмотрите, как она будет выглядеть на экране гостей.",
    alt: "Шесть тем экрана гостей и предпросмотр раунда в теме «Кинопремьера»",
  },
  {
    file: "wedding-first.png",
    title: "Первый фрагмент",
    caption: "Ведущий показывает фрагмент фотографии, а команды пробуют угадать, что осталось за кадром.",
    alt: "На экране гостей крупный фрагмент свадебного фото и два угаданных ответа",
  },
  {
    file: "wedding-reveal.png",
    title: "Раскрытие кадра",
    caption: "Гости видят фотографию целиком, ответы и начисленные за них очки.",
    alt: "Свадебная фотография целиком и четыре угаданных ответа с очками",
  },
  {
    file: "game-host.png?v=dbecbd135d32",
    phone: true,
    title: "Пульт ведущего",
    caption: "С телефона ведущий управляет раундом, отмечает верные ответы и начисляет очки командам.",
    alt: "Пульт в браузере телефона с этапами раунда и ответами команд",
  },
  {
    file: "game-results.png",
    title: "Итоги игры",
    caption: "После последнего раунда гости видят тройку победителей и итоговые очки всех участников.",
    alt: "Экран итогов с пьедесталом, очками участников и конфетти",
  },
  {
    file: "game-slideshow.png?v=bb7cf768839e",
    title: "Слайд-шоу с музыкой",
    caption: "Выберите фотографии, длительность показа и музыку. После итогов ведущий запускает слайд-шоу с пульта.",
    alt: "Настройки слайд-шоу с выбором фотографий, длительности, музыки и повтора",
  },
];

const choices = [...document.querySelectorAll("[data-shot]")];
const featureImage = document.querySelector("[data-feature-image]");
const featureTitle = document.querySelector("[data-feature-title]");
const featureCaption = document.querySelector("[data-feature-caption]");
// Reserve the tallest caption at the current width, including at browser zoom.
const captionSizes = document.createDocumentFragment();
for (const shot of shots) {
  const size = document.createElement("div");
  size.className = "showcase__copy-size";
  size.setAttribute("aria-hidden", "true");
  const title = document.createElement("strong");
  title.textContent = shot.title;
  const caption = document.createElement("span");
  caption.textContent = shot.caption;
  size.append(title, document.createElement("br"), caption);
  captionSizes.append(size);
}
featureCaption.parentElement.parentElement.append(captionSizes);
const viewer = document.querySelector("#photo-viewer");
const viewerImage = viewer.querySelector("[data-viewer-image]");
const viewerTitle = viewer.querySelector("[data-viewer-title]");
let current = 0;

function selectShot(index) {
  current = (index + shots.length) % shots.length;
  const shot = shots[current];
  const src = "./assets/" + shot.file;
  featureImage.src = src;
  featureImage.alt = shot.alt;
  featureImage.closest(".shot-device").toggleAttribute("data-phone", Boolean(shot.phone));
  featureTitle.textContent = shot.title;
  featureCaption.textContent = shot.caption;
  viewerTitle.textContent = shot.title;
  if (viewer.open) {
    viewerImage.src = src;
    viewerImage.alt = shot.alt;
    viewerImage.closest(".shot-device").toggleAttribute("data-phone", Boolean(shot.phone));
  }
  for (const choice of choices) {
    choice.setAttribute("aria-pressed", String(Number(choice.dataset.shot) === current));
  }
  // Reveal the active thumbnail in the mobile rail without scrolling the page.
  const selected = choices[current];
  const rail = selected.parentElement;
  const itemRect = selected.getBoundingClientRect();
  const railRect = rail.getBoundingClientRect();
  if (itemRect.left < railRect.left) rail.scrollLeft += itemRect.left - railRect.left;
  else if (itemRect.right > railRect.right) rail.scrollLeft += itemRect.right - railRect.right;
}

for (const choice of choices) {
  choice.addEventListener("click", () => selectShot(Number(choice.dataset.shot)));
}

for (const button of document.querySelectorAll("[data-enlarge]")) {
  button.addEventListener("click", () => {
    viewer.showModal();
    selectShot(current);
  });
}

viewer.querySelector("[data-close-viewer]").addEventListener("click", () => viewer.close());
for (const button of viewer.querySelectorAll("[data-step]")) {
  button.addEventListener("click", () => selectShot(current + Number(button.dataset.step)));
}
viewer.addEventListener("click", (event) => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
});
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    selectShot(current + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

const sectionJump = document.querySelector("[data-section-jump]");
const sections = ["game", "events", "download", "guide"].map(id => document.getElementById(id));

let jumpTarget;

function updateSectionJump() {
  const page = document.scrollingElement;
  const nearBottom = page.scrollHeight - page.clientHeight - page.scrollTop <= 24;
  const next = nearBottom ? null : sections.find(section => section.getBoundingClientRect().top > 12);
  const target = next ? "#" + next.id : "#page-top";
  if (jumpTarget === target) return;
  jumpTarget = target;
  sectionJump.toggleAttribute("data-up", !next);
  const label = next ? next.querySelector(".eyebrow").textContent : null;
  sectionJump.setAttribute("aria-label", label ? `Перейти к разделу «${label}»` : "Вернуться к началу страницы");
}

sectionJump.addEventListener("click", () => {
  updateSectionJump();
  if (location.hash === jumpTarget) document.getElementById(jumpTarget.slice(1)).scrollIntoView();
  else location.hash = jumpTarget;
});
sectionJump.hidden = false;
window.addEventListener("scroll", updateSectionJump, { passive: true });
window.addEventListener("resize", updateSectionJump);
window.addEventListener("pageshow", updateSectionJump);
updateSectionJump();
