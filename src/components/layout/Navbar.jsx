import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_IMG = "https://media.base44.com/images/public/69beaed509cde037121c999a/7d3ce24cb_Gemini_Generated_Image_qqr1haqqr1haqqr1.png";
const BACKGROUND_IMG = "https://media.base44.com/images/public/69beaed509cde037121c999a/14724c9b0_generated_image.png";

const navLinks = [
  { label: "Úvod", path: "/" },
  { label: "Naše atrakce", path: "/atrakce" },
  { label: "Kontakt", path: "/kontakt" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="relative z-50">
        {/* Logo Banner */}
        <div
          className="w-full flex items-center justify-center relative bg-cover bg-center"
          style={{ backgroundImage: `url(${BACKGROUND_IMG})` }}
        >
          {/* Logo */}
          <Link to="/" className="relative z-10 mx-[20vw]">
            <img
              src={LOGO_IMG}
              alt="Kolotoče Vocásek — Pronájem Zábavných Atrakcí"
              className="object-contain w-full"
            />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="bg-carnival-purple/90 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-center md:justify-center">
            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-6 justify-center translate-x-8">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`block px-8 py-3 font-display font-bold text-sm uppercase tracking-wider transition-colors ${
                      location.pathname === link.path
                        ? "text-carnival-yellow border-b-2 border-carnival-yellow"
                        : "text-white/80 hover:text-carnival-yellow"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {/* Desktop Instagram */}
              <li>
                <a
                  href="https://www.instagram.com/atrakce_kolotoce_av/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-gradient-to-r from-[#833ab4]/30 via-[#fd1d1d]/20 to-[#fcb045]/20 hover:from-[#833ab4]/60 hover:via-[#fd1d1d]/50 hover:to-[#fcb045]/50 transition-all duration-300 group"
                >
                  <Instagram className="w-4 h-4 text-white group-hover:text-white transition-colors flex-shrink-0" />
                  <span className="text-white/80 group-hover:text-white text-xs font-body leading-tight">
                    Sledujte nás na Instagramu – aktuální informace, kde se zrovna nacházíme
                  </span>
                </a>
              </li>
            </ul>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-3 text-white ml-auto"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Mobile: Logo Text */}
          <div className="md:hidden mx-auto">
            <span className="font-display text-carnival-yellow text-sm">KOLOTOČE VOCÁSEK</span>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-carnival-purple"
            >
              <ul className="px-4 pb-4 space-y-1">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-lg font-display font-bold text-sm uppercase tracking-wider transition-colors ${
                        location.pathname === link.path
                          ? "bg-white/10 text-carnival-yellow"
                          : "text-white/80 hover:bg-white/5 hover:text-carnival-yellow"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Instagram strip */}
        <div className="md:hidden flex justify-center pt-4 pb-3 px-4 border-t border-white/10 bg-carnival-purple">
          <a
            href="https://www.instagram.com/atrakce_kolotoce_av/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex max-w-[92vw] items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-gradient-to-r from-[#833ab4]/30 via-[#fd1d1d]/20 to-[#fcb045]/20 group"
          >
            <Instagram className="w-4 h-4 text-white flex-shrink-0" />
            <span className="text-white/80 text-xs font-body">
              Sledujte nás na Instagramu – aktuální informace, kde se zrovna nacházíme
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}