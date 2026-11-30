import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products } from "@/lib/products";
import Magnetic from "./Magnetic";
import { useCart } from "./CartProvider";

const cats = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

export default function Showcase() {
  const { add } = useCart();
  const [filter, setFilter] = useState("All");
  const list = useMemo(() => products.filter((p) => filter === "All" || p.category === filter), [filter]);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const tr = track.current!;
      const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      gsap.to(tr, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: pin.current, pin: true, scrub: 0.6, start: "top top", end: () => "+=" + dist(), invalidateOnRefresh: true } });
    });
    return () => mm.revert();
  }, [filter]);

  useEffect(() => { gsap.fromTo(".p-card", { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.6 }); }, [filter]);

  return (
    <section id="collections" className="overflow-hidden bg-blush pt-[12vh]">
      <header className="pad-x mb-[5vh] flex flex-wrap items-end justify-between gap-5">
        <h2 id="new" className="text-[clamp(2.4rem,6vw,5.5rem)]">The collection</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter products">
          {cats.map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}
              className={`rounded-full border border-berry px-5 py-2 transition ${filter === c ? "bg-bur text-white" : "text-bur hover:bg-bur hover:text-white"}`}>{c}</button>
          ))}
        </div>
      </header>
      <div ref={pin} className="flex items-center pb-[10vh] md:h-svh md:pb-0">
        <div ref={track} className="flex gap-[4vw] overflow-x-auto px-5 md:overflow-visible md:px-[6vw] md:motion-safe:overflow-visible">
          {list.map((p) => (
            <article key={p.id} className="p-card group w-[min(78vw,420px)] shrink-0">
              <Link to={`/product/${p.id}`} data-hover className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-t-[220px] rounded-b-[20px] bg-gradient-to-b from-ivory to-dusty">
                <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain transition duration-700 group-hover:scale-105" />
                {!!p.benefits?.length && <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-bur/95 to-bur/80 p-5 text-sm text-blush transition duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0">{p.benefits.join(" · ")}</span>}
              </Link>
              <h3 className="mt-4 text-3xl"><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
              <div className="mt-1 flex items-center justify-between">
                <span>K{p.price} · {p.category}</span>
                <Magnetic><button onClick={() => add(p.id)} className="rounded-full bg-berry px-5 py-2 text-sm text-white transition hover:bg-bur">Add to bag</button></Magnetic>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
