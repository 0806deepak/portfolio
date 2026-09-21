import React from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Play, Shield, ArrowUp, Briefcase, Sun, Cloud } from 'lucide-react';
import { DEEPAK_RESUME } from '../data/resumeData';
import { HorizonPreset } from '../types';
import { sound } from '../utils/audio';

interface FooterProps {
  onReplayBoot: () => void;
  onNavigate: (tab: string) => void;
  currentTheme?: HorizonPreset;
}

export const Footer: React.FC<FooterProps> = ({ onReplayBoot, onNavigate, currentTheme }) => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const accent = currentTheme?.accentColor || '#d97706';

  return (
    <footer className="bg-white/90 backdrop-blur-xl border-t border-slate-200 pt-16 pb-12 text-left relative overflow-hidden">
      {/* Ambient subtle warm glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[180px] blur-3xl pointer-events-none opacity-10"
        style={{ background: `radial-gradient(ellipse at bottom, ${accent}, transparent 70%)` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Col 1: Wordmark & Bio */}
          <div className="lg:col-span-5 space-y-4">
            <h3
              className="text-3xl sm:text-4xl font-black text-slate-900 tracking-wider"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              DEEPAK D S
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-sans max-w-sm leading-relaxed">
              Full-Stack & AI/ML Engineer graduating 2026 from Global Academy of Technology.
              Crafting reliable edge AI intelligence, scalable cloud architectures, and deterministic developer automation.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={DEEPAK_RESUME.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer shadow-2xs"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={DEEPAK_RESUME.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer shadow-2xs"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${DEEPAK_RESUME.email}`}
                className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer shadow-2xs"
                title="Email Deepak DS"
              >
                <Mail className="w-4 h-4" style={{ color: accent }} />
              </a>
            </div>
          </div>

          {/* Col 2: Direct Contact Coordinates */}
          <div className="lg:col-span-4 space-y-3 font-mono text-xs">
            <div className="uppercase tracking-widest text-[11px] mb-2 font-bold" style={{ color: accent }}>
              Direct Coordinates
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Mail className="w-4 h-4 shrink-0" style={{ color: accent }} />
              <a href={`mailto:${DEEPAK_RESUME.email}`} className="hover:text-slate-900 transition-colors">
                {DEEPAK_RESUME.email}
              </a>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Phone className="w-4 h-4 shrink-0" style={{ color: accent }} />
              <span>{DEEPAK_RESUME.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <MapPin className="w-4 h-4 shrink-0" style={{ color: accent }} />
              <span>{DEEPAK_RESUME.location}</span>
            </div>
          </div>

          {/* Col 3: System Quick Actions */}
          <div className="lg:col-span-3 space-y-2.5 font-mono text-xs">
            <div className="uppercase tracking-widest text-[11px] mb-2 font-bold" style={{ color: accent }}>
              Portfolio Actions
            </div>
            <button
              onClick={() => {
                sound.playClick();
                onReplayBoot();
              }}
              className="w-full py-2 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 flex items-center justify-between cursor-pointer transition-all shadow-2xs"
            >
              <span>Replay Boot Sequence</span>
              <Play className="w-3.5 h-3.5 fill-current" style={{ color: accent }} />
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onNavigate('projects');
              }}
              className="w-full py-2 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 flex items-center justify-between cursor-pointer transition-all shadow-2xs"
            >
              <span>Explore Projects</span>
              <Briefcase className="w-3.5 h-3.5" style={{ color: accent }} />
            </button>

            <button
              onClick={scrollToTop}
              className="w-full py-2 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 flex items-center justify-between cursor-pointer transition-all shadow-2xs"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom copyright & technical specs */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} DEEPAK D S · {currentTheme ? currentTheme.name : '4K Horizon'} · Light Atmospheric Theme
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Sun className="w-3 h-3 text-amber-500" />
              <span>4K Natural Camera</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Cloud className="w-3 h-3 text-sky-500" />
              <span>Motion Capture Clouds</span>
            </span>
            <span>•</span>
            <span className="text-emerald-700 font-semibold">100% Authentic Photo</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
