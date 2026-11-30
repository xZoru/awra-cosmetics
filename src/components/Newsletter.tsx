import { useState } from "react";
import Magnetic from "./Magnetic";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setOk(true); setMsg("You’re in. Your first skin note arrives soon."); setEmail(""); }
    else { setOk(false); setMsg("Enter a valid email address, like name@example.com."); }
  };
  return (
    <section className="pad-x bg-plum py-[16vh] text-center text-blush">
      <h2 className="text-[clamp(2.4rem,6vw,5.5rem)] !text-blush">Join the ritual.</h2>
      <p className="mt-4">New launches and skin notes, twice a month.</p>
      <form onSubmit={submit} noValidate className="mx-auto mt-10 flex max-w-[520px] flex-wrap justify-center gap-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" aria-label="Email address" aria-invalid={!!msg && !ok} placeholder="Your email address"
          className="min-w-[240px] flex-1 rounded-full border border-dusty bg-transparent px-6 py-4 text-white placeholder:text-dusty" />
        <Magnetic><button className="pill">Subscribe</button></Magnetic>
      </form>
      <p role="status" className="mt-4 min-h-6">{msg}</p>
    </section>
  );
}
