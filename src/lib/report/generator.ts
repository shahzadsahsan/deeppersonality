/**
 * Main report generator - orchestrates all template sections
 */

import { AllScores, ValidityReport, GeneratedReport } from '@/lib/types/assessment';
import { getValidityMessage } from '@/lib/scoring/validity';

// Import all template generators
import { generateSnapshot } from './templates/snapshot';
import { generatePersonalityProfile } from './templates/personality';
import { generateAttachmentProfile } from './templates/attachment';
import { generateEmotionalLandscape } from './templates/emotional-landscape';
import { generateCommunicationProfile } from './templates/communication';
import { generateCopingProfile } from './templates/coping';
import { generateValuesProfile } from './templates/values';
import { generateWorkProfile } from './templates/work-environment';
import { generateGrowthEdges } from './templates/growth-edges';
import { generateBlindSpots } from './templates/blind-spots';
import { generateAIPrompts } from './templates/ai-prompts';

/**
 * Generate complete report from scores and validity data
 */
export function generateReport(
  scores: AllScores,
  validity: ValidityReport
): GeneratedReport {
  // Generate all sections
  const snapshot = generateSnapshot(scores);
  const personality = generatePersonalityProfile(scores);
  const attachment = generateAttachmentProfile(scores);
  const emotionalLandscape = generateEmotionalLandscape(scores);
  const communication = generateCommunicationProfile(scores);
  const coping = generateCopingProfile(scores);
  const values = generateValuesProfile(scores);
  const workEnvironment = generateWorkProfile(scores);
  const growthEdges = generateGrowthEdges(scores);
  const blindSpots = generateBlindSpots(scores);
  const aiPrompts = generateAIPrompts(scores);

  // Generate validity note if needed
  const validityNote = validity.overallValid ? undefined : getValidityMessage(validity);

  return {
    snapshot,
    personality,
    attachment,
    emotionalLandscape,
    communication,
    coping,
    values,
    workEnvironment,
    growthEdges,
    blindSpots,
    aiPrompts,
    validityNote,
  };
}

/**
 * Generate text-only version of report (for PDF generation)
 */
export function generateReportText(report: GeneratedReport): string {
  const sections = [
    report.snapshot,
    report.personality,
    report.attachment,
    report.emotionalLandscape,
    report.communication,
    report.coping,
    report.values,
    report.workEnvironment,
    report.growthEdges,
    report.blindSpots,
  ];

  let text = '';

  // Add validity warning if present
  if (report.validityNote) {
    text += `⚠️ VALIDITY NOTE\n\n${report.validityNote}\n\n${'='.repeat(80)}\n\n`;
  }

  // Add all sections
  for (const section of sections) {
    text += `${section.title.toUpperCase()}\n${'='.repeat(80)}\n\n`;
    text += `${section.content}\n\n`;
    text += `${'='.repeat(80)}\n\n`;
  }

  // Add AI prompts section
  text += `CUSTOM AI PROMPTS\n${'='.repeat(80)}\n\n`;
  text += `Copy these prompts into ChatGPT, Claude, or your preferred AI assistant. Fill in the bracketed sections with your specific situation.\n\n`;

  report.aiPrompts.forEach((prompt, index) => {
    text += `\n--- PROMPT ${index + 1} ---\n\n${prompt}\n`;
  });

  return text;
}

/**
 * Generate summary statistics for the report
 */
export function generateReportSummary(scores: AllScores): {
  totalConstructs: number;
  highScores: number;
  lowScores: number;
  averageScores: number;
  topDomain: string;
} {
  const allScores = Object.values(scores);
  const totalConstructs = allScores.length;

  let highScores = 0;
  let lowScores = 0;
  let averageScores = 0;

  for (const score of allScores) {
    if (score.percentile >= 70) highScores++;
    else if (score.percentile <= 30) lowScores++;
    else averageScores++;
  }

  // Determine which domain has the most extreme scores (high or low)
  const domainScores: Record<string, number> = {};

  // This is a simplified approach - in production, you'd want to map constructs to domains
  // and calculate average extremity per domain
  const topDomain = 'personality'; // Placeholder

  return {
    totalConstructs,
    highScores,
    lowScores,
    averageScores,
    topDomain,
  };
}

/**
 * Generate shareable summary cards
 */
export function generateSummaryCards(scores: AllScores): Array<{
  type: string;
  title: string;
  bullets: string[];
}> {
  return [
    generateWorkWithMeCard(scores),
    generateHandleStressCard(scores),
    generateCommunicationStyleCard(scores),
    generateEmotionalTriggersCard(scores),
    generateNeedsWhenUpsetCard(scores),
    generateStrengthsCard(scores),
  ];
}

function generateWorkWithMeCard(scores: AllScores): {
  type: string;
  title: string;
  bullets: string[];
} {
  const bullets: string[] = [];

  if (scores.extraversion?.percentile && scores.extraversion.percentile > 65) {
    bullets.push('I think out loud and process through conversation');
  } else if (scores.extraversion?.percentile && scores.extraversion.percentile < 40) {
    bullets.push('I need time to think before responding to big questions');
  }

  if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile > 70) {
    bullets.push('I thrive with clear deadlines and structured expectations');
  } else if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile < 40) {
    bullets.push('I work best with flexibility and room for spontaneity');
  }

  if (scores.conflictAvoid?.percentile && scores.conflictAvoid.percentile > 70) {
    bullets.push('Bring up issues gently - abrupt confrontation shuts me down');
  }

  if (scores.perfectionism?.percentile && scores.perfectionism.percentile > 70) {
    bullets.push('Help me ship things before they\'re "perfect"');
  }

  if (scores.selfDirection?.percentile && scores.selfDirection.percentile > 70) {
    bullets.push('I need autonomy over my work - micromanagement drains me');
  }

  if (bullets.length < 5) {
    bullets.push('I appreciate direct, honest feedback delivered with kindness');
  }

  return {
    type: 'work-with-me',
    title: 'How to Work With Me',
    bullets: bullets.slice(0, 6),
  };
}

function generateHandleStressCard(scores: AllScores): {
  type: string;
  title: string;
  bullets: string[];
} {
  const bullets: string[] = [];

  if (scores.problemFocusedCoping?.percentile && scores.problemFocusedCoping.percentile > 65) {
    bullets.push('I take action - making a plan helps me feel better');
  }

  if (scores.socialSupport?.percentile && scores.socialSupport.percentile > 65) {
    bullets.push('Talking it through with someone I trust helps me process');
  } else if (scores.socialSupport?.percentile && scores.socialSupport.percentile < 40) {
    bullets.push('I handle stress privately - I need space, not questions');
  }

  if (scores.avoidantCoping?.percentile && scores.avoidantCoping.percentile > 70) {
    bullets.push('I tend to avoid or distract - gently calling me back helps');
  }

  if (scores.rumination?.percentile && scores.rumination.percentile > 70) {
    bullets.push('I replay things endlessly - help me shift focus when I\'m stuck');
  }

  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 40) {
    bullets.push('I can react impulsively - give me space before big decisions');
  }

  return {
    type: 'handle-stress',
    title: 'How I Handle Stress',
    bullets: bullets.slice(0, 6),
  };
}

function generateCommunicationStyleCard(scores: AllScores): {
  type: string;
  title: string;
  bullets: string[];
} {
  const bullets: string[] = [];

  const conflictStyle = getDominantConflictStyleSimple(scores);
  bullets.push(`In conflict, I tend to ${conflictStyle}`);

  if (scores.emotionalClarity?.percentile && scores.emotionalClarity.percentile < 40) {
    bullets.push('I need time to identify what I\'m feeling before I can talk about it');
  }

  if (scores.agreeableness?.percentile && scores.agreeableness.percentile > 75) {
    bullets.push('I prioritize harmony - help me know it\'s safe to disagree');
  }

  if (scores.agreeableness?.percentile && scores.agreeableness.percentile < 35) {
    bullets.push('I\'m direct and value honesty over tact');
  }

  if (scores.conflictAvoid?.percentile && scores.conflictAvoid.percentile > 70) {
    bullets.push('I avoid hard conversations - I need gentle on-ramps to conflict');
  }

  if (bullets.length < 5) {
    bullets.push('Repair after conflict matters - let\'s clear the air');
  }

  return {
    type: 'communication-style',
    title: 'My Communication Style',
    bullets: bullets.slice(0, 6),
  };
}

function generateEmotionalTriggersCard(scores: AllScores): {
  type: string;
  title: string;
  bullets: string[];
} {
  const bullets: string[] = [];

  if (scores.rejectionSensitivity?.percentile && scores.rejectionSensitivity.percentile > 70) {
    bullets.push('Perceived rejection or criticism (even unintended) hits hard');
  }

  if (scores.attachmentAnxiety?.percentile && scores.attachmentAnxiety.percentile > 70) {
    bullets.push('Distance or changes in communication pattern spark worry');
  }

  if (scores.perfectionism?.percentile && scores.perfectionism.percentile > 70) {
    bullets.push('Making mistakes feels like proof I\'m inadequate');
  }

  if (scores.uncertaintyTolerance?.percentile && scores.uncertaintyTolerance.percentile < 35) {
    bullets.push('Ambiguity and unpredictability create anxiety');
  }

  if (scores.selfDirection?.percentile && scores.selfDirection.percentile > 75) {
    bullets.push('Being told what to do or micromanaged feels constraining');
  }

  if (bullets.length < 4) {
    bullets.push('Feeling unheard or dismissed in conversations');
  }

  return {
    type: 'emotional-triggers',
    title: 'My Emotional Triggers',
    bullets: bullets.slice(0, 6),
  };
}

function generateNeedsWhenUpsetCard(scores: AllScores): {
  type: string;
  title: string;
  bullets: string[];
} {
  const bullets: string[] = [];

  if (scores.attachmentAnxiety?.percentile && scores.attachmentAnxiety.percentile > 70) {
    bullets.push('Reassurance that you\'re not leaving or pulling away');
  }

  if (scores.socialSupport?.percentile && scores.socialSupport.percentile > 65) {
    bullets.push('Someone to listen without trying to immediately fix it');
  } else if (scores.socialSupport?.percentile && scores.socialSupport.percentile < 40) {
    bullets.push('Space to process alone before talking about it');
  }

  if (scores.emotionalAcceptance?.percentile && scores.emotionalAcceptance.percentile > 65) {
    bullets.push('Permission to feel what I\'m feeling without judgment');
  }

  if (scores.problemFocusedCoping?.percentile && scores.problemFocusedCoping.percentile > 65) {
    bullets.push('Help identifying concrete next steps or solutions');
  }

  if (bullets.length < 5) {
    bullets.push('Patience and presence - don\'t take my mood personally');
  }

  return {
    type: 'needs-when-upset',
    title: 'What I Need When Upset',
    bullets: bullets.slice(0, 6),
  };
}

function generateStrengthsCard(scores: AllScores): {
  type: string;
  title: string;
  bullets: string[];
} {
  const bullets: string[] = [];

  if (scores.resilience?.percentile && scores.resilience.percentile > 70) {
    bullets.push('Resilient - I bounce back from setbacks');
  }

  if (scores.selfCompassion?.percentile && scores.selfCompassion.percentile > 70) {
    bullets.push('Self-compassionate - I treat myself with kindness');
  }

  if (scores.emotionalClarity?.percentile && scores.emotionalClarity.percentile > 70) {
    bullets.push('Emotionally aware - I understand what I feel and why');
  }

  if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile > 75) {
    bullets.push('Reliable - I follow through on commitments');
  }

  if (scores.agreeableness?.percentile && scores.agreeableness.percentile > 75) {
    bullets.push('Compassionate - I create safety for others');
  }

  if (scores.openness?.percentile && scores.openness.percentile > 75) {
    bullets.push('Creative - I see possibilities others miss');
  }

  if (bullets.length === 0) {
    bullets.push('Adaptable and balanced across different situations');
  }

  return {
    type: 'strengths',
    title: 'My Strengths',
    bullets: bullets.slice(0, 6),
  };
}

function getDominantConflictStyleSimple(scores: AllScores): string {
  const styles = [
    { name: 'compete for my position', score: scores.conflictCompete?.percentile ?? 0 },
    { name: 'collaborate for win-win solutions', score: scores.conflictCollaborate?.percentile ?? 0 },
    { name: 'find middle-ground compromises', score: scores.conflictCompromise?.percentile ?? 0 },
    { name: 'avoid or sidestep tension', score: scores.conflictAvoid?.percentile ?? 0 },
    { name: 'accommodate to keep peace', score: scores.conflictAccommodate?.percentile ?? 0 },
  ];

  return styles.sort((a, b) => b.score - a.score)[0].name;
}
