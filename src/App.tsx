import React, { useState, useEffect } from 'react';
import { BootSequence } from './components/BootSequence';
import { HeaderNav } from './components/HeaderNav';
import { Hero3D } from './components/Hero3D';
import { TimeMachine3D } from './components/TimeMachine3D';
import { ProjectShowcase3D } from './components/ProjectShowcase3D';
import { ShortlistOptimizer } from './components/ShortlistOptimizer';
import { PhotoEditorModal } from './components/PhotoEditorModal';
import { Natural4KMotionBackground } from './components/Natural4KMotionBackground';
import { Footer } from './components/Footer';
import { DEFAULT_DEEPAK_AVATAR } from './data/defaultAvatar';
import { HORIZON_THEMES } from './data/horizonThemes';
import { PROJECTS_DATA } from './data/resumeData';
import { UserRole, HorizonThemeId, CastingScale, CloudMotionSpeed } from './types';
import { sound } from './utils/audio';
import { encryptData, decryptData } from './utils/crypto';

export default function App() {
  const [bootCompleted, setBootCompleted] = useState(false);
  const [isReplayingBoot, setIsReplayingBoot] = useState(false);
  const [figureSrc, setFigureSrc] = useState<string>(DEFAULT_DEEPAK_AVATAR);
  const [isCustomPhoto, setIsCustomPhoto] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentRole, setCurrentRole] = useState<UserRole>('admin');
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isPhotoEditorOpen, setIsPhotoEditorOpen] = useState<boolean>(false);

  // 4K Horizon Theme & High-Scale Light Casting State
  const [activeThemeId, setActiveThemeId] = useState<HorizonThemeId>('golden_4k');
  const [castingScale, setCastingScale] = useState<CastingScale>('high');
  const [cloudSpeed, setCloudSpeed] = useState<CloudMotionSpeed>('realistic');

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      sound.playSuccess();
    };
    const handleOffline = () => {
      setIsOnline(false);
      sound.playClick();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load cached avatar if user explicitly uploaded one previously
    const loadCachedAvatar = async () => {
      try {
        const stored = localStorage.getItem('deepak_encrypted_avatar_vault');
        if (stored) {
          const parsed = JSON.parse(stored);
          const decrypted = await decryptData(parsed);
          if (decrypted && decrypted.image && !decrypted.image.startsWith('data:image/svg+xml')) {
            setFigureSrc(decrypted.image);
            setIsCustomPhoto(true);
          }
        }
      } catch {
        // Graceful fallback to DEFAULT_DEEPAK_AVATAR
      }
    };
    loadCachedAvatar();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Compute active theme preset
  const currentTheme = HORIZON_THEMES[activeThemeId] || HORIZON_THEMES.golden_4k;

  // Original photo management handlers (100% UNTOUCHED, ZERO EDITING)
  const handleUploadOriginalPhoto = (file: File) => {
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const originalDataUrl = reader.result;
        setFigureSrc(originalDataUrl);
        setIsCustomPhoto(true);
        sound.playSuccess();

        // Persist safely in local encrypted storage so user's authentic photo is saved
        try {
          const encrypted = await encryptData({
            image: originalDataUrl,
            updatedAt: new Date().toISOString(),
            originalName: file.name,
          });
          localStorage.setItem('deepak_encrypted_avatar_vault', JSON.stringify(encrypted));
        } catch (e) {
          console.error('Failed to store avatar vault:', e);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetOriginalPhoto = () => {
    setFigureSrc(DEFAULT_DEEPAK_AVATAR);
    setIsCustomPhoto(false);
    localStorage.removeItem('deepak_encrypted_avatar_vault');
    sound.playSuccess();
  };

  const handleUpdateAvatar = async (newSrc: string) => {
    setFigureSrc(newSrc);
    setIsCustomPhoto(true);
    sound.playSuccess();

    try {
      const encrypted = await encryptData({
        image: newSrc,
        updatedAt: new Date().toISOString(),
      });
      localStorage.setItem('deepak_encrypted_avatar_vault', JSON.stringify(encrypted));
    } catch (e) {
      console.error('Failed to store avatar vault:', e);
    }
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    sound.playClick();
    const elem = document.getElementById(tab);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-900 selection:bg-amber-200 selection:text-amber-950 font-sans antialiased relative overflow-x-hidden">
      {/* 1. Natural 4K Camera Image with Motion Capture Clouds & High-Scale Light Casting Background */}
      <Natural4KMotionBackground
        currentTheme={currentTheme}
        activeThemeId={activeThemeId}
        onSelectThemeId={setActiveThemeId}
        castingScale={castingScale}
        onChangeCastingScale={setCastingScale}
        cloudSpeed={cloudSpeed}
        onChangeCloudSpeed={setCloudSpeed}
      />

      {/* 2. Cinematic Boot Sequence */}
      {(!bootCompleted || isReplayingBoot) && (
        <BootSequence
          figureSrc={figureSrc}
          isReplay={isReplayingBoot}
          onComplete={() => {
            setBootCompleted(true);
            setIsReplayingBoot(false);
          }}
        />
      )}

      {/* 3. Top Navigation Bar (Light Aesthetic) */}
      <HeaderNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        isOnline={isOnline}
        onReplayBoot={() => setIsReplayingBoot(true)}
        onOpenPhotoEditor={() => setIsPhotoEditorOpen(true)}
        currentTheme={currentTheme}
      />

      {/* 4. Main Views & Interactive Modules */}
      <main className="w-full">
        {activeTab === 'home' && (
          <>
            <Hero3D
              figureSrc={figureSrc}
              onNavigate={handleNavigate}
              onOpenPhotoEditor={() => setIsPhotoEditorOpen(true)}
              onUploadOriginalPhoto={handleUploadOriginalPhoto}
              onResetOriginalPhoto={handleResetOriginalPhoto}
              currentTheme={currentTheme}
              isCustomPhoto={isCustomPhoto}
            />
            <TimeMachine3D currentTheme={currentTheme} />
            <ProjectShowcase3D projects={PROJECTS_DATA} currentTheme={currentTheme} />
            <ShortlistOptimizer currentRole={currentRole} currentTheme={currentTheme} />
          </>
        )}

        {activeTab === 'projects' && (
          <div className="pt-6">
            <ProjectShowcase3D projects={PROJECTS_DATA} currentTheme={currentTheme} />
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="pt-6">
            <TimeMachine3D currentTheme={currentTheme} />
          </div>
        )}

        {activeTab === 'shortlist' && (
          <div className="pt-6">
            <ShortlistOptimizer currentRole={currentRole} currentTheme={currentTheme} />
          </div>
        )}
      </main>

      {/* 5. Global Photo Studio & 4K Resizer Modal */}
      {isPhotoEditorOpen && (
        <PhotoEditorModal
          currentAvatar={figureSrc}
          onUpdateAvatar={handleUpdateAvatar}
          onClose={() => setIsPhotoEditorOpen(false)}
        />
      )}

      {/* 6. Footer (Light Aesthetic) */}
      <Footer
        onReplayBoot={() => setIsReplayingBoot(true)}
        onNavigate={handleNavigate}
        currentTheme={currentTheme}
      />
    </div>
  );
}
