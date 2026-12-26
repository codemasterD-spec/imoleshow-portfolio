
// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuButton.addEventListener("click", () => {
  navbar.classList.toggle("open");

  menuButton.textContent = navbar.classList.contains("open")
    ? "✕"
    : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

// PORTFOLIO FILTERS

const filterButtons = document.querySelectorAll(".filter");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    galleryItems.forEach(item => {

      const category = item.dataset.category;

      if (
        selectedFilter === "all" ||
        selectedFilter === category
      ) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }

    });

  });

});

// SHOWREEL BUTTON

const playButton = document.querySelector("#playButton");

playButton.addEventListener("click", () => {

  alert(
    "Welcome to the IMOLESHOW Showreel! Add your video here when it's ready."
  );

});

// AUTOMATIC FOOTER YEAR

document.querySelector("#year").textContent =
  new Date().getFullYear();

// SIMPLE SCROLL ANIMATION

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }

  });

}, {
  threshold: 0.15
});

document.querySelectorAll(
  ".service-card, .gallery-item, .about-grid, .contact-grid"
).forEach(element => {
  observer.observe(element);
});
