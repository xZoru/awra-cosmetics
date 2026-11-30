export type PType = "jar" | "drop" | "tube" | "tub" | "spf";
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  benefits?: string[];
  ingredients?: string[];
};

const makeProduct = (id: string, name: string, category: string): Product => ({
  id,
  name,
  category,
  price: 1,
  image: `/products_no_bg/${id}.png`,
  description: `${name} from the AWRA Cosmetics collection. More product details coming soon.`,
});

export const products: Product[] = [
  makeProduct("air-blush", "Air Blush", "Face"),
  makeProduct("aqua-milky-sunscreen", "Aqua Milky Sunscreen", "Sun Care"),
  makeProduct("brow-wax", "Brow Wax", "Brows"),
  makeProduct("cream-blush", "Cream Blush", "Face"),
  makeProduct("eyebrow-pomade", "Eyebrow Pomade", "Brows"),
  makeProduct("lip-cheek-tint", "Lip & Cheek Tint", "Lips & Cheeks"),
  makeProduct("lip-mousse", "Lip Mousse", "Lips"),
  makeProduct("powdery-matte-tint", "Powdery Matte Tint", "Lips"),
  makeProduct("serum-foundation", "Serum Foundation", "Face"),
  makeProduct("sunscreen-gelcream", "Sunscreen Gelcream", "Sun Care"),
  makeProduct("sunstick", "Sunstick", "Sun Care"),
  makeProduct("tinted-lip-gloss", "Tinted Lip Gloss", "Lips"),
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
