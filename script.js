// ==============================
// AL-NASHIH MADU
// MAIN JAVASCRIPT
// ==============================

const ADMIN_WA = "6285760906771";

// DATA KATALOG PRODUK
const products = [
  {
    name: "Madu Akasia",
    category: "madu",
    image: "images/madu-akasia-2.jpeg",
    sizes: [
      { size: "150 gram", price: 20000 },
      { size: "250 gram", price: 30000 },
      { size: "500 gram", price: 50000 },
      { size: "1 kg", price: 80000 }
    ]
  },
  {
    name: "Madu Multiflora",
    category: "madu",
    image: "images/madu-multifora-2.jpeg",
    sizes: [
      { size: "1 kg", price: 90000 }
    ]
  },
  {
    name: "Madu Randu Super",
    category: "madu",
    image: "images/madu-randu-super-2.jpeg",
    sizes: [
      { size: "1 kg", price: 120000 }
    ]
  },
  {
    name: "Madu Liar Dorsata",
    category: "madu",
    image: "images/madu-liar-apis-dorsata-2.jpeg",
    sizes: [
      { size: "250 gram", price: 50000 },
      { size: "500 gram", price: 80000 },
      { size: "1 kg", price: 150000 }
    ]
  },
  {
    name: "Madu Sarang Dorsata",
    category: "sarang",
    image: "images/madu-sarang-2.jpeg",
    sizes: [
      { size: "350 gram", price: 80000 }
    ]
  },
  {
    name: "Bawang Putih Tunggal",
    category: "madu",
    image: "images/madu-bawang-putih-tunggal-2.jpeg",
    sizes: [
      { size: "325 gram", price: 60000 }
    ]
  }
];

// FORMAT RUPIAH
const rupiah = value =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

// ==============================
// KATALOG PRODUK
// ==============================

const productGrid = document.getElementById("productGrid");

function renderProducts(category = "all") {
  if (!productGrid) return;

  const filtered = products.filter(product =>
    category === "all" || product.category === category
  );

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">

      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="product-info">

        <span class="product-tag">
          AL-NASHIH MADU
        </span>

        <h3>${product.name}</h3>

        <p>
          Tersedia ${product.sizes.map(item => item.size).join(", ")}
        </p>

        <div class="price-list">
          ${product.sizes.map(item => `
            <div class="price-row">
              <span>${item.size}</span>
              <strong>${rupiah(item.price)}</strong>
            </div>
          `).join("")}
        </div>

        <button
          class="buy-button"
          data-buy="${product.name}"
        >
          Pesan Produk ↗
        </button>

      </div>
    </article>
  `).join("");
}

renderProducts();

// ==============================
// FILTER PRODUK
// ==============================

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    renderProducts(button.dataset.filter || "all");

  });
});

let selectedProduct = null;
let cart = [];

function openDetail(name, image, description, price) {
  selectedProduct = {
    name,
    image,
    description,
    price: Number(price)
  };

  document.getElementById("detailImage").src = image;
  document.getElementById("detailName").textContent = name;
  document.getElementById("detailDescription").textContent = description;
  document.getElementById("detailPrice").textContent =
    "Rp " + selectedProduct.price.toLocaleString("id-ID");

  document.getElementById("detailQty").value = 1;
  document.getElementById("productDetail").classList.add("open");
}

function closeDetail() {
  document.getElementById("productDetail").classList.remove("open");
}

function changeQty(amount) {
  const input = document.getElementById("detailQty");
  input.value = Math.max(1, Number(input.value || 1) + amount);
}

function addToCart() {
  if (!selectedProduct) return;

  const qty = Math.max(
    1,
    parseInt(document.getElementById("detailQty").value) || 1
  );

  const existing = cart.find(
    item => item.name === selectedProduct.name
  );

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      ...selectedProduct,
      qty
    });
  }

  updateCart();
  closeDetail();
  alert("Produk berhasil ditambahkan ke keranjang!");
}

function updateCart() {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    count += item.qty;

    container.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${escapeHTML(item.name)}</strong>
          <p>${item.qty} × Rp ${item.price.toLocaleString("id-ID")}</p>
          <strong>Rp ${subtotal.toLocaleString("id-ID")}</strong>
        </div>
        <button onclick="removeCart(${index})">Hapus</button>
      </div>
    `;
  });

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent =
    "Total: Rp " + total.toLocaleString("id-ID");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function removeCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function openCart() {
  updateCart();
  document.getElementById("cartModal").classList.add("open");
}

function closeCart() {
  document.getElementById("cartModal").classList.remove("open");
}

function checkoutCart() {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const message = cart.map(item =>
    `${item.name} (${item.qty} pcs) - Rp ${
      (item.price * item.qty).toLocaleString("id-ID")
    }`
  ).join("\n");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  const text = encodeURIComponent(
    "Halo, saya ingin memesan:\n\n" +
    message +
    "\n\nTotal: Rp " + total.toLocaleString("id-ID")
  );

  // Ganti dengan nomor WhatsApp bisnis milikmu.
  window.open("https://wa.me/62XXXXXXXXXX?text=" + text, "_blank");
}

// ==============================
// MODAL CHECKOUT
// ==============================

const modal = document.getElementById("checkoutModal");
const closeModal = document.getElementById("closeModal");
const productSelect = document.getElementById("produkPilihan");
const sizeSelect = document.getElementById("ukuran");
const quantityInput = document.getElementById("jumlah");
const totalElement = document.getElementById("orderTotal");

function updateSizes() {
  if (!productSelect || !sizeSelect) return;

  const selected = products.find(
    p => p.name === productSelect.value
  );

  if (!selected) return;

  sizeSelect.innerHTML = selected.sizes.map((item, index) => `
    <option value="${index}">
      ${item.size} - ${rupiah(item.price)}
    </option>
  `).join("");

  updateTotal();
}

function updateTotal() {
  if (!productSelect || !sizeSelect || !quantityInput || !totalElement) return;

  const selected = products.find(
    p => p.name === productSelect.value
  );

  if (!selected) return;

  const size = selected.sizes[Number(sizeSelect.value)];

  if (!size) return;

  const quantity = Math.max(
    1,
    Number(quantityInput.value) || 1
  );

  totalElement.textContent =
    `Total: ${rupiah(size.price * quantity)}`;
}

function openCheckout(productName = "") {
    if (!modal || !productSelect) return;

    productSelect.innerHTML = products.map(p => `
        <option value="${p.name}">
            ${p.name}
        </option>
    `).join("");

    if (products.some(p => p.name === productName)) {
        productSelect.value = productName;
    }

    if (quantityInput) {
        quantityInput.value = 1;
    }

    updateSizes();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    const modalBox = modal.querySelector(".modal-box");

    if (modalBox) {
        // Izinkan scroll di dalam modal,
        // jangan diteruskan ke Lenis
        modalBox.setAttribute("data-lenis-prevent", "");

        modalBox.scrollTop = 0;
    }

    if (lenis) {
        lenis.stop();
    }

    document.getElementById("nama")?.focus({
        preventScroll: true
    });
}

function hideCheckout() {
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  if (lenis) {
    lenis.start();
  }
}

// TOMBOL PESAN
document.addEventListener("click", event => {
  const buyButton = event.target.closest("[data-buy]");

  if (buyButton) {
    openCheckout(buyButton.dataset.buy);
  }
});

// TUTUP MODAL
closeModal?.addEventListener("click", hideCheckout);

document.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", hideCheckout);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    hideCheckout();
  }
});

productSelect?.addEventListener("change", updateSizes);
sizeSelect?.addEventListener("change", updateTotal);
quantityInput?.addEventListener("input", updateTotal);

// ==============================
// CHECKOUT WHATSAPP
// ==============================

document.getElementById("orderForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const nomor = document.getElementById("nomor").value.trim();

  const product = products.find(
    p => p.name === productSelect.value
  );

  if (!product) return;

  const size = product.sizes[Number(sizeSelect.value)];
  const quantity = Number(quantityInput.value);
  const catatan = document.getElementById("catatan").value.trim();

  if (!nama || !nomor || !size || !Number.isInteger(quantity) || quantity < 1) {
    alert("Mohon lengkapi data pemesanan dengan benar.");
    return;
  }

  const total = size.price * quantity;

  const message = `Assalamualaikum Al-Nashih Madu.

Saya ingin melakukan pemesanan:

Nama: ${nama}
Nomor WhatsApp: ${nomor}
Produk: ${product.name}
Ukuran: ${size.size}
Harga satuan: ${rupiah(size.price)}
Jumlah: ${quantity}
Total sementara: ${rupiah(total)}
Catatan: ${catatan || "-"}

Mohon konfirmasi ketersediaan dan informasi pengiriman. Terima kasih.`;

  const url = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
});

// ==============================
// MOBILE MENU
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(navMenu.classList.contains("open"))
    );
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

}

// ==============================
// LENIS SMOOTH SCROLL
// ==============================

let lenis;

if (
  window.Lenis &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

}

// ==============================
// GSAP SCROLL ANIMATION
// ==============================

if (
  window.gsap &&
  window.ScrollTrigger &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

  gsap.registerPlugin(ScrollTrigger);

  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
  }

  // REVEAL SECTION
  gsap.utils.toArray(".reveal").forEach(element => {

    gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        once: true
      }
    });

  });

  // CARD ANIMATION
  gsap.utils.toArray(
    ".product-card, .benefit-card, .process-card, .legal-card, .testimonial-card"
  ).forEach(element => {

    gsap.from(element, {
      opacity: 0,
      y: 35,
      duration: 0.7,
      ease: "power2.out",

      scrollTrigger: {
        trigger: element,
        start: "top 90%",
        once: true
      }
    });

  });

  // HEADING ANIMATION
  gsap.utils.toArray(".section-heading h2").forEach(heading => {

    gsap.from(heading, {
      opacity: 0,
      y: 25,
      duration: 0.8,
      ease: "power2.out",

      scrollTrigger: {
        trigger: heading,
        start: "top 90%",
        once: true
      }
    });

  });

}

// ==============================
// FOOTER YEAR
// ==============================

const footerYear = document.querySelector("footer > small");

if (footerYear) {
  footerYear.textContent =
    `© ${new Date().getFullYear()} Al-Nashih Madu. Semua hak dilindungi.`;
}
// ==============================
// NAVIGASI ARTIKEL MOBILE
// ==============================

const articleGrid = document.querySelector(".article-grid");
const articlePrev = document.getElementById("articlePrev");
const articleNext = document.getElementById("articleNext");

if (articleGrid && articlePrev && articleNext) {

  const cards = articleGrid.querySelectorAll(".article-card");

  let currentIndex = 0;

  function showArticle(index) {

    currentIndex = Math.max(
      0,
      Math.min(index, cards.length - 1)
    );

    const card = cards[currentIndex];

    if (!card) return;

    articleGrid.scrollTo({
      left: card.offsetLeft - cards[0].offsetLeft,
      behavior: "smooth"
    });

  }

  articleNext.addEventListener("click", () => {
    showArticle(currentIndex + 1);
  });

  articlePrev.addEventListener("click", () => {
    showArticle(currentIndex - 1);
  });

}