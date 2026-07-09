"use client";

import { motion } from "framer-motion";
import { Laptop, Database, PenTool, CheckCircle } from "lucide-react";

interface ServiceItem {
  title: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
}

const services: ServiceItem[] = [
  {
    title: "Web Development",
    icon: <Laptop size={28} className="text-[#F4B400]" />,
    description: "Creating highly interactive and fast frontend websites using modern web components.",
    features: [
      "Responsive layout engineering",
      "Next.js App Router architectures",
      "Tailwind styling configurations",
      "Smooth Framer Motion interactions",
    ],
  },
  {
    title: "Backend Development",
    icon: <Database size={28} className="text-[#F4B400]" />,
    description: "Architecting secure server environments, database tables, and sanitization routing APIs.",
    features: [
      "RESTful API route setup",
      "Relational databases (MySQL)",
      "Non-relational structures (MongoDB)",
      "Secure sanitization schemas (Node/PHP)",
    ],
  },
  {
    title: "UI/UX Design",
    icon: <PenTool size={28} className="text-[#F4B400]" />,
    description: "Designing minimalist Figma assets and design frameworks focusing on modern user journeys.",
    features: [
      "High-fidelity prototyping",
      "Curated custom color palettes",
      "Subtle micro-animations",
      "Apple-inspired aesthetic standards",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl font-black tracking-tight text-[#111111] sm:text-5xl"
          >
            My Services
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-xs hover:border-[#F4B400]/40 transition-all hover-target  hover:shadow-md"
            >
              {/* Icon Container */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAFAFA] border border-[#E5E7EB] transition-colors group-hover:bg-[#F4B400]/10">
                {service.icon}
              </div>

              {/* Title & Desc */}
              <h3 className="font-heading text-xl font-bold text-[#111111] mb-3">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#6B7280] font-medium mb-6">
                {service.description}
              </p>

              {/* Features checklist */}
              <ul className="mt-auto flex flex-col gap-3">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-[#F4B400] shrink-0" />
                    <span className="text-xs font-semibold text-[#111111]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
