/**
 * Main scoring engine for the Deep Personality Assessment
 * Converts raw item responses into construct scores with normalization
 */

import { ItemResponse, ConstructScore, AllScores, FacetScore, AssessmentItem } from '@/lib/types/assessment';
import { allAssessmentItems } from '@/lib/constructs/items';
import { CONSTRUCTS } from '@/lib/constructs/definitions/constructs';
import { getPercentile, getTScore, getInterpretation } from './norms';

interface ScoringOptions {
  items?: AssessmentItem[];
  enabledConstructs?: string[];
}

export function scoreConstruct(
  constructId: string,
  responses: ItemResponse[],
  items: AssessmentItem[] = allAssessmentItems
): ConstructScore | null {
  const construct = CONSTRUCTS[constructId];
  if (!construct) {
    return null;
  }

  const constructItems = items.filter((item) => item.construct === constructId);

  if (constructItems.length === 0) {
    return null;
  }

  let rawScore = 0;
  let validResponses = 0;

  for (const item of constructItems) {
    const response = responses.find((r) => r.itemId === item.id);
    if (response && response.value > 0) {
      const score = item.reversed ? 6 - response.value : response.value;
      rawScore += score;
      validResponses++;
    }
  }

  if (validResponses < constructItems.length && validResponses > 0) {
    rawScore = (rawScore / validResponses) * constructItems.length;
  }

  const defaultConstructItemCount = allAssessmentItems.filter(
    (item) => item.construct === constructId
  ).length;

  const minScore = constructItems.length;
  const maxScore = constructItems.length * 5;
  const fallbackPercentile = Math.round(((rawScore - minScore) / (maxScore - minScore)) * 100);

  const usesCustomItemCount = constructItems.length !== defaultConstructItemCount;
  const percentile = usesCustomItemCount
    ? Math.max(1, Math.min(99, fallbackPercentile))
    : getPercentile(constructId, rawScore);
  const tScore = usesCustomItemCount ? Math.round(20 + percentile * 0.6) : getTScore(constructId, rawScore);
  const interpretation = getInterpretation(percentile);

  const facets: FacetScore[] = [];
  if (construct.facets) {
    for (const facetDef of construct.facets) {
      const facetScore = scoreFacet(constructId, facetDef.id, responses, items);
      if (facetScore) {
        facets.push(facetScore);
      }
    }
  }

  return {
    constructId,
    name: construct.name,
    rawScore: Math.round(rawScore * 10) / 10,
    normalizedScore: percentile,
    percentile,
    tScore,
    interpretation,
    facets: facets.length > 0 ? facets : undefined,
  };
}

function scoreFacet(
  constructId: string,
  facetId: string,
  responses: ItemResponse[],
  items: AssessmentItem[] = allAssessmentItems
): FacetScore | null {
  const construct = CONSTRUCTS[constructId];
  const facetDef = construct?.facets?.find((f) => f.id === facetId);

  if (!facetDef) {
    return null;
  }

  const facetItems = items.filter(
    (item) => item.construct === constructId && item.facet === facetId
  );

  if (facetItems.length === 0) {
    return null;
  }

  let rawScore = 0;
  let validResponses = 0;

  for (const item of facetItems) {
    const response = responses.find((r) => r.itemId === item.id);
    if (response && response.value > 0) {
      const score = item.reversed ? 6 - response.value : response.value;
      rawScore += score;
      validResponses++;
    }
  }

  if (validResponses < facetItems.length && validResponses > 0) {
    rawScore = (rawScore / validResponses) * facetItems.length;
  }

  const minScore = facetItems.length;
  const maxScore = facetItems.length * 5;
  const percentile = Math.round(((rawScore - minScore) / (maxScore - minScore)) * 100);

  return {
    facetId,
    name: facetDef.name,
    rawScore: Math.round(rawScore * 10) / 10,
    normalizedScore: percentile,
    percentile: Math.max(1, Math.min(99, percentile)),
    interpretation: getInterpretation(percentile),
  };
}

export function scoreAllConstructs(
  responses: ItemResponse[],
  options: ScoringOptions = {}
): AllScores {
  const scores: AllScores = {};
  const items = options.items ?? allAssessmentItems;
  const constructIds = options.enabledConstructs ?? Object.keys(CONSTRUCTS);

  for (const constructId of constructIds) {
    const score = scoreConstruct(constructId, responses, items);
    if (score) {
      scores[constructId] = score;
    }
  }

  return scores;
}

export function getTopConstructs(scores: AllScores, count: number = 10): ConstructScore[] {
  const sortedScores = Object.values(scores).sort((a, b) => b.percentile - a.percentile);
  return sortedScores.slice(0, count);
}

export function getBottomConstructs(scores: AllScores, count: number = 5): ConstructScore[] {
  const sortedScores = Object.values(scores).sort((a, b) => a.percentile - b.percentile);
  return sortedScores.slice(0, count);
}

export function getScoresByDomain(scores: AllScores, domain: string): ConstructScore[] {
  return Object.values(scores).filter((score) => {
    const construct = CONSTRUCTS[score.constructId];
    return construct?.domain === domain;
  });
}

export function calculateAttachmentStyle(scores: AllScores): string {
  const anxiety = scores.attachmentAnxiety?.percentile ?? 50;
  const avoidance = scores.attachmentAvoidance?.percentile ?? 50;

  if (anxiety < 40 && avoidance < 40) {
    return 'Secure';
  } else if (anxiety >= 60 && avoidance < 40) {
    return 'Anxious/Preoccupied';
  } else if (anxiety < 40 && avoidance >= 60) {
    return 'Dismissive/Avoidant';
  } else if (anxiety >= 60 && avoidance >= 60) {
    return 'Fearful/Disorganized';
  }

  return 'Mixed/Secure-leaning';
}

export function getDominantConflictStyle(scores: AllScores): string {
  const conflictScores = [
    { style: 'Competing', score: scores.conflictCompete?.percentile ?? 0 },
    { style: 'Collaborating', score: scores.conflictCollaborate?.percentile ?? 0 },
    { style: 'Compromising', score: scores.conflictCompromise?.percentile ?? 0 },
    { style: 'Avoiding', score: scores.conflictAvoid?.percentile ?? 0 },
    { style: 'Accommodating', score: scores.conflictAccommodate?.percentile ?? 0 },
  ];

  const dominant = conflictScores.sort((a, b) => b.score - a.score)[0];
  return dominant.style;
}

export function getPrimaryLoveLanguage(scores: AllScores): string {
  const loveScores = [
    { language: 'Words of Affirmation', score: scores.wordsOfAffirmation?.percentile ?? 0 },
    { language: 'Quality Time', score: scores.qualityTime?.percentile ?? 0 },
    { language: 'Physical Touch', score: scores.physicalTouch?.percentile ?? 0 },
    { language: 'Acts of Service', score: scores.actsOfService?.percentile ?? 0 },
  ];

  const primary = loveScores.sort((a, b) => b.score - a.score)[0];
  return primary.language;
}

export function getTopRIASECInterests(scores: AllScores, count: number = 3): string[] {
  const riasecScores = [
    { type: 'Realistic (Doer)', score: scores.realistic?.percentile ?? 0 },
    { type: 'Investigative (Thinker)', score: scores.investigative?.percentile ?? 0 },
    { type: 'Artistic (Creator)', score: scores.artistic?.percentile ?? 0 },
    { type: 'Social (Helper)', score: scores.social?.percentile ?? 0 },
    { type: 'Enterprising (Persuader)', score: scores.enterprising?.percentile ?? 0 },
    { type: 'Conventional (Organizer)', score: scores.conventional?.percentile ?? 0 },
  ];

  return riasecScores
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((r) => r.type);
}
