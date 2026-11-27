(() => {
 const items = document.querySelectorAll('.reveal');
 if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { items.forEach(x => x.classList.add('is-visible')); return; }
 const observer = new IntersectionObserver(entries => entries.forEach(entry => {
   if (entry.isIntersecting) entry.target.classList.add('is-visible');
   else if (entry.target.closest('.hero')) entry.target.classList.remove('is-visible');
 }), {threshold:.16});
 items.forEach(item => observer.observe(item));
})();
