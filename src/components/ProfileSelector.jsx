import React from 'react';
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
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 max-w-4xl w-full shadow-2xl border-2 sm:border-4 border-amber-300 animate-fadeIn my-auto max-h-[94dvh] overflow-y-auto">
        
        {/* Header Title */}
        <div className="text-center mb-4 sm:mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold text-[11px] uppercase tracking-wider mb-1.5">
            Willkommen! 🇩🇪 ✨
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Aria &amp; Léon
          </h1>
          <p className="text-sm sm:text-lg font-extrabold text-amber-600 mt-0.5">
            German Words &amp; Articles
          </p>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">
            Wer spielt heute? Wähle dein Profil aus:
          </p>
        </div>

        {/* Profile Cards Grid: 2x2 on mobile so all 4 profiles fit cleanly */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-5 sm:mb-7">
          {PROFILES.map((profile) => {
            const isSelected = activeProfileId === profile.id;

            return (
              <div
                key={profile.id}
                onClick={() => handleSelect(profile.id)}
                className={`relative rounded-2xl sm:rounded-3xl p-3 sm:p-5 cursor-pointer transition-all duration-200 border-2 sm:border-4 flex flex-col justify-between active:scale-95 ${
                  isSelected
                    ? 'border-amber-400 bg-amber-50 ring-2 sm:ring-4 ring-amber-300/50 shadow-lg'
                    : 'border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md'
                }`}
              >
                {isSelected && (
                  <div className="absolute -top-2.5 -right-1.5 bg-amber-400 text-slate-900 px-2 py-0.5 rounded-full font-black text-[10px] sm:text-xs shadow-md">
                    Aktiv ⭐
                  </div>
                )}

                <div className="text-center">
                  <div className={`w-14 h-14 sm:w-20 sm:h-20 mx-auto rounded-2xl sm:rounded-3xl bg-gradient-to-br ${profile.color} flex items-center justify-center text-3xl sm:text-4xl shadow-md mb-2 sm:mb-3`}>
                    {profile.avatar}
                  </div>
                  
                  <h3 className="text-lg sm:text-2xl font-black text-slate-800 tracking-tight">
                    {profile.name}
                  </h3>
                  
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold mt-1 mb-2 ${profile.badgeBg}`}>
                    {profile.role}
                  </span>

                  <p className="text-[11px] sm:text-xs font-semibold text-slate-600 line-clamp-2">
                    {profile.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Start Button */}
        {activeProfileId && (
          <div className="text-center">
            <button
              onClick={() => {
                playSoundEffect('click');
                if (onCloseModal) onCloseModal();
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white rounded-2xl font-black text-base sm:text-lg shadow-xl hover:from-amber-600 hover:to-orange-600 transition-all cursor-pointer active:scale-95"
            >
              Los geht&apos;s! 🚀
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
