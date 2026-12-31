(() => {
  const players = () => document.querySelectorAll("video.site-study-video");
  document.addEventListener("play", event => {
    if (!event.target.matches("video.site-study-video")) return;
    players().forEach(player => {
      if (player !== event.target) player.pause();
    });
  }, true);
  function pauseHiddenPlayers() {
    players().forEach(player => {
      const section = player.closest(".part");
      if (section && (section.hidden || getComputedStyle(section).display === "none")) player.pause();
    });
  }
  const observer = new MutationObserver(pauseHiddenPlayers);
  document.querySelectorAll(".part").forEach(section => {
    observer.observe(section, { attributes: true, attributeFilter: ["hidden", "class"] });
  });
})();
