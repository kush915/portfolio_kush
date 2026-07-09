"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  review: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Dr. Sandeep Patel",
    role: "Academic Project Supervisor, GLS University",
    avatar: "SP",
    rating: 5,
    review: "Kush demonstrates excellent technical grasp of full-stack systems. He built the Student Management database layout with robust sanitization routines, demonstrating exceptional maturity in security practices.",
  },
  {
    name: "Rajesh Shah",
    role: "Freelance Client, Retail Solutions",
    avatar: "RS",
    rating: 5,
    review: "The React and PHP database dashboard Kush delivered exceeded our expectations. Extremely responsive layout design, premium animations, and page speed targets were fully met.",
  },
  {
    name: "Amit Mehta",
    role: "Hackathon Organizer, Code Gujarat",
    avatar: "AM",
    rating: 5,
    review: "During the cybersecurity challenge, Kush stood out by mapping network entry points using Wireshark and building CrimeGPT to help teams review secure deployment models. A talented full-stack engineer.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
      <div className="mx-auto max-w-4xl px-6">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl font-black tracking-tight text-[#111111] sm:text-5xl"
          >
            Recommendations
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Carousel Container */}
        <div className="relative rounded-3xl border border-[#E5E7EB] bg-white p-8 md:p-12 shadow-xs">
          {/* Quote Icon */}
          <div className="absolute top-6 left-6 text-[#F5F5F5] pointer-events-none select-none">
            <Quote size={80} className="stroke-[2.5]" />
          </div>

          <div className="relative min-h-[180px] z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center text-center md:text-left md:items-start"
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-[#F4B400] text-[#F4B400]" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-heading text-base md:text-lg font-medium leading-relaxed text-[#111111] mb-6 italic">
                  &ldquo;{current.review}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  {/* Avatar Circle */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4B400] text-sm font-black text-black">
                    {current.avatar}
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-bold text-[#111111]">
                      {current.name}
                    </h4>
                    <p className="text-xs font-semibold text-[#6B7280]">
                      {current.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="absolute bottom-6 right-6 flex items-center gap-2 z-20">
            <button
              onClick={handlePrev}
              className="hover-target flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] text-[#6B7280] hover:text-[#111111] hover:bg-white active:scale-90 transition-all "
              aria-label="Previous recommendation"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="hover-target flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] text-[#6B7280] hover:text-[#111111] hover:bg-white active:scale-90 transition-all "
              aria-label="Next recommendation"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Dots Indicators */}
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`hover-target h-1.5 rounded-full transition-all duration-350  ${
                activeIndex === idx ? "w-6 bg-[#F4B400]" : "w-1.5 bg-[#E5E7EB] hover:bg-[#6B7280]"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
