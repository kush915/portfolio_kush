"use client";

import { motion } from "framer-motion";
import { Calendar, Briefcase, Award } from "lucide-react";

interface ExperienceItem {
  year: string;
  role: string;
  category: string;
  bullets: string[];
}

const experienceData: ExperienceItem[] = [
  {
    year: "2025 - Present",
    role: "Freelance Projects",
    category: "Full Stack Developer",
    bullets: [
      "Developing optimized Next.js/React web solutions and custom database integrations for regional clients.",
      "Structuring backend logic in Node.js and PHP/MySQL with input sanitization mechanisms to block SQL injection and scripting threats.",
      "Translating visual wireframes into interactive layouts utilizing Tailwind CSS and Framer Motion configurations."
    ]
  },
  {
    year: "2024 - 2025",
    role: "Personal Projects",
    category: "Software Developer & Security Learner",
    bullets: [
      "Built 'CrimeGPT', an AI utility targeting repository auditing, parsing code structures to identify secret exposures and database flaws.",
      "Configured physical RFID door lock systems linking ESP8266 modules to database APIs for live lookup event logging.",
      "Created dynamic forecasting dashboards utilizing cached OpenWeather API results to mitigate API rate thresholds."
    ]
  },
  {
    year: "2024",
    role: "College Projects",
    category: "IT Student (GLS University)",
    bullets: [
      "Engineered a multi-role Student Management system featuring CRUD operations and database record indexing.",
      "Collaborated in student teams to plan, structure, and deploy software applications in academic hackathons.",
      "Conducted penetration testing on local virtual servers (XAMPP environments) to analyze and patch SQL vulnerabilities."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl font-black tracking-tight text-[#111111] sm:text-5xl"
          >
            Project Experience
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Timeline container */}
        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Center Axis Line (Desktop Only) */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-[2px] bg-[#E5E7EB] -translate-x-1/2" />
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-[#F4B400] -translate-x-1/2 origin-top"
          />

          {experienceData.map((item, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={idx}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 last:mb-0"
              >
                {/* Timeline node dot (Desktop Center, Mobile Left) */}
                <div className="absolute left-4 md:left-1/2 top-4 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-white border border-[#E5E7EB] shadow-sm z-10">
                  <div className="h-2 w-2 rounded-full bg-[#F4B400]" />
                </div>

                {/* Left Card Placeholder / Card alignment spacer */}
                <div className={`hidden md:block ${isEven ? "" : "order-2"}`} />

                {/* Actual Experience Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`pl-10 md:pl-0 ${isEven ? "md:pr-10" : "md:pl-10"} ${isEven ? "order-1" : "order-2"}`}
                >
                  <div className="group rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs hover:border-[#F4B400]/40 transition-all hover-target  hover:shadow-sm">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E7EB]/50 pb-4 mb-4">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-[#F4B400]">
                          <Briefcase size={10} /> {item.category}
                        </span>
                        <h3 className="font-heading text-lg font-bold text-[#111111] group-hover:text-[#F4B400] transition-colors mt-1">
                          {item.role}
                        </h3>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] px-2.5 py-1 text-[10px] font-bold text-[#111111] h-max">
                        <Calendar size={10} /> {item.year}
                      </span>
                    </div>

                    {/* Bullets */}
                    <ul className="flex flex-col gap-2.5">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4B400] mt-1.5" />
                          <span className="text-xs sm:text-sm leading-relaxed text-[#6B7280] font-medium">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
