// Balam Studio — comportamiento
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  // Aparición al hacer scroll (solo si el navegador no soporta animation-timeline)
  var supportsTimeline = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var items = document.querySelectorAll('.reveal');
  if (!supportsTimeline && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
  // Año actual en el pie de página
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
