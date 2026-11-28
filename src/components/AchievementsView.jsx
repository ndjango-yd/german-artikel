import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { ARTICLES_CONFIG } from '../data/itemsData';

export default function AchievementsView({ userStats, activeProfile }) {
  const { totalStars = 0, roundsPlayed = 0, bestScore = 0, bestPercentage } = userStats || {};
  const displayBestPct = typeof bestPercentage === 'number'
    ? bestPercentage
    : Math.min(100, Math.round((bestScore || 0) * 10));

  const BADGES = [
    {
      id: 'first_round',
      name: 'Erster Schritt!',
      desc: 'Absolviere deine erste Quiz-Runde',
      icon: '🌱',
      unlocked: roundsPlayed >= 1
    },
    {
      id: 'star_collector',
      name: 'Sternen-Sammler',
      desc: 'Sammle insgesamt 10 Sterne',
      icon: '⭐',
      unlocked: totalStars >= 10
    },
    {
      id: 'master',
      name: 'Klassenzimmer Meister',
      desc: 'Sammle 25 Sterne im Wortschatz-Training',
      icon: '🏆',
      unlocked: totalStars >= 25
    },
    {
      id: 'perfect_round',
      name: 'Perfekte Runde!',
      desc: 'Erreiche 100% richtige Antworten in einer Runde',
      icon: '🎯',
      unlocked: displayBestPct >= 100
    },
    {
      id: 'busy_bee',
      name: 'Fleißige Biene',
      desc: 'Absolviere 5 Quiz-Runden',
      icon: '🐝',
      unlocked: roundsPlayed >= 5
    },
    {
      id: 'superstar',
      name: 'Superstar!',
      desc: 'Sammle 50 Sterne',
      icon: '🌟',
      unlocked: totalStars >= 50
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto pb-4">
      
      {/* Profile Header & Stats Summary */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-xl border-2 sm:border-4 border-amber-300 mb-5 sm:mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 mb-5 sm:mb-7 text-center md:text-left">
          
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${activeProfile ? activeProfile.color : 'from-amber-400 to-orange-500'} flex items-center justify-center text-3xl sm:text-5xl shadow-lg border-4 border-white flex-shrink-0`}>
              {activeProfile ? activeProfile.avatar : '👤'}
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Erfolge von {activeProfile ? activeProfile.name : 'Spieler'} 🏆
              </h2>
              <p className="text-xs sm:text-sm font-bold text-slate-500">
                {activeProfile ? activeProfile.role : 'Lernender'} • {activeProfile ? activeProfile.description : ''}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full md:w-auto">
            <div className="bg-amber-50 border-2 border-amber-200 px-3 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-center shadow-sm">
              <span className="text-xl sm:text-2xl font-black text-amber-600 block">{totalStars}</span>
              <span className="text-[10px] uppercase font-black text-amber-800 tracking-wider">Sterne</span>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 px-3 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-center shadow-sm">
              <span className="text-xl sm:text-2xl font-black text-blue-600 block">{roundsPlayed}</span>
              <span className="text-[10px] uppercase font-black text-blue-800 tracking-wider">Runden</span>
            </div>

            <div className="bg-emerald-50 border-2 border-emerald-200 px-3 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-center shadow-sm">
              <span className="text-xl sm:text-2xl font-black text-emerald-600 block">{displayBestPct}%</span>
              <span className="text-[10px] uppercase font-black text-emerald-800 tracking-wider">Bestwert</span>
            </div>
          </div>

        </div>

        {/* Article Color Guide Reminder */}
        <div className="bg-slate-50 rounded-2xl p-3 sm:p-4 border border-slate-200">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2.5 text-center md:text-left">
            Artikel Farbleitfaden:
          </h4>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {Object.entries(ARTICLES_CONFIG).map(([art, cfg]) => (
              <div 
                key={art} 
                className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-white border shadow-sm text-center sm:text-left"
                style={{ borderColor: cfg.borderColor }}
              >
                <span className="text-xl sm:text-2xl">{cfg.symbol}</span>
                <div>
                  <span className="font-black text-sm sm:text-base uppercase" style={{ color: cfg.color }}>
                    {art}
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-400 block">
                    {cfg.gender}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Badges Grid */}
      <h3 className="text-xl font-black text-slate-800 mb-4 flex items-center gap-2">
        <Award className="w-6 h-6 text-amber-500" /> Auszeichnungen & Abzeichen
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {BADGES.map((badge) => (
          <div
            key={badge.id}
            className={`relative rounded-3xl p-5 border-4 transition-all ${
              badge.unlocked
                ? 'bg-white border-amber-300 shadow-md'
                : 'bg-slate-50 border-slate-200 opacity-60'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner ${
                badge.unlocked ? 'bg-amber-100 border border-amber-300' : 'bg-slate-200'
              }`}>
                {badge.icon}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-base text-slate-900">
                    {badge.name}
                  </h4>
                  {badge.unlocked && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                  )}
                </div>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  {badge.desc}
                </p>
                
                <span className={`inline-block mt-3 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                  badge.unlocked 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-slate-200 text-slate-600'
                }`}>
                  {badge.unlocked ? 'Freigeschaltet 🎉' : 'Noch gesperrt 🔒'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
