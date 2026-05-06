const products = {
  "basmati-rice": {
    name: "Basmati Rice Premium Export",
    category: "Premium Rice Export",
    image: "https://unsplash.com/photos/WF2EogZ4JnE/download?force=true&w=1600",
    lead: "Aromatic long-grain basmati rice selected for premium international buyers, hospitality suppliers, and wholesale distributors.",
    overview: "Our basmati rice export program focuses on consistent grain length, refined aroma, clean processing, and buyer-ready packaging. Shipments can be planned for private label, bulk wholesale, and foodservice import requirements.",
    tags: ["Long Grain", "Aromatic", "Private Label", "Bulk Export"],
    specs: ["Premium polished and sortex-cleaned grades", "Consistent grain length and low broken percentage", "Moisture-controlled supply preparation", "Suitable for retail, horeca, and wholesale channels"],
    packaging: ["5 kg, 10 kg, 25 kg and 50 kg bags", "PP, BOPP, jute or buyer-branded packaging", "Palletized container loading available", "Custom documentation and labeling support"],
    applications: ["Retail rice brands", "Restaurants and catering groups", "Foodservice distributors", "Wholesale importers"],
    similar: ["non-basmati-rice", "wheat-grains", "pulses-dal"]
  },
  "non-basmati-rice": {
    name: "Non-Basmati Rice",
    category: "Bulk Rice Export",
    image: "https://unsplash.com/photos/D8PSaH0o7kk/download?force=true&w=1600",
    lead: "Reliable non-basmati rice supply for institutional buyers, wholesalers, processors, and global food distribution networks.",
    overview: "Non-basmati rice is supplied for buyers who need dependable volume, competitive pricing, and stable quality. We coordinate sourcing, inspection, packing, and export documentation for regular shipments.",
    tags: ["Bulk Supply", "Sortex Cleaned", "Food Grade", "Container Loads"],
    specs: ["Multiple grain varieties and broken percentages", "Cleaned and graded for export requirements", "Moisture and foreign matter checks", "Flexible shipment planning for recurring buyers"],
    packaging: ["25 kg and 50 kg PP bags", "Bulk palletized loading options", "Buyer label support", "FCL shipment coordination"],
    applications: ["Wholesale rice trading", "Food processing", "Institutional kitchens", "Relief and bulk food programs"],
    similar: ["basmati-rice", "wheat-grains", "pulses-dal"]
  },
  "wheat-grains": {
    name: "Wheat Grains",
    category: "Grain Commodity Export",
    image: "https://unsplash.com/photos/-nmnqrq7O1M/download?force=true&w=1600",
    lead: "Clean wheat grains prepared for flour mills, food manufacturers, feed processors, and commodity importers.",
    overview: "Our wheat grain export supply is built around quality screening, moisture control, and dependable sourcing. We support buyers requiring regular agricultural commodity movement across global trade routes.",
    tags: ["Cleaned Grain", "Mill Supply", "Bulk Commodity", "Export Grade"],
    specs: ["Screened and cleaned wheat grains", "Moisture-controlled loading preparation", "Food and processing-grade options", "Inspection and documentation support"],
    packaging: ["50 kg PP bags", "Bulk vessel or container shipment options", "Palletization on request", "Export documents as per buyer market"],
    applications: ["Flour milling", "Food manufacturing", "Animal feed processing", "Commodity trading"],
    similar: ["basmati-rice", "non-basmati-rice", "pulses-dal"]
  },
  "turmeric-powder": {
    name: "Turmeric Powder",
    category: "Spice Export",
    image: "https://unsplash.com/photos/X9OFBvUxW78/download?force=true&w=1600",
    lead: "Bright turmeric powder sourced for spice importers, food processors, private labels, and ingredient distributors.",
    overview: "Turmeric powder is supplied with focus on color, aroma, cleanliness, and export packaging. We support spice buyers looking for consistent supply and documentation-ready shipments.",
    tags: ["High Color", "Spice Grade", "Ingredient Supply", "Private Label"],
    specs: ["Fine powder texture", "Color and aroma consistency", "Food-grade processing standards", "Quality checks before shipment"],
    packaging: ["1 kg to 25 kg food-grade packs", "Bulk cartons and laminated pouches", "Private label options", "Moisture-protected export packing"],
    applications: ["Spice brands", "Food ingredient companies", "Ready meal manufacturers", "Wholesale spice distributors"],
    similar: ["red-chili", "cumin-seeds", "pulses-dal"]
  },
  "red-chili": {
    name: "Red Chili",
    category: "Spice Export",
    image: "https://unsplash.com/photos/7eSYtfR6V9E/download?force=true&w=1600",
    lead: "Whole and powdered red chili varieties selected for color, heat level, aroma, and export consistency.",
    overview: "Our red chili supply supports buyers who need dependable pungency, bright visual appeal, and stable export packaging. Options can be aligned to whole chili, crushed chili, or powder requirements.",
    tags: ["Whole Chili", "Chili Powder", "Color Grade", "Bulk Spice"],
    specs: ["Multiple heat and color grades", "Whole, crushed, or powdered forms", "Low foreign matter preparation", "Buyer specification matching"],
    packaging: ["5 kg, 10 kg and 25 kg packs", "Food-grade bags and cartons", "Moisture-controlled packing", "Private label support"],
    applications: ["Spice importers", "Sauce manufacturers", "Seasoning processors", "Wholesale distribution"],
    similar: ["turmeric-powder", "cumin-seeds", "pulses-dal"]
  },
  "cumin-seeds": {
    name: "Cumin Seeds",
    category: "Seed Spice Export",
    image: "https://unsplash.com/photos/11spFlIJ-Vk/download?force=true&w=1600",
    lead: "Clean aromatic cumin seeds supplied for spice brands, processors, wholesalers, and ingredient buyers.",
    overview: "Cumin seeds are prepared for export with attention to aroma, purity, and cleaning standards. We coordinate supply for bulk spice buyers and private label packers.",
    tags: ["Aromatic Seeds", "Sortex Cleaned", "Bulk Spice", "Food Grade"],
    specs: ["Cleaned cumin seed lots", "Aroma and purity focused selection", "Low foreign matter standards", "Whole seed bulk export"],
    packaging: ["10 kg, 25 kg and 50 kg bags", "Food-grade liner support", "Palletized loading available", "Custom labeling on request"],
    applications: ["Spice brands", "Ingredient distributors", "Food processors", "Wholesale traders"],
    similar: ["turmeric-powder", "red-chili", "pulses-dal"]
  },
  "pulses-dal": {
    name: "Pulses (Dal)",
    category: "Protein Commodity Export",
    image: "https://unsplash.com/photos/0P-RFP6Za4A/download?force=true&w=1600",
    lead: "Sorted lentils and pulses supplied for retail, foodservice, wholesale, and ethnic grocery import channels.",
    overview: "Our pulses export portfolio supports buyers needing stable quality, clean sorting, and flexible pack sizes. Supply can be arranged for dals, lentils, and other protein-rich pulses.",
    tags: ["Sorted Pulses", "Protein Rich", "Retail Packs", "Bulk Export"],
    specs: ["Cleaned and sorted pulse varieties", "Retail and wholesale grade options", "Low foreign matter preparation", "Food-grade handling"],
    packaging: ["1 kg retail packs to 50 kg bulk bags", "PP and laminated pouch options", "Private label support", "Container shipment planning"],
    applications: ["Retail grocery brands", "Foodservice supply", "Wholesale importers", "Food processors"],
    similar: ["basmati-rice", "non-basmati-rice", "wheat-grains"]
  },
  "raw-cotton": {
    name: "Raw Cotton",
    category: "Textile Raw Material Export",
    image: "https://unsplash.com/photos/64xejgIm15o/download?force=true&w=1600",
    lead: "Export-ready raw cotton fiber supplied for spinning mills, textile manufacturers, and industrial buyers.",
    overview: "Raw cotton supply is coordinated for textile buyers requiring dependable sourcing, quality visibility, and planned shipment cycles. We support trade documentation and loading coordination for export movement.",
    tags: ["Textile Fiber", "Mill Supply", "Raw Material", "Bulk Export"],
    specs: ["Raw cotton fiber for spinning and textile use", "Quality selection based on buyer requirement", "Bale-based shipment coordination", "Trade documentation support"],
    packaging: ["Compressed cotton bales", "Containerized shipment", "Buyer-specific load planning", "Export paperwork coordination"],
    applications: ["Spinning mills", "Textile manufacturing", "Industrial fiber use", "Commodity trading"],
    similar: ["wheat-grains", "refined-sugar", "pulses-dal"]
  },
  "refined-sugar": {
    name: "Refined Sugar",
    category: "Food Commodity Export",
    image: "https://unsplash.com/photos/ag8A8I-bhAM/download?force=true&w=1600",
    lead: "Commercial refined sugar supplied for food manufacturers, wholesale buyers, and import distributors.",
    overview: "Refined sugar exports are arranged for buyers who need clean, consistent, food-grade commodity supply. We support packaging, documentation, and container movement for commercial import needs.",
    tags: ["Food Grade", "Commercial Supply", "ICUMSA Options", "Bulk Export"],
    specs: ["Refined white sugar supply", "Food-grade commodity handling", "Commercial buyer specification support", "Inspection and documentation coordination"],
    packaging: ["25 kg and 50 kg bags", "Bulk container loading", "Palletization on request", "Buyer label options"],
    applications: ["Food production", "Beverage manufacturing", "Wholesale trade", "Bakery and confectionery supply"],
    similar: ["wheat-grains", "pulses-dal", "non-basmati-rice"]
  }
};

const params = new URLSearchParams(window.location.search);
const slug = params.get("product") || "basmati-rice";
const product = products[slug] || products["basmati-rice"];
const navToggle = document.getElementById("detailNavToggle");
const navLinks = document.getElementById("detailNavLinks");
const modal = document.getElementById("inquiryModal");
const productNameInput = document.getElementById("productName");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const detailInquiryBtn = document.getElementById("detailInquiryBtn");

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function renderList(id, items) {
  const list = document.getElementById(id);
  if (!list) return;
  list.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function openModal(selectedProduct) {
  productNameInput.value = selectedProduct;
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

function renderProduct() {
  document.title = `${product.name} | Aurex Global Trade`;
  document.getElementById("detailImage").src = product.image;
  document.getElementById("detailImage").alt = `${product.name} export product`;
  setText("detailCategory", product.category);
  setText("detailName", product.name);
  setText("detailLead", product.lead);
  setText("detailOverview", product.overview);
  document.getElementById("detailTags").innerHTML = product.tags.map((tag) => `<span>${tag}</span>`).join("");
  renderList("detailSpecs", product.specs);
  renderList("detailPackaging", product.packaging);
  renderList("detailApplications", product.applications);

  document.getElementById("similarProductsGrid").innerHTML = product.similar.map((similarSlug) => {
    const similar = products[similarSlug];
    return `
      <article class="similar-product-card reveal">
        <a href="product.html?product=${similarSlug}">
          <img src="${similar.image}" alt="${similar.name} export product">
          <div>
            <span>${similar.category}</span>
            <h3>${similar.name}</h3>
            <p>${similar.lead}</p>
          </div>
        </a>
        <button class="btn btn-product similar-inquiry-btn" type="button" data-product="${similar.name}">Inquire Now</button>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".similar-inquiry-btn").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.product));
  });
}

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

detailInquiryBtn.addEventListener("click", () => openModal(product.name));

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("active")) closeModal();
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
    if (modal && modal.classList.contains("active")) closeModal();
  });
});

renderProduct();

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

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
