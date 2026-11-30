import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getProduct } from "@/lib/products";

type Line = { id: string; qty: number };
type Ctx = {
  lines: Line[]; count: number; total: number; open: boolean; setOpen: (o: boolean) => void;
  add: (id: string, qty?: number) => void; setQty: (id: string, qty: number) => void; clear: () => void; notify: (m: string) => void;
};
const CartCtx = createContext<Ctx | null>(null);
export const useCart = () => { const c = useContext(CartCtx); if (!c) throw new Error("useCart outside provider"); return c; };
const KEY = "awra-cart";

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) {
        setLines(saved.filter((line): line is Line => {
          if (!line || typeof line !== "object") return false;
          const item = line as Partial<Line>;
          return typeof item.id === "string" && !!getProduct(item.id) &&
            Number.isInteger(item.qty) && item.qty! > 0;
        }));
      }
    } catch {
      // Ignore malformed or outdated cart data and start with an empty cart.
    }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {} }, [lines, ready]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2200); return () => clearTimeout(t); }, [toast]);

  const notify = useCallback((m: string) => setToast(m), []);
  const add = useCallback((id: string, qty = 1) => {
    setLines((l) => l.some((x) => x.id === id) ? l.map((x) => x.id === id ? { ...x, qty: x.qty + qty } : x) : [...l, { id, qty }]);
    setToast(`${getProduct(id)?.name} added to bag`);
  }, []);
  const setQty = useCallback((id: string, qty: number) =>
    setLines((l) => qty < 1 ? l.filter((x) => x.id !== id) : l.map((x) => x.id === id ? { ...x, qty } : x)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<Ctx>(() => ({
    lines, open, setOpen, add, setQty, clear, notify,
    count: lines.reduce((a, l) => a + l.qty, 0),
    total: lines.reduce((a, l) => a + (getProduct(l.id)?.price ?? 0) * l.qty, 0),
  }), [lines, open, add, setQty, clear, notify]);

  return (
    <CartCtx.Provider value={value}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ y: 80, x: "-50%", opacity: 0 }} animate={{ y: 0, x: "-50%", opacity: 1 }} exit={{ y: 80, x: "-50%", opacity: 0 }}
            className="fixed bottom-8 left-1/2 z-[90] rounded-full bg-bur px-6 py-3 text-white">{toast}</motion.div>
        )}
      </AnimatePresence>
    </CartCtx.Provider>
  );
}
