import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "./CartProvider";
import Magnetic from "./Magnetic";
import { scrollToPageTarget } from "./Smooth";

const links = [
  { key: "home", label: "Home", to: "/" },
  { key: "about", label: "About Us", to: "/#about" },
  { key: "new", label: "What's New", to: "/#new" },
  { key: "collections", label: "Collections", to: "/#collections" },
] as const;

export default function Nav() {
  const { count, setOpen, notify } = useCart();
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const [active, setActive] = useState("home");
  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    setMenu(false);
    const hash = to.includes("#") ? `#${to.split("#")[1]}` : "";
    if (location.pathname !== "/") return;
    if (to === "/" && !location.hash) {
      event.preventDefault();
      scrollToPageTarget(0);
    } else if (hash && location.hash === hash) {
      event.preventDefault();
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) scrollToPageTarget(target);
    }
  };
  useEffect(() => {
    const updateActive = () => {
      if (location.pathname !== "/") { setActive(""); return; }
      const marker = window.scrollY + 150;
      let current = "home";
      let currentTop = Number.NEGATIVE_INFINITY;
      for (const key of ["collections", "new", "about"]) {
        const section = document.getElementById(key);
        const top = section ? section.getBoundingClientRect().top + window.scrollY : Infinity;
        if (marker >= top && top > currentTop) {
          current = key;
          currentTop = top;
        }
      }
      setActive(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [location.pathname, location.hash]);
  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-[6vw]">
        <Link to="/" aria-label="AWRA Cosmetics home" className="flex h-[52px] w-[150px] shrink-0 items-center">
          <img src="/awra-logo-navbar.png" alt="AWRA Cosmetics" className="h-[48px] w-[140px] object-contain" />
        </Link>
        <div className="hidden gap-2 md:flex">
          {links.map(({ key, label, to }) => (
            <Link key={key} to={to} onClick={(event) => handleNavClick(event, to)} aria-current={active === key ? "page" : undefined}
              className={`relative rounded-full px-6 py-3 text-sm transition ${active === key ? "" : "bg-dusty/45 hover:bg-ivory hover:ring-1 hover:ring-bur"}`}>
              {active === key && <motion.span layoutId="nav-active-highlight" aria-hidden className="absolute inset-0 rounded-full bg-ivory ring-1 ring-bur" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative z-10">{label}</span>
            </Link>
          ))}
        </div>
        <div className="flex gap-2">
          <Magnetic><button onClick={() => setOpen(true)} aria-label="Open shopping bag" className="relative grid h-12 w-12 place-items-center rounded-full bg-bur text-white">
            <ShoppingBag size={20} />
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 text-[11px]">{count}</span>
          </button></Magnetic>
          <button onClick={() => notify("Accounts are coming soon")} aria-label="Account" className="hidden h-12 w-12 place-items-center rounded-full bg-dusty text-bur md:grid"><User size={20} /></button>
          <button onClick={() => setMenu(true)} aria-label="Open menu" className="grid h-12 w-12 place-items-center rounded-full bg-dusty text-bur md:hidden"><Menu size={20} /></button>
        </div>
      </nav>
      <AnimatePresence>
        {menu && (
          <motion.div initial={{ clipPath: "circle(0% at 90% 5%)" }} animate={{ clipPath: "circle(150% at 90% 5%)" }} exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }} className="fixed inset-0 z-[60] flex flex-col justify-center gap-3 bg-bur px-[8vw]">
            <button onClick={() => setMenu(false)} aria-label="Close menu" className="absolute right-5 top-5 text-blush"><X size={32} /></button>
            {links.map(({ key, label, to }) => <Link key={key} to={to} onClick={(event) => handleNavClick(event, to)} className={`font-serif text-[clamp(2.8rem,12vw,5rem)] leading-tight ${active === key ? "text-white" : "text-blush"}`}>{label}</Link>)}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
