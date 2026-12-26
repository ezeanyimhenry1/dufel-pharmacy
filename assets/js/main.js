import {
  mapsEmbedUrl,
  mapsLinkUrl,
  siteConfig,
  whatsappUrl,
} from "./site-config.js";

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const yearEl = document.querySelector("[data-year]");

function applyContactFields() {
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const key = el.dataset.contact;
    const value = siteConfig[key];
    if (!value) return;

    if (el.tagName === "A") {
      if (key === "phoneDisplay") {
        el.textContent = value;
        el.setAttribute("href", siteConfig.phoneHref);
      } else if (key === "email") {
        el.textContent = value;
        el.setAttribute("href", `mailto:${value}`);
      } else if (key === "whatsappNumber") {
        el.textContent = "Chat on WhatsApp";
        el.setAttribute("href", whatsappUrl());
      } else {
        el.textContent = value;
      }
    } else {
      el.textContent = value;
    }
  });

  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    const preset = el.dataset.whatsapp;
    el.setAttribute("href", whatsappUrl(preset));
  });

  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.setAttribute("href", siteConfig.phoneHref);
  });

  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.setAttribute("href", mapsLinkUrl());
  });

  const mapFrame = document.querySelector("[data-map-embed]");
  if (mapFrame) {
    mapFrame.src = mapsEmbedUrl();
  }
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const match = link.dataset.nav === page;
    link.classList.toggle("is-active", match);
    if (match) link.setAttribute("aria-current", "page");
  });
}

function closeNav() {
  siteNav?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
}

if (siteNav && siteNav.parentElement !== document.body) {
  document.body.appendChild(siteNav);
}

navToggle?.addEventListener("click", () => {
  const open = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-open", open);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNav);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
});

if (yearEl) yearEl.textContent = String(new Date().getFullYear());

applyContactFields();
setActiveNav();

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();
  const composed = [
    `Hello ${siteConfig.shortName},`,
    name ? `My name is ${name}.` : "",
    phone ? `You can reach me on ${phone}.` : "",
    message,
  ]
    .filter(Boolean)
    .join(" ");

  window.open(whatsappUrl(composed), "_blank", "noopener");
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox img");
const lightboxCaption = document.querySelector(".lightbox figcaption");

function openLightbox(src, alt, caption) {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  if (lightboxCaption) lightboxCaption.textContent = caption || alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("nav-open");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("nav-open");
}

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    openLightbox(button.dataset.lightbox, button.dataset.alt, button.dataset.caption);
  });
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.closest("[data-lightbox-close]")) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});
