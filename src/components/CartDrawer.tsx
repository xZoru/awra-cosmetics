import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { getProduct } from "@/lib/products";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { open, setOpen, lines, setQty, total, clear, notify } = useCart();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[70] bg-plum/50" />
          <motion.aside key="dr" role="dialog" aria-label="Shopping bag" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed bottom-0 right-0 top-0 z-[80] flex w-[min(440px,100%)] flex-col bg-ivory p-7">
            <header className="flex items-center justify-between"><h3 className="text-3xl">Your bag</h3>
              <button onClick={() => setOpen(false)} aria-label="Close bag" className="grid h-12 w-12 place-items-center rounded-full bg-dusty text-bur"><X size={20} /></button></header>
            <div data-lenis-prevent className="flex-1 overflow-auto">
              {lines.length === 0 && <p className="mt-8">Your bag is empty. Start with the Daily Glow Cleanser or the Skin Radiance Mask.</p>}
              {lines.map((l) => { const p = getProduct(l.id)!; return (
                <div key={l.id} className="grid grid-cols-[70px_1fr_auto] items-center gap-4 border-b border-dusty py-4">
                  <div className="rounded-2xl bg-blush p-2"><img src={p.image} alt={p.name} className="h-14 w-full object-contain" /></div>
                  <div><b>{p.name}</b>
                    <div className="mt-1 flex items-center gap-3">
                      <button aria-label="Remove one" onClick={() => setQty(l.id, l.qty - 1)} className="grid h-7 w-7 place-items-center rounded-full border border-berry"><Minus size={14} /></button>
                      {l.qty}
                      <button aria-label="Add one" onClick={() => setQty(l.id, l.qty + 1)} className="grid h-7 w-7 place-items-center rounded-full border border-berry"><Plus size={14} /></button>
                    </div></div>
                  <span>K{p.price * l.qty}</span>
                </div>); })}
            </div>
            <div className="my-4 flex justify-between font-serif text-2xl text-bur"><span>Total</span><span>K{total}</span></div>
            <button disabled={!lines.length} className="pill" onClick={() => { clear(); setOpen(false); notify("Thank you! This demo has no real checkout."); }}>Checkout</button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
