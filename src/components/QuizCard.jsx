import React, { useState } from 'react';
import { Volume2, HelpCircle, CheckCircle2, XCircle, ArrowRight, Sparkles } from 'lucide-react';
import ItemIllustration from './ItemIllustration';
import { ARTICLES_CONFIG } from '../data/itemsData';
import { speakGermanWord, speakWordOnly, playSoundEffect } from '../services/audioService';
import { fisherYatesShuffle } from '../utils/quizRandomizer';

function buildWordOptions(currentItem, allItems) {
  if (!currentItem) return [];
  const sameCategoryWords = allItems
    .filter(item => item.word !== currentItem.word && item.category === currentItem.category)
    .map(item => item.word);
  const otherWords = allItems
    .filter(item => item.word !== currentItem.word && item.category !== currentItem.category)
    .map(item => item.word);

  const uniqueSame = fisherYatesShuffle([...new Set(sameCategoryWords)]);
  const uniqueOther = fisherYatesShuffle([...new Set(otherWords)]);
  const distractors = [...uniqueSame, ...uniqueOther].slice(0, 3);

  return fisherYatesShuffle([...distractors, currentItem.word]);
}

export default function QuizCard({ 
  currentItem, 
  questionNumber = 1, 
  totalQuestions = 10, 
  currentScore = 0, 
  onNextQuestion, 
  allItems = []
}) {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [wordOptions] = useState(() => buildWordOptions(currentItem, allItems));

  if (!currentItem) {
    return null;
  }

  const handleArticleSelect = (artKey) => {
    if (isSubmitted) return;
    playSoundEffect('click');
    setSelectedArticle(artKey);
  };

  const handleWordSelect = (word) => {
    if (isSubmitted) return;
    playSoundEffect('click');
    setSelectedWord(word);
  };

  const handleCheckAnswer = () => {
    if (!selectedArticle || !selectedWord || isSubmitted) return;

    const articleCorrect = selectedArticle.toLowerCase() === currentItem.article.toLowerCase();
    const wordCorrect = selectedWord.toLowerCase() === currentItem.word.toLowerCase();
    const overallCorrect = articleCorrect && wordCorrect;

    setIsSubmitted(true);
    setIsCorrect(overallCorrect);

    if (overallCorrect) {
      playSoundEffect('correct');
    } else {
      playSoundEffect('wrong');
    }

    // After submitting, always pronounce the full article + word
    speakGermanWord(currentItem.article, currentItem.word);
  };

  const handleContinue = () => {
    playSoundEffect('click');
    onNextQuestion({
      item: currentItem,
      selectedArticle,
      selectedWord,
      isCorrect,
      correctArticle: currentItem.article,
      correctWord: currentItem.word
    });
  };

  // Before submitting: pronounce word ONLY (without article) as an audio hint for younger kids.
  // After submitting: pronounce full article + word.
  const handleIllustrationVoice = () => {
    if (isSubmitted) {
      speakGermanWord(currentItem.article, currentItem.word);
    } else {
      speakWordOnly(currentItem.word);
    }
  };

  const handleFullVoice = () => {
    speakGermanWord(currentItem.article, currentItem.word);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden border-2 sm:border-4 border-amber-200 flex flex-col h-full sm:h-auto max-h-full">
      
      {/* Top Bar: Round Progress & Score */}
      <div className="bg-amber-50 px-3 py-1.5 sm:px-6 sm:py-3.5 flex items-center justify-between border-b sm:border-b-2 border-amber-100 flex-shrink-0">
        <span className="text-amber-800 font-extrabold text-xs sm:text-base whitespace-nowrap">
          Frage {questionNumber}/{totalQuestions}
        </span>

        {/* Progress Bar */}
        <div className="flex-1 mx-3 sm:mx-4 max-w-xs bg-amber-200 h-2.5 sm:h-3.5 rounded-full overflow-hidden p-0.5 shadow-inner">
          <div 
            className="bg-gradient-to-r from-amber-400 to-orange-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>

        {/* Score Pill */}
        <div className="flex items-center gap-1 bg-white px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-sm border border-amber-200 text-amber-600 font-black text-xs sm:text-sm whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
          <span>{currentScore} Pkt.</span>
        </div>
      </div>

      {/* Card Body: Sized to fit 100% on mobile viewports without vertical scrolling */}
      <div className="p-2.5 sm:p-6 flex flex-col items-center justify-between gap-2 sm:gap-5 flex-1 min-h-0">
        
        {/* Studio Image Display Box */}
        <div className="relative w-full max-w-md flex-1 min-h-[120px] max-h-[220px] sm:max-h-[240px] bg-gradient-to-b from-slate-50 to-sky-50/70 rounded-2xl sm:rounded-3xl p-2 sm:p-4 border border-sky-100 flex items-center justify-center shadow-inner group overflow-hidden">
          
          <ItemIllustration 
            svgType={currentItem.svgType}
            imagePath={currentItem.imagePath}
            alt={currentItem.english}
            className="h-full aspect-square max-w-[180px] sm:max-w-[200px] shadow-sm p-1"
          />

          {/* Audio Hint Button (Word only before submit; full article + word after submit) */}
          <button
            onClick={handleIllustrationVoice}
            title={isSubmitted ? "Artikel & Wort anhören" : "Wort anhören (ohne Artikel)"}
            aria-label={isSubmitted ? "Artikel und Wort anhören" : "Wort anhören"}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/95 hover:bg-white text-orange-500 hover:text-orange-600 p-2 sm:p-2.5 rounded-full shadow-md transition-all border border-orange-100 flex items-center justify-center cursor-pointer active:scale-95"
          >
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* English Hint Pill (Overlaid inside box so toggling never shifts layout height) */}
          <button
            onClick={() => setShowHint(!showHint)}
            className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 max-w-[80%] text-[11px] sm:text-xs font-bold text-sky-700 bg-white/90 hover:bg-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-sm border border-sky-100 flex items-center gap-1 transition-colors cursor-pointer truncate"
          >
            <HelpCircle className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">
              {showHint ? `🇬🇧 ${currentItem.english}` : "Tipp"}
            </span>
          </button>

          {/* Category Badge */}
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 text-[10px] font-extrabold text-slate-500 bg-white/85 px-2 py-0.5 rounded-full border border-slate-200/80">
            {currentItem.category}
          </span>
        </div>

        {/* Step 1: Article Selector (der / die / das) */}
        <div className="w-full max-w-md flex-shrink-0">
          <label className="block text-center text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1 sm:mb-2">
            1. Welcher Artikel gehört dazu?
          </label>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {Object.keys(ARTICLES_CONFIG).map((artKey) => {
              const cfg = ARTICLES_CONFIG[artKey];
              const isSelected = selectedArticle === artKey;
              const isCorrectArt = currentItem.article === artKey;

              let buttonStyle = `border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50`;
              if (isSelected) {
                buttonStyle = `border-2 sm:border-[3px] border-slate-800 bg-amber-100 font-black shadow-md`;
              }

              if (isSubmitted) {
                if (isCorrectArt) {
                  buttonStyle = `border-2 sm:border-[3px] border-green-500 bg-green-100 text-green-800 font-black shadow-md`;
                } else if (isSelected && !isCorrectArt) {
                  buttonStyle = `border-2 sm:border-[3px] border-red-400 bg-red-100 text-red-700 opacity-85`;
                } else {
                  buttonStyle = `opacity-40 border-slate-200 bg-slate-100`;
                }
              }

              return (
                <button
                  key={artKey}
                  disabled={isSubmitted}
                  onClick={() => handleArticleSelect(artKey)}
                  className={`min-h-[42px] sm:min-h-[50px] py-1.5 sm:py-2.5 px-2 rounded-xl sm:rounded-2xl font-black text-base sm:text-xl transition-all duration-150 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${buttonStyle}`}
                  style={{
                    color: isSelected || isSubmitted ? undefined : cfg.color
                  }}
                >
                  <span className="text-xs sm:text-base">{cfg.symbol}</span>
                  <span className="uppercase">{artKey}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Word Selector Options */}
        <div className="w-full max-w-md flex-shrink-0">
          <label className="block text-center text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1 sm:mb-2">
            2. Wie heißt der Gegenstand?
          </label>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {wordOptions.map((word) => {
              const isSelected = selectedWord === word;
              const isCorrectWord = word === currentItem.word;

              let btnClass = "border-2 border-slate-200 bg-white text-slate-800 hover:border-amber-400 hover:bg-amber-50";

              if (isSelected) {
                btnClass = "border-2 sm:border-[3px] border-amber-500 bg-amber-100 text-amber-950 font-black shadow-md";
              }

              if (isSubmitted) {
                if (isCorrectWord) {
                  btnClass = "border-2 sm:border-[3px] border-green-500 bg-green-100 text-green-900 font-black shadow-md";
                } else if (isSelected && !isCorrectWord) {
                  btnClass = "border-2 sm:border-[3px] border-red-400 bg-red-100 text-red-800 opacity-85";
                } else {
                  btnClass = "opacity-40 border-slate-200 bg-slate-100 text-slate-400";
                }
              }

              return (
                <button
                  key={word}
                  disabled={isSubmitted}
                  onClick={() => handleWordSelect(word)}
                  className={`min-h-[44px] sm:min-h-[52px] py-2 px-2.5 sm:px-4 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold transition-all duration-150 shadow-sm cursor-pointer active:scale-95 leading-tight break-words ${btnClass}`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Footer: Submit OR Compact Feedback + Next */}
        <div className="w-full max-w-md flex-shrink-0">
          {!isSubmitted ? (
            <button
              disabled={!selectedArticle || !selectedWord}
              onClick={handleCheckAnswer}
              className={`w-full min-h-[48px] sm:min-h-[56px] py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-black text-base sm:text-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                selectedArticle && selectedWord
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white active:scale-98 cursor-pointer"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
            >
              Antwort prüfen 🎯
            </button>
          ) : (
            <div className="flex flex-col gap-2 animate-fadeIn">
              {/* Compact Feedback Banner */}
              <div className={`w-full px-3 py-2 sm:p-3.5 rounded-xl sm:rounded-2xl flex items-center justify-between gap-2 border-2 ${
                isCorrect ? "bg-green-50 border-green-300 text-green-900" : "bg-red-50 border-red-300 text-red-900"
              }`}>
                <div className="flex items-center gap-2 min-w-0">
                  {isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 sm:w-7 sm:h-7 text-red-500 flex-shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="font-extrabold text-xs sm:text-base leading-tight">
                      {isCorrect ? "Richtig! Super gemacht!" : "Fast richtig!"}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold flex items-center gap-1.5 flex-wrap">
                      <span className="underline font-black">{currentItem.article} {currentItem.word}</span>
                      <span className="text-slate-600 font-bold bg-white/90 px-1.5 py-0.5 rounded-md border border-slate-200 text-[10px] sm:text-xs">
                        🇬🇧 {currentItem.english}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleFullVoice}
                  className="bg-white p-2 rounded-full shadow-sm hover:bg-slate-100 transition-colors text-amber-600 flex-shrink-0 cursor-pointer active:scale-95"
                  title="Artikel & Wort anhören"
                  aria-label="Artikel und Wort anhören"
                >
                  <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                className="w-full min-h-[46px] sm:min-h-[54px] py-2.5 sm:py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl sm:rounded-2xl font-black text-base sm:text-xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{questionNumber >= totalQuestions ? "Ergebnis ansehen" : "Weiter"}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
