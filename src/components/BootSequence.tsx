import React, { useEffect, useRef, useState } from 'react';
import { sound } from '../utils/audio';

interface BootSequenceProps {
  figureSrc: string;
  onComplete: () => void;
  isReplay?: boolean;
}

export const BootSequence: React.FC<BootSequenceProps> = ({ figureSrc, onComplete, isReplay = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [bootLit, setBootLit] = useState(false);
  const [glowLit, setGlowLit] = useState(false);
  const [wordWipe, setWordWipe] = useState(false);
  const [figureRise, setFigureRise] = useState(false);
  const [chipsSnap, setChipsSnap] = useState(false);
  const [bootOut, setBootOut] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    // Canvas animation: Ambient particle constellation and matrix beam
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; color: string }[] = [];
    const count = Math.min(80, Math.floor((width * height) / 15000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.8 + 0.6,
        color: i % 3 === 0 ? 'rgba(139,123,255,0.7)' : 'rgba(255,255,255,0.4)',
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect particles
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(139,123,255,${(1 - dist / 110) * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(render);
    };

    render();

    // Sequence stages
    const t0 = setTimeout(() => {
      setBootLit(true);
      sound.playBootSound();
    }, 200);

    const t1 = setTimeout(() => {
      setGlowLit(true);
    }, 500);

    const t2 = setTimeout(() => {
      setWordWipe(true);
      sound.playHover();
    }, 900);

    const t3 = setTimeout(() => {
      setFigureRise(true);
    }, 1300);

    const t4 = setTimeout(() => {
      setChipsSnap(true);
      sound.playClick();
    }, 1800);

    const t5 = setTimeout(() => {
      finishBoot();
    }, 4200);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  const finishBoot = () => {
    setBootOut(true);
    setTimeout(() => {
      onComplete();
    }, 700);
  };

  return (
    <div
      id="boot"
      className={`fixed inset-0 z-50 bg-[#050608] overflow-hidden transition-all duration-700 select-none ${
        bootOut ? 'opacity-0 invisible pointer-events-none' : 'opacity-100 visible'
      }`}
      aria-hidden={bootOut}
      onClick={() => {
        if (!hasInteracted) {
          setHasInteracted(true);
          sound.playBootSound();
        }
      }}
    >
      {/* Background Starfield / Particle Canvas */}
      <canvas
        ref={canvasRef}
        id="bootCanvas"
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
          bootLit ? 'opacity-45' : 'opacity-0'
        }`}
      />

      {/* Cyber Grid Lines & Laser Horizon */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(5,6,8,0.85)_100%)] pointer-events-none" />

      {/* Radial Neon Glow Behind Figure */}
      <div
        id="bootGlow"
        className={`boot-glow absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] h-[65vh] pointer-events-none transition-opacity duration-1000 ${
          glowLit ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(139,123,255,0.35) 0%, rgba(99,85,216,0.15) 45%, transparent 70%)',
        }}
      />

      {/* Grand Title Typography with Clip-Path Wipe */}
      <div
        id="bootWord"
        className={`boot-word absolute top-[14%] sm:top-[16%] left-1/2 -translate-x-1/2 text-center text-white tracking-[0.06em] whitespace-nowrap z-20 transition-all duration-1000 ${
          wordWipe ? 'clip-wipe' : 'clip-hidden'
        }`}
        style={{
          fontFamily: "'Anton', 'Oswald', sans-serif",
          fontSize: 'clamp(2.4rem, 8vw, 5.5rem)',
          textShadow: '0 0 40px rgba(139,123,255,0.6)',
        }}
      >
        DEEPAK DS
        <div className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[#8b7bff] font-mono font-medium -mt-1 sm:-mt-2 opacity-90">
          Cinematic Portfolio · MMXXVI
        </div>
      </div>

      {/* Rising Center Avatar Figure with Rim Glow */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center items-end pointer-events-none z-30">
        <img
          id="bootFigure"
          src={figureSrc}
          alt="Deepak DS"
          className={`boot-figure max-h-[58vh] sm:max-h-[64vh] w-auto object-contain transition-all duration-1500 ${
            figureRise ? 'figure-rise' : 'figure-initial'
          }`}
        />
      </div>

      {/* Specialization Badges / Chips */}
      <div
        id="bootChips"
        className="boot-chips absolute bottom-[6%] left-1/2 -translate-x-1/2 z-40 flex gap-2.5 sm:gap-3.5 flex-wrap justify-center max-w-[92vw]"
      >
        {[
          { label: 'Full-Stack', color: 'border-[#8b7bff]/40 text-[#c5bcff]' },
          { label: 'AI / ML', color: 'border-[#38bdf8]/40 text-[#7dd3fc]' },
          { label: 'Fresher', color: 'border-[#22c55e]/40 text-[#86efac]' },
          { label: 'IoT & Robotics', color: 'border-[#f59e0b]/40 text-[#fde68a]' },
        ].map((chip, idx) => (
          <span
            key={chip.label}
            className={`boot-chip font-mono text-xs sm:text-sm px-3.5 sm:px-4 py-1.5 rounded-full backdrop-blur-md bg-[#050608]/75 border transition-all duration-500 shadow-[0_4px_20px_rgba(0,0,0,0.5)] ${
              chip.color
            } ${chipsSnap ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95'}`}
            style={{ transitionDelay: `${idx * 80}ms` }}
          >
            • {chip.label} •
          </span>
        ))}
      </div>

      {/* Skip / Enter Action Controls */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            sound.playClick();
            finishBoot();
          }}
          className="group flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-[#0c0e15]/80 text-xs sm:text-sm font-mono text-white/80 hover:text-white hover:border-[#8b7bff] hover:bg-[#8b7bff]/20 transition-all backdrop-blur cursor-pointer shadow-lg"
        >
          <span>{isReplay ? 'Close Replay' : 'Enter Portfolio'}</span>
          <span className="text-[#8b7bff] group-hover:translate-x-0.5 transition-transform">→</span>
        </button>
      </div>

      {/* Audio hint */}
      {!hasInteracted && (
        <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 text-[10px] sm:text-[11px] font-mono text-white/40 tracking-wider animate-pulse pointer-events-none">
          Click anywhere to engage audio atmosphere
        </div>
      )}
    </div>
  );
};
