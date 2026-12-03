export function initCatalogMotion() {
  const grid = document.querySelector("[data-catalog-grid]");
  if (!grid) return () => {};

  let animations = [];

  const animateCards = ({ detail = { cause: "initial" } } = {}) => {
    const cards = [...grid.querySelectorAll("[data-product-card]")];
    const limit = detail.cause === "search" ? 8 : 12;
    const targets = detail.cause === "load-more" ? cards.slice(-limit) : cards.slice(0, limit);
    if (!targets.length) return;

    animations.forEach((animation) => animation.cancel());
    animations = [];
    grid.dataset.catalogMotion = "running";
    animations = targets.map((card, index) => card.animate([
      { transform: `translateY(${detail.cause === "search" ? 10 : 18}px)`, opacity: 0 },
      { transform: "translateY(0)", opacity: 1 },
    ], {
      duration: detail.cause === "search" ? 300 : 460,
      delay: index * (detail.cause === "search" ? 25 : 45),
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "none",
    }));
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (animations.every((animation) => animation.playState === "finished")) grid.dataset.catalogMotion = "complete";
    });
  };

  document.addEventListener("catalog:updated", animateCards);
  animateCards();

  return () => {
    document.removeEventListener("catalog:updated", animateCards);
    animations.forEach((animation) => animation.cancel());
    delete grid.dataset.catalogMotion;
  };
}
