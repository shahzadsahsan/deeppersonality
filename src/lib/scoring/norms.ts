/**
 * Population normalization tables for converting raw scores to percentiles and T-scores
 * Based on general population estimates (will be refined with pilot data)
 */

import { NormTable } from '@/lib/types/assessment';

/**
 * Helper function to generate a normal distribution norm table
 * @param constructId - Construct identifier
 * @param minScore - Minimum possible raw score
 * @param maxScore - Maximum possible raw score
 * @param mean - Population mean
 * @param sd - Population standard deviation
 */
function generateNormTable(
  constructId: string,
  minScore: number,
  maxScore: number,
  mean: number,
  sd: number
): NormTable {
  const norms = [];

  for (let rawScore = minScore; rawScore <= maxScore; rawScore++) {
    // Calculate z-score
    const zScore = (rawScore - mean) / sd;

    // Convert z-score to percentile (approximation using cumulative normal distribution)
    const percentile = Math.round(
      100 * (0.5 * (1 + erf(zScore / Math.sqrt(2))))
    );

    // Convert z-score to T-score (mean=50, SD=10)
    const tScore = Math.round(50 + 10 * zScore);

    norms.push({
      rawScore,
      percentile: Math.max(1, Math.min(99, percentile)), // Clamp to 1-99
      tScore: Math.max(20, Math.min(80, tScore)), // Clamp to 20-80
    });
  }

  return {
    constructId,
    minScore,
    maxScore,
    mean,
    sd,
    norms,
  };
}

/**
 * Error function approximation for normal distribution
 */
function erf(x: number): number {
  // Approximation of error function (Abramowitz and Stegun)
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const sign = x >= 0 ? 1 : -1;
  x = Math.abs(x);

  const t = 1.0 / (1.0 + p * x);
  const y =
    1.0 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

  return sign * y;
}

/**
 * Normalization tables for all constructs
 * Format: For N items with 5-point scale, raw scores range from N to 5N
 * Population means set around midpoint, SD ~1/6 of range (typical for personality)
 */

export const normTables: Record<string, NormTable> = {
  // Big Five Personality (9 items each = 9 to 45 range)
  openness: generateNormTable('openness', 9, 45, 27, 6),
  conscientiousness: generateNormTable('conscientiousness', 9, 45, 27, 6),
  extraversion: generateNormTable('extraversion', 9, 45, 27, 6),
  agreeableness: generateNormTable('agreeableness', 9, 45, 30, 5),
  neuroticism: generateNormTable('neuroticism', 9, 45, 24, 6),

  // Attachment (10 items each = 10 to 50 range)
  attachmentAnxiety: generateNormTable('attachmentAnxiety', 10, 50, 25, 8),
  attachmentAvoidance: generateNormTable('attachmentAvoidance', 10, 50, 25, 8),

  // Emotion Regulation (6 items each = 6 to 30 range)
  emotionalClarity: generateNormTable('emotionalClarity', 6, 30, 18, 4),
  emotionalAcceptance: generateNormTable('emotionalAcceptance', 6, 30, 18, 4),
  impulseControl: generateNormTable('impulseControl', 6, 30, 20, 4),
  rumination: generateNormTable('rumination', 6, 30, 16, 4),

  // Communication/Conflict (3-4 items each = varying ranges)
  conflictCompete: generateNormTable('conflictCompete', 4, 20, 12, 3),
  conflictCollaborate: generateNormTable('conflictCollaborate', 4, 20, 14, 3),
  conflictCompromise: generateNormTable('conflictCompromise', 3, 15, 10, 2.5),
  conflictAvoid: generateNormTable('conflictAvoid', 4, 20, 11, 3),
  conflictAccommodate: generateNormTable('conflictAccommodate', 3, 15, 10, 2.5),

  // Coping (4 items each = 4 to 20 range)
  problemFocusedCoping: generateNormTable('problemFocusedCoping', 4, 20, 13, 3),
  emotionFocusedCoping: generateNormTable('emotionFocusedCoping', 4, 20, 12, 3),
  avoidantCoping: generateNormTable('avoidantCoping', 4, 20, 11, 3),
  socialSupport: generateNormTable('socialSupport', 4, 20, 13, 3),

  // Love Style (3 items each = 3 to 15 range)
  wordsOfAffirmation: generateNormTable('wordsOfAffirmation', 3, 15, 10, 2.5),
  qualityTime: generateNormTable('qualityTime', 3, 15, 10, 2.5),
  physicalTouch: generateNormTable('physicalTouch', 3, 15, 10, 2.5),
  actsOfService: generateNormTable('actsOfService', 3, 15, 10, 2.5),

  // Values (3 items each = 3 to 15 range)
  selfDirection: generateNormTable('selfDirection', 3, 15, 11, 2),
  benevolence: generateNormTable('benevolence', 3, 15, 11, 2),
  achievement: generateNormTable('achievement', 3, 15, 10, 2.5),
  security: generateNormTable('security', 3, 15, 11, 2),

  // Cognitive Patterns (5 items each = 5 to 25 range)
  perfectionism: generateNormTable('perfectionism', 5, 25, 15, 4),
  rejectionSensitivity: generateNormTable('rejectionSensitivity', 5, 25, 14, 4),
  selfCompassion: generateNormTable('selfCompassion', 5, 25, 16, 4),
  uncertaintyTolerance: generateNormTable('uncertaintyTolerance', 5, 25, 15, 4),

  // Affect (4 items each = 4 to 20 range)
  positiveAffect: generateNormTable('positiveAffect', 4, 20, 13, 3),
  negativeAffect: generateNormTable('negativeAffect', 4, 20, 11, 3),
  sensationSeeking: generateNormTable('sensationSeeking', 4, 20, 12, 3),

  // Work Style (3 items each = 3 to 15 range)
  realistic: generateNormTable('realistic', 3, 15, 9, 2.5),
  investigative: generateNormTable('investigative', 3, 15, 9, 2.5),
  artistic: generateNormTable('artistic', 3, 15, 9, 2.5),
  social: generateNormTable('social', 3, 15, 10, 2.5),
  enterprising: generateNormTable('enterprising', 3, 15, 9, 2.5),
  conventional: generateNormTable('conventional', 3, 15, 9, 2.5),

  // Wellbeing (4 items each = 4 to 20 range)
  burnoutRisk: generateNormTable('burnoutRisk', 4, 20, 11, 3),
  resilience: generateNormTable('resilience', 4, 20, 14, 3),
  loneliness: generateNormTable('loneliness', 4, 20, 10, 3),
};

/**
 * Get percentile from raw score using norm table
 */
export function getPercentile(constructId: string, rawScore: number): number {
  const normTable = normTables[constructId];
  if (!normTable) {
    console.warn(`No norm table found for construct: ${constructId}`);
    return 50; // Default to median
  }

  // Find the closest raw score in the norm table
  const normEntry = normTable.norms.find((entry) => entry.rawScore === Math.round(rawScore));

  if (normEntry) {
    return normEntry.percentile;
  }

  // If exact match not found, interpolate
  const lowerEntry = normTable.norms
    .filter((e) => e.rawScore <= rawScore)
    .slice(-1)[0];
  const upperEntry = normTable.norms.find((e) => e.rawScore > rawScore);

  if (lowerEntry && upperEntry) {
    const ratio =
      (rawScore - lowerEntry.rawScore) /
      (upperEntry.rawScore - lowerEntry.rawScore);
    return Math.round(
      lowerEntry.percentile + ratio * (upperEntry.percentile - lowerEntry.percentile)
    );
  }

  return lowerEntry?.percentile ?? upperEntry?.percentile ?? 50;
}

/**
 * Get T-score from raw score using norm table
 */
export function getTScore(constructId: string, rawScore: number): number {
  const normTable = normTables[constructId];
  if (!normTable) {
    console.warn(`No norm table found for construct: ${constructId}`);
    return 50; // Default to mean
  }

  const normEntry = normTable.norms.find((entry) => entry.rawScore === Math.round(rawScore));

  if (normEntry) {
    return normEntry.tScore;
  }

  // Interpolate if needed
  const lowerEntry = normTable.norms
    .filter((e) => e.rawScore <= rawScore)
    .slice(-1)[0];
  const upperEntry = normTable.norms.find((e) => e.rawScore > rawScore);

  if (lowerEntry && upperEntry) {
    const ratio =
      (rawScore - lowerEntry.rawScore) /
      (upperEntry.rawScore - lowerEntry.rawScore);
    return Math.round(
      lowerEntry.tScore + ratio * (upperEntry.tScore - lowerEntry.tScore)
    );
  }

  return lowerEntry?.tScore ?? upperEntry?.tScore ?? 50;
}

/**
 * Convert percentile to interpretation category
 */
export function getInterpretation(
  percentile: number
): 'low' | 'average' | 'high' {
  if (percentile < 30) return 'low';
  if (percentile > 70) return 'high';
  return 'average';
}
