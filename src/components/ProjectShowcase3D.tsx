import React, { useState } from 'react';
import { Project } from '../types';
import { sound } from '../utils/audio';
import { ExternalLink, Github, Cpu, Activity, ShieldCheck, Star, Layers, CheckCircle } from 'lucide-react';

interface ProjectShowcase3DProps {
  projects: Project[];
  onOpenPythonStudio: () => void;
}

export const ProjectShowcase3D: React.FC<ProjectShowcase3DProps> = ({ projects, onOpenPythonStudio }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'AI / ML', 'IoT & Robotics', 'Full-Stack', 'Data Science'];

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 bg-[#050608] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#8b7bff] uppercase font-bold mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8b7bff]" />
              <span>Scene 04 · Engineered Systems</span>
            </div>
            <h2
              className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight"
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
                    ? 'bg-[#8b7bff] text-black font-bold shadow-[0_0_15px_rgba(139,123,255,0.4)]'
                    : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filtered.map((proj) => {
            return (
              <div
                key={proj.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedProject(proj);
                }}
                className="group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#0e1220]/90 to-[#070912]/95 border border-white/10 hover:border-[#8b7bff]/60 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.6)] cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                {/* Background Cyber Accent Glow */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#8b7bff]/10 rounded-full blur-2xl group-hover:bg-[#8b7bff]/20 transition-all" />

                <div>
                  {/* Top Bar: Category & Status */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#8b7bff]/15 text-[#c5bcff] border border-[#8b7bff]/30">
                      {proj.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{proj.status}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#8b7bff] transition-colors mb-3 leading-snug">
                    {proj.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-white/70 line-clamp-3 mb-6 font-sans">
                    {proj.description}
                  </p>

                  {/* Technical Metrics Chips */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-black/40 border border-white/5 mb-6">
                    {proj.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <div className="text-xs sm:text-sm font-black text-white font-mono">{m.value}</div>
                        <div className="text-[10px] font-mono text-white/40 truncate">{m.label}</div>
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
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/5 text-white/80 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.techStack.length > 5 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-white/40">
                        +{proj.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Bottom Inspection Trigger */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-white/60 group-hover:text-white">
                    <span className="text-[#8b7bff]">Click to inspect technical details</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Python Automation Banner Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#121626] via-[#0b0e1a] to-[#070912] border border-[#8b7bff]/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_50px_rgba(139,123,255,0.15)]">
          <div className="space-y-2 text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b7bff] uppercase font-bold">
              <Cpu className="w-4 h-4" />
              <span>Developer Automation Highlight</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-white">
              Deterministic Python Web Automation & Boot Patcher
            </h4>
            <p className="text-xs sm:text-sm text-white/70 max-w-2xl font-sans">
              Test and generate bulletproof Python automation scripts featuring atomic backup creation, file existence verification,
              and seamless 4K WebP base64 injection for web portfolios.
            </p>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onOpenPythonStudio();
            }}
            className="px-6 py-3 rounded-xl bg-[#8b7bff] hover:bg-[#7a68ff] text-black font-mono font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer shadow-[0_0_20px_rgba(139,123,255,0.4)]"
          >
            Open Python Studio →
          </button>
        </div>
      </div>

      {/* Live AI Application */}
      <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#101528] via-[#0a0d17] to-[#070912] border border-cyan-400/25 shadow-[0_0_45px_rgba(34,211,238,0.10)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase tracking-widest font-bold mb-2">
              <Activity className="w-4 h-4" />
              <span>Live AI Application</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-white mb-2">AI Studio Application</h4>
            <p className="text-xs sm:text-sm text-white/65 max-w-2xl">
              Explore the deployed AI application directly from this portfolio. The live app opens in a separate tab so recruiters can test it without leaving the portfolio.
            </p>
          </div>
          <a
            href="https://ais-pre-4nwldl66q6nhsvgm4os7aw-803115884668.asia-east1.run.app"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-300 hover:bg-cyan-200 text-black font-mono font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-[0_0_25px_rgba(34,211,238,0.25)]"
          >
            Launch Live AI App <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 bg-[#0b0e18] border border-white/20 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#8b7bff]/20 text-[#c5bcff] border border-[#8b7bff]/40">
                {selectedProject.category} · Year {selectedProject.year}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              {selectedProject.title}
            </h3>

            <p className="text-sm text-white/80 leading-relaxed font-sans mb-6">
              {selectedProject.description}
            </p>

            {/* Impact callout */}
            <div className="p-4 rounded-xl bg-[#8b7bff]/10 border border-[#8b7bff]/30 mb-6">
              <div className="text-xs font-mono font-bold text-[#8b7bff] uppercase mb-1">
                Validated Engineering Impact
              </div>
              <div className="text-sm text-white/90">
                {selectedProject.impact}
              </div>
            </div>

            {/* Technical Highlights */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">
                Key Technical Architecture Highlights
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                {selectedProject.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#8b7bff] mt-1 font-bold">›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">
                Technologies Utilized
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* PM Rating if available */}
            {selectedProject.pmRating && (
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 mb-6">
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Project Management Review Score</span>
                  </span>
                  <span className="text-white/50">Approved for Shortlist</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="p-2 rounded-lg bg-white/5">
                    <div className="text-white font-bold">{selectedProject.pmRating.feasibility}/10</div>
                    <div className="text-white/40 text-[10px]">Feasibility</div>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5">
                    <div className="text-white font-bold">{selectedProject.pmRating.innovation}/10</div>
                    <div className="text-white/40 text-[10px]">Innovation</div>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5">
                    <div className="text-white font-bold">{selectedProject.pmRating.marketFit}/10</div>
                    <div className="text-white/40 text-[10px]">Market Fit</div>
                  </div>
                </div>
                {selectedProject.pmRating.notes && (
                  <p className="text-[11px] font-mono text-white/60 mt-2.5 italic">
                    "{selectedProject.pmRating.notes}"
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono cursor-pointer"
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
