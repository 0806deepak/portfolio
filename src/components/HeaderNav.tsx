import React from 'react';
import { Volume2, VolumeX, Shield, Wifi, WifiOff, Play, Sparkles, Code2, Sliders } from 'lucide-react';
import { UserRole } from '../types';
import { sound } from '../utils/audio';

interface HeaderNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  isOnline: boolean;
  onReplayBoot: () => void;
  onOpenPhotoEditor: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  setActiveTab,
  currentRole,
  setCurrentRole,
  isOnline,
  onReplayBoot,
  onOpenPhotoEditor,
}) => {
  const [soundEnabled, setSoundEnabled] = React.useState(sound.enabled);

  const toggleAudio = () => {
    const newState = sound.toggleSound();
    setSoundEnabled(newState);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects (3D)' },
    { id: 'timeline', label: 'Journey' },
    { id: 'python-studio', label: 'Python Studio', icon: Code2 },
    { id: 'shortlist', label: 'PM Shortlist', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050608]/90 backdrop-blur-xl border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark & Roles */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            onClick={() => {
              setActiveTab('home');
              sound.playClick();
            }}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <span
              className="text-xl sm:text-2xl font-black tracking-wider text-white group-hover:text-[#8b7bff] transition-colors"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              DEEPAK DS
            </span>
            <div className="hidden md:flex flex-col border-l border-white/20 pl-3">
              <span className="text-[10px] font-mono tracking-widest text-[#8b7bff] uppercase font-bold">
                Full-Stack · AI/ML
              </span>
              <span className="text-[9px] font-mono text-white/50 tracking-wider">
                Bengaluru, Karnataka
              </span>
            </div>
          </button>
        </div>

        {/* Primary Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-[#0d1017]/80 border border-white/10">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  sound.playClick();
                  setActiveTab(item.id);
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white bg-[#8b7bff]/20 border border-[#8b7bff]/50 shadow-[0_0_15px_rgba(139,123,255,0.3)]'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.icon && <item.icon className="w-3.5 h-3.5 text-[#8b7bff]" />}
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8b7bff] animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Role Switcher, Photo Tool, Audio, Boot Replay */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Photo Enhancer Quick Launcher */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenPhotoEditor();
            }}
            title="Image Enhancer & 4K Web Resizer"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-[#8b7bff]/20 border border-white/10 hover:border-[#8b7bff]/50 text-xs font-mono text-white/80 hover:text-white transition-all cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-[#8b7bff]" />
            <span className="hidden xl:inline">Enhance Photo</span>
          </button>

          {/* Role-Based Access Control (RBAC) Selector */}
          <div className="relative flex items-center">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0e111a] border border-white/10 text-xs font-mono">
              <Shield className="w-3.5 h-3.5 text-[#8b7bff]" />
              <select
                value={currentRole}
                onChange={(e) => {
                  sound.playClick();
                  setCurrentRole(e.target.value as UserRole);
                }}
                className="bg-transparent text-white/90 text-xs outline-none cursor-pointer pr-1"
                title="Current Role (RBAC)"
              >
                <option value="admin" className="bg-[#050608] text-white">Admin (Deepak)</option>
                <option value="project_manager" className="bg-[#050608] text-white">PM Reviewer</option>
                <option value="collaborator" className="bg-[#050608] text-white">Collaborator</option>
                <option value="recruiter" className="bg-[#050608] text-white">Recruiter / Visitor</option>
              </select>
            </div>
          </div>

          {/* Online/Offline Status Indicator */}
          <div
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono border ${
              isOnline
                ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400'
                : 'bg-amber-950/40 border-amber-500/30 text-amber-400 animate-pulse'
            }`}
            title={isOnline ? 'Online: Cloud Sync Active' : 'Offline Mode: Local Storage & Safe Cache'}
          >
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            <span className="hidden sm:inline">{isOnline ? 'Sync' : 'Offline'}</span>
          </div>

          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleAudio}
            title={soundEnabled ? 'Mute Atmosphere Audio' : 'Enable Atmosphere Audio'}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#8b7bff]" /> : <VolumeX className="w-4 h-4 text-white/40" />}
          </button>

          {/* Replay Boot Sequence */}
          <button
            onClick={() => {
              sound.playClick();
              onReplayBoot();
            }}
            title="Replay Cinematic Boot Sequence"
            className="flex items-center gap-1 p-2 sm:px-2.5 sm:py-1.5 rounded-lg bg-[#8b7bff]/15 hover:bg-[#8b7bff]/30 border border-[#8b7bff]/40 text-[#c5bcff] text-xs font-mono transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">Boot</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="lg:hidden flex items-center justify-around px-2 py-2 border-t border-white/5 bg-[#07090f]/90 overflow-x-auto gap-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                sound.playClick();
                setActiveTab(item.id);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition-colors flex items-center gap-1 ${
                isActive
                  ? 'text-[#8b7bff] font-bold bg-[#8b7bff]/15 border border-[#8b7bff]/30'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {item.icon && <item.icon className="w-3 h-3" />}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
