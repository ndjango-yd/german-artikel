import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import QuizCard from './components/QuizCard';
import RoundSummary from './components/RoundSummary';
import FlashcardsView from './components/FlashcardsView';
import AchievementsView from './components/AchievementsView';
import ProfileSelector from './components/ProfileSelector';
import CategorySelector from './components/CategorySelector';
import { ITEMS_DATA, CATEGORIES } from './data/itemsData';
import { PROFILES, DEFAULT_PROFILE_ID } from './data/profilesData';
import { drawRandomQuestions, calculateRoundRewards } from './utils/quizRandomizer';

const ALL_REAL_CATEGORIES = CATEGORIES.filter(c => c !== 'Alle');
const VALID_QUIZ_LENGTHS = [10, 20, 50, 'all'];

function getDefaultCategoriesForProfile(profile) {
  if (!profile || profile.categories.includes('Alle')) {
    return ALL_REAL_CATEGORIES;
  }
  const valid = profile.categories.filter(c => ALL_REAL_CATEGORIES.includes(c));
  return valid.length > 0 ? valid : ALL_REAL_CATEGORIES;
}

function loadValidCategories(profileId) {
  const profile = PROFILES.find(p => p.id === profileId) || PROFILES[0];
  try {
    const saved = localStorage.getItem(`aria_leon_categories_${profileId}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(c => ALL_REAL_CATEGORIES.includes(c));
        if (valid.length > 0) return valid;
      }
    }
  } catch {
    // Ignore malformed localStorage
  }
  return getDefaultCategoriesForProfile(profile);
}

function loadQuizLength(profileId) {
  try {
    const saved = localStorage.getItem(`aria_leon_quiz_length_${profileId}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (VALID_QUIZ_LENGTHS.includes(parsed)) return parsed;
    }
  } catch {
    // Ignore malformed localStorage
  }
  return 10;
}

function toSafeNonNegInt(val, max = 1000000) {
  return typeof val === 'number' && Number.isFinite(val)
    ? Math.min(max, Math.max(0, Math.floor(val)))
    : 0;
}

function loadUserStats(profileId) {
  try {
    const saved = localStorage.getItem(`aria_leon_stats_${profileId}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        const bestScore = toSafeNonNegInt(parsed.bestScore, 1000);
        const migratedBestPct = typeof parsed.bestPercentage === 'number' && Number.isFinite(parsed.bestPercentage)
          ? Math.min(100, Math.max(0, Math.round(parsed.bestPercentage)))
          : Math.min(100, Math.round(bestScore * 10));
        return {
          totalStars: toSafeNonNegInt(parsed.totalStars),
          roundsPlayed: toSafeNonNegInt(parsed.roundsPlayed),
          bestScore,
          bestPercentage: migratedBestPct
        };
      }
    }
  } catch {
    // Ignore malformed localStorage
  }
  return { totalStars: 0, roundsPlayed: 0, bestScore: 0, bestPercentage: 0 };
}

function getFilteredItems(profileId, selectedCategories) {
  const profile = PROFILES.find(p => p.id === profileId) || PROFILES[0];
  const validCategories = selectedCategories && selectedCategories.length > 0
    ? selectedCategories.filter(c => ALL_REAL_CATEGORIES.includes(c))
    : getDefaultCategoriesForProfile(profile);

  const filtered = ITEMS_DATA.filter(item => validCategories.includes(item.category));
  return filtered.length > 0 ? filtered : ITEMS_DATA;
}

export default function App() {
  const hasSavedProfile = Boolean(localStorage.getItem('aria_leon_active_profile'));

  // Active Profile State
  const [activeProfileId, setActiveProfileId] = useState(() => {
    const saved = localStorage.getItem('aria_leon_active_profile');
    return PROFILES.some(p => p.id === saved) ? saved : DEFAULT_PROFILE_ID;
  });

  // First visit -> ProfileSelector -> Quiz Setup modal; Returning visit -> Quiz Setup modal directly
  const [showProfileSelector, setShowProfileSelector] = useState(() => !hasSavedProfile);
  const [showCategorySelector, setShowCategorySelector] = useState(() => hasSavedProfile);

  const activeProfile = PROFILES.find(p => p.id === activeProfileId) || PROFILES[0];

  // Selected categories & quiz length for active profile
  const [selectedCategories, setSelectedCategories] = useState(() => loadValidCategories(activeProfileId));
  const [quizLength, setQuizLength] = useState(() => loadQuizLength(activeProfileId));

  // Active Profile Specific Progress
  const [userStats, setUserStats] = useState(() => loadUserStats(activeProfileId));

  // Sync active profile, stats, categories, and quiz length to localStorage
  useEffect(() => {
    localStorage.setItem('aria_leon_active_profile', activeProfileId);
  }, [activeProfileId]);

  useEffect(() => {
    localStorage.setItem(`aria_leon_stats_${activeProfileId}`, JSON.stringify(userStats));
  }, [userStats, activeProfileId]);

  useEffect(() => {
    localStorage.setItem(`aria_leon_categories_${activeProfileId}`, JSON.stringify(selectedCategories));
  }, [selectedCategories, activeProfileId]);

  useEffect(() => {
    localStorage.setItem(`aria_leon_quiz_length_${activeProfileId}`, JSON.stringify(quizLength));
  }, [quizLength, activeProfileId]);

  // Navigation State
  const [activeTab, setActiveTab] = useState('quiz'); // 'quiz' | 'dictionary' | 'achievements'
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Quiz State (initialized with true Fisher-Yates shuffle + no-repeat deck history)
  const [roundNonce, setRoundNonce] = useState(0);
  const [quizDeck, setQuizDeck] = useState(() => {
    const pool = getFilteredItems(activeProfileId, selectedCategories);
    return drawRandomQuestions(pool, quizLength, []);
  });
  const quizQuestions = quizDeck.questions;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const [quizRoundHistory, setQuizRoundHistory] = useState([]);
  const [isRoundFinished, setIsRoundFinished] = useState(false);

  const startFreshRound = (profileId, categories, length, resetDeck = false) => {
    const pool = getFilteredItems(profileId, categories);
    setQuizDeck(prev =>
      drawRandomQuestions(pool, length, resetDeck ? [] : prev.nextSeenIds)
    );
    setRoundNonce(prev => prev + 1);
    setCurrentQuestionIndex(0);
    setCurrentScore(0);
    setQuizRoundHistory([]);
    setIsRoundFinished(false);
  };

  // When profile is selected, load its saved stats/categories/length and open Quiz Setup
  const handleSelectProfile = (profileId) => {
    setActiveProfileId(profileId);
    setUserStats(loadUserStats(profileId));
    const nextCats = loadValidCategories(profileId);
    const nextLen = loadQuizLength(profileId);
    setSelectedCategories(nextCats);
    setQuizLength(nextLen);
    startFreshRound(profileId, nextCats, nextLen, true);
    setShowProfileSelector(false);
    setShowCategorySelector(true);
  };

  // When categories & quiz length are confirmed in Quiz Setup modal
  const handleSaveQuizSetup = (categories, length) => {
    setSelectedCategories(categories);
    setQuizLength(length);
    startFreshRound(activeProfileId, categories, length, true);
    setActiveTab('quiz');
    setShowCategorySelector(false);
  };

  // Start another randomized round (prioritizing unseen words from the selected pool)
  const handleStartNewRound = () => {
    startFreshRound(activeProfileId, selectedCategories, quizLength, false);
  };

  // Process question answer submission
  const handleNextQuestion = (userAnswer) => {
    const updatedHistory = [...quizRoundHistory, userAnswer];
    setQuizRoundHistory(updatedHistory);

    const isCorrect = userAnswer.isCorrect;
    const newScore = isCorrect ? currentScore + 1 : currentScore;
    if (isCorrect) {
      setCurrentScore(newScore);
    }

    if (currentQuestionIndex + 1 >= quizQuestions.length) {
      const { percentage, starsEarned } = calculateRoundRewards(newScore, quizQuestions.length);

      setUserStats(prev => ({
        totalStars: prev.totalStars + starsEarned,
        roundsPlayed: prev.roundsPlayed + 1,
        bestScore: Math.max(prev.bestScore, newScore),
        bestPercentage: Math.max(prev.bestPercentage || 0, percentage)
      }));

      setIsRoundFinished(true);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const mainRef = useRef(null);
  const isActiveQuizScreen = activeTab === 'quiz' && !isRoundFinished;

  // Reset scroll position to top whenever switching tabs or entering round summary
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [activeTab, isRoundFinished]);

  return (
    <div className="h-[100dvh] bg-slate-100 text-slate-800 flex flex-col font-sans selection:bg-amber-300 overflow-hidden">
      
      {/* Profile Selector Modal */}
      {showProfileSelector && (
        <ProfileSelector
          activeProfileId={activeProfileId}
          onSelectProfile={handleSelectProfile}
          onCloseModal={() => {
            setShowProfileSelector(false);
            setShowCategorySelector(true);
          }}
        />
      )}

      {/* Quiz Setup Modal (Categories + 10 / 20 / 50 / Alle Question Count) */}
      {showCategorySelector && (
        <CategorySelector
          activeProfile={activeProfile}
          initialSelectedCategories={selectedCategories}
          initialQuizLength={quizLength}
          onSaveQuizSetup={handleSaveQuizSetup}
          onClose={() => setShowCategorySelector(false)}
        />
      )}

      {/* Main Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalStars={userStats.totalStars}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        activeProfile={activeProfile}
        selectedCategoriesCount={selectedCategories.length}
        onOpenProfileSelector={() => setShowProfileSelector(true)}
        onOpenCategorySelector={() => setShowCategorySelector(true)}
      />

      {/* Main Content View */}
      <main
        ref={mainRef}
        className={`flex-1 min-h-0 w-full mx-auto max-w-5xl flex flex-col items-center ${
          isActiveQuizScreen
            ? 'px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:p-4 md:p-6 justify-center overflow-hidden'
            : 'px-3 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-4 md:p-6 overflow-y-auto'
        }`}
      >
        {activeTab === 'quiz' && (
          !isRoundFinished ? (
            <QuizCard
              key={`${roundNonce}-${quizQuestions[currentQuestionIndex]?.id}-${currentQuestionIndex}`}
              currentItem={quizQuestions[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={quizQuestions.length}
              currentScore={currentScore}
              onNextQuestion={handleNextQuestion}
              allItems={ITEMS_DATA}
            />
          ) : (
            <RoundSummary
              score={currentScore}
              totalQuestions={quizQuestions.length}
              roundHistory={quizRoundHistory}
              onPlayAgain={handleStartNewRound}
              onOpenCategorySelector={() => setShowCategorySelector(true)}
            />
          )
        )}

        {activeTab === 'dictionary' && (
          <FlashcardsView activeProfile={activeProfile} />
        )}

        {activeTab === 'achievements' && (
          <AchievementsView
            userStats={userStats}
            activeProfile={activeProfile}
          />
        )}
      </main>

      {/* Footer (Desktop only to preserve mobile screen space) */}
      <footer className="hidden sm:block w-full py-2.5 text-center text-xs font-bold text-slate-400 border-t border-slate-200 bg-white flex-shrink-0">
        Aria &amp; Léon German Words &amp; Articles (der, die, das) • {ITEMS_DATA.length} Wörter • Lerne Deutsch mit Spaß 🇩🇪 ✨
      </footer>

    </div>
  );
}
