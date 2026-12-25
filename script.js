// Fade-in animation on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

// Observe cards and about section
document.querySelectorAll(".card, .about").forEach(el => {
  observer.observe(el);
});
