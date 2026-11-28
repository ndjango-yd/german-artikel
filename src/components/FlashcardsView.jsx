import React, { useState } from 'react';
import { Search, Volume2, RotateCw, BookOpen, Lightbulb } from 'lucide-react';
import ItemIllustration from './ItemIllustration';
import { ITEMS_DATA, CATEGORIES, ARTICLES_CONFIG } from '../data/itemsData';
import { speakGermanWord, playSoundEffect } from '../services/audioService';

export default function FlashcardsView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [selectedArticleFilter, setSelectedArticleFilter] = useState('Alle');
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (id) => {
    playSoundEffect('click');
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handlePlayVoice = (e, article, word) => {
    e.stopPropagation();
    speakGermanWord(article, word);
  };

  const filteredItems = ITEMS_DATA.filter(item => {
    const query = searchTerm.toLowerCase();
    const matchesSearch = item.word.toLowerCase().includes(query) ||
                          item.english.toLowerCase().includes(query) ||
                          item.article.toLowerCase().includes(query);

    const matchesCategory = selectedCategory === 'Alle' || item.category === selectedCategory;
    const matchesArticle = selectedArticleFilter === 'Alle' || item.article === selectedArticleFilter;

    return matchesSearch && matchesCategory && matchesArticle;
  });

  return (
    <div className="w-full max-w-5xl mx-auto pb-4 animate-fadeIn">
      
      {/* Apple Bento Filter & Search Bar */}
      <div className="bg-white dark:bg-[#16181F] rounded-3xl p-4 sm:p-5 border border-black/[0.06] dark:border-white/[0.08] shadow-xs mb-4 sm:mb-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight tabular-nums">
                Wörterbuch ({filteredItems.length} von {ITEMS_DATA.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
                Tippe auf eine Karte für Übersetzung &amp; Tipp
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
            <input
              type="text"
              placeholder="Wort suchen (z.B. Buch, Katze)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] focus:border-indigo-500 dark:focus:border-indigo-400 focus:outline-none text-sm font-medium text-slate-800 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 bg-slate-50 dark:bg-white/[0.04] transition-colors"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-3 border-t border-black/[0.05] dark:border-white/[0.06]">
          
          {/* Article Filter Segmented Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {['Alle', 'der', 'die', 'das'].map((art) => {
              const cfg = ARTICLES_CONFIG[art];
              const isSelected = selectedArticleFilter === art;

              return (
                <button
                  key={art}
                  onClick={() => {
                    playSoundEffect('click');
                    setSelectedArticleFilter(art);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-2xs'
                      : 'bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-zinc-300 hover:bg-slate-200/80 dark:hover:bg-white/[0.1]'
                  }`}
                >
                  {cfg && <span className={`w-2 h-2 rounded-full ${cfg.dotClass}`} />}
                  <span>{art}</span>
                </button>
              );
            })}
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 whitespace-nowrap">
              Kategorie
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => {
                playSoundEffect('click');
                setSelectedCategory(e.target.value);
              }}
              className="flex-1 sm:flex-initial px-3 py-1.5 bg-slate-100 dark:bg-[#1E212B] border border-black/[0.06] dark:border-white/[0.08] rounded-xl text-xs font-semibold text-slate-700 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Bento Flashcards Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center p-10 bg-white dark:bg-[#16181F] rounded-3xl border border-black/[0.06] dark:border-white/[0.08] shadow-xs">
          <Search className="w-8 h-8 text-slate-300 dark:text-zinc-600 mx-auto mb-2" />
          <p className="text-base font-bold text-slate-700 dark:text-zinc-200">Keine Wörter gefunden</p>
          <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">Versuche einen anderen Suchbegriff oder Filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 phone-landscape:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredItems.map((item) => {
            const artCfg = ARTICLES_CONFIG[item.article];
            const isFlipped = Boolean(flippedCards[item.id]);

            return (
              <div
                key={item.id}
                onClick={() => toggleFlip(item.id)}
                className="group relative h-56 sm:h-64 phone-landscape:h-52 cursor-pointer perspective"
              >
                <div
                  className={`relative w-full h-full rounded-3xl transition-transform duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT SIDE */}
                  <div className="absolute inset-0 w-full h-full rounded-3xl p-3 sm:p-3.5 backface-hidden bg-white dark:bg-[#16181F] border border-black/[0.06] dark:border-white/[0.08] shadow-xs group-hover:shadow-md transition-shadow flex flex-col items-center justify-between">
                    <div className="w-full flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${artCfg.softBg} ${artCfg.textClass}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${artCfg.dotClass}`} />
                        <span>{item.article}</span>
                      </span>

                      <button
                        onClick={(e) => handlePlayVoice(e, item.article, item.word)}
                        className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/[0.07] hover:bg-indigo-50 dark:hover:bg-indigo-500/20 text-slate-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                        title="Anhören"
                        aria-label={`${item.article} ${item.word} anhören`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Pure-White Studio Photo Frame */}
                    <div className="my-auto w-full flex-1 flex items-center justify-center py-1.5 max-h-[120px]">
                      <div className="h-full aspect-square max-w-[108px] rounded-2xl bg-white p-1.5 border border-black/[0.04] flex items-center justify-center">
                        <ItemIllustration
                          svgType={item.svgType}
                          imagePath={item.imagePath}
                          alt={item.english}
                          className="w-full h-full"
                        />
                      </div>
                    </div>

                    <div className="text-center w-full">
                      <h4 className="font-bold text-sm sm:text-[15px] text-slate-900 dark:text-white tracking-tight leading-snug break-words">
                        <span className={artCfg.textClass}>{item.article}</span> {item.word}
                      </h4>
                      <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 dark:text-zinc-500 block truncate">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="absolute inset-0 w-full h-full rounded-3xl p-3.5 backface-hidden rotate-y-180 bg-slate-50 dark:bg-[#1B1E27] border border-indigo-500/25 shadow-xs flex flex-col items-center justify-between text-center">
                    <div className="w-full flex items-center justify-between">
                      <span className={`text-[11px] font-bold ${artCfg.textClass}`}>
                        {artCfg.gender}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-zinc-400 bg-white dark:bg-white/[0.07] px-2 py-0.5 rounded-full border border-black/[0.05] dark:border-white/[0.08]">
                        <RotateCw className="w-2.5 h-2.5" />
                        Zurück
                      </span>
                    </div>

                    <div className="my-auto px-1">
                      <div className="w-9 h-9 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-2">
                        <Lightbulb className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1 leading-tight">
                        {item.english}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-600 dark:text-zinc-400 font-medium line-clamp-3">
                        {item.hint}
                      </p>
                    </div>

                    <button
                      onClick={(e) => handlePlayVoice(e, item.article, item.word)}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{item.article} {item.word}</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
