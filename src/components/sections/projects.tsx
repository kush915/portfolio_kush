"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, ShieldAlert, Cpu, Award } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  features: string[];
  challenges: string[];
  tags: string[];
  techGroup: "Web" | "Python" | "Cyber Security";
  imageBg: string;
  icon: React.ReactNode;
  liveLink: string;
  githubLink: string;
  imageUrl: string;
  dashboardUrl: string;
}

const projectsData: Project[] = [
  {
    id: "crimegpt",
    title: "CrimeGPT",
    category: "Full Stack / Legal AI",
    description: "An AI-powered crime documentation and legal intelligence platform designed to automate law enforcement workflows, case diaries, and BNS/BNSS/BSA recommendations.",
    longDescription: "CrimeGPT is a comprehensive AI-powered crime documentation and legal intelligence platform designed to help law enforcement agencies automate manual workflows. By utilizing a centralized case data model, it eliminates repetitive data entry across multiple forms, including chargesheets, remand requests, and seizure receipts. Additionally, its Legal Intelligence Engine analyzes incident narratives to suggest appropriate BNS, BNSS, and BSA sections with contextual reasoning.",
    features: [
      "AI Legal Intelligence: Recommends BNS, BNSS, and BSA sections using NLP and contextual reasoning.",
      "Automated Document Generation: Creates chargesheets, remand requests, seizure receipts, and identification forms from a single source of truth.",
      "Digital Case Diary: Automates investigation timelines, daily logs, activity tracking, and history logs.",
      "Search & Audit System: Implements FIR search, accused tracking, version history, and secure audit logs."
    ],
    challenges: [
      "Mapping complex crime narratives to legal sections: Implemented NLP-based analysis to identify crime categories and suggest BNS/BNSS/BSA codes with reasoning.",
      "Eliminating repetitive documentation across stages: Created a centralized case data model that automatically populates and generates multiple official documents."
    ],
    tags: ["React.js", "Node.js", "Express.js", "Supabase", "Gemini API", "NLP"],
    techGroup: "Web",
    imageBg: "from-[#F4B400]/20 to-[#E0A800]/40",
    icon: <ShieldAlert className="h-12 w-12 text-[#111111]" />,
    liveLink: "https://crimegpt-nine.vercel.app/",
    githubLink: "https://github.com/kush915/CrimeGPT",
    imageUrl: "/assets/crimegpt-landing.png",
    dashboardUrl: "/assets/crimegpt-dashboard.png"
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const featuredProject = projectsData[0];

  return (
    <section id="projects" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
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
            Featured Project
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Featured Showcase Card */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onClick={() => setSelectedProject(featuredProject)}
            className="group overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white transition-all hover:border-[#F4B400]/40 hover:shadow-lg hover-target"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image Preview column */}
              <div className="relative min-h-[300px] md:col-span-6 bg-[#FAFAFA] border-b border-[#E5E7EB] md:border-b-0 md:border-r overflow-hidden">
                <Image
                  src={featuredProject.imageUrl}
                  alt={featuredProject.title}
                  fill
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 500px"
                  priority
                />
                <div className="absolute top-4 left-4 rounded-xl bg-black/85 px-3 py-1.5 text-xs font-bold text-[#F4B400] uppercase tracking-wider backdrop-blur-xs flex items-center gap-1.5 shadow-sm">
                  <Award size={12} /> Flagship Project
                </div>
              </div>

              {/* Text Description column */}
              <div className="flex flex-col justify-between p-8 md:col-span-6">
                <div>
                  <span className="inline-block rounded-md bg-[#FAFAFA] border border-[#E5E7EB] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#F4B400]">
                    {featuredProject.category}
                  </span>
                  <h3 className="mt-4 font-heading text-3xl font-black tracking-tight text-[#111111]">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#6B7280] font-medium">
                    {featuredProject.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB]/50 pt-6">
                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] px-2.5 py-1 text-xs font-semibold text-[#111111] shadow-3xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions preview */}
                  <span className="font-heading text-xs font-bold text-[#F4B400] group-hover:text-[#E0A800] transition-colors flex items-center gap-1.5">
                    View Specifications <ExternalLink size={14} />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Details Overlay Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 overflow-hidden">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-4xl overflow-y-auto max-h-[85vh] rounded-3xl border border-[#E5E7EB] bg-[#FAFAFA] text-[#111111] shadow-2xl z-10"
            >
              {/* Header Visual Banner (Landing Page) */}
              <div className="relative aspect-video w-full bg-[#F9FAFB] border-b border-[#E5E7EB] overflow-hidden flex items-center justify-center">
                <Image
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 hover-target flex h-10 w-10 items-center justify-center rounded-full bg-white/80 border border-[#E5E7EB] text-[#111111] hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-sm"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Contents */}
              <div className="p-8">
                {/* Title Meta */}
                <span className="text-xs font-black uppercase tracking-widest text-[#F4B400]">
                  {selectedProject.category}
                </span>
                <h3 className="mt-2 font-heading text-3xl font-black tracking-tight text-[#111111]">
                  {selectedProject.title}
                </h3>

                {/* Grid Info */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Left Column: Descriptions, Features & Dashboard Screenshot */}
                  <div className="md:col-span-8">
                    <h4 className="font-heading text-sm font-bold text-[#111111] uppercase tracking-wider">Project Overview</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280] font-medium">
                      {selectedProject.longDescription}
                    </p>

                    {/* Secondary Dashboard Image */}
                    <div className="mt-8 relative aspect-video w-full rounded-2xl border border-[#E5E7EB] overflow-hidden bg-white shadow-xs mb-8">
                      <Image
                        src={selectedProject.dashboardUrl}
                        alt="CrimeGPT Dashboard"
                        fill
                        className="object-contain p-2"
                        sizes="(max-width: 768px) 100vw, 600px"
                      />
                    </div>

                    <h4 className="font-heading text-sm font-bold text-[#111111] uppercase tracking-wider">Key Features</h4>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {selectedProject.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4B400] mt-2" />
                          <span className="text-xs font-semibold text-[#111111] leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="mt-6 font-heading text-sm font-bold text-[#111111] uppercase tracking-wider">Technical Challenges</h4>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {selectedProject.challenges.map((challenge, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2.5">
                          <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-red-400 mt-2" />
                          <span className="text-xs font-semibold text-[#6B7280] leading-relaxed">
                            {challenge}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Stack & Links */}
                  <div className="md:col-span-4 flex flex-col gap-6">
                    <div>
                      <h4 className="font-heading text-xs font-bold text-[#111111] uppercase tracking-wider">Technologies Used</h4>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {selectedProject.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="rounded-lg bg-white border border-[#E5E7EB] px-2.5 py-1 text-[10px] font-semibold text-[#111111] shadow-2xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3.5 mt-auto pt-6 border-t border-[#E5E7EB]">
                      <a
                        href={selectedProject.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-target inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-5 py-3 font-heading text-xs font-semibold text-white hover:bg-black/90 hover:scale-[1.02] active:scale-[0.98] transition-all  shadow-xs"
                      >
                        <Github size={14} /> Github Source
                      </a>
                      {selectedProject.liveLink && selectedProject.liveLink !== "#" && (
                        <a
                          href={selectedProject.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover-target inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 font-heading text-xs font-semibold text-[#111111] hover:bg-[#F5F5F5] hover:scale-[1.02] active:scale-[0.98] transition-all "
                        >
                          <ExternalLink size={14} /> Live Application
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
