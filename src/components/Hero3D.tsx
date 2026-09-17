import React, { useRef, useEffect, useState } from 'react';
import { ArrowRight, Code2, Sparkles, Shield, Cpu, Database, Award, ExternalLink } from 'lucide-react';
import { DEEPAK_RESUME } from '../data/resumeData';
import { sound } from '../utils/audio';

interface Hero3DProps {
  figureSrc: string;
  onNavigate: (tab: string) => void;
  onOpenPhotoEditor: () => void;
}

export const Hero3D: React.FC<Hero3DProps> = ({ figureSrc, onNavigate, onOpenPhotoEditor }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 750);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Dynamic 3D cyber nodes
    const nodes: { x: number; y: number; z: number; ox: number; oy: number; oz: number; size: number }[] = [];
    for (let i = 0; i < 90; i++) {
      nodes.push({
        x: (Math.random() - 0.5) * 1400,
        y: (Math.random() - 0.5) * 800,
        z: Math.random() * 1000 + 100,
        ox: (Math.random() - 0.5) * 1400,
        oy: (Math.random() - 0.5) * 800,
        oz: Math.random() * 1000 + 100,
        size: Math.random() * 2.2 + 0.8,
      });
    }

    let angle = 0;
    const render = () => {
      ctx.fillStyle = 'rgba(5, 6, 8, 0.25)';
      ctx.fillRect(0, 0, width, height);

      angle += 0.003;
      const fov = 450;
      const cx = width / 2;
      const cy = height / 2;

      // Draw faint cyber grid on floor
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(139, 123, 255, 0.07)';
      ctx.lineWidth = 1;
      const floorY = cy + 160;
      for (let x = -800; x <= 800; x += 100) {
        ctx.moveTo(cx + x * 0.3, floorY);
        ctx.lineTo(cx + x * 1.8, height);
      }
      for (let d = 0; d < 7; d++) {
        const y = floorY + d * 30 + Math.pow(d, 1.6) * 12;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Project nodes in 3D
      const projected: { sx: number; sy: number; scale: number; alpha: number }[] = [];
      nodes.forEach((n) => {
        // Slow rotation around Y axis + mouse tilt
        const cosA = Math.cos(angle + mousePos.x * 0.0004);
        const sinA = Math.sin(angle + mousePos.x * 0.0004);
        const rotX = n.ox * cosA - (n.oz - 500) * sinA;
        const rotZ = n.ox * sinA + (n.oz - 500) * cosA + 500;
        const rotY = n.oy + mousePos.y * 0.15;

        if (rotZ > 10) {
          const scale = fov / rotZ;
          const sx = cx + rotX * scale;
          const sy = cy + rotY * scale;
          const alpha = Math.min(1, Math.max(0, (1 - rotZ / 1200) * 0.85));

          projected.push({ sx, sy, scale, alpha });

          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.5, n.size * scale), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(139, 123, 255, ${alpha})`;
          ctx.fill();
        }
      });

      // Connect nearby nodes
      ctx.lineWidth = 0.6;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.sx - p2.sx;
          const dy = p1.sy - p2.sy;
          const dist = dx * dx + dy * dy;
          if (dist < 4000) {
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.strokeStyle = `rgba(139, 123, 255, ${(1 - dist / 4000) * 0.2 * Math.min(p1.alpha, p2.alpha)})`;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [mousePos]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setMousePos({ x, y });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-white/10"
    >
      {/* 3D Dynamic Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Cyber Fog & Glow Highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[400px] bg-gradient-to-b from-[#8b7bff]/15 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Typography & Credentials */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          {/* Top Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121522] border border-[#8b7bff]/30 text-xs font-mono text-[#c5bcff] backdrop-blur shadow-[0_0_20px_rgba(139,123,255,0.2)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-bold tracking-wider">AVAILABLE FOR HIGH-IMPACT ROLES</span>
            <span className="text-white/40">·</span>
            <span className="text-white/70">Bengaluru, IN</span>
          </div>

          {/* Monumental Hero Headline */}
          <div className="space-y-1">
            <div className="text-xs sm:text-sm font-mono tracking-[0.3em] text-[#8b7bff] uppercase font-bold">
              Engineering The Intelligent Edge
            </div>
            <h1
              className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[0.95]"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              DEEPAK D S
            </h1>
            <p className="text-xl sm:text-2xl font-light text-white/90 tracking-wide pt-2">
              Full-Stack & <span className="font-semibold text-[#8b7bff]">AI / Machine Learning</span> Engineer
            </p>
          </div>

          {/* Profile Summary & Narrative */}
          <p className="text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed font-sans">
            Computer Science Engineering student at <strong>Global Academy of Technology (2023–2026)</strong> with a prior
            foundation in <strong>Mechanical Engineering & Manufacturing Leadership</strong> at Toyota Boshoku. Bridging edge AI
            (TensorFlow Lite), predictive diagnostics, scalable full-stack web architectures, and automated Python web workflows.
          </p>

          {/* Core Competency Chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            {['Python 3', 'TensorFlow Lite', 'scikit-learn', 'React 19 & TypeScript', 'IoT & Robotics', 'Cloud Architecture', 'Agile Scrum'].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-white/80 hover:border-[#8b7bff]/40 hover:text-white transition-all"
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
              className="group flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#8b7bff] hover:bg-[#7866ff] text-black font-semibold text-sm font-mono transition-all shadow-[0_0_30px_rgba(139,123,255,0.4)] cursor-pointer"
            >
              <span>Explore 3D Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onNavigate('python-studio');
              }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0f131e] hover:bg-[#181e30] border border-[#8b7bff]/30 text-white text-sm font-mono transition-all cursor-pointer"
            >
              <Code2 className="w-4 h-4 text-[#8b7bff]" />
              <span>Python Automation Studio</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onNavigate('shortlist');
              }}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-sm font-mono transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>PM Review & Shortlist</span>
            </button>
          </div>

          {/* Quick HUD Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 w-full max-w-xl">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white font-mono">97.8%</div>
              <div className="text-[11px] font-mono text-white/50 uppercase tracking-wider">Diagnostic Acc.</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#8b7bff] font-mono">&lt;250ms</div>
              <div className="text-[11px] font-mono text-white/50 uppercase tracking-wider">Edge IoT Latency</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">4+ Certs</div>
              <div className="text-[11px] font-mono text-white/50 uppercase tracking-wider">NPTEL & Infosys</div>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Holographic Figure & Cyber Frame */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          {/* Cyber Halo / HUD Reticle */}
          <div className="relative w-full max-w-[420px] aspect-[4/5] flex items-center justify-center">
            {/* Outer Decorative Ring */}
            <div
              className="absolute inset-0 rounded-3xl border border-[#8b7bff]/30 p-2 pointer-events-none transition-transform duration-300"
              style={{
                transform: `perspective(800px) rotateY(${mousePos.x * 0.015}deg) rotateX(${-mousePos.y * 0.015}deg)`,
              }}
            >
              <div className="w-full h-full rounded-2xl border border-white/10 bg-gradient-to-b from-[#121626]/80 to-[#070910]/95 backdrop-blur-md relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
                {/* Tech Bracket Corners */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#8b7bff]" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#8b7bff]" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#8b7bff]" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#8b7bff]" />

                {/* Top System Status Bar */}
                <div className="absolute top-4 inset-x-8 flex items-center justify-between text-[10px] font-mono text-white/50 border-b border-white/10 pb-1.5">
                  <span className="flex items-center gap-1 text-[#8b7bff]">
                    <Cpu className="w-3 h-3" />
                    <span>SYS_ONLINE</span>
                  </span>
                  <span>4K / UHD RENDERING</span>
                </div>

                {/* Center Deepak DS Figure */}
                <div className="absolute inset-x-0 bottom-0 top-10 flex items-center justify-center p-4">
                  <img
                    src={figureSrc}
                    alt="Deepak DS Portrait"
                    className="max-h-full max-w-full object-contain filter drop-shadow-[0_15px_35px_rgba(139,123,255,0.45)] transition-transform duration-300"
                    style={{
                      transform: `scale(1.05) translateY(${mousePos.y * 0.01}px)`,
                    }}
                  />
                </div>

                {/* Floating Tech Badges */}
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#080a12]/90 border border-white/15 backdrop-blur-lg">
                  <div>
                    <div className="text-xs font-bold text-white font-mono">DEEPAK D S</div>
                    <div className="text-[10px] text-white/60 font-mono">BE (AI&ML) · 2023-2026</div>
                  </div>
                  <button
                    onClick={() => {
                      sound.playClick();
                      onOpenPhotoEditor();
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#8b7bff]/20 hover:bg-[#8b7bff]/30 border border-[#8b7bff]/50 text-[11px] font-mono text-[#c5bcff] transition-colors cursor-pointer"
                  >
                    Custom Avatar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
