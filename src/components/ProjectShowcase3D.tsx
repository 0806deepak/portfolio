import React, { useState } from 'react';
import { Project, HorizonPreset } from '../types';
import { sound } from '../utils/audio';
import { ExternalLink, Github, Cpu, Activity, ShieldCheck, Star, Layers, CheckCircle } from 'lucide-react';

interface ProjectShowcase3DProps {
  projects: Project[];
  currentTheme?: HorizonPreset;
}

export const ProjectShowcase3D: React.FC<ProjectShowcase3DProps> = ({ projects, currentTheme }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'AI / ML', 'IoT & Robotics', 'Full-Stack', 'Data Science'];
  const accentColor = currentTheme?.accentColor || '#d97706';

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 bg-white/75 backdrop-blur-xl border-b border-slate-200/80 relative text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <div
              className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase font-bold mb-2"
              style={{ color: accentColor }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
              <span>Scene 04 · Engineered Systems</span>
            </div>
            <h2
              className="text-4xl sm:text-6xl font-black text-slate-900 uppercase tracking-tight"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              PROJECT UNIVERSE (3D)
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  sound.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-slate-900 text-white font-bold shadow-sm'
                    : 'bg-white/90 text-slate-600 hover:text-slate-900 hover:bg-white border border-slate-200 shadow-2xs'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Project Cards Grid (Light Aesthetic) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filtered.map((proj) => {
            return (
              <div
                key={proj.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedProject(proj);
                }}
                className="group relative rounded-3xl p-6 sm:p-8 bg-white/95 border border-slate-200 hover:border-slate-300 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.09)] cursor-pointer flex flex-col justify-between overflow-hidden backdrop-blur-sm"
              >
                {/* Soft Corner Theme Glow */}
                <div
                  className="absolute top-0 right-0 w-36 h-36 rounded-full blur-2xl opacity-10 group-hover:opacity-25 transition-all"
                  style={{ backgroundColor: accentColor }}
                />

                <div>
                  {/* Top Bar: Category & Status */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-100 text-slate-800 border border-slate-200">
                      {proj.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{proj.status}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-slate-700 transition-colors mb-3 leading-snug">
                    {proj.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 mb-6 font-sans leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Technical Metrics Chips */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 mb-6">
                    {proj.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <div className="text-xs sm:text-sm font-black text-slate-900 font-mono">{m.value}</div>
                        <div className="text-[10px] font-mono text-slate-500 truncate">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.techStack.length > 5 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-slate-400">
                        +{proj.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Bottom Inspection Trigger */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs font-mono text-slate-500 group-hover:text-slate-900">
                    <span className="font-semibold" style={{ color: accentColor }}>
                      Click to inspect technical details
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform font-bold" style={{ color: accentColor }}>
                      →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live AI Application Banner */}
        <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-white/95 border border-slate-200 shadow-md backdrop-blur-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <div
                className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-bold mb-2"
                style={{ color: accentColor }}
              >
                <Activity className="w-4 h-4" />
                <span>Live AI Application</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">AI Studio Application</h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                Explore the deployed AI application directly from this portfolio. The live app opens in a separate tab so recruiters can test it without leaving the portfolio.
              </p>
            </div>
            <a
              href="https://ais-pre-4nwldl66q6nhsvgm4os7aw-803115884668.asia-east1.run.app"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${currentTheme?.lightButtonGradient || 'from-amber-500 via-orange-500 to-amber-600 text-white'} font-mono font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-md hover:shadow-lg cursor-pointer`}
            >
              Launch Live AI App <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Project Detail Modal (Crisp Light Aesthetic) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-100 text-slate-800 border border-slate-200 font-semibold">
                {selectedProject.category} · Year {selectedProject.year}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 text-sm cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              {selectedProject.title}
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed font-sans mb-6">
              {selectedProject.description}
            </p>

            {/* Impact callout */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 mb-6">
              <div className="text-xs font-mono font-bold text-amber-800 uppercase mb-1">
                Validated Engineering Impact
              </div>
              <div className="text-sm text-amber-950 font-medium">
                {selectedProject.impact}
              </div>
            </div>

            {/* Technical Highlights */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 font-semibold">
                Key Technical Architecture Highlights
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {selectedProject.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold mt-1" style={{ color: accentColor }}>›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 font-semibold">
                Technologies Utilized
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-slate-100 border border-slate-200 text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* PM Rating if available */}
            {selectedProject.pmRating && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-6">
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Project Management Review Score</span>
                  </span>
                  <span className="text-slate-500">Approved for Shortlist</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="p-2 rounded-lg bg-white border border-slate-200">
                    <div className="text-slate-900 font-bold">{selectedProject.pmRating.feasibility}/10</div>
                    <div className="text-slate-500 text-[10px]">Feasibility</div>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200">
                    <div className="text-slate-900 font-bold">{selectedProject.pmRating.innovation}/10</div>
                    <div className="text-slate-500 text-[10px]">Innovation</div>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200">
                    <div className="text-slate-900 font-bold">{selectedProject.pmRating.marketFit}/10</div>
                    <div className="text-slate-500 text-[10px]">Market Fit</div>
                  </div>
                </div>
                {selectedProject.pmRating.notes && (
                  <p className="text-[11px] font-mono text-slate-600 mt-2.5 italic">
                    "{selectedProject.pmRating.notes}"
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono cursor-pointer transition-colors font-semibold"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
