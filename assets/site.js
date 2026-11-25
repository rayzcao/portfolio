"use strict";

document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

function closeMenu() {
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia("(min-width: 721px)").addEventListener("change", closeMenu);

const spotlight = document.querySelector(".spotlight");
if (spotlight) {
  const slides = [...spotlight.querySelectorAll("[data-slide]")];
  const caption = spotlight.querySelector(".spot-caption a");
  const detail = spotlight.querySelector(".spot-caption .meta");
  const count = spotlight.querySelector(".figure-count");
  let current = 0;
  spotlight.querySelector(".spot-controls").hidden = false;
  spotlight.querySelectorAll("button[data-step]").forEach((button) => {
    button.addEventListener("click", () => {
      slides[current].hidden = true;
      current = (current + Number(button.dataset.step) + slides.length) % slides.length;
      const slide = slides[current];
      slide.hidden = false;
      caption.href = slide.href;
      caption.textContent = slide.dataset.title;
      detail.textContent = slide.dataset.detail;
      count.textContent = String(current + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    });
  });
}

const viewer = document.querySelector(".viewer");
if (viewer && typeof viewer.showModal === "function") {
  const images = [...document.querySelectorAll("a[data-zoom]")];
  const preview = viewer.querySelector("img");
  const caption = viewer.querySelector("figcaption");
  const counter = viewer.querySelector(".viewer-toolbar strong");
  let current = 0;

  function showImage(index) {
    current = (index + images.length) % images.length;
    const link = images[current];
    preview.src = link.href;
    preview.alt = link.querySelector("img").alt;
    caption.textContent = link.closest("figure").querySelector("figcaption").textContent.trim();
    counter.textContent = (current + 1) + " of " + images.length;
  }

  images.forEach((link, index) => link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showImage(index);
    viewer.showModal();
  }));
  viewer.querySelectorAll("[data-step]").forEach((button) => {
    button.hidden = images.length < 2;
    button.addEventListener("click", () => showImage(current + Number(button.dataset.step)));
  });
  viewer.querySelector(".close-viewer").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showImage(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
}

document.querySelectorAll("details[data-embed]").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (!details.open || details.querySelector("iframe")) return;
    const frame = document.createElement("iframe");
    frame.src = details.dataset.embed;
    frame.title = details.querySelector("summary").textContent;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    details.querySelector(".embed-slot").append(frame);
  });
});
