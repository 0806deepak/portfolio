import React, { useState } from 'react';
import { TIMELINE_DATA } from '../data/resumeData';
import { HorizonPreset } from '../types';
import { sound } from '../utils/audio';
import { MapPin, Calendar, CheckCircle2, ChevronRight, Award, Compass } from 'lucide-react';

interface TimeMachine3DProps {
  currentTheme?: HorizonPreset;
}

export const TimeMachine3D: React.FC<TimeMachine3DProps> = ({ currentTheme }) => {
  const [selectedYear, setSelectedYear] = useState<number>(2024);

  const activeData = TIMELINE_DATA.find((t) => t.year === selectedYear) || TIMELINE_DATA[3];
  const accentColor = currentTheme?.accentColor || '#d97706';

  return (
    <section id="timeline" className="relative py-16 sm:py-24 bg-white/75 backdrop-blur-xl border-b border-slate-200/80 overflow-hidden text-left">
      {/* Background Soft Accent Spotlight */}
      <div
        className="absolute top-0 right-1/4 w-[50vw] h-[50vh] pointer-events-none blur-[140px] transition-all duration-700 opacity-15"
        style={{ background: activeData.glowColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header with Light-Theme High Contrast Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <div
              className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase font-bold mb-2"
              style={{ color: accentColor }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
              <span>Scene 03 · Continuum</span>
            </div>
            <h2
              className="text-4xl sm:text-6xl font-black text-slate-900 uppercase tracking-tight"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              A JOURNEY THROUGH TIME
            </h2>
          </div>
          <p className="text-sm font-mono text-slate-600 max-w-md">
            Click any milestone from 2021 to 2026 to inspect the evolution from physical manufacturing mechanics to cutting-edge artificial intelligence.
          </p>
        </div>

        {/* Interactive Year Selector Rail */}
        <div className="relative mb-12">
          {/* Connecting Rail Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-slate-200" />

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
                      ? 'bg-white shadow-md scale-105 z-10'
                      : 'bg-white/80 border-slate-200/90 hover:border-slate-300 hover:bg-white text-slate-600 shadow-2xs'
                  }`}
                  style={{
                    borderColor: isSelected ? t.glowColor : undefined,
                    borderWidth: isSelected ? '2px' : '1px',
                  }}
                >
                  {/* Glowing Node Dot */}
                  <span
                    className={`w-3 h-3 rounded-full mb-2 transition-all duration-300 ${
                      isSelected ? 'ring-4 ring-offset-2' : 'opacity-50 group-hover:opacity-100'
                    }`}
                    style={{ backgroundColor: t.glowColor }}
                  />

                  {/* Year Label */}
                  <span
                    className={`text-2xl sm:text-3xl font-black tracking-wider font-mono ${
                      isSelected ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-900'
                    }`}
                    style={{ fontFamily: "'Anton', sans-serif" }}
                  >
                    {t.year}
                  </span>

                  {/* Micro Phase Title */}
                  <span className="text-[10px] sm:text-[11px] font-mono text-slate-500 truncate w-full mt-1">
                    {t.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Milestone Active Spotlight Card (Crisp Light Aesthetics) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 rounded-3xl bg-white/95 border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl relative overflow-hidden">
          {/* Accent Indicator Bar */}
          <div
            className="absolute top-0 left-0 w-2.5 h-full"
            style={{ backgroundColor: activeData.glowColor }}
          />

          {/* Left: Summary & Context */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className="px-3 py-1 rounded-full text-xs font-mono font-bold border"
                  style={{
                    borderColor: `${activeData.glowColor}55`,
                    backgroundColor: `${activeData.glowColor}15`,
                    color: activeData.glowColor,
                  }}
                >
                  {activeData.phase}
                </span>
                <span className="flex items-center gap-1 text-xs font-mono text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Year {activeData.year}</span>
                </span>
                <span className="flex items-center gap-1 text-xs font-mono text-slate-500">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeData.location}</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans mb-1">
                {activeData.title}
              </h3>
              <div
                className="text-sm font-mono font-semibold mb-4"
                style={{ color: accentColor }}
              >
                {activeData.organization} · {activeData.role}
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
                {activeData.summary}
              </p>
            </div>

            {/* Core Competencies Acquired */}
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2 font-semibold">
                <Award className="w-3.5 h-3.5" style={{ color: accentColor }} />
                <span>Competencies & Learnings Mastered</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeData.learnings.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Technical Blueprint & Perspective Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-6">
            <div>
              <div className="text-xs font-mono text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4 flex justify-between font-semibold">
                <span>SYSTEM ARCHITECTURE ARCHIVE</span>
                <span className="text-emerald-700 font-bold">STATUS: VERIFIED</span>
              </div>

              <div className="space-y-3.5">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 font-mono text-xs text-slate-700 shadow-2xs">
                  <div className="font-bold mb-1" style={{ color: accentColor }}>
                    Key Takeaway
                  </div>
                  <div className="leading-relaxed">
                    {activeData.year === 2021 && "Established foundational mechanical rigor, blueprints, and precision tolerances."}
                    {activeData.year === 2022 && "Led production teams at Toyota Boshoku; transformed industrial bottlenecks through lean workflows."}
                    {activeData.year === 2023 && "Mastered computer science principles, C, Python, and modern machine learning algorithms."}
                    {activeData.year === 2024 && "Shipped early cancer detection ML models and autonomous IoT patient support robotics."}
                    {activeData.year === 2025 && "Built full-stack React 19/TypeScript web ecosystems, offline sync, and automation tools."}
                    {activeData.year === 2026 && "Prepared to drive high-velocity AI/ML product engineering and distributed software delivery."}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-slate-200 font-mono text-xs text-slate-700 shadow-2xs">
                  <div className="text-emerald-700 font-bold mb-1">
                    Engineering Impact
                  </div>
                  <div className="leading-relaxed">
                    Hardware intuition + algorithmic intelligence creates an engineer who understands both the physical machine and the mathematical model.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs font-mono text-slate-500">
              <span>Deepak DS Career Timeline</span>
              <span className="font-bold flex items-center gap-1" style={{ color: accentColor }}>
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
