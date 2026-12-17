"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { resetScroll } from "@/lib/smooth-scroll";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE = "expo.out";

/**
 * Animations au scroll, pour tout le site, pilotées par des attributs :
 * - data-anim="words"    titre découpé par <SplitWords>, les mots montent un à un
 * - data-anim="up"       apparaît en montant
 * - data-anim="stagger"  ses enfants apparaissent l'un après l'autre
 * - data-anim="image"    photo dévoilée de bas en haut, puis léger zoom arrière
 * - data-anim="parallax" photo qui glisse doucement pendant le scroll
 * - data-anim="hscroll"  défilement horizontal épinglé (ordinateur), piste = [data-hscroll-track]
 * L'état caché de départ est dans globals.css (classe `anim` posée sur <html>).
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    // En haut de page avant de poser les déclencheurs, sinon on retombe au milieu (sur les humeurs).
    resetScroll();
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("anim");
      return;
    }

    const ctx = gsap.context(() => {
      const once = (trigger: Element, start = "top 85%") => ({
        trigger,
        start,
        once: true,
      });

      gsap.utils.toArray<HTMLElement>('[data-anim="words"]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".w > span"),
          { y: 0, yPercent: 115 },
          {
            y: 0,
            yPercent: 0,
            duration: 1.2,
            ease: EASE,
            stagger: 0.06,
            scrollTrigger: once(el, "top 90%"),
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-anim="up"]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 48 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: EASE,
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: once(el),
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-anim="stagger"]').forEach((el) => {
        gsap.fromTo(
          el.children,
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: EASE,
            stagger: 0.12,
            scrollTrigger: once(el),
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-anim="image"]').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: once(el, "top 90%") });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
        );
        const img = el.querySelector("img");
        if (img)
          tl.fromTo(
            img,
            { scale: 1.3 },
            { scale: 1, duration: 1.8, ease: EASE },
            0,
          );
      });

      gsap.utils
        .toArray<HTMLElement>('[data-anim="parallax"]')
        .forEach((el) => {
          const target = el.querySelector("img") ?? el;
          gsap.fromTo(
            target,
            { yPercent: -8, scale: 1.16 },
            {
              yPercent: 8,
              scale: 1.16,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.utils
          .toArray<HTMLElement>('[data-anim="hscroll"]')
          .forEach((section) => {
            const track = section.querySelector<HTMLElement>(
              "[data-hscroll-track]",
            );
            if (!track) return;
            const distance = () =>
              Math.max(0, track.scrollWidth - window.innerWidth);
            gsap.to(track, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 72px",
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                anticipatePin: 1,
              },
            });
          });
      });
    });

    // Les images et polices changent les hauteurs : on recalcule une fois tout chargé.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 600);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
