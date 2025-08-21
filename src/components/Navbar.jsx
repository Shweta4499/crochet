import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },

    { label: "Shop", href: "#shop" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[110] transition-all duration-300 ${
        scrolled
          ? "bg-[#fffdf6]/95 backdrop-blur-md shadow-lg py-2"
          : "bg-[#fffdf6]/80 backdrop-blur-md shadow-md py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center transition-all duration-300">
        {/* Logo */}
        <div
          className={`text-2xl font-bold text-[#8b5e3c] tracking-wide transition-all duration-300 ${
            scrolled ? "text-xl" : "text-2xl"
          }`}
        >
          🌻 CrochetCo
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-[#5a3d2b] font-medium">
          {navItems.map((item) => (
            <li key={item.label} className="relative group">
              <a
                href={item.href}
                className="hover:text-[#d4a017] transition-colors duration-200 transform hover:scale-105 flex items-center gap-1"
              >
                {item.label}
                {/* Underline */}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#d4a017] transition-all group-hover:w-full"></span>
                {/* Flower emoji with CSS bounce */}
                <span className="flower-emoji absolute -bottom-3 left-0 opacity-0 group-hover:opacity-100">
                  🌸
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#8b5e3c]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-screen bg-[#fffdf6]/95 backdrop-blur-md z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        } flex flex-col justify-center items-center space-y-8`}
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-2xl font-semibold text-[#5a3d2b] hover:text-[#d4a017] transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
