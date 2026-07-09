"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  details: string;
}

const educationData: EducationItem[] = [
  {
    degree: "M.Sc. IT (Information Technology)",
    institution: "GLS University, Ahmedabad",
    duration: "2024 - Present",
    grade: "Pursuing",
    details: "Focusing on advanced Full Stack Development, database schemas (MySQL & MongoDB), network infrastructure, secure coding methodologies, and penetration testing.",
  },
  {
    degree: "Higher Secondary Certificate (HSC) - 12th Grade",
    institution: "GSEB State Board",
    duration: "Graduated 2024",
    grade: "Science Stream",
    details: "Completed core studies in Mathematics, Physics, Chemistry, and Computer Programming fundamentals (C language structures, databases).",
  },
  {
    degree: "Secondary School Certificate (SSC) - 10th Grade",
    institution: "GSEB State Board",
    duration: "Completed 2022",
    grade: "General Curriculum",
    details: "Established strong logical and mathematical foundations, finishing general secondary education with key accomplishments in science modules.",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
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
            Education Timeline
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Timeline Path Container */}
        <div className="relative pl-8 md:pl-12 border-l-2 border-[#E5E7EB] mx-auto max-w-2xl">
          
          {/* Timeline Scroll Tracker Overlay */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[-2px] top-0 w-[2px] bg-[#F4B400] origin-top"
          />

          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline dot marker */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border border-[#E5E7EB] shadow-sm z-10">
                <div className="h-2 w-2 rounded-full bg-[#F4B400]" />
              </div>

              {/* Connected Card */}
              <div className="group rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs hover:border-[#F4B400]/40 transition-all hover-target  hover:shadow-sm">
                
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#111111] group-hover:text-[#F4B400] transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-xs font-semibold text-[#6B7280]">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] px-2.5 py-1 text-[10px] font-bold text-[#111111]">
                      <Calendar size={10} /> {edu.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#F4B400]/10 px-2.5 py-1 text-[10px] font-bold text-[#E0A800]">
                      <Award size={10} /> {edu.grade}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#6B7280] font-medium">
                  {edu.details}
                </p>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
