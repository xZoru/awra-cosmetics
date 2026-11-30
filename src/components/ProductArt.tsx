import type { PType } from "@/lib/products";

const artByType: Record<PType, { src: string; alt: string }> = {
  jar: { src: "/products_no_bg/air-blush.png", alt: "AWRA Air Blush" },
  drop: { src: "/products_no_bg/serum-foundation.png", alt: "AWRA Serum Foundation" },
  tube: { src: "/products_no_bg/aqua-milky-sunscreen.png", alt: "AWRA Aqua Milky Sunscreen" },
  tub: { src: "/products_no_bg/cream-blush.png", alt: "AWRA Cream Blush" },
  spf: { src: "/products_no_bg/sunstick.png", alt: "AWRA Sunstick" },
};

export default function ProductArt({ type, className }: { type: PType; className?: string }) {
  const art = artByType[type];
  return <img src={art.src} alt={art.alt} loading="lazy" className={`object-contain ${className ?? ""}`} />;
}
