import React, { useState } from 'react';
import {
  Volume2,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Flame,
  Check
} from 'lucide-react';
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
  currentStreak = 0,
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

  // Pre-submit: word only (no article) as an audio hint for younger learners; post-submit: full article + word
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

  const progressPct = Math.round((questionNumber / Math.max(1, totalQuestions)) * 100);
  const canSubmit = Boolean(selectedArticle && selectedWord);

  return (
    <div className="w-full max-w-xl phone-landscape:max-w-4xl lg:max-w-4xl mx-auto h-full lg:h-auto flex flex-col phone-landscape:grid phone-landscape:grid-cols-[minmax(0,44%)_minmax(0,56%)] lg:grid lg:grid-cols-[minmax(0,46%)_minmax(0,54%)] gap-2.5 sm:gap-4 phone-landscape:gap-3 lg:gap-5 animate-fadeIn">
      
      {/* LEFT / TOP BENTO COLUMN: Progress Strip + Pure-White Studio Photo Showcase */}
      <div className="flex flex-col gap-2 phone-landscape:gap-2 lg:gap-3 flex-1 min-h-0">
        
        {/* Progress & Metrics Bento Strip */}
        <div className="bg-white dark:bg-[#16181F] rounded-2xl px-3.5 py-2 phone-landscape:py-1.5 border border-black/[0.06] dark:border-white/[0.08] shadow-2xs flex items-center justify-between gap-3 flex-shrink-0">
          <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 tabular-nums whitespace-nowrap">
            Frage <strong className="text-slate-900 dark:text-zinc-100 font-bold">{questionNumber}</strong>/{totalQuestions}
          </span>

          <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {currentStreak >= 2 && (
              <span
                className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 text-[11px] font-bold tabular-nums animate-pop"
                title="Serie"
              >
                <Flame className="w-3 h-3 fill-orange-500 text-orange-500" />
                {currentStreak}
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.07] text-slate-700 dark:text-zinc-200 text-[11px] font-bold tabular-nums">
              <Check className="w-3 h-3 text-emerald-500 stroke-[2.5]" />
              {currentScore}
            </span>
          </div>
        </div>

        {/* Pure-White Elevated Studio Photo Bento Tile */}
        <div className="relative flex-1 min-h-[150px] phone-landscape:min-h-0 lg:min-h-[340px] bg-white rounded-3xl border border-black/[0.06] dark:border-white/[0.12] shadow-sm p-3 phone-landscape:p-2.5 lg:p-6 flex items-center justify-center overflow-hidden group">
          
          <ItemIllustration
            svgType={currentItem.svgType}
            imagePath={currentItem.imagePath}
            alt={currentItem.english}
            className="h-full max-h-[210px] phone-landscape:max-h-[240px] lg:max-h-[290px] aspect-square transition-transform duration-300 group-hover:scale-[1.03]"
          />

          {/* Top-Left Category Pill */}
          <span className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 text-[10px] sm:text-[11px] font-semibold text-slate-500 bg-slate-100/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-black/[0.04]">
            {currentItem.category}
          </span>

          {/* Top-Right Audio Hint Button */}
          <button
            onClick={handleIllustrationVoice}
            title={isSubmitted ? 'Artikel & Wort anhören' : 'Wort anhören (ohne Artikel)'}
            aria-label={isSubmitted ? 'Artikel und Wort anhören' : 'Wort anhören'}
            className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100/90 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-black/[0.05] shadow-2xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Bottom-Left English Hint Pill (Overlaid so toggling never shifts layout height) */}
          <button
            onClick={() => {
              playSoundEffect('click');
              setShowHint(!showHint);
            }}
            className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 max-w-[82%] text-[11px] sm:text-xs font-semibold text-slate-600 hover:text-indigo-600 bg-slate-100/90 hover:bg-slate-200/80 backdrop-blur-md px-3 py-1 rounded-full border border-black/[0.04] flex items-center gap-1.5 transition-colors cursor-pointer truncate"
          >
            <HelpCircle className="w-3.5 h-3.5 flex-shrink-0 text-indigo-500" />
            <span className="truncate">
              {showHint ? currentItem.english : 'Englisch'}
            </span>
          </button>
        </div>
      </div>

      {/* RIGHT / BOTTOM BENTO COLUMN: Article Selector + Word Choices + Seamless Action Morph */}
      <div className="bg-white dark:bg-[#16181F] rounded-3xl border border-black/[0.06] dark:border-white/[0.08] shadow-sm p-3 sm:p-5 phone-landscape:p-3 lg:p-6 flex flex-col justify-between gap-2.5 phone-landscape:gap-2 lg:gap-5 flex-shrink-0 phone-landscape:h-full">
        
        {/* Step 1: Article Selector (der / die / das) */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5 phone-landscape:mb-1 flex items-center justify-between">
            <span>1. Artikel wählen</span>
            <span className="text-[10px] font-medium normal-case tracking-normal text-slate-400 dark:text-zinc-500">
              der · die · das
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {Object.keys(ARTICLES_CONFIG).map((artKey) => {
              const cfg = ARTICLES_CONFIG[artKey];
              const isSelected = selectedArticle === artKey;
              const isCorrectArt = currentItem.article === artKey;

              let btnStyle =
                'bg-slate-50/90 dark:bg-white/[0.04] border-black/[0.06] dark:border-white/[0.08] text-slate-800 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-white/[0.08]';

              if (isSelected) {
                btnStyle =
                  'bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-slate-950 shadow-sm';
              }

              if (isSubmitted) {
                if (isCorrectArt) {
                  btnStyle =
                    'bg-emerald-500/15 dark:bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300';
                } else if (isSelected && !isCorrectArt) {
                  btnStyle =
                    'bg-rose-500/15 dark:bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300';
                } else {
                  btnStyle =
                    'bg-slate-50/50 dark:bg-white/[0.02] border-black/[0.04] dark:border-white/[0.04] text-slate-400 dark:text-zinc-600 opacity-50';
                }
              }

              return (
                <button
                  key={artKey}
                  disabled={isSubmitted}
                  onClick={() => handleArticleSelect(artKey)}
                  className={`h-11 phone-landscape:h-10 lg:h-12 px-3 rounded-2xl border-[1.5px] font-bold text-sm sm:text-base tracking-tight transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.97] ${btnStyle}`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${cfg.dotClass} ${
                      isSelected && !isSubmitted ? 'ring-2 ring-white/40 dark:ring-black/20' : ''
                    }`}
                  />
                  <span>{artKey}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Word Choice Grid */}
        <div className="phone-landscape:flex-1 phone-landscape:flex phone-landscape:flex-col phone-landscape:justify-center">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5 phone-landscape:mb-1">
            2. Wort wählen
          </div>
          <div className="grid grid-cols-2 gap-2">
            {wordOptions.map((word) => {
              const isSelected = selectedWord === word;
              const isCorrectWord = word === currentItem.word;

              let btnStyle =
                'bg-slate-50/90 dark:bg-white/[0.04] border-black/[0.06] dark:border-white/[0.08] text-slate-800 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-white/[0.08]';

              if (isSelected) {
                btnStyle =
                  'bg-indigo-600 dark:bg-indigo-500 border-indigo-600 dark:border-indigo-500 text-white shadow-sm';
              }

              if (isSubmitted) {
                if (isCorrectWord) {
                  btnStyle =
                    'bg-emerald-500/15 dark:bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold';
                } else if (isSelected && !isCorrectWord) {
                  btnStyle =
                    'bg-rose-500/15 dark:bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300';
                } else {
                  btnStyle =
                    'bg-slate-50/50 dark:bg-white/[0.02] border-black/[0.04] dark:border-white/[0.04] text-slate-400 dark:text-zinc-600 opacity-50';
                }
              }

              return (
                <button
                  key={word}
                  disabled={isSubmitted}
                  onClick={() => handleWordSelect(word)}
                  className={`min-h-[46px] phone-landscape:min-h-[42px] lg:min-h-[54px] px-3 py-2 rounded-2xl border-[1.5px] text-sm sm:text-[15px] font-semibold tracking-tight transition-all cursor-pointer active:scale-[0.97] leading-tight break-words ${btnStyle}`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Zero-Shift Seamless Action / Feedback Morph Bar */}
        <div className="pt-0.5 flex-shrink-0">
          {!isSubmitted ? (
            <button
              disabled={!canSubmit}
              onClick={handleCheckAnswer}
              className={`w-full h-12 phone-landscape:h-11 lg:h-13 rounded-2xl font-semibold text-sm sm:text-base tracking-tight transition-all flex items-center justify-center gap-2 ${
                canSubmit
                  ? 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white shadow-sm active:scale-[0.98] cursor-pointer'
                  : 'bg-slate-100 dark:bg-white/[0.05] text-slate-400 dark:text-zinc-600 cursor-not-allowed'
              }`}
            >
              <span>Antwort prüfen</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div
              className={`w-full min-h-[48px] phone-landscape:min-h-[44px] lg:min-h-[52px] pl-3 pr-1.5 py-1.5 rounded-2xl border-[1.5px] flex items-center justify-between gap-2 animate-pop ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500/35 text-emerald-950 dark:text-emerald-100'
                  : 'bg-rose-50 dark:bg-rose-500/15 border-rose-500/35 text-rose-950 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                )}
                <div className="min-w-0 leading-tight">
                  <div className="text-xs sm:text-sm font-bold truncate">
                    {currentItem.article} {currentItem.word}
                  </div>
                  <div className="text-[11px] font-medium opacity-75 truncate">
                    {isCorrect ? 'Richtig' : 'Lösung'} · {currentItem.english}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={handleFullVoice}
                  className="w-9 h-9 rounded-xl bg-white/80 dark:bg-black/25 hover:bg-white dark:hover:bg-black/40 text-slate-700 dark:text-zinc-200 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                  title="Artikel & Wort anhören"
                  aria-label="Artikel und Wort anhören"
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                <button
                  onClick={handleContinue}
                  className={`h-9 px-3.5 sm:px-4 rounded-xl font-semibold text-xs sm:text-sm text-white shadow-xs flex items-center gap-1.5 transition-all active:scale-[0.97] cursor-pointer ${
                    isCorrect
                      ? 'bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400'
                      : 'bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-zinc-200'
                  }`}
                >
                  <span>{questionNumber >= totalQuestions ? 'Ergebnis' : 'Weiter'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
