import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import Magnetic from "./Magnetic";
import { useCart } from "./CartProvider";

export default function ProductDetail({ product: p }: { product: Product }) {
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <section className="grid min-h-svh md:grid-cols-2">
      <div className="grid min-h-[50svh] place-items-center bg-gradient-to-b from-blush to-dusty p-10 pt-28">
        <motion.div initial={{ scale: 0.8, rotate: -8, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="w-[min(520px,100%)] overflow-hidden rounded-3xl"><img src={p.image} alt={p.name} className="w-full object-contain" /></motion.div>
      </div>
      <div className="self-center px-5 py-16 md:px-[5vw] md:pt-28">
        <Link to="/#collections" className="mb-8 inline-flex items-center gap-2 text-berry"><ArrowLeft size={16} /> All products</Link>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)]">{p.name}</h1>
        <p className="my-5 max-w-[30em]">{p.description}</p>
        {!!p.benefits?.length && <><h3 className="mb-2 text-2xl">Benefits</h3><ul className="mb-6 list-disc pl-5">{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul></>}
        {!!p.ingredients?.length && <><h3 className="mb-2 text-2xl">Key ingredients</h3><p className="mb-6">{p.ingredients.join(", ")}</p></>}
        <div className="mb-5 font-serif text-3xl text-bur">K{p.price}</div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-4">
            <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-items-center rounded-full border border-berry"><Minus size={16} /></button>
            <b>{qty}</b>
            <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="grid h-10 w-10 place-items-center rounded-full border border-berry"><Plus size={16} /></button>
          </span>
          <Magnetic><button className="pill" onClick={() => { add(p.id, qty); setOpen(true); }}>Add to bag</button></Magnetic>
        </div>
      </div>
    </section>
  );
}
