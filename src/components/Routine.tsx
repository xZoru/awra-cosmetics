import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import ProductArt from "./ProductArt";
import { reducedMotion } from "@/lib/motion";

const steps = [
  ["1. Protect", "Apply sunscreen as the final step in your skin-care routine before makeup.", "Before makeup"],
  ["2. Even", "Blend Serum Foundation over the areas where you want coverage.", "Build to your preferred finish"],
  ["3. Shape", "Use Brow Wax or Eyebrow Pomade to shape and define your brows.", "Make it your own"],
  ["4. Add colour", "Finish with blush, lip colour or gloss from the AWRA collection.", "Your final touch"],
];

export default function Routine() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(".r-art", { rotate: 360, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="grid md:grid-cols-2">
      <div className="relative grid h-[50svh] place-items-center bg-gradient-to-b from-blush to-dusty md:sticky md:top-0 md:h-svh">
        <ProductArt type="spf" className="r-art w-[min(300px,60%)]" />
      </div>
      <div className="px-5 py-[20vh] md:px-[5vw]">
        <p className="mb-8 text-berry">Your daily ritual</p>
        {steps.map(([t, d, w]) => (
          <motion.div key={t} initial={{ opacity: 0.25 }} whileInView={{ opacity: 1 }} viewport={{ amount: 0.6 }} className="flex min-h-[55svh] flex-col justify-center">
            <h3 className="text-[clamp(2rem,4vw,3.6rem)]">{t}</h3>
            <p className="my-4 max-w-[28em]">{d}</p>
            <em className="font-serif text-xl text-berry">{w}</em>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
