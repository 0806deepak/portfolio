import React from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Play, Shield, Terminal, ArrowUp } from 'lucide-react';
import { DEEPAK_RESUME } from '../data/resumeData';
import { sound } from '../utils/audio';

interface FooterProps {
  onReplayBoot: () => void;
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayBoot, onNavigate }) => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#030407] border-t border-white/10 pt-16 pb-12 text-left relative overflow-hidden">
      {/* Ambient subtle glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[200px] bg-[#8b7bff]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Wordmark & Bio */}
          <div className="lg:col-span-5 space-y-4">
            <h3
              className="text-3xl sm:text-4xl font-black text-white tracking-wider"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              DEEPAK D S
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-sans max-w-sm leading-relaxed">
              Full-Stack & AI/ML Engineer graduating 2026 from Global Academy of Technology.
              Crafting reliable edge AI intelligence, scalable cloud architectures, and deterministic developer automation.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={DEEPAK_RESUME.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={DEEPAK_RESUME.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${DEEPAK_RESUME.email}`}
                className="p-2.5 rounded-xl bg-[#8b7bff]/15 hover:bg-[#8b7bff]/30 border border-[#8b7bff]/40 text-[#c5bcff] transition-colors"
                title="Email Deepak DS"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Direct Contact Coordinates */}
          <div className="lg:col-span-4 space-y-3 font-mono text-xs">
            <div className="text-white/40 uppercase tracking-widest text-[11px] mb-2">Direct Coordinates</div>
            <div className="flex items-center gap-2 text-white/80">
              <Mail className="w-4 h-4 text-[#8b7bff] shrink-0" />
              <a href={`mailto:${DEEPAK_RESUME.email}`} className="hover:text-white transition-colors">
                {DEEPAK_RESUME.email}
              </a>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Phone className="w-4 h-4 text-[#8b7bff] shrink-0" />
              <span>{DEEPAK_RESUME.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin className="w-4 h-4 text-[#8b7bff] shrink-0" />
              <span>{DEEPAK_RESUME.location}</span>
            </div>
          </div>

          {/* Col 3: System Quick Actions */}
          <div className="lg:col-span-3 space-y-3 font-mono text-xs">
            <div className="text-white/40 uppercase tracking-widest text-[11px] mb-2">Portfolio Actions</div>
            <button
              onClick={() => {
                sound.playClick();
                onReplayBoot();
              }}
              className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-[#8b7bff]/20 border border-white/10 hover:border-[#8b7bff]/40 text-white/80 hover:text-white flex items-center justify-between cursor-pointer transition-all"
            >
              <span>Replay Boot Sequence</span>
              <Play className="w-3.5 h-3.5 fill-current text-[#8b7bff]" />
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onNavigate('python-studio');
              }}
              className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-[#8b7bff]/20 border border-white/10 hover:border-[#8b7bff]/40 text-white/80 hover:text-white flex items-center justify-between cursor-pointer transition-all"
            >
              <span>Python Automation Code</span>
              <Terminal className="w-3.5 h-3.5 text-[#8b7bff]" />
            </button>

            <button
              onClick={scrollToTop}
              className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white flex items-center justify-between cursor-pointer transition-all"
            >
              <span>Back to Zenith (Top)</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom copyright & technical specs */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div>
            © {new Date().getFullYear()} DEEPAK D S · Designed for High-Performance Teams · 4K UHD Capable
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-emerald-400" />
              <span>AES-GCM Encrypted Vault</span>
            </span>
            <span>•</span>
            <span>Offline First</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
