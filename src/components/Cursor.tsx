import { useEffect, useRef } from "react";
import gsap from "gsap";
import { reducedMotion } from "@/lib/motion";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!; el.style.display = "block";
    const x = gsap.quickTo(el, "x", { duration: 0.25 }), y = gsap.quickTo(el, "y", { duration: 0.25 });
    const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY); };
    const over = (e: MouseEvent) => gsap.to(el, { scale: (e.target as HTMLElement).closest("a,button,[data-hover]") ? 4 : 1, duration: 0.3 });
    addEventListener("mousemove", move); document.addEventListener("mouseover", over);
    return () => { removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); };
  }, []);
  return <div ref={ref} aria-hidden style={{ display: "none" }} className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[7px] -mt-[7px] h-[14px] w-[14px] rounded-full bg-berry opacity-60 mix-blend-multiply" />;
}
