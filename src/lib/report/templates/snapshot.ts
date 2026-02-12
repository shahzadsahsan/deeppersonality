/**
 * Snapshot section: Top 10 defining traits + one-sentence essence
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { formatPercentile, getIntensityModifier } from '../narrative-builder';
import {
  getTopConstructs,
  calculateAttachmentStyle,
  getDominantConflictStyle,
} from '@/lib/scoring/engine';

export function generateSnapshot(scores: AllScores): ReportSection {
  const topTraits = getTopConstructs(scores, 10);
  const attachmentStyle = calculateAttachmentStyle(scores);
  const conflictStyle = getDominantConflictStyle(scores);

  // Build trait descriptions
  const traitDescriptions = topTraits.map((trait) => {
    const description = getTraitSnapshot(trait.constructId, trait.percentile);
    return `• **${trait.name}** (${formatPercentile(trait.percentile)}): ${description}`;
  });

  // Generate essence summary
  const essence = generateEssenceSummary(scores, attachmentStyle, conflictStyle);

  const content = `
## Your Defining Traits

These are your strongest patterns - the traits that define you most clearly:

${traitDescriptions.join('\n\n')}

---

### Your Essence in One Sentence

${essence}
`;

  return {
    title: 'Snapshot',
    content: content.trim(),
  };
}

/**
 * Get snapshot description for each construct
 */
function getTraitSnapshot(constructId: string, percentile: number): string {
  const intensity = getIntensityModifier(percentile);

  const descriptions: Record<string, { high: string; low: string }> = {
    openness: {
      high: 'You\'re drawn to novel ideas, creative pursuits, and intellectual exploration. Curiosity drives you.',
      low: 'You prefer proven methods and practical approaches over experimentation. Stability over novelty.',
    },
    conscientiousness: {
      high: 'Organization and follow-through come naturally. You set high standards and meet them.',
      low: 'You\'re flexible and spontaneous, preferring to go with the flow rather than stick to rigid plans.',
    },
    extraversion: {
      high: 'Social interaction energizes you. You\'re comfortable being the center of attention.',
      low: 'You recharge in solitude and prefer depth over breadth in relationships.',
    },
    agreeableness: {
      high: 'Harmony and cooperation matter deeply. You prioritize others\' needs and build consensus.',
      low: 'You\'re direct and unafraid of conflict. You prioritize truth over tact.',
    },
    neuroticism: {
      high: 'Your emotions run deep and shift quickly. You feel things intensely.',
      low: 'You\'re emotionally steady. It takes a lot to shake your equilibrium.',
    },
    attachmentAnxiety: {
      high: 'You worry about being valued and fear abandonment in close relationships.',
      low: 'You feel secure in relationships and don\'t typically worry about rejection.',
    },
    attachmentAvoidance: {
      high: 'You value independence and find it hard to fully open up to others.',
      low: 'Intimacy comes easily. You\'re comfortable with emotional vulnerability.',
    },
    emotionalClarity: {
      high: 'You understand your emotions clearly and can name what you\'re feeling.',
      low: 'Your emotions can feel confusing or hard to pin down.',
    },
    impulseControl: {
      high: 'You pause before acting, even when emotions run high.',
      low: 'Strong emotions can lead to impulsive decisions you later regret.',
    },
    rumination: {
      high: 'You replay difficult moments repeatedly, analyzing what went wrong.',
      low: 'You process things and move on without dwelling.',
    },
    perfectionism: {
      high: 'Your standards are sky-high. "Good enough" rarely feels good enough.',
      low: 'You\'re comfortable with imperfection and focus on progress over perfection.',
    },
    selfCompassion: {
      high: 'You treat yourself with the same kindness you\'d offer a friend.',
      low: 'Your inner critic is harsh. You hold yourself to standards you\'d never impose on others.',
    },
    rejectionSensitivity: {
      high: 'You\'re alert to signs of rejection and feel them deeply.',
      low: 'Criticism and rejection don\'t typically rattle you.',
    },
    positiveAffect: {
      high: 'Joy and enthusiasm are your baseline. You find delight easily.',
      low: 'Positive emotions are muted. Contentment is more common than excitement.',
    },
    negativeAffect: {
      high: 'Anxiety, sadness, or irritation are frequent companions.',
      low: 'Negative emotions are rare visitors. You maintain baseline calm.',
    },
    resilience: {
      high: 'You bounce back from setbacks quickly. Adversity doesn\'t keep you down.',
      low: 'Recovery from difficult experiences takes time. Setbacks hit hard.',
    },
    burnoutRisk: {
      high: 'You\'re running on empty. Exhaustion and detachment are present.',
      low: 'You manage your energy well and maintain sustainable effort.',
    },
    problemFocusedCoping: {
      high: 'When stressed, you take action. You solve problems head-on.',
      low: 'You don\'t typically jump to problem-solving when under stress.',
    },
    avoidantCoping: {
      high: 'When overwhelmed, you distance yourself from the stressor.',
      low: 'You face difficult situations rather than avoiding them.',
    },
    socialSupport: {
      high: 'You reach out to others when struggling. Connection is your anchor.',
      low: 'You handle stress privately and rarely ask for help.',
    },
    conflictCompete: {
      high: 'In conflict, you advocate strongly for your position.',
      low: 'You don\'t push hard for your way in disagreements.',
    },
    conflictCollaborate: {
      high: 'You seek win-win solutions where everyone\'s needs are met.',
      low: 'Full collaboration isn\'t your default in conflict.',
    },
    conflictAvoid: {
      high: 'You sidestep conflict when possible. Tension is uncomfortable.',
      low: 'You don\'t shy away from difficult conversations.',
    },
    conflictAccommodate: {
      high: 'You prioritize others\' needs over your own to preserve peace.',
      low: 'You don\'t typically give in just to keep the peace.',
    },
    achievement: {
      high: 'Success and competence drive you. You want to excel.',
      low: 'Achievement isn\'t a primary motivator. Other values take precedence.',
    },
    benevolence: {
      high: 'Helping others and making a positive impact matter deeply.',
      low: 'You focus on your own path more than serving others.',
    },
    selfDirection: {
      high: 'Autonomy and independence are core values. You chart your own course.',
      low: 'Structure and guidance from others feel supportive, not constraining.',
    },
    security: {
      high: 'Stability and safety are paramount. You avoid unnecessary risk.',
      low: 'Risk doesn\'t typically worry you. You\'re comfortable with uncertainty.',
    },
  };

  const desc = descriptions[constructId];
  if (!desc) return 'A significant trait in your profile.';

  return percentile >= 60 ? desc.high : desc.low;
}

/**
 * Generate essence summary based on top patterns
 */
function generateEssenceSummary(
  scores: AllScores,
  attachmentStyle: string,
  conflictStyle: string
): string {
  const topTraits = getTopConstructs(scores, 5);
  const topIds = topTraits.map((t) => t.constructId);

  // Pattern-based essence statements
  if (
    topIds.includes('conscientiousness') &&
    topIds.includes('achievement') &&
    scores.perfectionism?.percentile &&
    scores.perfectionism.percentile > 70
  ) {
    return 'You\'re a high-achiever who holds yourself to exacting standards, driven by both ambition and a deep need to do things right.';
  }

  if (
    topIds.includes('openness') &&
    topIds.includes('artistic') &&
    scores.sensationSeeking?.percentile &&
    scores.sensationSeeking.percentile > 65
  ) {
    return 'You\'re a creative explorer who thrives on novelty, drawn to experiences that challenge convention and expand your horizons.';
  }

  if (
    topIds.includes('agreeableness') &&
    topIds.includes('benevolence') &&
    attachmentStyle.includes('Secure')
  ) {
    return 'You\'re a natural connector who builds others up, leading with empathy and creating spaces where people feel safe to be themselves.';
  }

  if (
    topIds.includes('extraversion') &&
    topIds.includes('enterprising') &&
    scores.assertiveness?.percentile &&
    scores.assertiveness.percentile > 70
  ) {
    return 'You\'re a charismatic leader who energizes rooms and rallies people around ideas, comfortable at the center of action.';
  }

  if (
    topIds.includes('neuroticism') &&
    topIds.includes('rumination') &&
    scores.selfCompassion?.percentile &&
    scores.selfCompassion.percentile < 40
  ) {
    return 'You feel deeply and think intensely, but your sensitivity comes with a harsh inner critic that needs softening.';
  }

  if (
    topIds.includes('conscientiousness') &&
    topIds.includes('conventional') &&
    scores.uncertaintyTolerance?.percentile &&
    scores.uncertaintyTolerance.percentile < 35
  ) {
    return 'You\'re most comfortable when life is structured and predictable, finding peace in order and clarity about what comes next.';
  }

  if (topIds.includes('openness') && topIds.includes('investigative')) {
    return 'You\'re an intellectual explorer who questions assumptions and seeks understanding, drawn to ideas that challenge you.';
  }

  if (topIds.includes('resilience') && scores.positiveAffect?.percentile && scores.positiveAffect.percentile > 70) {
    return 'You\'re remarkably resilient with a optimistic outlook, bouncing back from setbacks with energy and finding reasons to keep going.';
  }

  // Fallback essence based on top trait
  const primaryTrait = topTraits[0];
  const fallbacks: Record<string, string> = {
    openness: 'You\'re curious and open-minded, drawn to new experiences and unconventional ideas.',
    conscientiousness: 'You\'re organized and reliable, someone others count on to follow through.',
    extraversion: 'You\'re energized by people and comfortable in the spotlight.',
    agreeableness: 'You\'re warm and cooperative, prioritizing harmony and others\' wellbeing.',
    neuroticism:
      'You feel emotions intensely and experience the full spectrum of human feeling.',
    resilience:
      'You\'re adaptable and resilient, able to navigate challenges without losing yourself.',
  };

  return (
    fallbacks[primaryTrait.constructId] ||
    'You have a unique combination of strengths and sensitivities that shape how you move through the world.'
  );
}
