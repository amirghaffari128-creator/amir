// Reveal animations replay when the visitor scrolls away and returns.
const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    } else {
      // Reset only the hero intro elements when they leave the viewport.
      // This makes the entrance sequence replay on upward/downward return.
      if (entry.target.closest(".hero")) entry.target.classList.remove("is-visible");
    }
  });
}, { threshold: 0.18, rootMargin: "0px 0px -4% 0px" });

revealItems.forEach((item) => observer.observe(item));

// If the chosen portrait file has not been added yet, keep the designed fallback visible.
const portrait = document.querySelector(".portrait-frame img");
const fallback = document.querySelector(".portrait-fallback");
if (portrait && fallback) {
  const showFallback = () => { fallback.style.display = "flex"; };
  const hideFallback = () => { fallback.style.display = "none"; };
  portrait.addEventListener("load", hideFallback);
  portrait.addEventListener("error", showFallback);
  if (portrait.complete && portrait.naturalWidth === 0) showFallback();
}

// Smooth anchor navigation, with a small gold interaction flash on click.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    document.documentElement.classList.add("interaction-flash");
    window.setTimeout(() => document.documentElement.classList.remove("interaction-flash"), 450);
  });
});
