"use client";

import { motion } from "framer-motion";
import { Award, Code, Presentation, Youtube } from "lucide-react";

interface Achievement {
  title: string;
  metric: string;
  description: string;
  icon: React.ReactNode;
  link?: string;
}

const achievements: Achievement[] = [
  {
    title: "Hackathons",
    metric: "Security Auditing & Cracking",
    description: "Competed in regional security challenges, identifying vulnerable server pathways and code key leaks.",
    icon: <Award className="h-6 w-6 text-[#F4B400]" />,
  },
  {
    title: "Coding Competitions",
    metric: "Algorithm Performance",
    description: "Ranked among high-percentile developers in university speed-programming challenges using Python and C++.",
    icon: <Code className="h-6 w-6 text-[#F4B400]" />,
  },
  {
    title: "Technical Workshops",
    metric: "Presenter & Mentor",
    description: "Conducted security seminars at GLS University addressing PHP SQL injection prevention and Wireshark audits.",
    icon: <Presentation className="h-6 w-6 text-[#F4B400]" />,
  },
  {
    title: "YouTube Channel",
    metric: "Tech Content Creator",
    description: "Curating video guides detailing Kali Linux techniques, web development frameworks, and database tips.",
    icon: <Youtube className="h-6 w-6 text-[#F4B400]" />,
    link: "https://youtube.com"
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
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
            My Achievements
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs hover:border-[#F4B400]/40 transition-all hover-target  hover:shadow-sm"
            >
              <div>
                {/* Icon Container */}
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAFAFA] border border-[#E5E7EB] mb-4 shadow-3xs group-hover:bg-[#F4B400]/10 transition-colors">
                  {ach.icon}
                </div>

                {/* Metric */}
                <span className="text-[10px] font-black uppercase tracking-wider text-[#6B7280]">
                  {ach.metric}
                </span>

                {/* Title */}
                <h3 className="mt-2 font-heading text-lg font-bold text-[#111111] group-hover:text-[#F4B400] transition-colors">
                  {ach.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-xs leading-relaxed text-[#6B7280] font-medium">
                  {ach.description}
                </p>
              </div>

              {/* Optional Link */}
              {ach.link && (
                <div className="mt-6 pt-4 border-t border-[#E5E7EB]/50">
                  <a
                    href={ach.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#F4B400] hover:underline"
                  >
                    View Channel &rarr;
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
