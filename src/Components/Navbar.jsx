
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  return (
      <header className="fixed top-0 z-50 w-full backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

          <a href="#home" className="text-3xl font-black">
            D<span className="text-[#FF4FA3]">O</span>NUT
          </a>

          <div className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col items-center gap-7 bg-[#FFF0F6] py-8 shadow-lg md:static md:flex md:w-auto md:flex-row md:bg-transparent md:py-0 md:shadow-none`}>
            <a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">About</a>
            <a href="#products" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">Products</a>
            <a href="#services" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3]">Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-[#FF4FA3] md:hidden">Contact</a>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer">
              <svg width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="absolute -right-2 -top-2 rounded-full bg-[#FF4FA3] px-1.5 text-xs text-white">
                {cartCount}
              </span>
            </div>

            <a href="#contact" className="hidden rounded-full bg-[#FF4FA3] px-7 py-3 text-white shadow-lg transition hover:bg-[#E60073] md:block">
              Contact
            </a>

            <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1.5 md:hidden">
              <span className="h-0.5 w-7 bg-black" />
              <span className="h-0.5 w-7 bg-black" />
              <span className="h-0.5 w-7 bg-black" />
            </button>
          </div>
        </nav>
      </header>
  );
}
