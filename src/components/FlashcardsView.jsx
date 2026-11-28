import React, { useState } from 'react';
import { Search, Volume2, Filter, BookOpen } from 'lucide-react';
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
    <div className="w-full max-w-5xl mx-auto pb-4">
      
      {/* Search & Filter Header */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg border-2 sm:border-4 border-amber-200 mb-4 sm:mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-400 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-md flex-shrink-0">
              <BookOpen className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-black text-slate-800 leading-tight">
                Wörterbuch ({filteredItems.length} von {ITEMS_DATA.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Tippe auf eine Karte für Übersetzung &amp; Tipp!
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Wort suchen (z.B. Buch, Katze)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl border-2 border-slate-200 focus:border-amber-400 focus:outline-none text-sm font-semibold text-slate-700 bg-slate-50"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          
          {/* Article Filter Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <span className="text-xs font-black uppercase text-slate-400 mr-0.5 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Artikel:
            </span>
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
                  className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-slate-800 text-white shadow-md"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                  style={{
                    color: isSelected ? '#FFF' : (cfg ? cfg.color : undefined)
                  }}
                >
                  {art === 'Alle' ? 'Alle' : `${cfg.symbol} ${art}`}
                </button>
              );
            })}
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase text-slate-400 whitespace-nowrap">Kategorie:</span>
            <select
              value={selectedCategory}
              onChange={(e) => {
                playSoundEffect('click');
                setSelectedCategory(e.target.value);
              }}
              className="flex-1 sm:flex-initial px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Item Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center p-10 bg-white rounded-3xl border-2 border-slate-200 shadow-md">
          <span className="text-4xl">🔍</span>
          <p className="mt-2 text-lg font-bold text-slate-600">Keine Gegenstände gefunden!</p>
          <p className="text-sm text-slate-400">Versuche einen anderen Suchbegriff.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {filteredItems.map((item) => {
            const artCfg = ARTICLES_CONFIG[item.article];
            const isFlipped = flippedCards[item.id];

            return (
              <div
                key={item.id}
                onClick={() => toggleFlip(item.id)}
                className="group relative h-56 sm:h-64 cursor-pointer perspective"
              >
                <div
                  className={`relative w-full h-full rounded-2xl sm:rounded-3xl transition-transform duration-500 transform-style-3d shadow-md hover:shadow-xl ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT SIDE */}
                  <div 
                    className="absolute inset-0 w-full h-full rounded-2xl sm:rounded-3xl p-3 sm:p-4 backface-hidden border-[3px] sm:border-4 bg-white flex flex-col items-center justify-between"
                    style={{ borderColor: artCfg.border }}
                  >
                    <div className="w-full flex items-center justify-between">
                      <span 
                        className="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-black text-white shadow-sm uppercase tracking-wide"
                        style={{ backgroundColor: artCfg.color }}
                      >
                        {item.article}
                      </span>
                      
                      <button
                        onClick={(e) => handlePlayVoice(e, item.article, item.word)}
                        className="p-1.5 sm:p-2 rounded-full bg-slate-100 hover:bg-amber-100 text-amber-600 transition-colors shadow-sm cursor-pointer"
                        title="Anhören"
                        aria-label={`${item.article} ${item.word} anhören`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="my-auto flex-1 flex items-center justify-center w-full max-h-[104px] sm:max-h-[120px] py-1">
                      <ItemIllustration
                        svgType={item.svgType}
                        imagePath={item.imagePath}
                        alt={item.english}
                        className="h-full aspect-square max-w-[100px] sm:max-w-[116px]"
                      />
                    </div>

                    <div className="text-center w-full">
                      <h4 className="font-black text-sm sm:text-base text-slate-800 tracking-tight leading-snug break-words">
                        <span style={{ color: artCfg.color }}>{item.article}</span> {item.word}
                      </h4>
                      <span className="text-[10px] sm:text-xs font-semibold text-slate-400 block truncate">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div 
                    className="absolute inset-0 w-full h-full rounded-2xl sm:rounded-3xl p-3 sm:p-4 backface-hidden rotate-y-180 border-[3px] sm:border-4 bg-gradient-to-b from-amber-50 to-orange-50 flex flex-col items-center justify-between text-center"
                    style={{ borderColor: artCfg.border }}
                  >
                    <div className="w-full text-right">
                      <span className="text-[10px] sm:text-xs font-bold text-amber-700 bg-amber-200/60 px-2 py-0.5 rounded-full">
                        🔄 Zurück
                      </span>
                    </div>

                    <div className="my-auto px-1">
                      <span className="text-2xl sm:text-3xl mb-1 block">💡</span>
                      <h4 className="font-extrabold text-base sm:text-lg text-slate-900 mb-1 leading-tight">
                        {item.english}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-700 font-medium italic line-clamp-3">
                        &ldquo;{item.hint}&rdquo;
                      </p>
                    </div>

                    <button
                      onClick={(e) => handlePlayVoice(e, item.article, item.word)}
                      className="w-full py-1.5 sm:py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm hover:from-amber-600 hover:to-orange-600 transition-all cursor-pointer"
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
