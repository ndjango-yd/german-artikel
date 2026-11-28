import React, { useState } from 'react';
import {
  Check,
  ArrowRight,
  X,
  Shuffle,
  Pencil,
  Briefcase,
  Apple,
  PawPrint,
  Utensils,
  Laptop,
  Home,
  Shirt,
  Car
} from 'lucide-react';
import { CATEGORIES, ITEMS_DATA } from '../data/itemsData';
import { playSoundEffect } from '../services/audioService';

const CATEGORY_ICON_MAP = {
  'Klassenzimmer': Pencil,
  'Büro': Briefcase,
  'Früchte': Apple,
  'Tiere': PawPrint,
  'Essen & Trinken': Utensils,
  'Technik & Schule': Laptop,
  'Haushalt & Küche': Home,
  'Kleidung & Sport': Shirt,
  'Fahrzeuge': Car
};

const QUIZ_LENGTH_OPTIONS = [10, 20, 50, 'all'];

export default function CategorySelector({
  activeProfile,
  initialSelectedCategories = [],
  initialQuizLength = 10,
  onSaveQuizSetup,
  onClose
}) {
  const availableCategories = CATEGORIES.filter(c => c !== 'Alle');

  const [selected, setSelected] = useState(() => {
    const validInitial = initialSelectedCategories.filter(c => availableCategories.includes(c));
    if (validInitial.length > 0) return validInitial;
    if (activeProfile?.categories?.includes('Alle')) return availableCategories;
    const profileValid = (activeProfile?.categories || []).filter(c => availableCategories.includes(c));
    return profileValid.length > 0 ? profileValid : availableCategories;
  });

  const [selectedLength, setSelectedLength] = useState(() => {
    return QUIZ_LENGTH_OPTIONS.includes(initialQuizLength) ? initialQuizLength : 10;
  });

  const toggleCategory = (cat) => {
    playSoundEffect('click');
    if (selected.includes(cat)) {
      setSelected(selected.filter(c => c !== cat));
    } else {
      setSelected([...selected, cat]);
    }
  };

  const handleSelectAll = () => {
    playSoundEffect('click');
    setSelected([...availableCategories]);
  };

  const handleClearAll = () => {
    playSoundEffect('click');
    setSelected([]);
  };

  const getItemCount = (cat) => ITEMS_DATA.filter(item => item.category === cat).length;
  const totalWords = ITEMS_DATA.filter(item => selected.includes(item.category)).length;

  // Strictly match selected categories: if preset exceeds available words, fall back to 'all'
  const effectiveLength =
    selectedLength === 'all' || selectedLength > totalWords ? 'all' : selectedLength;

  const actualQuestionCount =
    effectiveLength === 'all' ? totalWords : Math.min(effectiveLength, totalWords);

  const handleStart = () => {
    if (selected.length === 0 || actualQuestionCount === 0) return;
    playSoundEffect('click');
    onSaveQuizSetup(selected, effectiveLength);
  };

  const bonusMultiplier = Math.max(1, Math.round(actualQuestionCount / 10));

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 dark:bg-black/70 backdrop-blur-xl flex items-center justify-center p-2.5 sm:p-4 animate-fadeIn">
      <div className="bg-white dark:bg-[#16181F] rounded-3xl shadow-2xl max-w-xl phone-landscape:max-w-3xl w-full border border-black/[0.06] dark:border-white/[0.08] overflow-hidden flex flex-col max-h-[92dvh]">
        
        {/* Clean Minimal Modal Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 phone-landscape:py-2.5 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 phone-landscape:w-8 phone-landscape:h-8 rounded-2xl bg-slate-100 dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] flex items-center justify-center text-xl phone-landscape:text-lg flex-shrink-0">
              {activeProfile.avatar}
            </span>
            <div className="min-w-0 leading-tight">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
                Quiz starten – {activeProfile.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium truncate">
                Wähle Themen &amp; Anzahl zufälliger Fragen
              </p>
            </div>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/[0.07] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-500 dark:text-zinc-400 flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
              aria-label="Schließen"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Adaptive Body: Stacked on Portrait/Desktop, 2-Column Split on Mobile Landscape */}
        <div className="flex-1 min-h-0 flex flex-col phone-landscape:grid phone-landscape:grid-cols-[minmax(0,58%)_minmax(0,42%)] overflow-hidden">
          
          {/* Categories Section */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden phone-landscape:border-r phone-landscape:border-black/[0.06] phone-landscape:dark:border-white/[0.08]">
            <div className="px-4 sm:px-6 phone-landscape:px-4 py-2 flex items-center justify-between bg-slate-50/80 dark:bg-white/[0.02] border-b border-black/[0.05] dark:border-white/[0.06] flex-shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 tabular-nums">
                Kategorien ({selected.length}/{availableCategories.length} · {totalWords} Wörter)
              </span>
              <div className="flex gap-1.5">
                <button
                  onClick={handleSelectAll}
                  className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  Alle
                </button>
                <button
                  onClick={handleClearAll}
                  className="text-[11px] font-semibold text-slate-600 dark:text-zinc-300 bg-slate-200/70 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/[0.12] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  Keine
                </button>
              </div>
            </div>

            <div className="p-3 sm:p-4 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 phone-landscape:grid-cols-2 gap-2">
              {availableCategories.map(cat => {
                const isSelected = selected.includes(cat);
                const Icon = CATEGORY_ICON_MAP[cat] || Pencil;
                const count = getItemCount(cat);

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`p-2.5 sm:p-3 phone-landscape:p-2 rounded-2xl border-[1.5px] transition-all flex items-center justify-between text-left cursor-pointer active:scale-[0.98] ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15'
                        : 'border-black/[0.06] dark:border-white/[0.07] bg-slate-50/60 dark:bg-white/[0.02] hover:bg-slate-100/80 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? 'bg-indigo-600 dark:bg-indigo-500 text-white'
                            : 'bg-white dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 border border-black/[0.05] dark:border-white/[0.07]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <div className="font-semibold text-slate-900 dark:text-zinc-100 text-xs sm:text-sm truncate">
                          {cat}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 tabular-nums">
                          {count} Wörter
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 dark:bg-indigo-500 text-white'
                          : 'border border-slate-300 dark:border-zinc-600'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quiz Length + Start CTA Section */}
          <div className="p-3.5 sm:px-6 sm:py-4 phone-landscape:p-4 bg-slate-50/80 dark:bg-white/[0.02] border-t phone-landscape:border-t-0 border-black/[0.06] dark:border-white/[0.08] flex flex-col justify-between gap-3 flex-shrink-0">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Shuffle className="w-3.5 h-3.5 text-indigo-500" />
                  Quiz-Länge
                </span>
                {totalWords > 0 && (
                  <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                    {bonusMultiplier > 1 ? `${bonusMultiplier}× Sterne-Bonus` : 'Zufällige Auswahl'}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-4 phone-landscape:grid-cols-2 gap-1.5 sm:gap-2">
                {QUIZ_LENGTH_OPTIONS.map((opt) => {
                  const isAll = opt === 'all';
                  const isDisabled = totalWords === 0 || (!isAll && opt > totalWords);
                  const isActive = !isDisabled && effectiveLength === opt;

                  return (
                    <button
                      key={String(opt)}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => {
                        playSoundEffect('click');
                        setSelectedLength(opt);
                      }}
                      className={`min-h-[44px] py-2 px-1.5 rounded-2xl border-[1.5px] font-bold text-xs sm:text-sm tabular-nums transition-all flex flex-col items-center justify-center leading-tight ${
                        isDisabled
                          ? 'border-black/[0.04] dark:border-white/[0.04] bg-slate-100/60 dark:bg-white/[0.02] text-slate-300 dark:text-zinc-600 cursor-not-allowed'
                          : isActive
                            ? 'border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-xs cursor-pointer'
                            : 'border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-white/[0.04] text-slate-700 dark:text-zinc-200 hover:border-indigo-300 dark:hover:border-indigo-500/50 cursor-pointer active:scale-[0.97]'
                      }`}
                    >
                      <span>{isAll ? `Alle (${totalWords})` : `${opt}`}</span>
                      {!isAll && (
                        <span
                          className={`text-[10px] font-medium ${
                            isActive
                              ? 'text-slate-300 dark:text-slate-600'
                              : isDisabled
                                ? 'text-slate-300 dark:text-zinc-600'
                                : 'text-slate-400 dark:text-zinc-500'
                          }`}
                        >
                          Fragen
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <button
                disabled={selected.length === 0 || actualQuestionCount === 0}
                onClick={handleStart}
                className={`w-full h-12 rounded-2xl font-semibold text-sm sm:text-base shadow-sm transition-all flex items-center justify-center gap-2 ${
                  selected.length > 0 && actualQuestionCount > 0
                    ? 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white active:scale-[0.98] cursor-pointer'
                    : 'bg-slate-200 dark:bg-white/[0.05] text-slate-400 dark:text-zinc-600 cursor-not-allowed'
                }`}
              >
                <span>Quiz starten ({actualQuestionCount} Fragen)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {selected.length === 0 && (
                <p className="text-[11px] font-semibold text-rose-500 text-center">
                  Bitte wähle mindestens 1 Kategorie aus.
                </p>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
