import React, { useState, useEffect } from 'react';
import { BootSequence } from './components/BootSequence';
import { HeaderNav } from './components/HeaderNav';
import { Hero3D } from './components/Hero3D';
import { TimeMachine3D } from './components/TimeMachine3D';
import { ProjectShowcase3D } from './components/ProjectShowcase3D';
import { PythonScriptStudio } from './components/PythonScriptStudio';
import { ShortlistOptimizer } from './components/ShortlistOptimizer';
import { PhotoEditorModal } from './components/PhotoEditorModal';
import { Footer } from './components/Footer';
import { DEFAULT_DEEPAK_AVATAR } from './data/defaultAvatar';
import { DEEPAK_RESUME, PROJECTS_DATA } from './data/resumeData';
import { UserRole } from './types';
import { sound } from './utils/audio';
import { decryptData } from './utils/crypto';

export default function App() {
  const [bootCompleted, setBootCompleted] = useState(false);
  const [isReplayingBoot, setIsReplayingBoot] = useState(false);
  const [figureSrc, setFigureSrc] = useState<string>(DEFAULT_DEEPAK_AVATAR);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentRole, setCurrentRole] = useState<UserRole>('admin');
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isPhotoEditorOpen, setIsPhotoEditorOpen] = useState<boolean>(false);

  // Network offline/online listener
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

    // Try loading saved avatar from encrypted local storage if available
    const loadCachedAvatar = async () => {
      try {
        const stored = localStorage.getItem('deepak_encrypted_avatar_vault');
        if (stored) {
          const parsed = JSON.parse(stored);
          const decrypted = await decryptData(parsed);
          if (decrypted && decrypted.image) {
            setFigureSrc(decrypted.image);
          }
        }
      } catch {
        // Fallback gracefully to default avatar
      }
    };
    loadCachedAvatar();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleUpdateAvatar = (newSrc: string) => {
    setFigureSrc(newSrc);
    sound.playSuccess();
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    sound.playClick();
    // Scroll smoothly to target section if on home
    const elem = document.getElementById(tab);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050608] text-white selection:bg-[#8b7bff] selection:text-black font-sans antialiased relative overflow-x-hidden">
      {/* 1. Cinematic Boot Sequence (Runs first time or upon replay) */}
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

      {/* 2. Top Navigation Bar */}
      <HeaderNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        isOnline={isOnline}
        onReplayBoot={() => setIsReplayingBoot(true)}
        onOpenPhotoEditor={() => setIsPhotoEditorOpen(true)}
      />

      {/* 3. Main Views & Interactive Modules */}
      <main className="w-full">
        {activeTab === 'home' && (
          <>
            <Hero3D
              figureSrc={figureSrc}
              onNavigate={handleNavigate}
              onOpenPhotoEditor={() => setIsPhotoEditorOpen(true)}
            />
            <TimeMachine3D />
            <ProjectShowcase3D
              projects={PROJECTS_DATA}
              onOpenPythonStudio={() => setActiveTab('python-studio')}
            />
            <PythonScriptStudio />
            <ShortlistOptimizer currentRole={currentRole} />
          </>
        )}

        {activeTab === 'projects' && (
          <div className="pt-6">
            <ProjectShowcase3D
              projects={PROJECTS_DATA}
              onOpenPythonStudio={() => setActiveTab('python-studio')}
            />
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="pt-6">
            <TimeMachine3D />
          </div>
        )}

        {activeTab === 'python-studio' && (
          <div className="pt-6">
            <PythonScriptStudio />
          </div>
        )}

        {activeTab === 'shortlist' && (
          <div className="pt-6">
            <ShortlistOptimizer currentRole={currentRole} />
          </div>
        )}
      </main>

      {/* 4. Global Photo Editor Modal */}
      {isPhotoEditorOpen && (
        <PhotoEditorModal
          currentAvatar={figureSrc}
          onUpdateAvatar={handleUpdateAvatar}
          onClose={() => setIsPhotoEditorOpen(false)}
        />
      )}

      {/* 5. Footer */}
      <Footer
        onReplayBoot={() => setIsReplayingBoot(true)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
