import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductArt from "./ProductArt";
import Magnetic from "./Magnetic";
import { reducedMotion } from "@/lib/motion";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".h-line span", { yPercent: 110, duration: 1.4, stagger: 0.15, ease: "power4.out" });
      gsap.from(".h-jar", { y: 120, opacity: 0, scale: 0.85, duration: 1.6, delay: 0.4, ease: "power3.out" });
      gsap.from(".h-float", { y: 60, opacity: 0, stagger: 0.2, duration: 1.2, delay: 0.9, ease: "power3.out" });
      gsap.from(".h-copy", { y: 20, opacity: 0, duration: 1, delay: 1.1 });
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".h-jar", { yPercent: -12, scrollTrigger: st });
      gsap.to(".h-title", { yPercent: 25, scrollTrigger: st });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative grid min-h-svh place-items-center overflow-hidden bg-[radial-gradient(60%_50%_at_50%_55%,#e4c5da,transparent_70%),linear-gradient(#FBF5F7,#EBD5E3)] pb-10 pt-28">
      <div className="flex flex-col items-center">
        <h1 aria-label="Glow beyond the surface" className="h-title text-center text-[clamp(3rem,10.6vw,10.5rem)] uppercase leading-[.92]">
          <span className="h-line block overflow-hidden py-[.04em]"><span className="block">Glow beyond</span></span>
          <span className="h-line block overflow-hidden py-[.04em]"><span className="block">the surface</span></span>
        </h1>
        <div className="h-jar relative z-10 mt-[-2vw] w-[min(560px,72vw)] drop-shadow-[0_50px_50px_rgba(53,0,32,.35)]"><ProductArt type="jar" className="block w-full" /></div>
      </div>
      <div className="h-float absolute bottom-[12%] left-[calc(50%+21vw)] hidden aspect-square w-[clamp(90px,12vw,170px)] place-items-center rounded-[28px] border border-white/80 bg-ivory/55 p-3 backdrop-blur md:grid"><ProductArt type="drop" className="w-4/5" /></div>
      <div className="h-float absolute bottom-[6%] left-[calc(50%+31vw)] hidden aspect-square w-[clamp(90px,12vw,170px)] place-items-center rounded-[28px] border border-white/80 bg-ivory/55 p-3 backdrop-blur md:grid"><ProductArt type="tube" className="w-4/5" /></div>
      <div className="h-copy mt-8 max-w-[260px] text-center md:absolute md:bottom-12 md:left-[6vw] md:mt-0 md:text-left">
        <p className="mb-5">Thoughtful skincare for your everyday ritual.</p>
        <Magnetic><Link to="/#collections" className="pill">Explore Collection <ArrowRight size={18} /></Link></Magnetic>
      </div>
      <div className="h-copy absolute right-[6vw] top-1/2 hidden items-center gap-3 text-xs tracking-[.3em] text-bur [writing-mode:vertical-rl] md:flex">
        Scroll <i className="block h-16 w-px origin-top animate-pulse bg-bur" />
      </div>
    </section>
  );
}
