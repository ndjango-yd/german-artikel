// Unbiased Fisher-Yates shuffle and smart no-repeat question deck utilities

export function fisherYatesShuffle(items) {
  const arr = [...items];
  const hasCrypto = typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues;

  for (let i = arr.length - 1; i > 0; i--) {
    let j;
    if (hasCrypto) {
      const buf = new Uint32Array(1);
      // Rejection sampling to avoid modulo bias
      const maxUnbiased = Math.floor(0x100000000 / (i + 1)) * (i + 1);
      let rand;
      do {
        globalThis.crypto.getRandomValues(buf);
        rand = buf[0];
      } while (rand >= maxUnbiased);
      j = rand % (i + 1);
    } else {
      j = Math.floor(Math.random() * (i + 1));
    }
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Draws `requestedCount` (10, 20, 50, or 'all') unique random questions from `availableItems`
 * using Fisher-Yates shuffle while prioritizing words not yet seen in recent rounds.
 */
export function drawRandomQuestions(availableItems, requestedCount = 10, recentlySeenIds = []) {
  if (!availableItems || availableItems.length === 0) {
    return { questions: [], nextSeenIds: [] };
  }

  const targetCount =
    requestedCount === 'all'
      ? availableItems.length
      : Math.min(Math.max(1, Number(requestedCount) || 10), availableItems.length);

  const seenSet = new Set(recentlySeenIds);
  const unseenPool = availableItems.filter(item => !seenSet.has(item.id));
  const seenPool = availableItems.filter(item => seenSet.has(item.id));

  const shuffledUnseen = fisherYatesShuffle(unseenPool);
  let picked = shuffledUnseen.slice(0, targetCount);

  let nextSeenIds;
  if (picked.length < targetCount) {
    // We exhausted unseen words; top up from the shuffled seen pool and start a fresh deck cycle
    const remaining = targetCount - picked.length;
    const pickedIds = new Set(picked.map(item => item.id));
    const refillPool = fisherYatesShuffle(seenPool.filter(item => !pickedIds.has(item.id)));
    const extra = refillPool.slice(0, remaining);
    picked = fisherYatesShuffle([...picked, ...extra]);
    // Track only the words drawn after resetting the cycle
    nextSeenIds = extra.map(item => item.id);
  } else {
    // Append newly drawn words to seen history; reset if the entire pool has now been covered
    const combinedSeen = [...seenSet, ...picked.map(item => item.id)];
    nextSeenIds = combinedSeen.length >= availableItems.length ? [] : combinedSeen;
  }

  return { questions: picked, nextSeenIds };
}

/**
 * Computes percentage score, 1-3 star visual rating, length multiplier, and total stars earned.
 */
export function calculateRoundRewards(score, totalQuestions) {
  const safeTotal = Math.max(1, totalQuestions || 1);
  const percentage = Math.round((score / safeTotal) * 100);

  let baseStars = 0;
  if (percentage >= 90) {
    baseStars = 3;
  } else if (percentage >= 60) {
    baseStars = 2;
  } else if (percentage >= 30) {
    baseStars = 1;
  }

  const multiplier = Math.max(1, Math.round(safeTotal / 10));
  const starsEarned = baseStars * multiplier;

  return {
    percentage,
    baseStars,
    multiplier,
    starsEarned
  };
}
