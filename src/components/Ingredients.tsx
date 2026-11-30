import { motion } from "framer-motion";

const items = [
  ["Complexion", "Explore Serum Foundation, Air Blush and Cream Blush."],
  ["Brows", "Shape your look with Brow Wax and Eyebrow Pomade."],
  ["Lips", "Choose from Lip Mousse, Powdery Matte Tint and Tinted Lip Gloss."],
  ["Lips & cheeks", "Lip & Cheek Tint brings colour to both."],
  ["Sun care", "Aqua Milky Sunscreen, Sunscreen Gelcream and Sunstick complete the collection."],
] as const;

export default function Ingredients() {
  return (
    <section className="pad-x bg-bur py-[16vh] text-blush">
      <h2 className="text-[clamp(2.4rem,6vw,5.5rem)] !text-blush">Explore the collection.</h2>
      <ul className="mt-[8vh]">
        {items.map(([n, d], i) => (
          <motion.li key={n} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: i * 0.05, duration: 0.7 }}
            className="grid gap-2 border-t border-blush/25 py-8 transition-[padding] duration-300 hover:pl-5 md:grid-cols-[1fr_2fr] md:gap-[4vw]">
            <b className="font-serif text-[clamp(1.6rem,3.4vw,3rem)] font-normal leading-none">{n}</b>
            <span className="max-w-[40em] opacity-80">{d}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
