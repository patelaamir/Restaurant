document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("theme-toggle");
  themeBtn?.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });

  const images = document.querySelectorAll(".carousel-img");
  let current = 0;

  function showImage(index) {
    images.forEach((img, i) => {
      img.classList.toggle("active", i === index);
    });
  }

  setInterval(() => {
    current = (current + 1) % images.length;
    showImage(current);
  }, 4000);

  const filterButtons = document.querySelectorAll(".filter-controls button");
  const menuItems = document.querySelectorAll(".menu-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-category");

      menuItems.forEach((item) => {
        item.style.display =
          category === "all" || item.classList.contains(category)
            ? "block"
            : "none";
      });
    });
  });

  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
    } else {
      alert("Message sent successfully!");
      form.reset();
    }
  });
});
