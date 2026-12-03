import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionTokens } from "./tokens.js";

gsap.registerPlugin(ScrollTrigger);

const themes = {
  snapea: { background: "#dce9df", category: "Snacks" },
  koolers: { background: "#efe2c7", category: "Beverages" },
  goody: { background: "#d8e8e6", category: "Beverages" },
  wookie: { background: "#eadfd6", category: "Cookies & Wafers" },
  harry: { background: "#e5ddd3", category: "Chocolates" },
};

export function initProductStory() {
  const story = document.querySelector("[data-product-story]");
  if (!story) return () => {};

  const layout = story.querySelector(".story-layout");
  const stage = story.querySelector("[data-story-stage]");
  const route = story.querySelector("[data-story-route]");
  const number = story.querySelector("[data-story-number]");
  const category = story.querySelector("[data-story-category]");
  const products = gsap.utils.toArray("[data-story-product]", story);
  const steps = gsap.utils.toArray("[data-story-step]", story);
  const match = gsap.matchMedia();

  story.dataset.storyMotion = "ready";

  match.add("(min-width: 861px) and (prefers-reduced-motion: no-preference)", () => {
    const routeLength = route.getTotalLength();
    let activeIndex = -1;

    story.dataset.storyEnhanced = "true";
    story.dataset.storyMotion = "running";
    gsap.set(products, { autoAlpha: 0, xPercent: 22, yPercent: 8, rotation: 5, scale: 0.88 });
    gsap.set(products[0], { autoAlpha: 1, xPercent: 0, yPercent: 0, rotation: 0, scale: 1 });
    gsap.set(route, { strokeDasharray: routeLength, strokeDashoffset: routeLength });

    const setActiveStep = (index) => {
      if (index === activeIndex) return;
      activeIndex = index;
      steps.forEach((step, stepIndex) => step.classList.toggle("is-active", stepIndex === index));
      number.textContent = String(index + 1).padStart(2, "0");
      category.textContent = themes[steps[index].dataset.storyStep].category;
    };

    setActiveStep(0);

    const timeline = gsap.timeline({
      defaults: { ease: motionTokens.ease.settle },
      scrollTrigger: {
        trigger: layout,
        start: "top top+=84",
        end: "bottom bottom-=12%",
        scrub: 0.55,
        invalidateOnRefresh: true,
        onUpdate: (self) => setActiveStep(Math.min(steps.length - 1, Math.round(self.progress * (steps.length - 1)))),
        onLeave: () => { story.dataset.storyMotion = "complete"; },
        onEnterBack: () => { story.dataset.storyMotion = "running"; },
      },
    });

    timeline
      .addLabel("product-1", 0)
      .to(route, { strokeDashoffset: routeLength * 0.8, duration: 0.8, ease: "none" }, 0)
      .to(stage, { backgroundColor: themes.snapea.background, duration: 0.8 }, 0);

    products.slice(1).forEach((product, transitionIndex) => {
      const previous = products[transitionIndex];
      const key = product.dataset.storyProduct;
      const position = transitionIndex + 1;
      timeline
        .addLabel(`product-${position + 1}`, position)
        .to(previous, {
          autoAlpha: 0,
          xPercent: -22,
          yPercent: -5,
          rotation: -4,
          scale: 0.9,
          duration: 0.72,
        }, position - 0.18)
        .fromTo(product, {
          autoAlpha: 0,
          xPercent: 24,
          yPercent: 9,
          rotation: 5,
          scale: 0.87,
        }, {
          autoAlpha: 1,
          xPercent: 0,
          yPercent: 0,
          rotation: 0,
          scale: 1,
          duration: 0.82,
        }, position - 0.1)
        .to(route, {
          strokeDashoffset: routeLength * (0.8 - position * 0.2),
          duration: 0.78,
          ease: "none",
        }, position - 0.12)
        .to(stage, { backgroundColor: themes[key].background, duration: 0.78 }, position - 0.12);
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.revert();
      steps.forEach((step) => step.classList.remove("is-active"));
      gsap.set([...products, route, stage], { clearProps: "all" });
      delete story.dataset.storyEnhanced;
    };
  });

  return () => {
    match.revert();
    delete story.dataset.storyMotion;
    delete story.dataset.storyEnhanced;
  };
}
