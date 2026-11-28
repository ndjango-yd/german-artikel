import React from 'react';
import { Volume2, VolumeX, Sparkles, BookOpen, Award, Gamepad2, UserCheck, Folder } from 'lucide-react';
import { playSoundEffect, toggleMute } from '../services/audioService';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  totalStars, 
  soundEnabled, 
  setSoundEnabled,
  activeProfile,
  onOpenProfileSelector,
  onOpenCategorySelector,
  selectedCategoriesCount
}) {
  const handleTabClick = (tab) => {
    playSoundEffect('click');
    setActiveTab(tab);
  };

  const handleSoundToggle = () => {
    const isMuted = toggleMute();
    setSoundEnabled(!isMuted);
    if (!isMuted) {
      playSoundEffect('click');
    }
  };

  return (
    <header className="w-full bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white shadow-lg rounded-b-2xl sm:rounded-b-3xl pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 px-3 sm:p-4 md:px-6 md:py-4 flex-shrink-0 z-20">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-1.5 sm:gap-3">
        
        {/* Top Row: Branding + Mobile Controls */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={() => {
                playSoundEffect('click');
                onOpenProfileSelector();
              }}
              className="w-9 h-9 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-3xl shadow-inner border border-white/30 flex-shrink-0 cursor-pointer transition-colors"
              title="Profil wechseln"
            >
              {activeProfile ? activeProfile.avatar : '🇩🇪'}
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-xl md:text-2xl font-black tracking-tight leading-tight flex items-center gap-1.5 truncate">
                <span>Aria &amp; Léon</span>
                <span className="text-[10px] sm:text-xs bg-amber-300 text-amber-950 font-extrabold px-1.5 py-0.5 rounded-full uppercase flex-shrink-0">DE</span>
              </h1>
              <p className="text-[10px] sm:text-xs font-bold text-amber-100 opacity-95 leading-tight truncate">
                {activeProfile ? `${activeProfile.name} • der, die, das` : 'German Words & Articles'}
              </p>
            </div>
          </div>

          {/* Mobile Quick Controls: Categories, Stars, Audio, Profile */}
          <div className="flex items-center gap-1.5 md:hidden flex-shrink-0">
            <button
              onClick={() => {
                playSoundEffect('click');
                onOpenCategorySelector();
              }}
              className="flex items-center gap-1 px-2 py-1.5 bg-white/20 active:bg-white/30 backdrop-blur-md rounded-xl text-[11px] font-black border border-white/30 cursor-pointer"
              title="Kategorien wählen"
              aria-label="Kategorien wählen"
            >
              <Folder className="w-3.5 h-3.5 text-amber-100" />
              <span>{selectedCategoriesCount}</span>
            </button>

            <div
              className="flex items-center gap-1 px-2 py-1.5 bg-amber-300 text-slate-950 font-black rounded-xl text-[11px] shadow-sm"
              title="Gesammelte Sterne"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700 fill-amber-500" />
              <span>{totalStars}</span>
            </div>

            <button
              onClick={handleSoundToggle}
              className="p-1.5 bg-white/20 active:bg-white/30 backdrop-blur-md rounded-xl text-white border border-white/25 cursor-pointer"
              title={soundEnabled ? "Ton ausschalten" : "Ton einschalten"}
              aria-label={soundEnabled ? "Ton ausschalten" : "Ton einschalten"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-red-100" />}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="grid grid-cols-3 md:flex items-center gap-1 bg-white/15 backdrop-blur-md p-1 rounded-xl sm:rounded-2xl border border-white/20 shadow-inner w-full md:w-auto">
          <button
            onClick={() => handleTabClick('quiz')}
            className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-white/95 hover:bg-white/10'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <span>Quiz</span>
          </button>

          <button
            onClick={() => handleTabClick('dictionary')}
            className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              activeTab === 'dictionary'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-white/95 hover:bg-white/10'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <span>Wörterbuch</span>
          </button>

          <button
            onClick={() => handleTabClick('achievements')}
            className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              activeTab === 'achievements'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-white/95 hover:bg-white/10'
            }`}
          >
            <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <span>Erfolge</span>
          </button>
        </nav>

        {/* Desktop Right Status Section */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={() => {
              playSoundEffect('click');
              onOpenCategorySelector();
            }}
            className="flex items-center gap-2 px-3 py-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl text-xs font-extrabold border border-white/30 transition-all cursor-pointer shadow-sm"
            title="Kategorien wählen"
          >
            <Folder className="w-4 h-4 text-amber-200" />
            <span>Kategorien ({selectedCategoriesCount})</span>
          </button>

          {activeProfile && (
            <button
              onClick={() => {
                playSoundEffect('click');
                onOpenProfileSelector();
              }}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl text-xs font-extrabold border border-white/30 transition-all cursor-pointer shadow-sm"
              title="Profil wechseln"
            >
              <span className="text-base">{activeProfile.avatar}</span>
              <div className="text-left">
                <div className="leading-none">{activeProfile.name}</div>
                <div className="text-[9px] opacity-85 leading-tight font-bold">{activeProfile.role}</div>
              </div>
              <UserCheck className="w-3.5 h-3.5 opacity-75 ml-0.5" />
            </button>
          )}

          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-300 text-slate-950 font-black rounded-2xl text-sm shadow-md">
            <Sparkles className="w-4 h-4 text-amber-700 fill-amber-500" />
            <span>{totalStars}</span>
          </div>

          <button
            onClick={handleSoundToggle}
            className="p-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl text-white transition-colors cursor-pointer border border-white/20 shadow-sm"
            title={soundEnabled ? "Ton ausschalten" : "Ton einschalten"}
            aria-label={soundEnabled ? "Ton ausschalten" : "Ton einschalten"}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-red-200" />}
          </button>
        </div>

      </div>
    </header>
  );
}
