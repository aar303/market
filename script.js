const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".links");
const filters = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".products .card");
const form = document.querySelector(".contact-form");
const note = document.querySelector(".note");
const year = document.getElementById("year");
const images = document.querySelectorAll("img");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

if (filters.length && productCards.length) {
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.category;

      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      productCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const showCard = selectedCategory === "all" || cardCategory === selectedCategory;
        card.style.display = showCard ? "block" : "none";
      });
    });
  });
}

if (form && note) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    note.textContent = "Thank you! We will contact you shortly.";
    form.reset();
  });
}

if (year) {
  year.textContent = String(new Date().getFullYear());
}

if (images.length) {
  images.forEach((img) => {
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      const fallbackText = encodeURIComponent(img.alt || "Local Market Image");
      img.onerror = null;
      img.src = `https://placehold.co/800x500/1f2027/d2b883?text=${fallbackText}`;
    });
  });
}
