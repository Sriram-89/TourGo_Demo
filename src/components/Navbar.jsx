import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Explore", id: "explore" },
  { label: "AI Planner", id: "ai-planner" },
  { label: "Hidden Gems", id: "hidden-gems" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? "py-3 px-8 md:px-12 bg-white/90 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.07)] border-b border-black/5"
          : "py-5 px-8 md:px-12 bg-transparent"
        }`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          {/* Brand icon — navbar-icon.png on white-glass pill */}
          <div
            className="flex items-center justify-center flex-none"
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 2px 12px rgba(26,107,60,0.25), 0 0 0 1px rgba(255,255,255,0.6)",
              overflow: "hidden",
              padding: 3,
            }}
          >
            <img
              src="/navbar-icon.png"
              alt="TourGo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
          <span
            className={`font-extrabold text-xl tracking-tight transition-colors duration-300
              ${scrolled ? "text-[#1A6B3C]" : "text-white"}`}
          >
            TourGo
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`nav-link font-medium text-[14px] transition-colors duration-250 bg-transparent border-none cursor-pointer
                ${scrolled ? "text-[#374151]" : "text-white/88"}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            className={`nav-link font-medium text-[14px] bg-transparent border-none cursor-pointer transition-colors
              ${scrolled ? "text-[#374151]" : "text-white/80"}`}
          >
            Sign In
          </button>
          <Button variant="green" className="!py-2.5 !px-5 !text-[13px]">
            Get App
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-0.5 bg-current rounded transition-all duration-300
                ${scrolled ? "bg-[#1E1E1E]" : "bg-white"}
                ${i === 0 ? "w-6" : i === 1 ? "w-4" : "w-6"}`}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 mt-3 rounded-2xl mx-4 shadow-xl"
          >
            <div className="flex flex-col p-4 gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left px-4 py-3 text-[15px] font-medium text-[#374151] hover:text-[#1A6B3C] hover:bg-[#EAF7F0] rounded-xl transition-all"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-2 pt-2 border-t border-gray-100">
                <Button variant="green" fullWidth>Get App</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
