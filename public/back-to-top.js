(function () {
  function update() {
    document.querySelectorAll("[data-back-to-top]").forEach(button => {
      button.hidden = window.scrollY < 120;
    });
  }

  if (window.israGemBackToTopReady) {
    update();
    return;
  }
  window.israGemBackToTopReady = true;

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("pageshow", update);
  document.addEventListener("click", event => {
    if (!(event.target instanceof Element) || !event.target.closest("[data-back-to-top]")) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const firstLink = document.querySelector("#site-top a, header a");
    if (firstLink) firstLink.focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? "instant" : "smooth" });
  });
  update();
})();
