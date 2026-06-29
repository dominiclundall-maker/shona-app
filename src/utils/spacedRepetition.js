// SM-2 spaced repetition algorithm

const DEFAULT_EASE = 2.5;
const MIN_EASE = 1.3;

export function getInitialWordProgress() {
  return {
    interval: 0,       // days until next review
    repetitions: 0,    // consecutive correct responses
    easeFactor: DEFAULT_EASE,
    nextReview: new Date().toISOString(),
  };
}

/**
 * Update word progress based on user rating.
 * @param {object} progress - current word progress
 * @param {number} quality - 0-2 (0=Hard, 1=Medium, 2=Easy)
 * @returns {object} updated progress
 */
export function updateWordProgress(progress, quality) {
  // Map 0-2 to SM-2 scale (0-5): Hard=1, Medium=3, Easy=5
  const q = quality === 0 ? 1 : quality === 1 ? 3 : 5;

  let { interval, repetitions, easeFactor } = progress;

  if (q < 3) {
    // Incorrect / hard - reset
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  }

  // Update ease factor
  easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < MIN_EASE) easeFactor = MIN_EASE;

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    interval,
    repetitions,
    easeFactor: Math.round(easeFactor * 100) / 100,
    nextReview: nextReview.toISOString(),
  };
}

/**
 * Get words that are due for review.
 * @param {object} wordProgress - { wordId: progressObj }
 * @returns {string[]} array of word IDs due for review
 */
export function getDueWords(wordProgress) {
  const now = new Date();
  return Object.entries(wordProgress)
    .filter(([, p]) => new Date(p.nextReview) <= now)
    .map(([id]) => id);
}
