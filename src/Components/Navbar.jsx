
import { useContext, useState } from "react";
import { Link } from "react-router";
import { AllContext } from "./Context";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const {cart} = useContext(AllContext);

  return (
      <header className="fixed top-0 z-50 w-full backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

          <Link to="/" className="text-3xl font-black">
            D<span className="text-[#FF4FA3]">O</span>NUT
           
          </Link>

          <div id="primary-navigation" className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col items-center gap-7 bg-[#FFF0F6] py-8 shadow-lg md:static md:flex md:w-auto md:flex-row md:bg-transparent md:py-0 md:shadow-none`}>
            <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">Home</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">About us</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">Products</Link>
            <Link to="/services" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">Services</Link>
            <Link to="/contact"  onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3] md:hidden">Contact</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/cart">
            
            <div className="relative cursor-pointer">
              <svg width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="absolute -right-3 flex items-center justify-center  -top-3 rounded-full bg-[#FF4FA3] size-6 text-sm text-white">
                {cart.length}
              </span>
            </div>
            </Link>

            <Link to="/contact" className="hidden rounded-full bg-[#FF4FA3] px-7 py-3 text-white shadow-lg transition hover:bg-[#E60073] md:block">
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              className="flex flex-col gap-1.5 md:hidden"
            >
              <span className="h-0.5 w-7 bg-black" />
              <span className="h-0.5 w-7 bg-black" />
              <span className="h-0.5 w-7 bg-black" />
            </button>
          </div>
        </nav>
      </header>
  );
}
