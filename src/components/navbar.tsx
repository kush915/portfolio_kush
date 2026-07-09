"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) =>
        document.getElementById(item.href.substring(1))
      );
      
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].href.substring(1));
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 px-4 py-4 transition-all duration-350 ${scrolled ? "md:py-2" : "md:py-4"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-[#E5E7EB]/40 bg-white/75 px-6 py-2.5 text-[#111111] shadow-sm backdrop-blur-md transition-all duration-300">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-1.5 hover-target"
          >
            <span className="font-heading text-xl font-black tracking-tight text-[#111111]">
              K
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F4B400] text-[11px] font-black text-black">
              P
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => {
              const id = item.href.substring(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`hover-target relative py-1 font-heading text-xs font-semibold uppercase tracking-wider transition-colors hover:text-[#111111] ${
                    isActive ? "text-[#111111]" : "text-[#6B7280]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-[#F4B400]"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action / Resume Button (Desktop) */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="/assets/resume.pdf"
              download
              className="hover-target inline-flex items-center gap-2 rounded-xl bg-[#111111] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-black/90 hover:scale-[1.02] active:scale-[0.98] transition-all "
            >
              <Download size={13} />
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hover-target text-[#111111] lg:hidden flex h-9 w-9 items-center justify-center rounded-xl bg-black/5"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[84px] z-30 border-b border-[#E5E7EB]/50 bg-white/95 py-6 shadow-md backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col gap-4 px-8 text-[#111111]">
              {navItems.map((item) => {
                const id = item.href.substring(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`font-heading text-sm font-semibold tracking-wider uppercase transition-colors hover:text-[#F4B400] ${
                      isActive ? "text-[#F4B400]" : "text-[#6B7280]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="mt-4 border-t border-[#E5E7EB] pt-4">
                <a
                  href="/assets/resume.pdf"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#111111] py-3 text-center font-heading text-xs font-semibold text-white hover:bg-black/90 transition-all"
                >
                  <Download size={14} /> Download Resume
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
