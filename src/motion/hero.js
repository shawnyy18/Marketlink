import { gsap } from "gsap";
import { motionTokens } from "./tokens.js";

const desktopOrigins = {
  snacks: { x: -92, y: 68, rotation: -10, scale: 0.82 },
  drink: { x: 16, y: 118, rotation: 7, scale: 0.78 },
  bottle: { x: 92, y: 55, rotation: 11, scale: 0.82 },
  cookie: { x: 112, y: 36, rotation: 8, scale: 0.86 },
  chocolate: { x: -96, y: 28, rotation: -8, scale: 0.86 },
};

const mobileOrigins = {
  snacks: { x: -34, y: 38, rotation: -6, scale: 0.9 },
  drink: { x: 0, y: 58, rotation: 4, scale: 0.88 },
  bottle: { x: 34, y: 32, rotation: 6, scale: 0.9 },
  cookie: { x: 38, y: 24, rotation: 5, scale: 0.92 },
  chocolate: { x: -34, y: 18, rotation: -5, scale: 0.92 },
};

const nodeMoments = {
  snacks: 0.4,
  beverages: 0.52,
  chocolates: 0.7,
};

function installPointerDepth(stage, products) {
  const depth = { snacks: -5, drink: 8, bottle: 12, cookie: 6, chocolate: -8 };

  function move(event) {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    products.forEach((product) => {
      const amount = depth[product.dataset.heroProduct] ?? 5;
      gsap.to(product, {
        x: x * amount,
        y: y * amount * 0.55,
        duration: 0.62,
        ease: motionTokens.ease.settle,
        overwrite: "auto",
      });
    });
  }

  function reset() {
    gsap.to(products, { x: 0, y: 0, duration: 0.72, ease: motionTokens.ease.settle, overwrite: "auto" });
  }

  stage.addEventListener("pointermove", move, { passive: true });
  stage.addEventListener("pointerleave", reset);

  return () => {
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", reset);
  };
}

export function initHeroMotion() {
  const hero = document.querySelector("[data-motion-hero]");
  if (!hero) return () => {};

  const stage = hero.querySelector(".hero-visual");
  const panel = hero.querySelector("[data-hero-panel]");
  const route = hero.querySelector("[data-hero-route]");
  const titleLines = gsap.utils.toArray("[data-hero-title]", hero);
  const copy = gsap.utils.toArray("[data-hero-copy]", hero);
  const products = gsap.utils.toArray("[data-hero-product]", hero);
  const nodes = gsap.utils.toArray("[data-hero-node]", hero);
  const seal = hero.querySelector("[data-hero-seal]");
  const label = hero.querySelector("[data-hero-label]");
  const match = gsap.matchMedia();
  let removePointerDepth = () => {};

  hero.dataset.motionState = "ready";

  match.add(
    {
      desktop: "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
      mobile: "(max-width: 860px) and (prefers-reduced-motion: no-preference)",
      pointer: "(hover: hover) and (pointer: fine)",
    },
    (context) => {
      const { desktop, pointer } = context.conditions;
      const origins = desktop ? desktopOrigins : mobileOrigins;
      const routeLength = route.getTotalLength();

      hero.dataset.motionState = "running";
      gsap.set(route, { strokeDasharray: routeLength, strokeDashoffset: routeLength });

      const timeline = gsap.timeline({
        defaults: { ease: motionTokens.ease.enter },
        onComplete: () => {
          hero.dataset.motionState = "complete";
          gsap.set([...titleLines, ...copy, ...products, ...nodes, seal, label, panel, route], {
            clearProps: "transform,opacity,visibility,clipPath,strokeDasharray,strokeDashoffset,willChange",
          });
          if (desktop && pointer) removePointerDepth = installPointerDepth(stage, products);
        },
      });

      timeline
        .addLabel("frame", 0)
        .fromTo(
          panel,
          { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", willChange: "clip-path" },
          { clipPath: "polygon(11% 0, 100% 0, 100% 100%, 0 100%, 0 16%)", duration: 0.82 },
          "frame",
        )
        .fromTo(
          titleLines,
          { yPercent: 112, opacity: 0, willChange: "transform, opacity" },
          { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.075 },
          "frame+=0.06",
        )
        .fromTo(
          copy,
          { y: desktop ? 18 : 10, opacity: 0, willChange: "transform, opacity" },
          { y: 0, opacity: 1, duration: motionTokens.duration.copy, stagger: motionTokens.stagger.copy },
          "frame+=0.18",
        )
        .fromTo(
          route,
          { strokeDashoffset: routeLength },
          { strokeDashoffset: 0, duration: motionTokens.duration.route, ease: motionTokens.ease.route },
          "frame+=0.22",
        );

      products.forEach((product, index) => {
        const origin = origins[product.dataset.heroProduct];
        timeline.fromTo(
          product,
          { ...origin, opacity: 0, transformOrigin: "50% 92%", willChange: "transform, opacity" },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: motionTokens.duration.product,
            ease: motionTokens.ease.enter,
          },
          `frame+=${0.24 + index * motionTokens.stagger.product}`,
        );
      });

      nodes.forEach((node) => {
        timeline.fromTo(
          node,
          { y: 8, scale: 0.82, opacity: 0, willChange: "transform, opacity" },
          { y: 0, scale: 1, opacity: 1, duration: 0.42 },
          `frame+=${nodeMoments[node.dataset.heroNode] ?? 0.58}`,
        );
      });

      timeline
        .fromTo(
          seal,
          { scale: 0.72, rotation: -13, opacity: 0, willChange: "transform, opacity" },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.68 },
          "frame+=0.48",
        )
        .fromTo(
          label,
          { x: -14, opacity: 0, willChange: "transform, opacity" },
          { x: 0, opacity: 1, duration: 0.48 },
          "frame+=0.64",
        );

      return () => {
        removePointerDepth();
        removePointerDepth = () => {};
        timeline.revert();
      };
    },
  );

  return () => {
    removePointerDepth();
    match.revert();
    delete hero.dataset.motionState;
  };
}
