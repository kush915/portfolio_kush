"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { User, Mail, MapPin, GraduationCap, Code, FileText, Clock, Trophy } from "lucide-react";
import { 
  JSIcon, ReactIcon, NodeIcon, MongoDBIcon, PythonIcon, JavaIcon, GitIcon, GitHubIcon, 
  VSCodeIcon, TailwindIcon, CIcon, CppIcon, SQLIcon, FastAPIIcon, HTMLCSSIcon
} from "@/components/tech-icons";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillCol {
  num: string;
  title: string;
  skills: SkillItem[];
}

export default function About() {
  const metrics = [
    { icon: <Trophy className="text-[#F4B400]" size={22} />, value: "20+", label: "Projects Completed" },
    { icon: <FileText className="text-[#F4B400]" size={22} />, value: "5+", label: "Certifications" },
    { icon: <Code className="text-[#F4B400]" size={22} />, value: "3 Yrs", label: "Coding Experience" },
    { icon: <Clock className="text-[#F4B400]" size={22} />, value: "1000+", label: "Hours Learning" },
  ];

  const quickDetails = [
    { icon: <User size={16} />, label: "Full Name", value: "Kush Prajapati" },
    { icon: <GraduationCap size={16} />, label: "Education", value: "M.Sc. IT Student" },
    { icon: <MapPin size={16} />, label: "Location", value: "Ahmedabad, Gujarat, India" },
    { icon: <Mail size={16} />, label: "Email", value: "prajapatikush517@gmail.com" },
  ];

  const skillColumns: SkillCol[] = [
    {
      num: "01",
      title: "Languages",
      skills: [
        { name: "Java", icon: <JavaIcon /> },
        { name: "Python", icon: <PythonIcon /> },
        { name: "C", icon: <CIcon /> },
        { name: "C++", icon: <CppIcon /> },
        { name: "JavaScript", icon: <JSIcon /> },
        { name: "SQL", icon: <SQLIcon /> }
      ]
    },
    {
      num: "02",
      title: "Frontend",
      skills: [
        { name: "React", icon: <ReactIcon /> },
        { name: "HTML/CSS", icon: <HTMLCSSIcon /> },
        { name: "Tailwind", icon: <TailwindIcon /> }
      ]
    },
    {
      num: "03",
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <NodeIcon /> },
        { name: "FastAPI", icon: <FastAPIIcon /> },
        { name: "MongoDB", icon: <MongoDBIcon /> }
      ]
    },
    {
      num: "04",
      title: "Tools & Others",
      skills: [
        { name: "Git", icon: <GitIcon /> },
        { name: "GitHub", icon: <GitHubIcon /> },
        { name: "VS Code", icon: <VSCodeIcon /> }
      ]
    }
  ];

  return (
    <section id="about" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6">
        
        {/* Bio & Details Layout */}
        <div className="max-w-4xl mx-auto mb-24">
          
          {/* About details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="font-heading text-xs font-black uppercase tracking-widest text-[#F4B400]">
                Who I Am
              </span>
              <h2 className="mt-2 font-heading text-4xl font-black tracking-tight text-[#111111] sm:text-5xl leading-tight">
                About Kush Prajapati
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#6B7280] font-medium">
                I am currently pursuing my <strong>M.Sc. IT</strong> degree at <strong>GLS University</strong>. My academic coursework and self-guided tracks focus on full-stack web application development, network auditing, database structures, and cryptography.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280] font-medium">
                My objective is to secure a developer role where I can build clean, optimized, and performant web interfaces, integrate secure database designs, and run penetration testing methodologies to protect information assets.
              </p>
            </div>

            {/* Quick Details Table/Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
              {quickDetails.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] text-[#111111]">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-wider text-[#6B7280]">
                      {detail.label}
                    </span>
                    <span className="text-xs font-semibold text-[#111111] break-all">
                      {detail.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {metrics.map((metric, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white p-4 text-center shadow-xs hover-target  transition-shadow hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAFAFA] border border-[#E5E7EB] mb-3">
                    {metric.icon}
                  </div>
                  <span className="block font-heading text-lg font-black text-[#111111]">
                    {metric.value}
                  </span>
                  <span className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mt-0.5 leading-tight">
                    {metric.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Separator line for Skills Integration */}
        <div className="relative my-16 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E5E7EB]" />
          </div>
          <span className="relative rounded-full bg-[#FAFAFA] px-4 py-1 text-[10px] font-black uppercase tracking-widest text-[#6B7280]">
            Technical Competence
          </span>
        </div>

        {/* Skills Section Redesign */}
        <div>
          <div className="mb-14 text-center">
            <h3 className="font-heading text-3xl font-extrabold text-[#111111] tracking-tight">
              Skills & Technologies
            </h3>
            <p className="mt-2 text-xs text-[#6B7280] font-semibold uppercase tracking-wider">
              Categorized view of my tech stack
            </p>
          </div>

          {/* 4 Columns row layout with equal-sized capsules */}
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            style={{ display: "grid", gap: "2rem" }}
          >
            {skillColumns.map((col, colIdx) => (
              <div 
                key={colIdx} 
                className="flex flex-col gap-3.5"
                style={{ display: "flex", flexDirection: "column", gap: "14px" }}
              >
                {/* Category Header */}
                <div className="mb-1">
                  <span className="block text-[10px] font-black text-[#F4B400] tracking-widest uppercase mb-1">
                    {col.num}
                  </span>
                  <h4 className="font-heading text-sm font-extrabold text-[#111111] tracking-tight">
                    {col.title}
                  </h4>
                  <div className="mt-3 w-full border-t border-[#E5E7EB]" />
                </div>

                {/* Skill items cards */}
                {col.skills.map((skill, itemIdx) => (
                  <motion.div
                    key={itemIdx}
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="hover-target flex items-center gap-3.5 rounded-[16px] border border-[#E5E7EB] bg-white p-3.5 shadow-2xs transition-all duration-300  w-full h-[52px]"
                  >
                    <div className="flex h-6 w-6 items-center justify-center shrink-0">
                      {skill.icon}
                    </div>
                    <span className="font-heading text-xs font-semibold text-[#111111]">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
