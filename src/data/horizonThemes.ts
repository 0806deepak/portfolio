import { HorizonPreset, HorizonThemeId } from '../types';

export const HORIZON_THEMES: Record<HorizonThemeId, HorizonPreset> = {
  golden_4k: {
    id: 'golden_4k',
    name: '4K Golden Horizon',
    tagline: 'High-Scale Sun Casting & Motion Clouds',
    description: 'Expansive 4K camera landscape with majestic ridge, dramatic volumetric sunbeams, and fluid motion-capture clouds.',
    image: '/natural_camera_horizon.jpg',
    fallbackImage: '/natural_camera_horizon.jpg',
    sunPosition: { x: 72, y: 35 },
    castingRaysColor: 'rgba(251, 191, 36, 0.45)',
    castingGlowColor: 'rgba(245, 158, 11, 0.55)',
    accentColor: '#d97706', // Amber-600
    accentGlow: 'rgba(217, 119, 6, 0.25)',
    accentName: 'Solar Gold',
    navBorder: 'border-amber-200/80',
    cardBg: 'from-[#121626]/90 via-[#0a0e1c]/95 to-[#060812]/98',
    // Light Theme Tokens
    lightAtmosphereGradient: 'from-amber-50/95 via-amber-50/50 to-transparent',
    lightCardBg: 'bg-white/85 backdrop-blur-xl border-amber-200/60 shadow-[0_8px_30px_rgba(217,119,6,0.06)]',
    lightBadgeBg: 'bg-amber-50 border border-amber-200 text-amber-900',
    lightBadgeText: 'text-amber-800',
    lightButtonGradient: 'from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white',
    lightSectionBorder: 'border-amber-200/70',
    lightHighlightColor: '#b45309',
  },
  alpine_dawn: {
    id: 'alpine_dawn',
    name: 'Alpine Rose Dawn',
    tagline: 'Warm Atmospheric Ray Scattering',
    description: 'High altitude mountain sunrise with rose-gold light casting and drifting high-level cirrus cloud shelves.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=3840&q=90',
    fallbackImage: '/natural_camera_horizon.jpg',
    sunPosition: { x: 45, y: 30 },
    castingRaysColor: 'rgba(251, 113, 133, 0.40)',
    castingGlowColor: 'rgba(244, 63, 94, 0.50)',
    accentColor: '#e11d48', // Rose-600
    accentGlow: 'rgba(225, 29, 72, 0.25)',
    accentName: 'Alpine Rose',
    navBorder: 'border-rose-200/80',
    cardBg: 'from-[#1c121e]/90 via-[#120a17]/95 to-[#09050d]/98',
    // Light Theme Tokens
    lightAtmosphereGradient: 'from-rose-50/95 via-rose-50/50 to-transparent',
    lightCardBg: 'bg-white/85 backdrop-blur-xl border-rose-200/60 shadow-[0_8px_30px_rgba(225,29,72,0.06)]',
    lightBadgeBg: 'bg-rose-50 border border-rose-200 text-rose-900',
    lightBadgeText: 'text-rose-800',
    lightButtonGradient: 'from-rose-500 via-rose-600 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white',
    lightSectionBorder: 'border-rose-200/70',
    lightHighlightColor: '#be123c',
  },
  azure_highland: {
    id: 'azure_highland',
    name: 'Azure High Daylight',
    tagline: 'Deep Sky & High Cumulus Motion',
    description: 'Pristine 4K azure sky with brilliant high-key daylight casting and billowing motion-capture cumulus.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=3840&q=90',
    fallbackImage: '/natural_camera_horizon.jpg',
    sunPosition: { x: 50, y: 20 },
    castingRaysColor: 'rgba(56, 189, 248, 0.40)',
    castingGlowColor: 'rgba(14, 165, 233, 0.50)',
    accentColor: '#0284c7', // Sky-600
    accentGlow: 'rgba(2, 132, 199, 0.25)',
    accentName: 'Azure Sky',
    navBorder: 'border-sky-200/80',
    cardBg: 'from-[#0b1b2b]/90 via-[#071320]/95 to-[#040a12]/98',
    // Light Theme Tokens
    lightAtmosphereGradient: 'from-sky-50/95 via-sky-50/50 to-transparent',
    lightCardBg: 'bg-white/85 backdrop-blur-xl border-sky-200/60 shadow-[0_8px_30px_rgba(2,132,199,0.06)]',
    lightBadgeBg: 'bg-sky-50 border border-sky-200 text-sky-900',
    lightBadgeText: 'text-sky-800',
    lightButtonGradient: 'from-sky-500 via-sky-600 to-cyan-600 hover:from-sky-600 hover:to-cyan-700 text-white',
    lightSectionBorder: 'border-sky-200/70',
    lightHighlightColor: '#0369a1',
  },
  celestial_night: {
    id: 'celestial_night',
    name: 'Celestial Twilight',
    tagline: 'Deep Midnight Horizon & Quiet Drift',
    description: 'Nocturnal horizon with starlight casting, indigo twilight gradients, and serene slow-motion clouds.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=3840&q=90',
    fallbackImage: '/sunset_skyline.jpg',
    sunPosition: { x: 80, y: 25 },
    castingRaysColor: 'rgba(168, 85, 247, 0.35)',
    castingGlowColor: 'rgba(147, 51, 234, 0.45)',
    accentColor: '#7c3aed', // Purple-600
    accentGlow: 'rgba(124, 58, 237, 0.25)',
    accentName: 'Starlight Violet',
    navBorder: 'border-purple-200/80',
    cardBg: 'from-[#140f26]/90 via-[#0d091b]/95 to-[#07050f]/98',
    // Light Theme Tokens
    lightAtmosphereGradient: 'from-purple-50/95 via-purple-50/50 to-transparent',
    lightCardBg: 'bg-white/85 backdrop-blur-xl border-purple-200/60 shadow-[0_8px_30px_rgba(124,58,237,0.06)]',
    lightBadgeBg: 'bg-purple-50 border border-purple-200 text-purple-900',
    lightBadgeText: 'text-purple-800',
    lightButtonGradient: 'from-purple-600 via-purple-700 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white',
    lightSectionBorder: 'border-purple-200/70',
    lightHighlightColor: '#6d28d9',
  },
};

// Aliases for compatibility
export const CLIMATE_THEMES = HORIZON_THEMES;
export const DEFAULT_HORIZON_THEME = HORIZON_THEMES.golden_4k;
