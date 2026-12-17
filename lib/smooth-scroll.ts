import type Lenis from "lenis";

/** Instance Lenis partagée, pour remonter en haut de page à chaque changement de page. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Remonte tout en haut, sans animation (sauf si l'adresse vise une ancre). */
export function resetScroll() {
  if (window.location.hash) return;
  instance?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}
