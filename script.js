const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const modal = document.getElementById("inquiryModal");
const productName = document.getElementById("productName");
const inquiryButtons = document.querySelectorAll(".inquiry-btn");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
const heroProductTrack = document.getElementById("heroProductTrack");
const heroProductPrev = document.getElementById("heroProductPrev");
const heroProductNext = document.getElementById("heroProductNext");
const heroProductDots = document.getElementById("heroProductDots");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}

updateHeader();
window.addEventListener("scroll", updateHeader);

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navItems.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isActive);
        link.toggleAttribute("aria-current", isActive);
      });
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  }
);

navItems.forEach((link) => {
  const section = document.querySelector(link.getAttribute("href"));
  if (section) {
    sectionObserver.observe(section);
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

document.querySelectorAll("[data-product-slug]").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest(".inquiry-btn")) return;
    window.location.href = `product.html?product=${card.dataset.productSlug}`;
  });

  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (event.target.closest(".inquiry-btn")) return;
    event.preventDefault();
    window.location.href = `product.html?product=${card.dataset.productSlug}`;
  });
});

if (heroProductTrack && heroProductPrev && heroProductNext && heroProductDots) {
  const productSlides = Array.from(heroProductTrack.children);
  let heroProductIndex = 0;
  let heroProductTimer;

  function visibleProductCards() {
    if (window.innerWidth <= 620) return 1;
    if (window.innerWidth <= 1080) return 2;
    return 3;
  }

  function maxProductIndex() {
    return Math.max(productSlides.length - visibleProductCards(), 0);
  }

  function createProductDots() {
    heroProductDots.innerHTML = "";
    for (let index = 0; index <= maxProductIndex(); index += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show export product group ${index + 1}`);
      dot.addEventListener("click", () => {
        heroProductIndex = index;
        updateHeroProductSlider();
        restartHeroProductSlider();
      });
      heroProductDots.appendChild(dot);
    }
  }

  function updateHeroProductSlider() {
    heroProductIndex = Math.min(heroProductIndex, maxProductIndex());
    const slide = productSlides[0];
    const gap = parseFloat(getComputedStyle(heroProductTrack).gap) || 0;
    const offset = heroProductIndex * (slide.offsetWidth + gap);
    heroProductTrack.style.transform = `translateX(-${offset}px)`;

    Array.from(heroProductDots.children).forEach((dot, index) => {
      dot.classList.toggle("active", index === heroProductIndex);
    });
  }

  function moveHeroProductSlider(direction) {
    const nextIndex = heroProductIndex + direction;
    heroProductIndex = nextIndex > maxProductIndex() ? 0 : nextIndex < 0 ? maxProductIndex() : nextIndex;
    updateHeroProductSlider();
  }

  function restartHeroProductSlider() {
    window.clearInterval(heroProductTimer);
    heroProductTimer = window.setInterval(() => moveHeroProductSlider(1), 3600);
  }

  heroProductPrev.addEventListener("click", () => {
    moveHeroProductSlider(-1);
    restartHeroProductSlider();
  });

  heroProductNext.addEventListener("click", () => {
    moveHeroProductSlider(1);
    restartHeroProductSlider();
  });

  window.addEventListener("resize", () => {
    createProductDots();
    updateHeroProductSlider();
  });

  createProductDots();
  updateHeroProductSlider();
  restartHeroProductSlider();
}

function openModal(selectedProduct) {
  productName.value = selectedProduct;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("modalName").focus(), 120);
}

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

inquiryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.product);
  });
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    
    const formData = new FormData(form);
    let messageText = "";
    
    if (form.querySelector("#productName")) {
      messageText = `*New Product Inquiry*\n\n*Product:* ${formData.get("productName")}\n*Name:* ${formData.get("modalName")}\n*Email:* ${formData.get("modalEmail")}\n*Requirement:* ${formData.get("modalMessage")}`;
    } else {
      messageText = `*New Contact Inquiry*\n\n*Name:* ${formData.get("name")}\n*Email:* ${formData.get("email")}\n*Message:* ${formData.get("message")}`;
    }
    
    const whatsappUrl = `https://wa.me/919484496241?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, "_blank");

    form.reset();
    if (modal && modal.classList.contains("active")) {
      closeModal();
    }
  });
});
