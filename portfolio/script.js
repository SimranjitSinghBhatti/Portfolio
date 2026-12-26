const menuButton = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
  navLinks.classList.toggle("show", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuButton.closest(".navbar").classList.add("menu-ready");
menuButton.addEventListener("click", () => {
  setMenuOpen(!navLinks.classList.contains("show"));
});

navLinks.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && navLinks.classList.contains("show")) {
    setMenuOpen(false);
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("show")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const progressBar = document.querySelector(".scroll-progress");
let progressFrame = 0;

function drawScrollProgress() {
  progressFrame = 0;
  const page = document.documentElement;
  const scrollableHeight = page.scrollHeight - page.clientHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progressBar.style.setProperty("--scroll-progress", Math.min(1, Math.max(0, progress)));
}

function requestProgressUpdate() {
  if (!reducedMotion.matches && !progressFrame) {
    progressFrame = window.requestAnimationFrame(drawScrollProgress);
  }
}

function syncMotionPreference() {
  progressBar.hidden = reducedMotion.matches;
  requestProgressUpdate();
}

window.addEventListener("scroll", requestProgressUpdate, { passive: true });
window.addEventListener("resize", requestProgressUpdate);
reducedMotion.addEventListener("change", syncMotionPreference);
syncMotionPreference();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-in");
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });

  document.querySelectorAll(".about-card, .skill-card, .project-card").forEach((card) => {
    revealObserver.observe(card);
  });
}

document.querySelectorAll("[data-glow]").forEach((card) => {
  function resetGlow() {
    card.style.removeProperty("--glow-x");
    card.style.removeProperty("--glow-y");
  }

  card.addEventListener("pointermove", (event) => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType === "touch") {
      return;
    }

    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
  });

  card.addEventListener("pointerleave", resetGlow);
  reducedMotion.addEventListener("change", resetGlow);
  finePointer.addEventListener("change", resetGlow);
});
