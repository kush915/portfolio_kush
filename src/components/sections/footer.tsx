"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Youtube, Instagram, ArrowUp } from "lucide-react";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socialLinks = [
    { icon: <Github size={18} />, href: "https://github.com/kush915", label: "GitHub" },
    { icon: <Linkedin size={18} />, href: "https://www.linkedin.com/in/kush-prajapati-aa5025414/", label: "LinkedIn" },
    { icon: <Youtube size={18} />, href: "https://www.youtube.com/@universeof_god", label: "YouTube" },
    { icon: <Instagram size={18} />, href: "https://www.instagram.com/kush_915?igsh=MXBrN2oybTFucXg3dA%3D%3D", label: "Instagram" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative border-t border-[#E5E7EB] bg-white py-12">
      <div className="mx-auto max-w-6xl px-6 flex flex-col items-center justify-between gap-8 md:flex-row">
        
        {/* Left Side: Brand Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-1.5">
            <span className="font-heading text-lg font-black tracking-tight text-[#111111]">
              K
            </span>
            <span className="flex h-4.5 w-4.5 items-center justify-center rounded bg-[#F4B400] text-[10px] font-black text-black">
              P
            </span>
          </div>
          <p className="text-[11px] font-semibold text-[#6B7280]">
            &copy; {currentYear} Kush Prajapati. All Rights Reserved.
          </p>
        </div>



        {/* Right Side: Social Media links */}
        <div className="flex items-center gap-3">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-target flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] text-[#6B7280] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-all "
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="hover-target fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-white shadow-md hover:bg-black/90 hover:scale-105 active:scale-95 transition-all "
          title="Scroll to Top"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </footer>
  );
}
