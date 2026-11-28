import React from 'react';
import {
  Volume2,
  VolumeX,
  Star,
  BookOpen,
  Award,
  Sparkles,
  SlidersHorizontal,
  Sun,
  Moon,
  ChevronDown
} from 'lucide-react';
import { playSoundEffect, toggleMute } from '../services/audioService';

const NAV_ITEMS = [
  { id: 'quiz', label: 'Quiz', shortLabel: 'Quiz', icon: Sparkles },
  { id: 'dictionary', label: 'Wörterbuch', shortLabel: 'Wörter', icon: BookOpen },
  { id: 'achievements', label: 'Erfolge', shortLabel: 'Erfolge', icon: Award }
];

export default function Header({
  activeTab,
  setActiveTab,
  totalStars,
  soundEnabled,
  setSoundEnabled,
  isDark,
  onToggleTheme,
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

  const handleThemeClick = () => {
    playSoundEffect('click');
    onToggleTheme();
  };

  return (
    <header className="phone-landscape:hidden w-full bg-white/80 dark:bg-[#14161D]/80 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08] pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 px-3 sm:px-6 sm:py-3 flex-shrink-0 z-20">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Profile & Brand Pill */}
        <button
          onClick={() => {
            playSoundEffect('click');
            onOpenProfileSelector();
          }}
          className="flex items-center gap-2.5 py-1 pl-1 pr-2.5 rounded-full bg-slate-100/80 dark:bg-white/[0.06] hover:bg-slate-200/70 dark:hover:bg-white/[0.1] border border-black/[0.05] dark:border-white/[0.08] transition-all active:scale-[0.97] cursor-pointer min-w-0"
          title="Profil wechseln"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-zinc-800 shadow-xs border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center text-lg sm:text-xl flex-shrink-0">
            {activeProfile ? activeProfile.avatar : '🇩🇪'}
          </span>
          <div className="text-left min-w-0 leading-tight">
            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-zinc-100 tracking-tight truncate flex items-center gap-1">
              <span>{activeProfile ? activeProfile.name : 'Aria & Léon'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500 flex-shrink-0" />
            </div>
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-zinc-400 truncate">
              der · die · das
            </div>
          </div>
        </button>

        {/* Center: Desktop Apple-Style Segmented Navigation */}
        <nav
          aria-label="Hauptnavigation"
          className="hidden md:flex items-center p-1 rounded-2xl bg-slate-100/90 dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08]"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => handleTabClick(id)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Quiz Setup, Stars, Sound, Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <button
            onClick={() => {
              playSoundEffect('click');
              onOpenCategorySelector();
            }}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] hover:bg-slate-200/80 dark:hover:bg-white/[0.1] border border-black/[0.05] dark:border-white/[0.08] text-slate-700 dark:text-zinc-200 text-xs font-semibold transition-all active:scale-[0.97] cursor-pointer"
            title="Quiz-Setup & Kategorien"
            aria-label="Kategorien und Quiz-Länge wählen"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span className="hidden sm:inline">Kategorien</span>
            <span className="tabular-nums font-bold text-slate-900 dark:text-white">
              {selectedCategoriesCount}
            </span>
          </button>

          <div
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-bold tabular-nums"
            title="Gesammelte Sterne"
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>{totalStars}</span>
          </div>

          <button
            onClick={handleSoundToggle}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100/90 dark:bg-white/[0.06] hover:bg-slate-200/80 dark:hover:bg-white/[0.1] border border-black/[0.05] dark:border-white/[0.08] flex items-center justify-center text-slate-600 dark:text-zinc-300 transition-all active:scale-[0.95] cursor-pointer"
            title={soundEnabled ? 'Ton ausschalten' : 'Ton einschalten'}
            aria-label={soundEnabled ? 'Ton ausschalten' : 'Ton einschalten'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-500 dark:text-rose-400" />
            )}
          </button>

          <button
            onClick={handleThemeClick}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100/90 dark:bg-white/[0.06] hover:bg-slate-200/80 dark:hover:bg-white/[0.1] border border-black/[0.05] dark:border-white/[0.08] flex items-center justify-center text-slate-600 dark:text-zinc-300 transition-all active:scale-[0.95] cursor-pointer"
            title={isDark ? 'Helles Design' : 'Dunkles Design'}
            aria-label={isDark ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
        </div>

      </div>
    </header>
  );
}

/**
 * Portrait Mobile iOS-Style Frosted Bottom Tab Bar
 */
export function BottomTabBar({ activeTab, setActiveTab }) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden phone-landscape:hidden w-full bg-white/85 dark:bg-[#14161D]/85 backdrop-blur-xl border-t border-black/[0.06] dark:border-white/[0.08] px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex-shrink-0 z-20"
    >
      <div className="max-w-md mx-auto grid grid-cols-3 gap-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => {
                playSoundEffect('click');
                setActiveTab(id);
              }}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-all active:scale-[0.96] cursor-pointer ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
              <span className="text-[11px] font-semibold tracking-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/**
 * Mobile Landscape Slim Frosted Left Navigation Rail (frees 100% of vertical screen height)
 */
export function LandscapeRail({
  activeTab,
  setActiveTab,
  totalStars,
  soundEnabled,
  setSoundEnabled,
  isDark,
  onToggleTheme,
  activeProfile,
  onOpenProfileSelector,
  onOpenCategorySelector
}) {
  const handleSoundToggle = () => {
    const isMuted = toggleMute();
    setSoundEnabled(!isMuted);
    if (!isMuted) {
      playSoundEffect('click');
    }
  };

  return (
    <aside
      aria-label="Landscape Navigation"
      className="hidden phone-landscape:flex flex-col items-center justify-between w-[72px] pl-[max(0.5rem,env(safe-area-inset-left))] pr-2 py-2.5 bg-white/85 dark:bg-[#14161D]/85 backdrop-blur-xl border-r border-black/[0.06] dark:border-white/[0.08] flex-shrink-0 z-20"
    >
      {/* Top: Profile Avatar + Stars */}
      <div className="flex flex-col items-center gap-1.5">
        <button
          onClick={() => {
            playSoundEffect('click');
            onOpenProfileSelector();
          }}
          className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-white/[0.07] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center text-xl shadow-2xs active:scale-95 transition-transform cursor-pointer"
          title={`Profil: ${activeProfile?.name || ''}`}
          aria-label="Profil wechseln"
        >
          {activeProfile ? activeProfile.avatar : '🇩🇪'}
        </button>

        <div
          className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-[10px] font-bold tabular-nums"
          title="Sterne"
        >
          <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
          <span>{totalStars}</span>
        </div>
      </div>

      {/* Center: Primary Tabs */}
      <nav className="flex flex-col items-center gap-1 w-full">
        {NAV_ITEMS.map(({ id, shortLabel, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => {
                playSoundEffect('click');
                setActiveTab(id);
              }}
              className={`w-full py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all active:scale-95 cursor-pointer ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[9px] font-semibold leading-none">{shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom: Setup, Sound, Theme */}
      <div className="flex flex-col items-center gap-1.5">
        <button
          onClick={() => {
            playSoundEffect('click');
            onOpenCategorySelector();
          }}
          className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] flex items-center justify-center text-indigo-600 dark:text-indigo-400 active:scale-95 cursor-pointer"
          title="Kategorien & Quiz-Länge"
          aria-label="Kategorien und Quiz-Länge wählen"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={handleSoundToggle}
            className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center text-slate-600 dark:text-zinc-300 active:scale-95 cursor-pointer"
            title={soundEnabled ? 'Ton aus' : 'Ton an'}
            aria-label={soundEnabled ? 'Ton ausschalten' : 'Ton einschalten'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-rose-500" />}
          </button>

          <button
            onClick={() => {
              playSoundEffect('click');
              onToggleTheme();
            }}
            className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center text-slate-600 dark:text-zinc-300 active:scale-95 cursor-pointer"
            title={isDark ? 'Hell' : 'Dunkel'}
            aria-label={isDark ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln'}
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
          </button>
        </div>
      </div>
    </aside>
  );
}
