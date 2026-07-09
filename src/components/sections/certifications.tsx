"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, FileText, CheckCircle2, ShieldCheck, Cpu, LayoutTemplate, X, ShieldAlert, Download } from "lucide-react";

interface Certificate {
  id_key: string;
  name: string;
  issuer: string;
  date: string;
  category: "Web Development" | "Cyber Security";
  pdfUrl?: string;
  id?: string;
  isReal: boolean;
  gradient: string;
  icon: React.ReactNode;
  infoMessage: string;
  imageUrl: string;
}

const certificates: Certificate[] = [
  {
    id_key: "cyber-cisco",
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "May 9, 2026",
    category: "Cyber Security",
    id: "7aeeab0f-ca13-4387-bc64-5faf952ccc0c",
    isReal: true,
    gradient: "from-blue-100 to-blue-200",
    icon: <ShieldCheck className="text-[#111111]" size={36} />,
    infoMessage: "Verified completion of the Cisco Networking Academy Introduction to Cybersecurity program, focusing on fundamental concepts of information security, data confidentiality, network safeguarding protocols, and threat mitigation.",
    imageUrl: "/assets/cisco-cyber.png"
  },
  {
    id_key: "wati-whatsapp",
    name: "WhatsApp API Expert Certification",
    issuer: "Wati Academy",
    date: "2026",
    category: "Web Development",
    isReal: true,
    gradient: "from-emerald-100 to-emerald-200",
    icon: <LayoutTemplate className="text-[#111111]" size={36} />,
    infoMessage: "This credential certifies mastery of WhatsApp API configuration, automation of messaging templates, backend webhook integration, and optimization of client engagement flows.",
    imageUrl: "/assets/wati-whatsapp.png"
  },
  {
    id_key: "cyber-unstop",
    name: "Cybersecurity Mastery Certificate",
    issuer: "Unstop Learning Portal",
    date: "2026",
    category: "Cyber Security",
    id: "UNS-CS-MASTERY",
    isReal: true,
    gradient: "from-emerald-100 to-emerald-350",
    icon: <ShieldCheck className="text-[#111111]" size={36} />,
    infoMessage: "Certifies successful completion of penetration testing protocols, network mapping (Nmap audits), vulnerability scanning, and secure software development configurations.",
    imageUrl: "/assets/unstop-cyber.png"
  },
  {
    id_key: "hp-cyber-awareness",
    name: "Introduction to Cybersecurity Awareness",
    issuer: "HP LIFE & HP Foundation",
    date: "May 9, 2026",
    category: "Cyber Security",
    id: "3164c322-e53f-41d9-ac61-bf2b97e2c0ee",
    isReal: true,
    gradient: "from-amber-100 to-amber-200",
    icon: <Award className="text-[#111111]" size={36} />,
    infoMessage: "Successfully completed the HP LIFE course on Cybersecurity Awareness. The program focuses on assessing and avoiding common cyber hazards, security policies, and techniques to keep internet communications secure.",
    imageUrl: "/assets/hp-cyber.png"
  },
  {
    id_key: "tata-simulation",
    name: "Cybersecurity Analyst Job Simulation",
    issuer: "Tata (via Forage)",
    date: "June 24, 2026",
    category: "Cyber Security",
    id: "6a3bfbda01b44209c09e3ffc",
    isReal: true,
    gradient: "from-indigo-100 to-indigo-200",
    icon: <Cpu className="text-[#111111]" size={36} />,
    infoMessage: "Demonstrated skills in Identity & Access Management (IAM) frameworks, access control models, IAM policy drafting, and enterprise infrastructure mapping through a simulated work environment certified by Tata.",
    imageUrl: "/assets/tata-simulation.png"
  }
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certifications" className="relative py-24 scroll-mt-20 bg-[#FAFAFA]">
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
            Certificates & Simulations
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-1 bg-[#F4B400]"
          />
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedCert(cert)}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs hover:border-[#F4B400]/40 transition-all hover-target  hover:shadow-sm"
            >
              <div>
                {/* Visual Image Preview */}
                <div className="relative aspect-video w-full rounded-xl border border-[#E5E7EB] overflow-hidden mb-5 bg-[#F9FAFB]">
                  <Image
                    src={cert.imageUrl}
                    alt={cert.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                  <div className="absolute top-2.5 left-2.5 rounded-md bg-[#111111]/80 px-1.5 py-0.5 text-[8px] font-bold text-[#F4B400] uppercase tracking-widest flex items-center gap-1 backdrop-blur-xs">
                    <Award size={8} /> Verified
                  </div>
                </div>

                {/* Date & category tags */}
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-block rounded-md bg-[#FAFAFA] border border-[#E5E7EB] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#F4B400]">
                    {cert.category}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#6B7280]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-3.5 font-heading text-base font-bold text-[#111111] group-hover:text-[#F4B400] transition-colors leading-snug">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-xs font-semibold text-[#6B7280]">
                  {cert.issuer}
                </p>

                {cert.id && (
                  <p className="mt-3 font-mono text-[9px] text-[#6B7280]">
                    Credential ID: <span className="font-semibold text-[#111111]">{cert.id}</span>
                  </p>
                )}
              </div>

              {/* Action Button */}
              <div className="mt-6 border-t border-[#E5E7EB]/50 pt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCert(cert);
                  }}
                  className="hover-target inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FAFAFA] border border-[#E5E7EB] px-4 py-2.5 text-xs font-semibold text-[#111111] hover:bg-[#F5F5F5] hover:scale-[1.01] transition-all  shadow-3xs"
                >
                  <FileText size={13} /> View Information
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cert Details Popup Overlay Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 overflow-hidden">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-xl overflow-y-auto max-h-[85vh] rounded-3xl border border-[#E5E7EB] bg-[#FAFAFA] text-[#111111] shadow-2xl z-10"
            >
              {/* Header Visual Banner (Actual Image) */}
              <div className="relative aspect-video w-full bg-[#F9FAFB] border-b border-[#E5E7EB] overflow-hidden flex items-center justify-center">
                <Image
                  src={selectedCert.imageUrl}
                  alt={selectedCert.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 576px"
                />
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 hover-target flex h-10 w-10 items-center justify-center rounded-full bg-white/80 border border-[#E5E7EB] text-[#111111] hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-sm"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Contents */}
              <div className="p-8">
                {/* Title Meta */}
                <span className="text-xs font-black uppercase tracking-widest text-[#F4B400]">
                  {selectedCert.category}
                </span>
                <h3 className="mt-2 font-heading text-2xl font-black tracking-tight text-[#111111]">
                  {selectedCert.name}
                </h3>
                <p className="text-xs font-semibold text-[#6B7280] mt-1">
                  Issued by {selectedCert.issuer} &bull; {selectedCert.date}
                </p>

                {/* Important Verification Message Block */}
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
                  <div className="flex items-center gap-2.5 mb-3">
                    <ShieldAlert size={18} className="text-[#F4B400]" />
                    <h4 className="font-heading text-xs font-black uppercase tracking-wider text-[#111111]">
                      Important Credential Information
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#6B7280] font-medium">
                    {selectedCert.infoMessage}
                  </p>
                </div>

                {selectedCert.id && (
                  <div className="mt-5 border-b border-[#E5E7EB]/50 pb-5">
                    <p className="font-mono text-xs text-[#6B7280]">
                      System Verification ID: <span className="font-bold text-[#111111]">{selectedCert.id}</span>
                    </p>
                  </div>
                )}

                {/* View / Download Image button */}
                <div className="mt-6 flex items-center justify-end gap-3">
                  <a
                    href={selectedCert.imageUrl}
                    download
                    className="hover-target inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-5 py-3 font-heading text-xs font-semibold text-white hover:bg-black/90 hover:scale-[1.02] active:scale-[0.98] transition-all  shadow-xs"
                  >
                    <Download size={14} /> Download Certificate Image
                  </a>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
