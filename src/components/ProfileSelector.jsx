import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PROFILES } from '../data/profilesData';
import { playSoundEffect } from '../services/audioService';

export default function ProfileSelector({ activeProfileId, onSelectProfile, onCloseModal }) {
  const handleSelect = (profileId) => {
    playSoundEffect('click');
    onSelectProfile(profileId);
    if (onCloseModal) {
      onCloseModal();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 dark:bg-black/70 backdrop-blur-xl flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-[#16181F] rounded-3xl p-5 sm:p-7 phone-landscape:p-4 max-w-3xl w-full shadow-2xl border border-black/[0.06] dark:border-white/[0.08] my-auto max-h-[94dvh] overflow-y-auto">
        
        {/* Header */}
        <div className="text-center mb-5 phone-landscape:mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold tracking-wide uppercase mb-2 phone-landscape:mb-1">
            der · die · das
          </div>
          <h1 className="text-2xl sm:text-3xl phone-landscape:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Aria &amp; Léon
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-medium mt-1 phone-landscape:mt-0.5">
            Wer lernt heute? Wähle dein Profil:
          </p>
        </div>

        {/* Profile Bento Grid: 2x2 on Portrait, 4-col on Landscape & Desktop */}
        <div className="grid grid-cols-2 phone-landscape:grid-cols-4 md:grid-cols-4 gap-2.5 sm:gap-3.5 mb-5 phone-landscape:mb-3">
          {PROFILES.map((profile) => {
            const isSelected = activeProfileId === profile.id;

            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => handleSelect(profile.id)}
                className={`relative text-center rounded-2xl p-3.5 sm:p-4 phone-landscape:p-2.5 cursor-pointer transition-all border-[1.5px] flex flex-col items-center justify-between active:scale-[0.97] ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-500/10 shadow-sm'
                    : 'border-black/[0.06] dark:border-white/[0.08] bg-slate-50/70 dark:bg-white/[0.03] hover:bg-slate-100/80 dark:hover:bg-white/[0.06]'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-indigo-600 dark:bg-indigo-500 text-white flex items-center justify-center shadow-xs">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}

                <div className="w-14 h-14 sm:w-16 sm:h-16 phone-landscape:w-12 phone-landscape:h-12 rounded-2xl bg-white dark:bg-zinc-800 border border-black/[0.06] dark:border-white/[0.08] shadow-xs flex items-center justify-center text-3xl sm:text-4xl phone-landscape:text-2xl mb-2.5 phone-landscape:mb-1.5">
                  {profile.avatar}
                </div>

                <div className="w-full">
                  <h3 className="text-base sm:text-lg phone-landscape:text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                    {profile.name}
                  </h3>
                  <span className="inline-block text-[11px] phone-landscape:text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {profile.role}
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium mt-1.5 line-clamp-2 phone-landscape:hidden">
                    {profile.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        {activeProfileId && (
          <div className="text-center">
            <button
              onClick={() => {
                playSoundEffect('click');
                if (onCloseModal) onCloseModal();
              }}
              className="w-full sm:w-auto px-7 py-3 phone-landscape:py-2.5 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white rounded-2xl font-semibold text-sm sm:text-base shadow-sm transition-all cursor-pointer active:scale-[0.98] inline-flex items-center justify-center gap-2"
            >
              <span>Weiter zum Quiz-Setup</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
