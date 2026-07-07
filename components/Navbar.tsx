"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, BrainCircuit } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? "glass py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
          <BrainCircuit className="w-8 h-8 text-cyan-400" />
          <span className="text-xl font-bold text-white tracking-wider">Renuka<span className="text-cyan-400"></span></span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {links.map((link, i) => (
            <motion.a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full glass py-4 flex flex-col items-center gap-4 md:hidden border-t border-white/10">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-cyan-400">
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
