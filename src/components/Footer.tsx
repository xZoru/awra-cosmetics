import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-plum pb-10 text-dusty">
      <div className="pad-x flex flex-wrap justify-between gap-8 border-t border-dusty/20 pt-10">
        <div><b className="text-white">AWRA Cosmetics</b><br />Thoughtful skincare for your everyday ritual.</div>
        <div className="flex flex-col"><Link to="/#collections" className="hover:text-white">Collections</Link><Link to="/#new" className="hover:text-white">What’s New</Link><Link to="/#about" className="hover:text-white">About Us</Link></div>
        <div>© 2026 AWRA Cosmetics</div>
      </div>
    </footer>
  );
}
