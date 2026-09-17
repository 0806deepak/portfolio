import React, { useState } from 'react';
import { TIMELINE_DATA } from '../data/resumeData';
import { sound } from '../utils/audio';
import { MapPin, Calendar, CheckCircle2, ChevronRight, Award } from 'lucide-react';

export const TimeMachine3D: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<number>(2024);

  const activeData = TIMELINE_DATA.find((t) => t.year === selectedYear) || TIMELINE_DATA[3];

  return (
    <section className="relative py-16 sm:py-24 bg-[#07080d] border-b border-white/10 overflow-hidden">
      {/* Background Radial Glow Spotlight */}
      <div
        className="absolute top-0 right-1/4 w-[50vw] h-[50vh] pointer-events-none blur-[120px] transition-all duration-700 opacity-25"
        style={{ background: activeData.glowColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header with Cinematic Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#8b7bff] uppercase font-bold mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8b7bff]" />
              <span>Scene 03 · Continuum</span>
            </div>
            <h2
              className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              A JOURNEY THROUGH TIME
            </h2>
          </div>
          <p className="text-sm font-mono text-white/50 max-w-md">
            Click any milestone from 2021 to 2026 to inspect the evolution from physical manufacturing mechanics to cutting-edge artificial intelligence.
          </p>
        </div>

        {/* Interactive Year Selector Rail (Inspired by Scene 3 Clock Arc) */}
        <div className="relative mb-12">
          {/* Connecting Laser Rail Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-gradient-to-r from-white/10 via-[#8b7bff]/40 to-white/10" />

          {/* Year Buttons Grid */}
          <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
            {TIMELINE_DATA.map((t) => {
              const isSelected = t.year === selectedYear;
              return (
                <button
                  key={t.year}
                  onClick={() => {
                    sound.playClick();
                    setSelectedYear(t.year);
                  }}
                  className={`group relative flex flex-col items-center p-3 sm:p-4 rounded-2xl border transition-all duration-300 text-center cursor-pointer ${
                    isSelected
                      ? 'bg-[#121626] border-[#8b7bff] shadow-[0_0_30px_rgba(139,123,255,0.35)] scale-105 z-10'
                      : 'bg-[#090b12]/80 border-white/10 hover:border-white/30 hover:bg-white/5'
                  }`}
                >
                  {/* Glowing Node Dot */}
                  <span
                    className={`w-3 h-3 rounded-full mb-2 transition-all duration-300 ${
                      isSelected ? 'ring-4 ring-[#8b7bff]/30' : 'opacity-40 group-hover:opacity-80'
                    }`}
                    style={{ backgroundColor: t.glowColor }}
                  />

                  {/* Year Label */}
                  <span
                    className={`text-2xl sm:text-3xl font-black tracking-wider font-mono ${
                      isSelected ? 'text-white' : 'text-white/60 group-hover:text-white'
                    }`}
                    style={{ fontFamily: "'Anton', sans-serif" }}
                  >
                    {t.year}
                  </span>

                  {/* Micro Phase Title */}
                  <span className="text-[10px] sm:text-[11px] font-mono text-white/50 truncate w-full mt-1">
                    {t.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Milestone Active Spotlight Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0e1220] via-[#090c16] to-[#050608] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.8)] relative overflow-hidden">
          {/* Accent Glow Band */}
          <div
            className="absolute top-0 left-0 w-2 h-full"
            style={{ backgroundColor: activeData.glowColor }}
          />

          {/* Left: Summary & Context */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className="px-3 py-1 rounded-full text-xs font-mono font-bold text-white border"
                  style={{ borderColor: `${activeData.glowColor}66`, backgroundColor: `${activeData.glowColor}22` }}
                >
                  {activeData.phase}
                </span>
                <span className="flex items-center gap-1 text-xs font-mono text-white/50">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Year {activeData.year}</span>
                </span>
                <span className="flex items-center gap-1 text-xs font-mono text-white/50">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeData.location}</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white font-sans mb-1">
                {activeData.title}
              </h3>
              <div className="text-sm font-mono text-[#8b7bff] font-medium mb-4">
                {activeData.organization} · {activeData.role}
              </div>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed font-sans">
                {activeData.summary}
              </p>
            </div>

            {/* Core Competencies Acquired */}
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-[#8b7bff]" />
                <span>Competencies & Learnings Mastered</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeData.learnings.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/5 text-xs font-mono text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Technical Blueprint & Perspective Quote */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-[#06080e]/90 border border-white/10 space-y-6">
            <div>
              <div className="text-xs font-mono text-white/40 uppercase tracking-widest border-b border-white/10 pb-2 mb-4 flex justify-between">
                <span>SYSTEM ARCHITECTURE ARCHIVE</span>
                <span className="text-[#8b7bff]">STATUS: VERIFIED</span>
              </div>

              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 font-mono text-xs text-white/70">
                  <div className="text-[#8b7bff] font-bold mb-1">Key Takeaway</div>
                  <div>
                    {activeData.year === 2021 && "Established foundational mechanical rigor, blueprints, and precision tolerances."}
                    {activeData.year === 2022 && "Led production teams at Toyota Boshoku; transformed industrial bottlenecks through lean workflows."}
                    {activeData.year === 2023 && "Mastered computer science principles, C, Python, and modern machine learning algorithms."}
                    {activeData.year === 2024 && "Shipped early cancer detection ML models and autonomous IoT patient support robotics."}
                    {activeData.year === 2025 && "Built full-stack React 19/TypeScript web ecosystems, offline sync, and automation tools."}
                    {activeData.year === 2026 && "Prepared to drive high-velocity AI/ML product engineering and distributed software delivery."}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white/5 border border-white/5 font-mono text-xs text-white/70">
                  <div className="text-emerald-400 font-bold mb-1">Engineering Impact</div>
                  <div>
                    Hardware intuition + algorithmic intelligence creates an engineer who understands both the physical machine and the mathematical model.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-white/50">
              <span>Deepak DS Career Timeline</span>
              <span className="text-[#8b7bff] flex items-center gap-1">
                <span>Milestone {TIMELINE_DATA.indexOf(activeData) + 1} of 6</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
