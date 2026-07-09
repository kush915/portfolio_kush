"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Terminal, Shield, Laptop } from "lucide-react";

const words = [
  "M.Sc. IT Student",
  "Full Stack Developer",
  "Cyber Security Learner"
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Custom typing effect logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  // Cursor blink logic
  useEffect(() => {
    const timeout = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout);
  }, [blink]);

  // Mouse Parallax logic
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX - innerWidth / 2) / 30; // parallax sensitivity
      const y = (clientY - innerHeight / 2) / 30;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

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

  // Tech floating icons config
  const floatItems = [
    { label: "React", icon: "⚛️", color: "border-sky-300 bg-sky-50 text-sky-600", x: -80, y: -90, speed: 0.7 },
    { label: "Python", icon: "🐍", color: "border-emerald-300 bg-emerald-50 text-emerald-600", x: 90, y: -110, speed: -0.6 },
    { label: "MongoDB", icon: "🍃", color: "border-green-300 bg-green-50 text-green-600", x: -140, y: 30, speed: -0.5 },
    { label: "Node.js", icon: "🟢", color: "border-green-400 bg-green-50 text-green-700", x: 120, y: 20, speed: 0.8 },
    { label: "PHP", icon: "🐘", color: "border-indigo-300 bg-indigo-50 text-indigo-600", x: -60, y: 130, speed: 0.4 },
    { label: "JavaScript", icon: "🟨", color: "border-amber-300 bg-amber-50 text-amber-700", x: 70, y: 120, speed: -0.8 },
    { label: "HTML5", icon: "🌐", color: "border-orange-300 bg-orange-50 text-orange-600", x: 0, y: -180, speed: 0.3 }
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 bg-[#FAFAFA]"
    >
      {/* Decorative Parallax Background Blob */}
      <div 
        className="absolute right-0 top-1/4 -z-10 h-72 w-72 rounded-full bg-[#F4B400]/10 blur-[100px] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`
        }}
      />

      <div className="mx-auto grid max-w-6xl w-full grid-cols-1 gap-12 px-6 md:grid-cols-12 items-center">
        {/* Left Side Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center md:col-span-7 z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#6B7280] shadow-xs w-max mb-6">
            <span className="flex h-2 w-2 rounded-full bg-[#F4B400] animate-pulse" />
            GLS University Student
          </div>

          <h1 className="font-heading text-5xl font-black tracking-tight text-[#111111] sm:text-7xl leading-[1.05] mb-4">
            Hi, I&apos;m <br />
            <span className="relative">
              Kush Prajapati
              <span className="absolute left-0 bottom-1.5 h-2 w-full bg-[#F4B400]/30 -z-10" />
            </span>
          </h1>

          {/* Typing Animation Subheading */}
          <div className="h-10 mb-6 flex items-center">
            <span className="font-heading text-xl md:text-2xl font-bold text-[#111111] flex items-center">
              {words[index].substring(0, subIndex)}
              <span className={`inline-block w-[3px] h-6 bg-[#F4B400] ml-1 ${blink ? "opacity-100" : "opacity-0"}`} />
            </span>
          </div>

          <p className="text-sm md:text-base leading-relaxed text-[#6B7280] max-w-lg mb-8 font-medium">
            Building robust, interactive, and optimized full-stack web applications. 
            Blending front-end premium aesthetics with secure backend logic and cybersecurity assessments.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, "projects")}
              className="hover-target inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-6 py-3.5 font-heading text-sm font-semibold text-white hover:bg-black/90 hover:scale-[1.02] active:scale-[0.98] transition-all  shadow-sm"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="/assets/resume.pdf"
              download
              className="hover-target inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-6 py-3.5 font-heading text-sm font-semibold text-[#111111] hover:bg-[#F5F5F5] hover:scale-[1.02] active:scale-[0.98] transition-all  shadow-xs"
            >
              Download Resume <Download size={16} />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="hover-target inline-flex items-center justify-center gap-2 rounded-xl border border-transparent bg-[#F4B400]/10 px-6 py-3.5 font-heading text-sm font-semibold text-[#E0A800] hover:bg-[#F4B400]/20 hover:scale-[1.02] active:scale-[0.98] transition-all "
            >
              Contact Me <Mail size={16} />
            </a>
          </div>
        </motion.div>

        {/* Right Side Parallax Illustration */}
        <div className="relative flex items-center justify-center h-[400px] md:h-[450px] md:col-span-5">
          {/* Animated Dotted Background Canvas */}
          <div 
            className="absolute inset-0 -z-10 rounded-2xl bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-75"
            style={{
              transform: `translate(${mousePos.x * 0.15}px, ${mousePos.y * 0.15}px)`
            }}
          />

          {/* Central Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              transform: `translate(${mousePos.x * 0.25}px, ${mousePos.y * 0.25}px)`
            }}
            className="relative flex h-56 w-56 items-center justify-center rounded-3xl border border-[#E5E7EB] bg-white shadow-md z-10 transition-transform duration-300 ease-out"
          >
            <div className="flex h-44 w-44 flex-col items-center justify-center rounded-2xl bg-[#FAFAFA] border border-[#E5E7EB]">
              <Laptop size={36} className="text-[#111111] mb-2" />
              <div className="flex gap-2.5 mt-2">
                <Terminal size={16} className="text-[#F4B400]" />
                <Shield size={16} className="text-[#6B7280]" />
              </div>
            </div>
          </motion.div>

          {/* Floating Badges */}
          {floatItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.3 + idx * 0.05 }}
              style={{
                x: item.x + mousePos.x * item.speed,
                y: item.y + mousePos.y * item.speed,
              }}
              className={`absolute hover-target pointer-events-auto flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-heading text-xs font-bold shadow-xs  transition-all hover:scale-110 active:scale-95 ${item.color}`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
