import React from 'react';
import {
  Award,
  CheckCircle2,
  Lock,
  Sparkles,
  Star,
  Trophy,
  Target,
  Flame,
  Crown
} from 'lucide-react';
import { ARTICLES_CONFIG } from '../data/itemsData';

export default function AchievementsView({ userStats, activeProfile }) {
  const { totalStars = 0, roundsPlayed = 0, bestScore = 0, bestPercentage } = userStats || {};
  const displayBestPct = typeof bestPercentage === 'number'
    ? bestPercentage
    : Math.min(100, Math.round((bestScore || 0) * 10));

  const BADGES = [
    {
      id: 'first_round',
      name: 'Erster Schritt',
      desc: 'Absolviere deine erste Quiz-Runde',
      icon: Sparkles,
      unlocked: roundsPlayed >= 1
    },
    {
      id: 'star_collector',
      name: 'Sternen-Sammler',
      desc: 'Sammle insgesamt 10 Sterne',
      icon: Star,
      unlocked: totalStars >= 10
    },
    {
      id: 'master',
      name: 'Wortschatz-Meister',
      desc: 'Sammle 25 Sterne im Training',
      icon: Trophy,
      unlocked: totalStars >= 25
    },
    {
      id: 'perfect_round',
      name: 'Perfekte Runde',
      desc: 'Erreiche 100% richtige Antworten in einer Runde',
      icon: Target,
      unlocked: displayBestPct >= 100
    },
    {
      id: 'busy_bee',
      name: 'Dranbleiber',
      desc: 'Absolviere 5 Quiz-Runden',
      icon: Flame,
      unlocked: roundsPlayed >= 5
    },
    {
      id: 'superstar',
      name: 'Superstar',
      desc: 'Sammle 50 Sterne',
      icon: Crown,
      unlocked: totalStars >= 50
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto pb-6 flex flex-col gap-4 animate-fadeIn">
      
      {/* Profile & Metrics Bento Card */}
      <div className="bg-white dark:bg-[#16181F] rounded-3xl p-5 sm:p-6 border border-black/[0.06] dark:border-white/[0.08] shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 mb-5 text-center md:text-left">
          
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-100 dark:bg-white/[0.07] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center text-3xl sm:text-4xl flex-shrink-0">
              {activeProfile ? activeProfile.avatar : '👤'}
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Erfolge · {activeProfile ? activeProfile.name : 'Spieler'}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400">
                {activeProfile ? activeProfile.role : 'Lernender'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 w-full md:w-auto">
            <div className="bg-slate-50 dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07] px-3.5 py-2.5 rounded-2xl text-center">
              <span className="text-xl sm:text-2xl font-bold text-amber-500 tabular-nums block">{totalStars}</span>
              <span className="text-[10px] uppercase font-semibold text-slate-400 dark:text-zinc-500 tracking-wider">Sterne</span>
            </div>

            <div className="bg-slate-50 dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07] px-3.5 py-2.5 rounded-2xl text-center">
              <span className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums block">{roundsPlayed}</span>
              <span className="text-[10px] uppercase font-semibold text-slate-400 dark:text-zinc-500 tracking-wider">Runden</span>
            </div>

            <div className="bg-slate-50 dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07] px-3.5 py-2.5 rounded-2xl text-center">
              <span className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums block">{displayBestPct}%</span>
              <span className="text-[10px] uppercase font-semibold text-slate-400 dark:text-zinc-500 tracking-wider">Bestwert</span>
            </div>
          </div>

        </div>

        {/* Minimal Article Legend */}
        <div className="pt-4 border-t border-black/[0.05] dark:border-white/[0.06]">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-2.5 text-center md:text-left">
            Artikel-Farbleitfaden
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {Object.entries(ARTICLES_CONFIG).map(([art, cfg]) => (
              <div
                key={art}
                className="flex items-center justify-center sm:justify-start gap-2.5 p-2.5 sm:px-3.5 rounded-2xl bg-slate-50/80 dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.07]"
              >
                <span className={`w-3 h-3 rounded-full flex-shrink-0 ${cfg.dotClass}`} />
                <div className="leading-tight">
                  <span className={`font-bold text-sm sm:text-base ${cfg.textClass}`}>{art}</span>
                  <span className="text-[10px] sm:text-xs font-medium text-slate-400 dark:text-zinc-500 block">
                    {cfg.gender}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badges Bento Grid */}
      <div>
        <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-zinc-100 mb-3 flex items-center gap-2 px-1">
          <Award className="w-4 h-4 text-indigo-500" />
          <span>Auszeichnungen</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                className={`rounded-3xl p-4 border transition-all ${
                  badge.unlocked
                    ? 'bg-white dark:bg-[#16181F] border-indigo-500/30 shadow-xs'
                    : 'bg-white/60 dark:bg-[#16181F]/50 border-black/[0.05] dark:border-white/[0.06] opacity-70'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      badge.unlocked
                        ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                        : 'bg-slate-100 dark:bg-white/[0.05] text-slate-400 dark:text-zinc-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                        {badge.name}
                      </h4>
                      {badge.unlocked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs font-medium text-slate-500 dark:text-zinc-400 mt-0.5 leading-snug">
                      {badge.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
