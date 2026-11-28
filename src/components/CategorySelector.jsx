import React, { useState } from 'react';
import { Check, ArrowRight, X, Shuffle } from 'lucide-react';
import { CATEGORIES, ITEMS_DATA } from '../data/itemsData';
import { playSoundEffect } from '../services/audioService';

const CATEGORY_ICONS = {
  'Klassenzimmer': '✏️',
  'Büro': '💼',
  'Früchte': '🍎',
  'Tiere': '🐶',
  'Essen & Trinken': '🍕',
  'Technik & Schule': '💻',
  'Haushalt & Küche': '🏠',
  'Kleidung & Sport': '👕',
  'Fahrzeuge': '🚗'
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

  // Strictly match selected categories: if the selected preset exceeds available words, fall back to 'all'
  const effectiveLength =
    selectedLength === 'all' || selectedLength > totalWords ? 'all' : selectedLength;

  const actualQuestionCount =
    effectiveLength === 'all' ? totalWords : Math.min(effectiveLength, totalWords);

  const handleStart = () => {
    if (selected.length === 0 || actualQuestionCount === 0) return;
    playSoundEffect('click');
    onSaveQuizSetup(selected, effectiveLength);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-xl w-full border-2 sm:border-4 border-amber-300 overflow-hidden flex flex-col max-h-[92dvh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 px-4 py-3 sm:p-5 text-white text-center relative shadow-md flex-shrink-0">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white cursor-pointer"
              aria-label="Schließen"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-2xl mb-1 backdrop-blur-md text-2xl sm:text-3xl">
            {activeProfile.avatar}
          </div>
          <h2 className="text-lg sm:text-2xl font-black drop-shadow-sm leading-tight">
            Quiz starten – {activeProfile.name}
          </h2>
          <p className="text-amber-100 font-semibold text-xs sm:text-sm mt-0.5">
            Wähle deine Themen &amp; Anzahl zufälliger Fragen
          </p>
        </div>

        {/* Category Action Controls */}
        <div className="px-4 sm:px-5 py-2 flex items-center justify-between border-b border-slate-100 bg-slate-50 flex-shrink-0">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Kategorien ({selected.length}/{availableCategories.length} • {totalWords} Wörter)
          </span>
          <div className="flex gap-1.5 sm:gap-2">
            <button
              onClick={handleSelectAll}
              className="text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded-xl transition-colors cursor-pointer"
            >
              Alle
            </button>
            <button
              onClick={handleClearAll}
              className="text-xs font-bold text-slate-600 bg-slate-200 hover:bg-slate-300 px-2.5 py-1 rounded-xl transition-colors cursor-pointer"
            >
              Keine
            </button>
          </div>
        </div>

        {/* Category Grid */}
        <div className="p-3 sm:p-4 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {availableCategories.map(cat => {
            const isSelected = selected.includes(cat);
            const icon = CATEGORY_ICONS[cat] || '📦';
            const count = getItemCount(cat);

            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border-2 transition-all flex items-center justify-between text-left cursor-pointer ${
                  isSelected 
                    ? 'border-amber-500 bg-amber-50/80 shadow-sm' 
                    : 'border-slate-200 bg-white hover:border-slate-300 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-lg sm:text-xl p-1.5 bg-white rounded-xl shadow-sm border border-slate-100 flex-shrink-0">
                    {icon}
                  </span>
                  <div className="min-w-0">
                    <div className="font-extrabold text-slate-800 text-sm truncate">
                      {cat}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500">
                      {count} Wörter
                    </div>
                  </div>
                </div>

                <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  isSelected ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  <Check className={`w-4 h-4 transition-transform ${isSelected ? 'scale-100' : 'scale-0'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Quiz Length Selector + Start CTA */}
        <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-200 flex flex-col gap-3 flex-shrink-0">
          
          {/* Question Count Segmented Selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Shuffle className="w-3.5 h-3.5 text-amber-500" />
                Quiz-Länge (immer zufällig)
              </span>
              {totalWords > 0 && (
                <span className="text-[11px] font-bold text-amber-700">
                  {actualQuestionCount >= 20 ? `${Math.max(1, Math.round(actualQuestionCount / 10))}× Sterne-Bonus` : 'Standard'}
                </span>
              )}
            </div>

            <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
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
                    className={`min-h-[42px] py-2 px-1.5 rounded-xl border-2 font-black text-xs sm:text-sm transition-all flex flex-col items-center justify-center leading-tight ${
                      isDisabled
                        ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-not-allowed'
                        : isActive
                          ? 'border-amber-500 bg-amber-500 text-white shadow-md cursor-pointer'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50 cursor-pointer active:scale-95'
                    }`}
                  >
                    <span>{isAll ? `Alle (${totalWords})` : `${opt}`}</span>
                    {!isAll && (
                      <span className={`text-[10px] font-bold ${isActive ? 'text-amber-100' : isDisabled ? 'text-slate-300' : 'text-slate-400'}`}>
                        Fragen
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            disabled={selected.length === 0 || actualQuestionCount === 0}
            onClick={handleStart}
            className={`w-full py-3.5 rounded-2xl font-black text-base sm:text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
              selected.length > 0 && actualQuestionCount > 0
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white active:scale-98 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Quiz starten ({actualQuestionCount} Fragen)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          {selected.length === 0 && (
            <p className="text-xs font-bold text-red-500 text-center">
              Bitte wähle mindestens 1 Kategorie aus.
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
