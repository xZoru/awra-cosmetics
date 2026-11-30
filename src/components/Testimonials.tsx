import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const quotes = [
  ["My skin has never looked this calm. The serum is now non-negotiable.", "Amara T."],
  ["It feels like a spa moment on my shelf. The burgundy jars are gorgeous.", "Linda K."],
  ["Finally, a sunscreen I actually enjoy wearing every morning.", "Grace M."],
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % quotes.length), 6000); return () => clearInterval(t); }, [i]);
  return (
    <section className="pad-x bg-blush py-[16vh] text-center">
      <div className="min-h-[9em]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.blockquote key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}
            className="mx-auto max-w-[20em] font-serif text-[clamp(1.6rem,3.6vw,3.2rem)] italic leading-tight text-bur">
            “{quotes[i][0]}”<footer className="mt-4 font-sans text-base not-italic text-berry">{quotes[i][1]}</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {quotes.map((_, n) => <button key={n} aria-label={`Show testimonial ${n + 1}`} onClick={() => setI(n)} className={`h-3 w-3 rounded-full ${n === i ? "bg-bur" : "bg-dusty"}`} />)}
      </div>
    </section>
  );
}
