import React, { useRef, useState } from 'react';
import { ArrowRight, Sparkles, Cpu, Upload, RotateCcw, Sliders, CheckCircle2, ShieldCheck, Sun } from 'lucide-react';
import { DEEPAK_RESUME } from '../data/resumeData';
import { HorizonPreset } from '../types';
import { sound } from '../utils/audio';

interface Hero3DProps {
  figureSrc: string;
  onNavigate: (tab: string) => void;
  onOpenPhotoEditor: () => void;
  onUploadOriginalPhoto: (file: File) => void;
  onResetOriginalPhoto: () => void;
  currentTheme: HorizonPreset;
  isCustomPhoto: boolean;
}

export const Hero3D: React.FC<Hero3DProps> = ({
  figureSrc,
  onNavigate,
  onOpenPhotoEditor,
  onUploadOriginalPhoto,
  onResetOriginalPhoto,
  currentTheme,
  isCustomPhoto,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      sound.playSuccess();
      onUploadOriginalPhoto(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        sound.playSuccess();
        onUploadOriginalPhoto(file);
      }
    }
  };

  return (
    <section className="relative min-h-[86vh] flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 text-left overflow-hidden">
      {/* Hidden file input for direct original photo upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Column: Core Positioning & Career Trajectory */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status & 4K Theme Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/90 text-xs font-mono shadow-xs backdrop-blur-md">
            <span
              className="w-2 h-2 rounded-full animate-ping"
              style={{ backgroundColor: currentTheme.accentColor }}
            />
            <span className="text-slate-700">
              Open to <strong className="text-slate-900">AI / ML & Full-Stack SDE</strong> Roles (2026 Grad)
            </span>
            <span className="text-slate-300">|</span>
            <span style={{ color: currentTheme.accentColor }} className="font-semibold flex items-center gap-1">
              <Sun className="w-3 h-3" />
              {currentTheme.name}
            </span>
          </div>

          {/* Hero Name Heading */}
          <div className="space-y-1">
            <h1
              className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 uppercase leading-[0.92]"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              DEEPAK D S
            </h1>
            <div className="text-sm sm:text-lg lg:text-xl font-mono text-slate-600 tracking-wider font-semibold">
              B.E. Computer Science & Engineering (AI & ML)
            </div>
          </div>

          {/* Value Proposition Description */}
          <p className="text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed font-sans">
            Computer Science Engineering student at <strong className="text-slate-900">Global Academy of Technology (2023–2026)</strong> with a proven
            industrial foundation from <strong className="text-slate-900">Toyota Boshoku</strong>. Bridging edge machine intelligence (TensorFlow Lite),
            deterministic full-stack distributed systems, and real-time algorithmic telemetry.
          </p>

          {/* Core Competency Chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            {['Python 3', 'TensorFlow Lite', 'scikit-learn', 'React 19 & TypeScript', 'IoT & Robotics', 'Cloud Architecture', 'Agile Scrum'].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-md text-xs font-mono bg-white/90 border border-slate-200 text-slate-800 shadow-xs hover:border-amber-400 hover:text-amber-900 hover:bg-white transition-all backdrop-blur-sm"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Action Callouts */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-4">
            <button
              onClick={() => {
                sound.playClick();
                onNavigate('projects');
              }}
              style={{
                boxShadow: `0 4px 20px ${currentTheme.accentGlow}`,
              }}
              className={`group flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r ${currentTheme.lightButtonGradient || 'from-amber-500 via-orange-500 to-amber-600 text-white'} font-bold text-sm font-mono transition-all cursor-pointer shadow-md hover:shadow-lg`}
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onNavigate('timeline');
              }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/90 hover:bg-white border border-slate-300 text-slate-800 text-sm font-mono transition-all cursor-pointer shadow-xs backdrop-blur-sm"
            >
              <span>Engineering Journey</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onNavigate('shortlist');
              }}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/80 hover:bg-white border border-slate-200 text-slate-700 hover:text-slate-900 text-sm font-mono transition-all cursor-pointer shadow-xs backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4" style={{ color: currentTheme.accentColor }} />
              <span>PM Review & Shortlist</span>
            </button>
          </div>

          {/* HUD Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 w-full max-w-xl">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">97.8%</div>
              <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">Diagnostic Acc.</div>
            </div>
            <div>
              <div
                className="text-2xl sm:text-3xl font-black font-mono"
                style={{ color: currentTheme.accentColor }}
              >
                &lt;250ms
              </div>
              <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">Edge IoT Latency</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-800 font-mono">4+ Certs</div>
              <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">NPTEL & Infosys</div>
            </div>
          </div>
        </div>

        {/* Right Column: Original Profile Photo (Clean Light Frame, Unedited, Zero Expression Change) */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-full max-w-[390px] flex flex-col items-center">
            {/* Outer Static Frame Container with Light-Casting Glow */}
            <div
              className="w-full rounded-3xl border p-2.5 bg-white/95 shadow-[0_20px_50px_rgba(0,0,0,0.07)] backdrop-blur-xl transition-all"
              style={{
                borderColor: `${currentTheme.accentColor}55`,
                boxShadow: `0 20px 50px rgba(0,0,0,0.06), 0 0 35px ${currentTheme.accentGlow}`,
              }}
            >
              <div className="w-full rounded-2xl border border-slate-200/90 bg-white overflow-hidden flex flex-col">
                {/* Tech Bracket Corners */}
                <div
                  className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 z-20 pointer-events-none"
                  style={{ borderColor: currentTheme.accentColor }}
                />
                <div
                  className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 z-20 pointer-events-none"
                  style={{ borderColor: currentTheme.accentColor }}
                />

                {/* Top Status Header */}
                <div className="px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-slate-600 border-b border-slate-100 shrink-0 z-20 bg-slate-50/90">
                  <span className="flex items-center gap-1.5 font-bold" style={{ color: currentTheme.accentColor }}>
                    <Cpu className="w-3.5 h-3.5" />
                    <span>ENGINEER_ID: DEEPAK_DS</span>
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    <span>Unedited Portrait</span>
                  </span>
                </div>

                {/* Profile Photo Display with Drag & Drop */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative w-full aspect-[4/5] overflow-hidden bg-slate-100 flex items-center justify-center p-2.5 transition-all cursor-pointer group ${
                    isDraggingOver ? 'ring-4 ring-amber-400/80 bg-amber-50' : ''
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                  title="Click or Drag & Drop 'WhatsApp Image' here to set as profile photo"
                >
                  {/* Photo with ZERO CSS filters: preserves original facial expression and natural color */}
                  <img
                    src={figureSrc}
                    alt="Deepak D S Original Profile Photo"
                    referrerPolicy="no-referrer"
                    style={{ filter: 'none' }}
                    className="w-full h-full object-cover object-top rounded-xl shadow-md border border-slate-200"
                  />

                  {/* Drag-over prompt overlay */}
                  {isDraggingOver ? (
                    <div className="absolute inset-2.5 rounded-xl bg-white/95 flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-amber-500 z-30 shadow-xl">
                      <Upload className="w-8 h-8 text-amber-500 animate-bounce mb-2" />
                      <span className="text-xs font-mono text-slate-900 font-bold">
                        Drop Original Photo Here
                      </span>
                      <span className="text-[10px] font-mono text-slate-600 mt-1">
                        Applies with zero editing & untouched expressions
                      </span>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center z-25 text-center p-4 pointer-events-none backdrop-blur-[2px]">
                      <Upload className="w-6 h-6 text-white mb-1 drop-shadow" />
                      <span className="text-xs font-mono text-white font-bold drop-shadow">
                        Click or Drop Original Photo
                      </span>
                      <span className="text-[10px] font-mono text-white/90 drop-shadow">
                        Zero editing · 100% authentic
                      </span>
                    </div>
                  )}

                  {/* Discrete bottom overlay pill */}
                  <div className="absolute bottom-4 inset-x-4 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md text-[10px] font-mono text-slate-800 border border-slate-200 shadow-sm font-medium">
                      GAT Bangalore · 2026
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider uppercase text-white shadow-sm"
                      style={{ backgroundColor: currentTheme.accentColor }}
                    >
                      AI / ML Engineer
                    </span>
                  </div>
                </div>

                {/* Profile Controls Bar */}
                <div className="p-3 border-t border-slate-200 bg-white shrink-0 z-20 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-900 font-bold">DEEPAK D S</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                        0 Editing
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500">{DEEPAK_RESUME.location}</span>
                  </div>

                  {/* Direct Photo Action Buttons */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playClick();
                        fileInputRef.current?.click();
                      }}
                      className="py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700 flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-2xs"
                      title="Upload WhatsApp Image directly with zero editing"
                    >
                      <Upload className="w-3 h-3 text-amber-500" />
                      <span>Upload</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playClick();
                        onResetOriginalPhoto();
                      }}
                      className="py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700 flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-2xs"
                      title="Restore original portfolio photo"
                    >
                      <RotateCcw className="w-3 h-3 text-sky-500" />
                      <span>Restore</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playClick();
                        onOpenPhotoEditor();
                      }}
                      className="py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700 flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-2xs"
                      title="Adjust filters & export 4K"
                    >
                      <Sliders className="w-3 h-3 text-rose-500" />
                      <span>Studio</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
