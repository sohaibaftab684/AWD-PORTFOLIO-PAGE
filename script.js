const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  toggleBtn.textContent = body.classList.contains("light-mode") ? "☀️" : "🌙";
});

// Scroll reveal animation
const revealElements = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight / 1.3;
  revealElements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add("visible");
    }
  });
});


