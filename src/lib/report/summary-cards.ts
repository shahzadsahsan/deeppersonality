/**
 * Summary Cards Generator
 * Creates shareable one-page summaries from assessment results
 */

import { AllScores } from '@/lib/types/assessment';

export interface SummaryCard {
  title: string;
  bullets: string[];
}

const p = (scores: AllScores, key: string, fallback = 50) => scores[key]?.percentile ?? fallback;

export function generateSummaryCards(scores: AllScores): SummaryCard[] {
  return [
    generateHowToWorkWithMe(scores),
    generateHowIHandleStress(scores),
    generateMyCommunicationStyle(scores),
    generateMyEmotionalTriggers(scores),
    generateWhatINeedWhenUpset(scores),
    generateMyStrengths(scores),
  ];
}

function generateHowToWorkWithMe(scores: AllScores): SummaryCard {
  const bullets: string[] = [];

  if (p(scores, 'extraversion') > 60) {
    bullets.push('I energize through collaboration and brainstorming with others');
  } else if (p(scores, 'extraversion') < 40) {
    bullets.push('I do my best thinking independently before group discussions');
  }

  if (p(scores, 'conscientiousness') > 60) {
    bullets.push('I prefer clear plans, deadlines, and structured approaches');
  } else if (p(scores, 'conscientiousness') < 40) {
    bullets.push('I thrive with flexibility and adapt well to changing priorities');
  }

  if (p(scores, 'openness') > 60) {
    bullets.push('I appreciate exploring new ideas and unconventional solutions');
  } else {
    bullets.push('I value proven methods and practical approaches');
  }

  if (p(scores, 'workAutonomy') > 60) {
    bullets.push('I work best with autonomy and trust to manage my process');
  } else if (p(scores, 'workAutonomy') < 40) {
    bullets.push('I appreciate clear guidance and regular check-ins');
  }

  if (p(scores, 'rejectionSensitivity') > 60) {
    bullets.push('Frame feedback constructively. I take criticism to heart');
  } else {
    bullets.push('Give me direct feedback. I can handle straight talk');
  }

  return { title: 'How to Work With Me', bullets: bullets.slice(0, 8) };
}

function generateHowIHandleStress(scores: AllScores): SummaryCard {
  const bullets: string[] = [];

  if (p(scores, 'problemFocusedCoping') > 60) {
    bullets.push('I tackle stress head-on by breaking problems into actionable steps');
  }

  if (p(scores, 'emotionFocusedCoping') > 60) {
    bullets.push('I process my feelings before taking action');
  }

  if (p(scores, 'avoidantCoping') > 60) {
    bullets.push('I need space and distraction when overwhelmed');
  }

  if (p(scores, 'neuroticism') > 60) {
    bullets.push('Stress hits me hard. I may need reassurance that things are okay');
  } else {
    bullets.push('I stay relatively calm under pressure and bounce back quickly');
  }

  if (p(scores, 'copingSocialSupport') > 60 || p(scores, 'socialSupport') > 60) {
    bullets.push('Talking it through with others helps me process stress');
  } else {
    bullets.push('I prefer to process stress privately first');
  }

  return { title: 'How I Handle Stress', bullets: bullets.slice(0, 8) };
}

function generateMyCommunicationStyle(scores: AllScores): SummaryCard {
  const bullets: string[] = [];

  if (p(scores, 'extraversion') > 60) {
    bullets.push('I think out loud and process ideas through conversation');
  } else {
    bullets.push('I need time to think before sharing my thoughts');
  }

  if (p(scores, 'agreeableness') > 60) {
    bullets.push('I lean toward diplomacy and preserving relationships');
  } else {
    bullets.push('I prioritize honesty even if it causes friction');
  }

  if (p(scores, 'conflictAvoid') > 60) {
    bullets.push('I may avoid conflict and need a gentle start to hard conversations');
  }

  if (p(scores, 'conflictCollaborate') > 60) {
    bullets.push('I prefer collaborative problem solving over winner-loser framing');
  }

  return { title: 'My Communication Style', bullets: bullets.slice(0, 8) };
}

function generateMyEmotionalTriggers(scores: AllScores): SummaryCard {
  const bullets: string[] = [];

  if (p(scores, 'rejectionSensitivity') > 60) {
    bullets.push('Perceived criticism or exclusion hits me hard');
  }
  if (p(scores, 'perfectionism') > 60) {
    bullets.push('Falling short of high standards triggers self-criticism');
  }
  if (p(scores, 'attachmentAnxiety') > 60) {
    bullets.push('Uncertainty in close relationships can increase anxiety');
  }
  if (p(scores, 'attachmentAvoidance') > 60) {
    bullets.push('Too much emotional closeness can feel overwhelming');
  }
  if (p(scores, 'neuroticism') > 60) {
    bullets.push('Unexpected change or instability is emotionally taxing for me');
  }

  return { title: 'My Emotional Triggers', bullets: bullets.slice(0, 8) };
}

function generateWhatINeedWhenUpset(scores: AllScores): SummaryCard {
  const bullets: string[] = [];

  if (p(scores, 'emotionalAcceptance') > 60) {
    bullets.push('Validation that my feelings make sense');
  } else {
    bullets.push('Help me reframe and find perspective');
  }

  if (p(scores, 'copingSocialSupport') > 60 || p(scores, 'socialSupport') > 60) {
    bullets.push('Someone to listen without trying to fix it immediately');
  } else {
    bullets.push('Space to process alone before talking');
  }

  if (p(scores, 'attachmentAnxiety') > 60) {
    bullets.push('Reassurance that our connection is still secure');
  }

  if (p(scores, 'attachmentAvoidance') > 60) {
    bullets.push('Time and space before emotional deep-dives');
  }

  return { title: 'What I Need When Upset', bullets: bullets.slice(0, 8) };
}

function generateMyStrengths(scores: AllScores): SummaryCard {
  const bullets: string[] = [];

  if (p(scores, 'conscientiousness') > 60) bullets.push('Reliable and organized');
  if (p(scores, 'agreeableness') > 60) bullets.push('Empathetic and collaborative');
  if (p(scores, 'openness') > 60) bullets.push('Creative and curious');
  if (p(scores, 'extraversion') > 60) bullets.push('Energetic in social environments');
  if (p(scores, 'neuroticism') < 40) bullets.push('Steady under pressure');

  if (bullets.length === 0) {
    bullets.push('Balanced profile with flexible strengths across contexts');
  }

  return { title: 'My Strengths', bullets: bullets.slice(0, 8) };
}
