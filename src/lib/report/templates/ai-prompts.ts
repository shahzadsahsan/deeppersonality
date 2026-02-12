/**
 * AI Prompts: Custom prompts based on user's profile
 */

import { AllScores } from '@/lib/types/assessment';
import {
  calculateAttachmentStyle,
  getDominantConflictStyle,
  getTopRIASECInterests,
} from '@/lib/scoring/engine';

export function generateAIPrompts(scores: AllScores): string[] {
  const prompts: string[] = [];

  const attachmentStyle = calculateAttachmentStyle(scores);
  const conflictStyle = getDominantConflictStyle(scores);
  const topGrowthEdge = identifyTopGrowthEdge(scores);
  const topStrength = identifyTopStrength(scores);
  const copingPattern = identifyPrimaryCopingPattern(scores);

  // Therapist-style processing prompt
  prompts.push(
    `Act as a therapist who knows my profile: I have ${attachmentStyle.toLowerCase()} attachment, tend toward ${conflictStyle.toLowerCase()} in conflict, and ${topGrowthEdge}. Help me process a situation where [describe situation]. What might be happening under the surface, and what would be a healthy response given my patterns?`
  );

  // Conflict preparation prompt
  if (scores.conflictAvoid?.percentile && scores.conflictAvoid.percentile > 65) {
    prompts.push(
      `I tend to avoid conflict, which means I let things build up until they explode or I withdraw entirely. I need to have a difficult conversation with [person] about [topic]. Help me: (1) Prepare what I want to say clearly, (2) Anticipate how my avoidance pattern might show up, (3) Plan how to stay engaged even when I want to flee.`
    );
  } else if (scores.conflictCompete?.percentile && scores.conflictCompete.percentile > 70) {
    prompts.push(
      `I tend to advocate strongly for my position in conflict, which can come across as aggressive. I need to have a conversation with [person] about [topic]. Help me: (1) State my needs clearly without steamrolling, (2) Stay curious about their perspective, (3) Notice when I'm "winning the argument but losing the relationship."`
    );
  } else {
    prompts.push(
      `I struggle with [specific conflict pattern from report]. Help me prepare for a difficult conversation with [person] about [topic]. What should I watch out for based on how I typically handle disagreement, and what would a more skillful approach look like?`
    );
  }

  // Emotion translation prompt
  if (scores.emotionalClarity?.percentile && scores.emotionalClarity.percentile > 65) {
    prompts.push(
      `I'm feeling [emotion]. I'm pretty clear on what I'm feeling but need help understanding what underlying need isn't being met. Given that I tend to ${copingPattern}, help me translate this feeling into a need I can articulate or address.`
    );
  } else {
    prompts.push(
      `I'm feeling [upset/off/bad] but can't quite name what the emotion is or why. Based on the situation [describe], help me identify: (1) What emotion(s) might be present, (2) What might have triggered it, (3) What I might need right now.`
    );
  }

  // Growth edge experiment prompt
  prompts.push(
    `I struggle with ${topGrowthEdge}. Design a 30-day experiment to work on this pattern that fits my profile: ${getProfileSummary(scores)}. Keep it small, specific, and tied to real-life situations I'll actually encounter.`
  );

  // Attachment-specific prompt
  if (attachmentStyle === 'Anxious/Preoccupied') {
    prompts.push(
      `I have anxious attachment, which means I worry a lot about rejection and need frequent reassurance. Right now I'm feeling [anxious/triggered/insecure] in my relationship because [situation]. Help me: (1) Reality-check whether my fear is based on evidence or anxiety, (2) Self-soothe instead of immediately seeking reassurance, (3) Communicate my need without it sounding like an accusation.`
    );
  } else if (attachmentStyle === 'Dismissive/Avoidant') {
    prompts.push(
      `I have avoidant attachment, which means I pull away when things get too close or emotional. Someone in my life [partner/friend/family] says I'm "emotionally unavailable" or "shut down." Help me understand: (1) What they might be experiencing that I'm not seeing, (2) How to stay present when my instinct is to withdraw, (3) Small steps toward vulnerability that don't feel overwhelming.`
    );
  } else if (attachmentStyle === 'Fearful/Disorganized') {
    prompts.push(
      `I have fearful attachment, which means I want closeness but panic when I get it. I'm in a push-pull cycle with [person] - pulling them close then pushing them away. Help me: (1) Understand what's happening in my nervous system, (2) Communicate this pattern to them so it's less confusing, (3) Build tolerance for intimacy without running.`
    );
  }

  // Strength-leveraging prompt
  prompts.push(
    `My top strength is ${topStrength}. I'm facing [challenge/situation]. How can I lean into this strength to navigate this more effectively? What might I be overlooking that this strength could help me see or do?`
  );

  return prompts;
}

function identifyTopGrowthEdge(scores: AllScores): string {
  // Identify the most pronounced growth edge
  if (scores.perfectionism?.percentile && scores.perfectionism.percentile > 80) {
    return 'perfectionism that delays completion and creates unnecessary stress';
  }

  if (scores.rejectionSensitivity?.percentile && scores.rejectionSensitivity.percentile > 80) {
    return 'rejection sensitivity that distorts ambiguous social cues into perceived rejection';
  }

  if (scores.selfCompassion?.percentile && scores.selfCompassion.percentile < 25) {
    return 'harsh self-criticism that makes struggling harder';
  }

  if (scores.rumination?.percentile && scores.rumination.percentile > 80) {
    return 'rumination that replays difficult moments without leading to resolution';
  }

  if (scores.avoidantCoping?.percentile && scores.avoidantCoping.percentile > 80) {
    return 'avoidance of difficult emotions and situations that compounds problems';
  }

  if (
    scores.agreeableness?.percentile &&
    scores.agreeableness.percentile > 80 &&
    scores.conflictAccommodate?.percentile &&
    scores.conflictAccommodate.percentile > 75
  ) {
    return 'people-pleasing that erases my own needs and boundaries';
  }

  if (scores.attachmentAnxiety?.percentile && scores.attachmentAnxiety.percentile > 80) {
    return 'anxious attachment that creates protest behaviors and pushes people away';
  }

  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 25) {
    return 'impulsive reactions under stress that create regrettable consequences';
  }

  return 'balancing competing needs and values';
}

function identifyTopStrength(scores: AllScores): string {
  const strengths = [
    {
      condition: scores.resilience?.percentile && scores.resilience.percentile > 75,
      strength: 'resilience - bouncing back from setbacks without staying down',
    },
    {
      condition: scores.selfCompassion?.percentile && scores.selfCompassion.percentile > 75,
      strength: 'self-compassion - treating myself with kindness when things are hard',
    },
    {
      condition:
        scores.emotionalClarity?.percentile && scores.emotionalClarity.percentile > 75,
      strength: 'emotional clarity - understanding what I feel and why',
    },
    {
      condition:
        scores.problemFocusedCoping?.percentile &&
        scores.problemFocusedCoping.percentile > 75,
      strength: 'problem-solving - taking action when challenges arise',
    },
    {
      condition: scores.agreeableness?.percentile && scores.agreeableness.percentile > 75,
      strength: 'compassion - creating safety and connection for others',
    },
    {
      condition:
        scores.conscientiousness?.percentile && scores.conscientiousness.percentile > 75,
      strength: 'reliability - following through on commitments',
    },
    {
      condition: scores.openness?.percentile && scores.openness.percentile > 75,
      strength: 'creativity and openness - seeing possibilities and generating novel ideas',
    },
  ];

  const topStrength = strengths.find((s) => s.condition);
  return topStrength?.strength || 'adaptability and balanced perspective';
}

function identifyPrimaryCopingPattern(scores: AllScores): string {
  const problem = scores.problemFocusedCoping?.percentile ?? 0;
  const emotion = scores.emotionFocusedCoping?.percentile ?? 0;
  const avoidant = scores.avoidantCoping?.percentile ?? 0;
  const social = scores.socialSupport?.percentile ?? 0;

  const patterns = [
    { name: 'take action to solve problems', score: problem },
    { name: 'focus on managing my emotional reactions', score: emotion },
    { name: 'avoid or distract from stressors', score: avoidant },
    { name: 'reach out for support and connection', score: social },
  ];

  const primary = patterns.sort((a, b) => b.score - a.score)[0];
  return primary.name;
}

function getProfileSummary(scores: AllScores): string {
  const traits: string[] = [];

  if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile > 70) {
    traits.push('organized and goal-oriented');
  } else if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile < 40) {
    traits.push('flexible and spontaneous');
  }

  if (scores.extraversion?.percentile && scores.extraversion.percentile > 70) {
    traits.push('social and energized by interaction');
  } else if (scores.extraversion?.percentile && scores.extraversion.percentile < 40) {
    traits.push('introverted and recharged by solitude');
  }

  if (scores.openness?.percentile && scores.openness.percentile > 70) {
    traits.push('creative and drawn to novelty');
  }

  if (traits.length === 0) {
    traits.push('balanced across different dimensions');
  }

  return traits.join(', ');
}
