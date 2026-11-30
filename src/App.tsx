import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import CartProvider from "@/components/CartProvider";
import Smooth, { scrollToPageTarget } from "@/components/Smooth";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Showcase from "@/components/Showcase";
import Ingredients from "@/components/Ingredients";
import Newsletter from "@/components/Newsletter";
import ProductDetail from "@/components/ProductDetail";
import { getProduct } from "@/lib/products";

function Home() {
  return (<><Hero /><Philosophy /><Showcase /><Ingredients /><Newsletter /></>);
}

function ProductPage() {
  const { id = "" } = useParams();
  const p = getProduct(id);
  useEffect(() => { document.title = p ? `${p.name} | AWRA Cosmetics` : "AWRA Cosmetics"; }, [p]);
  return p ? <ProductDetail product={p} /> : <Navigate to="/" replace />;
}

/** Scroll to top on route change, or to the #hash target when arriving from another page. */
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) scrollToPageTarget(target);
      }, 100);
      return () => clearTimeout(t);
    }
    scrollToPageTarget(0);
    if (pathname === "/") document.title = "AWRA Cosmetics | Glow beyond the surface";
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <CartProvider>
      <Smooth /><Cursor /><RouteEffects /><Nav />
      <motion.main key={pathname} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
      <Footer /><CartDrawer />
    </CartProvider>
  );
}
