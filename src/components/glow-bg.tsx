"use client";

export default function GlowBg() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#FAFAFA]">
      {/* Soft warm gold glowing blob 1 */}
      <div 
        className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full blur-[120px] opacity-[0.07] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #F4B400 0%, transparent 70%)",
        }}
      />

      {/* Soft warm gold glowing blob 2 */}
      <div 
        className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full blur-[140px] opacity-[0.05] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #F4B400 0%, transparent 70%)",
        }}
      />

      {/* Grid Pattern Overlay for premium depth */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_70%,transparent_100%)]" />
    </div>
  );
}
