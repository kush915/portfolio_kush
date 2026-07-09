"use client";

import { motion as motionFramer } from "framer-motion";
import { Layout, Server, Database, Cpu, Wrench, Shield } from "lucide-react";

interface Skill {
  name: string;
  level: number;
  icon: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: <Layout size={20} className="text-[#F4B400]" />,
    skills: [
      { name: "HTML", level: 95, icon: "🌐" },
      { name: "CSS", level: 90, icon: "🎨" },
      { name: "JavaScript", level: 88, icon: "🟨" },
      { name: "React", level: 85, icon: "⚛️" }
    ]
  },
  {
    title: "Backend",
    icon: <Server size={20} className="text-[#F4B400]" />,
    skills: [
      { name: "PHP", level: 85, icon: "🐘" },
      { name: "Node.js", level: 80, icon: "🟢" },
      { name: "Express.js", level: 75, icon: "⚡" }
    ]
  },
  {
    title: "Database",
    icon: <Database size={20} className="text-[#F4B400]" />,
    skills: [
      { name: "MySQL", level: 85, icon: "🐬" },
      { name: "MongoDB", level: 80, icon: "🍃" }
    ]
  },
  {
    title: "Programming",
    icon: <Cpu size={20} className="text-[#F4B400]" />,
    skills: [
      { name: "Python", level: 88, icon: "🐍" },
      { name: "Java", level: 75, icon: "☕" }
    ]
  },
  {
    title: "Tools",
    icon: <Wrench size={20} className="text-[#F4B400]" />,
    skills: [
      { name: "Git", level: 85, icon: "🐙" },
      { name: "GitHub", level: 88, icon: "🐈" },
      { name: "VS Code", level: 90, icon: "💻" },
      { name: "Figma", level: 80, icon: "🎨" }
    ]
  },
  {
    title: "Cyber Security",
    icon: <Shield size={20} className="text-[#F4B400]" />,
    skills: [
      { name: "Kali Linux", level: 85, icon: "🦎" },
      { name: "Wireshark", level: 80, icon: "🦈" },
      { name: "Nmap", level: 85, icon: "🔍" }
    ]
  }
];

export default function Skills() {
  const radius = 22;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;

  return (
    <section id="skills" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <motionFramer.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl font-black tracking-tight text-[#111111] sm:text-5xl"
          >
            Skills & Tech Stack
          </motionFramer.h2>
          <motionFramer.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, catIdx) => (
            <motionFramer.div
              key={catIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs flex flex-col gap-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-[#E5E7EB] pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAFAFA] border border-[#E5E7EB]">
                  {category.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#111111]">{category.title}</h3>
              </div>

              {/* Skills List inside Category */}
              <div className="grid grid-cols-1 gap-4">
                {category.skills.map((skill, skillIdx) => {
                  const strokeDashoffset = circumference - (skill.level / 100) * circumference;

                  return (
                    <motionFramer.div
                      key={skillIdx}
                      whileHover={{ y: -2, scale: 1.02 }}
                      className="group flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3 shadow-2xs hover:border-[#F4B400]/40 transition-all hover-target  hover:shadow-xs"
                    >
                      {/* Left: icon + name */}
                      <div className="flex items-center gap-3">
                        <span className="text-xl group-hover:animate-bounce">{skill.icon}</span>
                        <div>
                          <span className="block text-sm font-semibold text-[#111111]">
                            {skill.name}
                          </span>
                        </div>
                      </div>

                      {/* Right: Circular indicator */}
                      <div className="relative flex items-center justify-center h-12 w-12">
                        <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 52 52">
                          {/* Track */}
                          <circle
                            className="text-black/5"
                            strokeWidth={strokeWidth}
                            stroke="currentColor"
                            fill="transparent"
                            r={radius}
                            cx="26"
                            cy="26"
                          />
                          {/* Indicator */}
                          <motionFramer.circle
                            className="text-[#F4B400]"
                            strokeWidth={strokeWidth}
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            whileInView={{ strokeDashoffset }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIdx * 0.05, ease: "easeOut" }}
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="transparent"
                            r={radius}
                            cx="26"
                            cy="26"
                          />
                        </svg>
                        <span className="absolute text-[10px] font-bold text-[#111111]">
                          {skill.level}%
                        </span>
                      </div>
                    </motionFramer.div>
                  );
                })}
              </div>
            </motionFramer.div>
          ))}
        </div>
      </div>
    </section>
  );
}
