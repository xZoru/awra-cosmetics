import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import ProductArt from "./ProductArt";
import Magnetic from "./Magnetic";
import { reducedMotion } from "@/lib/motion";

const text = "Beauty is not a surface to cover. It is a ritual to be kept, softly, every day.";

export default function Philosophy() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion()) { gsap.set(".mask", { clipPath: "inset(0 0 0% 0)" }); return; }
    const ctx = gsap.context(() => {
      gsap.to(".word", { opacity: 1, stagger: 0.1, scrollTrigger: { trigger: ".manifesto", start: "top 80%", end: "bottom 45%", scrub: true } });
      gsap.to(".mask", { clipPath: "inset(0 0 0% 0)", duration: 1.6, ease: "power4.out", scrollTrigger: { trigger: ".mask", start: "top 80%" } });
      gsap.to(".mask img", { rotate: 8, scale: 1.1, scrollTrigger: { trigger: ".mask", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="about" className="pad-x py-[18vh]">
      <p className="manifesto max-w-[18em] font-serif text-[clamp(1.8rem,4.6vw,4.2rem)] leading-[1.15] text-bur">
        {text.split(" ").map((w, i) => <span key={i} className="word inline-block opacity-20">{w}&nbsp;</span>)}
      </p>
      <div className="mt-[12vh] grid items-end gap-[6vw] md:grid-cols-2">
        <div className="mask grid aspect-[4/5] place-items-center overflow-hidden rounded-t-[200px] rounded-b-3xl bg-gradient-to-br from-dusty to-berry [clip-path:inset(0_0_100%_0)]">
          <ProductArt type="drop" className="w-[70%] scale-125" />
        </div>
        <div>
          <h2 className="text-[clamp(2.4rem,6vw,5.5rem)]">Quiet confidence, formulated.</h2>
          <p className="my-6 max-w-[28em]">AWRA brings together complexion, colour, brow and sun care essentials. Find the pieces that make getting ready feel considered, personal and easy to return to.</p>
          <Magnetic><Link to="/#collections" className="pill pill-ghost">Shop the ritual</Link></Magnetic>
        </div>
      </div>
    </section>
  );
}
