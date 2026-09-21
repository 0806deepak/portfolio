import React from 'react';
import { Volume2, VolumeX, Shield, Wifi, WifiOff, Play, Sparkles, Sliders, Sun, Cloud } from 'lucide-react';
import { UserRole, HorizonPreset } from '../types';
import { sound } from '../utils/audio';

interface HeaderNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  isOnline: boolean;
  onReplayBoot: () => void;
  onOpenPhotoEditor: () => void;
  currentTheme: HorizonPreset;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  setActiveTab,
  currentRole,
  setCurrentRole,
  isOnline,
  onReplayBoot,
  onOpenPhotoEditor,
  currentTheme,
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
    { id: 'shortlist', label: 'PM Shortlist', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-slate-200/80 transition-colors shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark & 4K Theme Badge */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            onClick={() => {
              setActiveTab('home');
              sound.playClick();
            }}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <span
              className="text-xl sm:text-2xl font-black tracking-wider text-slate-900 transition-colors"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              DEEPAK DS
            </span>
            <div className="hidden md:flex flex-col border-l border-slate-200 pl-3">
              <span
                className="text-[10px] font-mono tracking-widest uppercase font-bold"
                style={{ color: currentTheme.accentColor }}
              >
                Full-Stack · AI/ML
              </span>
              <span className="text-[9px] font-mono text-slate-500 tracking-wider flex items-center gap-1">
                <Sun className="w-2.5 h-2.5 text-amber-500" />
                {currentTheme.name}
              </span>
            </div>
          </button>
        </div>

        {/* Primary Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-slate-100/90 border border-slate-200/80 shadow-inner">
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
                    ? 'text-slate-900 bg-white border border-slate-200/90 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {item.icon && <item.icon className="w-3.5 h-3.5" style={{ color: currentTheme.accentColor }} />}
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: currentTheme.accentColor }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: 4K Horizon Badge, Photo Studio, Role Switcher, Audio, Boot Replay */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Active 4K Theme Indicator Pill */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/80 border border-slate-200 text-xs font-mono">
            <Cloud className="w-3.5 h-3.5 text-sky-500" />
            <span className="text-slate-800 font-bold">{currentTheme.name}</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500">Light Casting</span>
          </div>

          {/* Photo Studio Launcher */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenPhotoEditor();
            }}
            title="Image Enhancer & 4K Web Resizer"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 hover:text-slate-900 shadow-xs transition-all cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden lg:inline">Photo Studio</span>
          </button>

          {/* Role-Based Access Control (RBAC) Selector */}
          <div className="relative flex items-center">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono shadow-xs">
              <Shield className="w-3.5 h-3.5" style={{ color: currentTheme.accentColor }} />
              <select
                value={currentRole}
                onChange={(e) => {
                  sound.playClick();
                  setCurrentRole(e.target.value as UserRole);
                }}
                className="bg-transparent text-slate-800 text-xs outline-none cursor-pointer pr-1 font-medium"
                title="Current Role (RBAC)"
              >
                <option value="admin" className="bg-white text-slate-900">Admin (Deepak)</option>
                <option value="project_manager" className="bg-white text-slate-900">PM Reviewer</option>
                <option value="collaborator" className="bg-white text-slate-900">Collaborator</option>
                <option value="recruiter" className="bg-white text-slate-900">Recruiter / Visitor</option>
              </select>
            </div>
          </div>

          {/* Online/Offline Status Indicator */}
          <div
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono border ${
              isOnline
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-amber-50 border-amber-200 text-amber-700 animate-pulse'
            }`}
            title={isOnline ? 'Online: System Active' : 'Offline Mode: Local Storage & Safe Cache'}
          >
            {isOnline ? <Wifi className="w-3 h-3 text-emerald-600" /> : <WifiOff className="w-3 h-3 text-amber-600" />}
            <span className="hidden sm:inline">{isOnline ? 'Active' : 'Offline'}</span>
          </div>

          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleAudio}
            title={soundEnabled ? 'Mute Atmosphere Audio' : 'Enable Atmosphere Audio'}
            className="p-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 shadow-xs transition-all cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" style={{ color: currentTheme.accentColor }} />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Replay Boot Sequence */}
          <button
            onClick={() => {
              sound.playClick();
              onReplayBoot();
            }}
            title="Replay Cinematic Boot Sequence"
            className="flex items-center gap-1 p-2 sm:px-2.5 sm:py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-mono shadow-xs transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" style={{ color: currentTheme.accentColor }} />
            <span className="hidden sm:inline">Boot</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="lg:hidden flex items-center justify-around px-2 py-2 border-t border-slate-200 bg-white/95 overflow-x-auto gap-1">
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
                  ? 'text-slate-900 font-bold bg-slate-100 border border-slate-300 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.icon && <item.icon className="w-3 h-3 text-amber-500" />}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
