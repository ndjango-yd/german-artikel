import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Star, RotateCcw, Volume2, CheckCircle, XCircle, SlidersHorizontal, Sparkles } from 'lucide-react';
import ItemIllustration from './ItemIllustration';
import { speakGermanWord, playSoundEffect } from '../services/audioService';
import { calculateRoundRewards } from '../utils/quizRandomizer';

export default function RoundSummary({ roundHistory, score, totalQuestions = 10, onPlayAgain, onOpenCategorySelector }) {
  const { percentage, baseStars, multiplier, starsEarned } = calculateRoundRewards(score, totalQuestions);
  
  let title = "Guter Versuch! Übung macht den Meister!";
  if (percentage >= 90) {
    title = "Perfekt! Du bist ein Wort-Profi! 🏆";
  } else if (percentage >= 60) {
    title = "Super gemacht! Weiter so! 🌟";
  }

  useEffect(() => {
    playSoundEffect('fanfare');
    if (percentage >= 70) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [percentage]);

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border-2 sm:border-4 border-amber-300 p-4 sm:p-8 animate-fadeIn mb-4">
      
      {/* Trophy & Stars Header */}
      <div className="text-center flex flex-col items-center mb-5 sm:mb-8">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-amber-400 text-white flex items-center justify-center shadow-lg mb-3">
          <Trophy className="w-9 h-9 sm:w-12 sm:h-12 fill-white" />
        </div>

        <h2 className="text-xl sm:text-3xl font-black text-slate-800 mb-1">
          Runde beendet!
        </h2>

        <p className="text-sm sm:text-lg font-bold text-amber-600 mb-3">
          {title}
        </p>

        {/* Stars Render */}
        <div className="flex items-center justify-center gap-2.5 my-1">
          {[1, 2, 3].map((num) => (
            <Star
              key={num}
              className={`w-10 h-10 sm:w-12 sm:h-12 transition-all transform duration-300 ${
                num <= baseStars
                  ? "text-yellow-400 fill-yellow-400 scale-110 drop-shadow-md"
                  : "text-slate-200 fill-slate-100"
              }`}
            />
          ))}
        </div>

        {/* Score & Bonus Stars Badges */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-base sm:text-xl px-5 py-2 rounded-full shadow-md">
            {score} / {totalQuestions} Richtig ({percentage}%)
          </div>

          {starsEarned > 0 && (
            <div className="flex items-center gap-1.5 bg-amber-100 text-amber-900 border-2 border-amber-300 font-black text-sm sm:text-base px-4 py-2 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-600 fill-amber-400" />
              <span>
                +{starsEarned} {starsEarned === 1 ? 'Stern' : 'Sterne'}
                {multiplier > 1 ? ` (${multiplier}× Bonus)` : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Review Breakdown List */}
      <div className="mb-5 sm:mb-8">
        <h3 className="text-base sm:text-lg font-black text-slate-700 mb-3 flex items-center gap-2">
          <span>📋</span> Runden-Übersicht ({totalQuestions} Wörter):
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
          {roundHistory.map((entry, idx) => {
            const { item, selectedArticle, selectedWord, isCorrect, correctArticle, correctWord } = entry;

            return (
              <div
                key={idx}
                className={`p-3 rounded-2xl border-2 flex items-center justify-between gap-2 transition-all ${
                  isCorrect
                    ? "bg-green-50/80 border-green-200 text-green-950"
                    : "bg-red-50/80 border-red-200 text-red-950"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-11 h-11 bg-white rounded-xl p-1 shadow-sm flex items-center justify-center border border-slate-100 flex-shrink-0">
                    <ItemIllustration svgType={item.svgType} imagePath={item.imagePath} alt={item.english} size={36} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold text-sm sm:text-base flex items-center gap-1 flex-wrap leading-tight">
                      <span className="text-amber-700">{correctArticle}</span>
                      <span>{correctWord}</span>
                      <span className="text-xs font-normal text-slate-500">({item.english})</span>
                    </div>

                    {!isCorrect && (
                      <div className="text-xs font-bold text-red-600 flex items-center gap-1 mt-0.5">
                        <span>Deine Wahl:</span>
                        <span className="line-through">{selectedArticle || '?'} {selectedWord || '?'}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  )}

                  <button
                    onClick={() => speakGermanWord(correctArticle, correctWord)}
                    className="p-2 rounded-full bg-white hover:bg-slate-100 shadow-sm text-orange-500 flex-shrink-0 cursor-pointer"
                    title="Anhören"
                    aria-label={`${correctArticle} ${correctWord} anhören`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Restart & Quiz Setup Buttons */}
      <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
        <button
          onClick={onPlayAgain}
          className="flex-1 py-3.5 sm:py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:from-amber-600 hover:to-pink-600 text-white rounded-2xl font-black text-base sm:text-xl shadow-xl active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
          Neue Runde ({totalQuestions} Fragen)
        </button>

        <button
          onClick={onOpenCategorySelector}
          className="py-3.5 sm:py-4 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-300 rounded-2xl font-black text-sm sm:text-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <SlidersHorizontal className="w-5 h-5 text-amber-600" />
          Kategorien &amp; Länge
        </button>
      </div>

    </div>
  );
}
