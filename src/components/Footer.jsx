import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaPinterest } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#8B4513] text-white py-12 px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0">
        
        {/* Brand */}
        <div className="flex flex-col items-start">
          <h2 className="text-3xl font-bold mb-2">Crochet Flowers</h2>
          <p className="text-sm text-white/80 max-w-xs">
            Handmade crochet flowers, bouquets, and gifts crafted with love.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex flex-col space-y-2">
            <h3 className="font-semibold">Quick Links</h3>
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/shop" className="hover:underline">Shop</Link>
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
          </div>

          {/* Social */}
          <div className="flex flex-col space-y-2">
            <h3 className="font-semibold">Follow Us</h3>
            <div className="flex gap-4 mt-1">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={24} className="hover:text-[#FFD700] transition-colors"/>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebook size={24} className="hover:text-[#FFD700] transition-colors"/>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
                <FaPinterest size={24} className="hover:text-[#FFD700] transition-colors"/>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-white/30 pt-4 text-center text-white/70 text-sm">
        &copy; {new Date().getFullYear()} Crochet Flowers. All rights reserved.
      </div>
    </footer>
  );
}
