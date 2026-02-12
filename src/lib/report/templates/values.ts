/**
 * Values & Character: What drives you
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { formatPercentile } from '../narrative-builder';

export function generateValuesProfile(scores: AllScores): ReportSection {
  const valueScores = [
    { name: 'Self-Direction', id: 'selfDirection', score: scores.selfDirection?.percentile ?? 50 },
    { name: 'Achievement', id: 'achievement', score: scores.achievement?.percentile ?? 50 },
    { name: 'Benevolence', id: 'benevolence', score: scores.benevolence?.percentile ?? 50 },
    { name: 'Security', id: 'security', score: scores.security?.percentile ?? 50 },
  ].sort((a, b) => b.score - a.score);

  const topValue = valueScores[0];
  const hierarchy = generateValueHierarchy(valueScores);
  const drivingForces = generateDrivingForces(valueScores, scores);
  const characterStrengths = generateCharacterStrengths(scores);
  const valueConflicts = generateValueConflicts(valueScores);

  const content = `
## Values & Character

What drives your decisions and the strengths you bring.

### Your Core Values (Ranked)

${hierarchy}

### Primary Value: ${topValue.name}

${getValueDescription(topValue.id as string, topValue.score)}

### What Drives You

${drivingForces}

### Character Strengths to Leverage

${characterStrengths}

### Potential Value Conflicts

${valueConflicts}
`;

  return {
    title: 'Values & Character',
    content: content.trim(),
  };
}

function generateValueHierarchy(
  values: Array<{ name: string; score: number }>
): string {
  return values
    .map((v, index) => `${index + 1}. **${v.name}** - ${formatPercentile(v.score)}`)
    .join('\n');
}

function getValueDescription(valueId: string, percentile: number): string {
  const descriptions: Record<string, { high: string; moderate: string }> = {
    selfDirection: {
      high: `Autonomy and independence are paramount. You need freedom to chart your own course, make your own decisions, and define success on your terms. Being told what to do or how to do it feels constraining. You thrive when you have control over your path.`,
      moderate: `Independence matters, but you don't need total control. You value autonomy but can work within structure when it serves a larger purpose. You balance self-direction with collaboration.`,
    },
    achievement: {
      high: `Success and competence drive you. You set high standards and work hard to meet them. Recognition matters - not out of vanity, but as validation that your efforts produced results. You're motivated by growth, mastery, and demonstrable progress.`,
      moderate: `Achievement motivates you but doesn't consume you. You want to do well, but it's not the only thing that matters. You balance ambition with other priorities.`,
    },
    benevolence: {
      high: `Helping others and making a positive impact matter deeply. You're driven by care for people close to you and a sense of responsibility to contribute to others' wellbeing. Service isn't sacrifice - it's fulfillment. You feel best when you're making someone's life better.`,
      moderate: `You care about helping others but balance it with your own needs. Benevolence is important but not all-consuming. You give when you can without depleting yourself.`,
    },
    security: {
      high: `Stability, safety, and predictability are core needs. Risk feels threatening, not exciting. You want to know what's coming and have backup plans in place. Financial security, stable relationships, and clear structures feel essential. Uncertainty is draining.`,
      moderate: `Security matters but doesn't dominate your choices. You want some stability but can tolerate reasonable uncertainty. You balance safety with other values like growth or adventure.`,
    },
  };

  const desc = descriptions[valueId];
  if (!desc) return '';

  return percentile >= 60 ? desc.high : desc.moderate;
}

function generateDrivingForces(
  values: Array<{ name: string; id: string; score: number }>,
  scores: AllScores
): string {
  const forces: string[] = [];
  const topValue = values[0];

  // Generate driving forces based on value + personality combination
  if (topValue.id === 'achievement' && scores.conscientiousness?.percentile && scores.conscientiousness.percentile > 70) {
    forces.push('**Mastery and excellence**: You\'re driven to get better, achieve more, and prove your competence.');
  }

  if (topValue.id === 'benevolence' && scores.agreeableness?.percentile && scores.agreeableness.percentile > 65) {
    forces.push('**Making a difference**: Knowing your work or presence helps others gives you purpose.');
  }

  if (topValue.id === 'selfDirection' && scores.openness?.percentile && scores.openness.percentile > 65) {
    forces.push('**Freedom and autonomy**: You need space to explore, create, and define your own path.');
  }

  if (topValue.id === 'security' && scores.neuroticism?.percentile && scores.neuroticism.percentile < 40) {
    forces.push('**Stability and predictability**: Knowing what to expect and having contingencies in place lets you relax.');
  }

  // Add secondary forces
  if (scores.curiosity?.percentile && scores.curiosity?.percentile > 70) {
    forces.push('**Intellectual curiosity**: Understanding how things work and exploring new ideas energizes you.');
  }

  if (scores.socialSupport?.percentile && scores.socialSupport.percentile > 65) {
    forces.push('**Connection and belonging**: Relationships anchor you. Feeling valued by people you care about matters deeply.');
  }

  if (forces.length === 0) {
    forces.push('**Balance**: You\'re driven by multiple values rather than one dominant force.');
  }

  return forces.join('\n\n');
}

function generateCharacterStrengths(scores: AllScores): string {
  const strengths: string[] = [];

  if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile > 70) {
    strengths.push('**Reliability**: Others can count on you to follow through.');
  }

  if (scores.agreeableness?.percentile && scores.agreeableness.percentile > 70) {
    strengths.push('**Compassion**: You create safety for others through kindness and understanding.');
  }

  if (scores.openness?.percentile && scores.openness.percentile > 70) {
    strengths.push('**Creativity**: You see possibilities others miss and generate novel ideas.');
  }

  if (scores.resilience?.percentile && scores.resilience.percentile > 70) {
    strengths.push('**Resilience**: Setbacks don\'t keep you down. You adapt and keep moving.');
  }

  if (scores.selfCompassion?.percentile && scores.selfCompassion.percentile > 70) {
    strengths.push('**Self-compassion**: You treat yourself with kindness, especially when things are hard.');
  }

  if (scores.emotionalClarity?.percentile && scores.emotionalClarity.percentile > 70) {
    strengths.push('**Emotional intelligence**: You understand your feelings and can navigate complex emotional terrain.');
  }

  if (scores.problemFocusedCoping?.percentile && scores.problemFocusedCoping.percentile > 70) {
    strengths.push('**Agency**: When problems arise, you take action rather than feeling helpless.');
  }

  if (strengths.length < 3) {
    // Add some general strengths if specific ones don't apply
    if (scores.extraversion?.percentile && scores.extraversion.percentile > 65) {
      strengths.push('**Social confidence**: You navigate social situations with ease.');
    }
    if (scores.benevolence?.percentile && scores.benevolence.percentile > 65) {
      strengths.push('**Generosity**: You give time, energy, and care to others.');
    }
  }

  if (strengths.length === 0) {
    strengths.push('**Adaptability**: You adjust to different situations and contexts.');
  }

  return strengths.join('\n');
}

function generateValueConflicts(
  values: Array<{ name: string; id: string; score: number }>
): string {
  const conflicts: string[] = [];

  const achievement = values.find((v) => v.id === 'achievement')?.score ?? 50;
  const benevolence = values.find((v) => v.id === 'benevolence')?.score ?? 50;
  const selfDirection = values.find((v) => v.id === 'selfDirection')?.score ?? 50;
  const security = values.find((v) => v.id === 'security')?.score ?? 50;

  if (achievement > 70 && benevolence > 70) {
    conflicts.push('**Achievement vs. Benevolence**: You want to succeed but also help others. When do you prioritize your own goals vs. others\' needs? This tension requires active balancing.');
  }

  if (selfDirection > 70 && security > 70) {
    conflicts.push('**Autonomy vs. Security**: You want freedom to explore but also crave stability. Risk-taking threatens your need for security. Finding ventures with manageable risk can help bridge this gap.');
  }

  if (achievement > 70 && security > 70) {
    conflicts.push('**Ambition vs. Stability**: Growth often requires risk, but risk threatens your need for security. You might stay in stable situations longer than ambitious peers, or feel torn between playing it safe and reaching higher.');
  }

  if (benevolence > 70 && selfDirection > 70) {
    conflicts.push('**Helping Others vs. Personal Freedom**: You want to make a difference but also need autonomy. Over-committing to others\' needs can leave you feeling trapped. Setting boundaries protects both values.');
  }

  if (conflicts.length === 0) {
    conflicts.push('Your values are relatively balanced, reducing internal conflict. You navigate trade-offs without major tension between competing priorities.');
  }

  return conflicts.join('\n\n');
}
