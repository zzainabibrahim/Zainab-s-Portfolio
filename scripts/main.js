/* THEME TOGGLE */
const toggle = document.getElementById("theme-toggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");

  toggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀ Light Mode"
    : "🌙 Dark Mode";
};

/* SMOOTH SCROLL WITH OFFSET */
const navLinks = document.querySelectorAll(".nav-links a, .hero-buttons a");

navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offset = targetId === "#projects" ? 100 : 80; // Extra space for View Projects
      const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  });
});

/* HERO REVEAL ANIMATION */
window.addEventListener("load", () => {
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.classList.add("reveal-active");
  }
});

/* FORM SUBMIT */
document.getElementById("contact-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("form-status").textContent = "Message sent successfully! 🚀";
  document.getElementById("contact-form").reset();
});

