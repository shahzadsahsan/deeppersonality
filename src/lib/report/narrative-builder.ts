/**
 * Helper functions for building narratives from score data
 * Selects appropriate text based on percentile ranges
 */

import { AllScores } from '@/lib/types/assessment';

/**
 * Select narrative template based on percentile
 * Low: 0-30, Average: 30-70, High: 70-100
 */
export function selectNarrative(
  percentile: number,
  templates: { low: string; average: string; high: string }
): string {
  if (percentile >= 70) {
    return templates.high;
  } else if (percentile >= 30) {
    return templates.average;
  } else {
    return templates.low;
  }
}

/**
 * Select narrative with more granular control (very low, low, average, high, very high)
 */
export function selectDetailedNarrative(
  percentile: number,
  templates: {
    veryLow?: string;
    low: string;
    average: string;
    high: string;
    veryHigh?: string;
  }
): string {
  if (percentile >= 85 && templates.veryHigh) {
    return templates.veryHigh;
  } else if (percentile >= 70) {
    return templates.high;
  } else if (percentile >= 30) {
    return templates.average;
  } else if (percentile <= 15 && templates.veryLow) {
    return templates.veryLow;
  } else {
    return templates.low;
  }
}

/**
 * Format percentile for display
 */
export function formatPercentile(percentile: number): string {
  const ordinal = getOrdinal(percentile);
  return `${percentile}${ordinal} percentile`;
}

/**
 * Get ordinal suffix for numbers (1st, 2nd, 3rd, 4th, etc.)
 */
function getOrdinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

/**
 * Get descriptive label for percentile
 */
export function getPercentileLabel(percentile: number): string {
  if (percentile >= 85) return 'Very High';
  if (percentile >= 70) return 'High';
  if (percentile >= 30) return 'Average';
  if (percentile >= 15) return 'Low';
  return 'Very Low';
}

/**
 * Combine narrative template with actual score values
 * Replaces placeholders like {{constructName}} with actual percentiles
 */
export function interpolateScores(template: string, scores: AllScores): string {
  let result = template;

  // Replace construct percentiles
  Object.keys(scores).forEach((constructId) => {
    const score = scores[constructId];
    result = result.replace(
      new RegExp(`{{${constructId}}}`, 'g'),
      formatPercentile(score.percentile)
    );
    result = result.replace(
      new RegExp(`{{${constructId}_value}}`, 'g'),
      score.percentile.toString()
    );
  });

  return result;
}

/**
 * Get comparison phrase based on percentile
 */
export function getComparisonPhrase(percentile: number): string {
  if (percentile >= 90) return 'significantly higher than most people';
  if (percentile >= 75) return 'higher than most people';
  if (percentile >= 60) return 'somewhat higher than average';
  if (percentile >= 40) return 'about average';
  if (percentile >= 25) return 'somewhat lower than average';
  if (percentile >= 10) return 'lower than most people';
  return 'significantly lower than most people';
}

/**
 * Get intensity modifier based on percentile
 */
export function getIntensityModifier(percentile: number): string {
  if (percentile >= 90) return 'extremely';
  if (percentile >= 75) return 'very';
  if (percentile >= 60) return 'quite';
  if (percentile >= 40) return 'moderately';
  if (percentile >= 25) return 'somewhat';
  if (percentile >= 10) return 'slightly';
  return 'minimally';
}

/**
 * Build a trait description with percentile context
 */
export function buildTraitDescription(
  traitName: string,
  percentile: number,
  highDescription: string,
  lowDescription: string
): string {
  const comparison = getComparisonPhrase(percentile);

  if (percentile >= 60) {
    return `**${traitName}** (${formatPercentile(percentile)}): ${highDescription} You score ${comparison}.`;
  } else if (percentile >= 40) {
    return `**${traitName}** (${formatPercentile(percentile)}): You fall in the average range, showing a balanced approach. You score ${comparison}.`;
  } else {
    return `**${traitName}** (${formatPercentile(percentile)}): ${lowDescription} You score ${comparison}.`;
  }
}
