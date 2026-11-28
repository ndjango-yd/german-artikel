import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Star,
  RotateCcw,
  Volume2,
  CheckCircle2,
  XCircle,
  SlidersHorizontal,
  Sparkles
} from 'lucide-react';
import ItemIllustration from './ItemIllustration';
import { speakGermanWord, playSoundEffect } from '../services/audioService';
import { calculateRoundRewards } from '../utils/quizRandomizer';

export default function RoundSummary({ roundHistory, score, totalQuestions = 10, onPlayAgain, onOpenCategorySelector }) {
  const { percentage, baseStars, multiplier, starsEarned } = calculateRoundRewards(score, totalQuestions);

  let title = 'Guter Versuch — Übung macht den Meister!';
  if (percentage >= 90) {
    title = 'Hervorragend — ein echter Wort-Profi!';
  } else if (percentage >= 60) {
    title = 'Super gemacht — weiter so!';
  }

  useEffect(() => {
    playSoundEffect('fanfare');
    if (percentage >= 70) {
      confetti({
        particleCount: 100,
        spread: 65,
        origin: { y: 0.6 }
      });
    }
  }, [percentage]);

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4 pb-6 animate-fadeIn">
      
      {/* Hero Summary Bento Card */}
      <div className="bg-white dark:bg-[#16181F] rounded-3xl border border-black/[0.06] dark:border-white/[0.08] shadow-xs p-5 sm:p-7 text-center flex flex-col items-center">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
          <Trophy className="w-7 h-7 sm:w-8 sm:h-8" />
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          Runde beendet
        </h2>
        <p className="text-sm font-medium text-slate-500 dark:text-zinc-400 mt-0.5 mb-4">
          {title}
        </p>

        {/* Stars Row */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {[1, 2, 3].map((num) => (
            <Star
              key={num}
              className={`w-9 h-9 sm:w-10 sm:h-10 transition-all duration-300 ${
                num <= baseStars
                  ? 'text-amber-400 fill-amber-400 drop-shadow-xs'
                  : 'text-slate-200 dark:text-zinc-700 fill-slate-100 dark:fill-zinc-800'
              }`}
            />
          ))}
        </div>

        {/* Metrics Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
          <div className="px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-sm sm:text-base tabular-nums">
            {score} / {totalQuestions} Richtig ({percentage}%)
          </div>

          {starsEarned > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-500/25 text-amber-700 dark:text-amber-300 font-bold text-xs sm:text-sm tabular-nums">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>
                +{starsEarned} {starsEarned === 1 ? 'Stern' : 'Sterne'}
                {multiplier > 1 ? ` (${multiplier}× Bonus)` : ''}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-lg flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={onPlayAgain}
            className="flex-1 h-12 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white rounded-2xl font-semibold text-sm sm:text-base shadow-xs active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Neue Runde ({totalQuestions} Fragen)</span>
          </button>

          <button
            onClick={onOpenCategorySelector}
            className="h-12 px-5 bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200/80 dark:hover:bg-white/[0.1] text-slate-700 dark:text-zinc-200 border border-black/[0.06] dark:border-white/[0.08] rounded-2xl font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
            <span>Kategorien &amp; Länge</span>
          </button>
        </div>
      </div>

      {/* Review Breakdown Bento Card */}
      <div className="bg-white dark:bg-[#16181F] rounded-3xl border border-black/[0.06] dark:border-white/[0.08] shadow-xs p-4 sm:p-6">
        <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-zinc-100 mb-3 tabular-nums">
          Runden-Übersicht ({totalQuestions} Wörter)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {roundHistory.map((entry, idx) => {
            const { item, selectedArticle, selectedWord, isCorrect, correctArticle, correctWord } = entry;

            return (
              <div
                key={idx}
                className={`p-2.5 sm:p-3 rounded-2xl border flex items-center justify-between gap-2.5 ${
                  isCorrect
                    ? 'bg-emerald-50/60 dark:bg-emerald-500/10 border-emerald-500/20 text-slate-900 dark:text-zinc-100'
                    : 'bg-rose-50/60 dark:bg-rose-500/10 border-rose-500/20 text-slate-900 dark:text-zinc-100'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-11 h-11 bg-white rounded-xl p-1 border border-black/[0.05] flex items-center justify-center flex-shrink-0">
                    <ItemIllustration svgType={item.svgType} imagePath={item.imagePath} alt={item.english} size={36} />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <div className="font-bold text-sm flex items-center gap-1 flex-wrap">
                      <span className="text-indigo-600 dark:text-indigo-400">{correctArticle}</span>
                      <span>{correctWord}</span>
                      <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                        · {item.english}
                      </span>
                    </div>

                    {!isCorrect && (
                      <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                        Deine Wahl: <span className="line-through">{selectedArticle || '?'} {selectedWord || '?'}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  )}

                  <button
                    onClick={() => speakGermanWord(correctArticle, correctWord)}
                    className="w-8 h-8 rounded-full bg-white dark:bg-white/[0.08] hover:bg-slate-100 dark:hover:bg-white/[0.15] border border-black/[0.05] dark:border-white/[0.08] text-slate-600 dark:text-zinc-200 flex items-center justify-center flex-shrink-0 cursor-pointer"
                    title="Anhören"
                    aria-label={`${correctArticle} ${correctWord} anhören`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
