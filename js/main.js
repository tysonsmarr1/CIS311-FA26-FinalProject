

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector('#menu-button');
const mobileMenu = document.querySelector('#mobile-menu');
const menuClose = document.querySelector('#menu-close');


//=================Mobile Menu================

if (menuButton && mobileMenu && menuClose) {
  menuButton.addEventListener('click', () => {
    mobileMenu.showModal();
  });

  menuClose.addEventListener('click', () => {
    mobileMenu.close();
  });

  mobileMenu.addEventListener('close', () => {
    menuButton.setAttribute('aria-expanded', 'false');
  });

  mobileMenu.addEventListener('cancel', () => {
    menuButton.setAttribute('aria-expanded', 'false');
  });

  menuButton.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'true');
  });
}


// ===================== MOBILE SUBMENUS =====================

const submenuButtons = document.querySelectorAll('.mobile-submenu-toggle');

submenuButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const submenuId = button.getAttribute('aria-controls');
    const submenu = document.querySelector(`#${submenuId}`);

    if (!submenu) return;

    const isOpen = button.getAttribute('aria-expanded') === 'true';

    button.setAttribute('aria-expanded', String(!isOpen));
    submenu.classList.toggle('hidden', isOpen);
  });
});


// ===================== PRODUCT GALLERY =====================

const mainProductImage = document.querySelector("#main-product-image");
const productThumbnails = document.querySelectorAll(".product-thumbnail");
const galleryDots = document.querySelectorAll(".gallery-dot");
const galleryPrev = document.querySelector("#gallery-prev");
const galleryNext = document.querySelector("#gallery-next");

let currentImageIndex = 0;

function showProductImage(index) {
  if (!mainProductImage) return;

  // Go to the last image if we go before the first image
  if (index < 0) {
    index = productThumbnails.length - 1;
  }

  // Go back to the first image if we go past the last image
  if (index >= productThumbnails.length) {
    index = 0;
  }

  currentImageIndex = index;

  const thumbnail = productThumbnails[index];

  if (!thumbnail) return;

  // Get the full-size image from data-image
  const image = thumbnail.dataset.image;

  mainProductImage.src = image;

  // Update selected thumbnail
  productThumbnails.forEach((item) => {
    item.classList.remove("ring-2", "ring-purple");
  });

  thumbnail.classList.add("ring-2", "ring-purple");

  // Update mobile dots
  galleryDots.forEach((dot, dotIndex) => {
    dot.classList.remove("bg-purple");
    dot.classList.add("bg-line");

    if (dotIndex === currentImageIndex) {
      dot.classList.remove("bg-line");
      dot.classList.add("bg-purple");
    }
  });
}

// Thumbnail clicks
productThumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener("click", () => {
    showProductImage(index);
  });
});

// Dot clicks
galleryDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showProductImage(index);
  });
});

// Previous arrow
if (galleryPrev) {
  galleryPrev.addEventListener("click", () => {
    showProductImage(currentImageIndex - 1);
  });
}

// Next arrow
if (galleryNext) {
  galleryNext.addEventListener("click", () => {
    showProductImage(currentImageIndex + 1);
  });
}

// Start on the first image
showProductImage(0);