import React, { useState } from 'react';
import { Cloud, Sun, Sparkles, Sliders, ChevronDown, Check } from 'lucide-react';
import { HorizonPreset, HorizonThemeId, CastingScale, CloudMotionSpeed } from '../types';
import { HORIZON_THEMES } from '../data/horizonThemes';
import { sound } from '../utils/audio';

interface Natural4KMotionBackgroundProps {
  currentTheme: HorizonPreset;
  activeThemeId: HorizonThemeId;
  onSelectThemeId: (id: HorizonThemeId) => void;
  castingScale: CastingScale;
  onChangeCastingScale: (scale: CastingScale) => void;
  cloudSpeed: CloudMotionSpeed;
  onChangeCloudSpeed: (speed: CloudMotionSpeed) => void;
}

export const Natural4KMotionBackground: React.FC<Natural4KMotionBackgroundProps> = ({
  currentTheme,
  activeThemeId,
  onSelectThemeId,
  castingScale,
  onChangeCastingScale,
  cloudSpeed,
  onChangeCloudSpeed,
}) => {
  const [showControls, setShowControls] = useState(false);

  // Derive animation duration multipliers based on speed
  const speedMultiplier = {
    calm: 1.8,       // Slow & majestic
    realistic: 1.0,  // Natural breeze
    swift: 0.5,      // High motion capture
    paused: 0,       // Still frame
  }[cloudSpeed];

  const castingOpacity = {
    high: 0.85,
    cinematic: 0.60,
    subtle: 0.35,
  }[castingScale];

  const sunX = currentTheme.sunPosition.x;
  const sunY = currentTheme.sunPosition.y;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-50">
      {/* 1. 4K Natural Camera Landscape Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={currentTheme.image}
          alt={currentTheme.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = currentTheme.fallbackImage || '/natural_camera_horizon.jpg';
          }}
          className="w-full h-full object-cover object-center scale-[1.02] transition-transform duration-[10000ms] ease-out will-change-transform"
        />

        {/* Natural Daylight Atmospheric Contrast Grading: Keeps text crystal legible while letting the 4K landscape and sky breathe */}
        <div
          className="absolute inset-0 transition-all duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${sunX}% ${sunY}%, transparent 15%, rgba(255, 255, 255, 0.40) 55%, rgba(255, 255, 255, 0.80) 95%)`,
          }}
        />
        <div
          className="absolute inset-0 transition-colors duration-700 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.60) 45%, rgba(255, 255, 255, 0.90) 85%, #f8fafc 100%)`,
          }}
        />
      </div>

      {/* 2. High-Scale Volumetric Light Casting (Sun Rays & Daylight Glow) */}
      <div
        className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-700"
        style={{ opacity: castingOpacity }}
      >
        {/* Core Solar Flare / Light Source */}
        <div
          className="absolute w-[80vw] h-[80vw] max-w-[850px] max-h-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] pointer-events-none mix-blend-screen"
          style={{
            left: `${sunX}%`,
            top: `${sunY}%`,
            background: `radial-gradient(circle, ${currentTheme.castingGlowColor} 0%, ${currentTheme.castingRaysColor} 45%, transparent 75%)`,
          }}
        />

        {/* High-Scale Sun Rays / Volumetric Crepuscular Casting Beams */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen opacity-75"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="lightCastingCenter" cx={`${sunX}%`} cy={`${sunY}%`} r="80%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="25%" stopColor={currentTheme.accentColor} stopOpacity="0.5" />
              <stop offset="65%" stopColor={currentTheme.accentColor} stopOpacity="0.15" />
              <stop offset="100%" stopColor={currentTheme.accentColor} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Radiating volumetric shafts from sun center */}
          {[-50, -35, -20, -8, 5, 18, 32, 48, 65, 80].map((angle, idx) => (
            <polygon
              key={idx}
              points={`
                ${sunX}%,${sunY}% 
                ${Math.min(100, Math.max(0, sunX + angle * 1.6))}%,100% 
                ${Math.min(100, Math.max(0, sunX + angle * 1.6 + 12))}%,100%
              `}
              fill="url(#lightCastingCenter)"
              className="animate-pulse"
              style={{
                animationDuration: `${4 + (idx % 4) * 2}s`,
                opacity: 0.35 + (idx % 3) * 0.15,
              }}
            />
          ))}
        </svg>

        {/* Downward light wash casting onto the workspace viewport */}
        <div
          className="absolute top-0 inset-x-0 h-[45vh] pointer-events-none"
          style={{
            background: `linear-gradient(180deg, ${currentTheme.castingRaysColor} 0%, transparent 100%)`,
            opacity: 0.35,
          }}
        />
      </div>

      {/* 3. Motion Capture Moving Clouds Layers */}
      {cloudSpeed !== 'paused' && (
        <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden mix-blend-overlay">
          {/* Cloud Layer 1: High-Altitude Translucent Cirrus Shelves */}
          <div
            className="absolute -top-[10%] -left-[20%] w-[240%] h-[70vh] opacity-50 will-change-transform"
            style={{
              animation: `motionCloudDrift ${90 * speedMultiplier}s linear infinite`,
            }}
          >
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_30%_40%,rgba(255,255,255,0.75)_0%,rgba(255,255,255,0.25)_40%,transparent_70%)] blur-[45px]" />
          </div>

          {/* Cloud Layer 2: Midground Volumetric Cloud Bodies */}
          <div
            className="absolute top-[5%] -left-[50%] w-[250%] h-[60vh] opacity-60 will-change-transform"
            style={{
              animation: `motionCloudDrift ${50 * speedMultiplier}s linear infinite`,
              animationDelay: `-${25 * speedMultiplier}s`,
            }}
          >
            <svg viewBox="0 0 1600 400" className="w-full h-full fill-white/40 blur-[26px]">
              <path d="M0,200 Q200,80 400,160 T800,120 T1200,180 T1600,140 L1600,400 L0,400 Z" />
              <path d="M100,180 Q350,60 600,140 T1100,110 T1500,170 L1600,400 L0,400 Z" fill="rgba(255,255,255,0.30)" />
            </svg>
          </div>

          {/* Cloud Layer 3: Foreground Atmospheric Cloud Formations Drifting Over Horizon */}
          <div
            className="absolute top-[18%] -left-[30%] w-[260%] h-[50vh] opacity-45 will-change-transform"
            style={{
              animation: `motionCloudDrift ${32 * speedMultiplier}s linear infinite`,
              animationDelay: `-${10 * speedMultiplier}s`,
            }}
          >
            <svg viewBox="0 0 1800 350" className="w-full h-full fill-white/35 blur-[18px]">
              <circle cx="200" cy="180" r="140" fill="rgba(255, 255, 255, 0.40)" />
              <circle cx="380" cy="150" r="170" fill="rgba(255, 255, 255, 0.45)" />
              <circle cx="560" cy="190" r="130" fill="rgba(255, 255, 255, 0.35)" />
              <circle cx="850" cy="160" r="180" fill="rgba(255, 255, 255, 0.40)" />
              <circle cx="1100" cy="180" r="150" fill="rgba(255, 255, 255, 0.38)" />
              <circle cx="1380" cy="140" r="190" fill="rgba(255, 255, 255, 0.42)" />
              <circle cx="1600" cy="190" r="140" fill="rgba(255, 255, 255, 0.35)" />
            </svg>
          </div>
        </div>
      )}

      {/* 4. Interactive Theme, Motion & Casting HUD Control Dock (Light Glass Aesthetic) */}
      <div className="fixed bottom-5 right-5 z-40 pointer-events-auto">
        <div className="relative">
          {/* Main Toggle Button */}
          <button
            onClick={() => {
              sound.playClick();
              setShowControls(!showControls);
            }}
            className="group flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/90 text-slate-800 text-xs font-mono backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all cursor-pointer"
            style={{ borderColor: `${currentTheme.accentColor}55` }}
          >
            <div className="relative flex items-center justify-center">
              <Sun
                className="w-4 h-4 transition-transform group-hover:rotate-45"
                style={{ color: currentTheme.accentColor }}
              />
              <span
                className="absolute -top-1 -right-1 w-2 h-2 rounded-full animate-ping"
                style={{ backgroundColor: currentTheme.accentColor }}
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold text-slate-900 tracking-wide">4K Horizon Theme</span>
              <span className="text-[9px] text-slate-500 tracking-wider">
                {currentTheme.name} · Light Theme
              </span>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 transition-transform ${showControls ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Expanded Theme & Motion Controls Menu */}
          {showControls && (
            <div
              className="absolute bottom-14 right-0 w-80 sm:w-88 rounded-2xl bg-white/95 border border-slate-200/90 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl text-left space-y-4 font-mono animate-in fade-in slide-in-from-bottom-3 duration-200"
              style={{ borderColor: `${currentTheme.accentColor}66` }}
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: currentTheme.accentColor }} />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    4K Natural Horizon
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-200">
                  Light Theme Active
                </span>
              </div>

              {/* 4K Natural Themes Selector */}
              <div>
                <label className="text-[11px] text-slate-500 block mb-2 font-medium">
                  SELECT CAMERA HORIZON:
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(HORIZON_THEMES) as HorizonThemeId[]).map((themeKey) => {
                    const t = HORIZON_THEMES[themeKey];
                    const isSelected = activeThemeId === themeKey;
                    return (
                      <button
                        key={themeKey}
                        onClick={() => {
                          sound.playClick();
                          onSelectThemeId(themeKey);
                        }}
                        className={`p-2 rounded-xl text-left transition-all border flex flex-col gap-1 cursor-pointer ${
                          isSelected
                            ? 'bg-slate-50 border-2 shadow-sm font-semibold'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                        }`}
                        style={{
                          borderColor: isSelected ? t.accentColor : undefined,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-900">{t.name}</span>
                          {isSelected && <Check className="w-3 h-3" style={{ color: t.accentColor }} />}
                        </div>
                        <span className="text-[9px] text-slate-500 leading-tight truncate">
                          {t.tagline}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* High-Scale Light Casting Scale */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span>LIGHT CASTING SCALE:</span>
                  </label>
                  <span
                    className="text-[10px] font-bold uppercase"
                    style={{ color: currentTheme.accentColor }}
                  >
                    {castingScale} Scale
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['high', 'cinematic', 'subtle'] as CastingScale[]).map((scale) => (
                    <button
                      key={scale}
                      onClick={() => {
                        sound.playClick();
                        onChangeCastingScale(scale);
                      }}
                      className={`py-1.5 px-2 rounded-lg text-[10px] font-mono capitalize transition-all border cursor-pointer ${
                        castingScale === scale
                          ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-xs'
                          : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {scale === 'high' ? 'High (100%)' : scale === 'cinematic' ? 'Cinema (70%)' : 'Subtle (40%)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Motion Capture Cloud Drift Speed */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                    <Cloud className="w-3.5 h-3.5 text-sky-500" />
                    <span>MOTION CLOUDS SPEED:</span>
                  </label>
                  <span className="text-[10px] text-sky-600 font-bold uppercase">
                    {cloudSpeed}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {(['calm', 'realistic', 'swift', 'paused'] as CloudMotionSpeed[]).map((spd) => (
                    <button
                      key={spd}
                      onClick={() => {
                        sound.playClick();
                        onChangeCloudSpeed(spd);
                      }}
                      className={`py-1.5 px-1 rounded-lg text-[10px] font-mono capitalize transition-all border text-center cursor-pointer ${
                        cloudSpeed === spd
                          ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                          : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {spd === 'realistic' ? 'Natural' : spd}
                    </button>
                  ))}
                </div>
              </div>

              {/* Technical Description Footer */}
              <div className="pt-2 border-t border-slate-100 text-[9px] text-slate-400 leading-relaxed">
                Clean light theme calibrated with 4K photorealistic landscape, high-scale sunbeams, and fluid motion clouds.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Global CSS Keyframes for Motion Capture Clouds Drift */}
      <style>{`
        @keyframes motionCloudDrift {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(50%, 0, 0);
          }
        }
      `}</style>
    </div>
  );
};
