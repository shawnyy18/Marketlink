import { initHeroMotion } from "./hero.js";

export function initMotion() {
  const cleanups = [initHeroMotion()];

  return () => {
    cleanups.reverse().forEach((cleanup) => cleanup?.());
  };
}
