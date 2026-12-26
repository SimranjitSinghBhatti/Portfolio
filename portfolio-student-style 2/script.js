// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  const isOpen = navLinks.classList.contains("show");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Show current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
