
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", function () {
  const menuIsOpen = navigation.classList.toggle("is-open");

  menuButton.setAttribute("aria-expanded", menuIsOpen);
  menuButton.setAttribute(
    "aria-label",
    menuIsOpen ? "Close navigation" : "Open navigation"
  );
});

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});


const themeButton = document.querySelector(".theme-toggle");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");

  const darkModeIsActive = document.body.classList.contains("dark-theme");

  themeButton.textContent = darkModeIsActive ? "☾" : "☀";
  themeButton.setAttribute(
    "aria-label",
    darkModeIsActive ? "Switch to light theme" : "Switch to dark theme"
  );
});

const galleryButtons = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeLightboxButton = document.querySelector(".lightbox-close");

galleryButtons.forEach(function (galleryButton) {
  galleryButton.addEventListener("click", function () {
    const imagePath = galleryButton.getAttribute("data-full");
    const imageAlt = galleryButton.querySelector("img").alt;

    lightboxImage.src = imagePath;
    lightboxImage.alt = imageAlt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

closeLightboxButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
