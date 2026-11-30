import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reducedMotion } from "@/lib/motion";

let activeLenis: Lenis | null = null;

export function scrollToPageTarget(target: HTMLElement | number) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset: typeof target === "number" ? 0 : -120 });
    return;
  }
  const top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
}

export default function Smooth() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09 });
    activeLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);
  return null;
}
