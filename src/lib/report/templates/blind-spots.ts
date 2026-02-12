/**
 * Blind Spots: What you might not see about yourself
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';

export function generateBlindSpots(scores: AllScores): ReportSection {
  const blindSpots = identifyBlindSpots(scores);

  const content = `
## Blind Spots

Patterns others notice that you might not see in yourself.

${blindSpots.join('\n\n---\n\n')}
`;

  return {
    title: 'Blind Spots',
    content: content.trim(),
  };
}

function identifyBlindSpots(scores: AllScores): string[] {
  const spots: string[] = [];

  // High conscientiousness + high perfectionism
  if (
    scores.conscientiousness?.percentile &&
    scores.conscientiousness.percentile > 75 &&
    scores.perfectionism?.percentile &&
    scores.perfectionism.percentile > 70
  ) {
    spots.push(`**You think you're just "thorough," but others experience it as rigidity.**

You believe your high standards benefit everyone - the work is better, the details are handled. But to others, your insistence on "the right way" can feel controlling. They might agree with you to avoid conflict, not because they're convinced. What feels like excellence to you can feel like inflexibility to them.`);
  }

  // High agreeableness + high accommodating
  if (
    scores.agreeableness?.percentile &&
    scores.agreeableness.percentile > 75 &&
    scores.conflictAccommodate?.percentile &&
    scores.conflictAccommodate.percentile > 70
  ) {
    spots.push(`**You think you're "easy to work with," but others might feel they never know what you really think.**

You say yes, go along, and keep the peace. You see this as cooperation. Others might see it as evasiveness - they can't tell what you actually want because you're always deferring. Your agreeableness can make people wonder if you have opinions at all. The person who always says "I'm fine with whatever" can be frustrating to work with because there's no real collaboration - just accommodation.`);
  }

  // Low agreeableness + high competing
  if (
    scores.agreeableness?.percentile &&
    scores.agreeableness.percentile < 35 &&
    scores.conflictCompete?.percentile &&
    scores.conflictCompete.percentile > 70
  ) {
    spots.push(`**You think you're "direct," but others might experience you as harsh.**

You value honesty and efficiency. You say what you think without sugar-coating. To you, this is respectful - you're not wasting time with false niceties. But others might hear criticism where you intended feedback, or feel steamrolled when you thought you were just being clear. Your directness can land harder than you realize.`);
  }

  // High extraversion + high sociability
  if (
    scores.extraversion?.percentile &&
    scores.extraversion.percentile > 80 &&
    scores.sociability?.percentile &&
    scores.sociability.percentile > 75
  ) {
    spots.push(`**You think you're "energizing," but you might dominate without realizing it.**

You fill silences, start conversations, and keep energy high. In your mind, you're being engaging. But quieter people might feel they can't get a word in. You're not intentionally excluding them - you just process out loud and move fast. What feels like enthusiasm to you can feel like overwhelming to others.`);
  }

  // High openness + low conscientiousness
  if (
    scores.openness?.percentile &&
    scores.openness.percentile > 75 &&
    scores.conscientiousness?.percentile &&
    scores.conscientiousness.percentile < 35
  ) {
    spots.push(`**You think you're "flexible and creative," but others might see you as flaky.**

You have lots of ideas and shift directions as new information comes in. To you, this is adaptive intelligence. To others, especially those who value reliability, it looks like you don't follow through. You start projects with excitement but lose interest when execution gets tedious. What you call "exploring possibilities," they call "not finishing what you start."`);
  }

  // Low extraversion + high conflict avoidance
  if (
    scores.extraversion?.percentile &&
    scores.extraversion.percentile < 30 &&
    scores.conflictAvoid?.percentile &&
    scores.conflictAvoid.percentile > 70
  ) {
    spots.push(`**You think you're "private and independent," but others might feel shut out.**

You don't overshare, and you handle problems on your own. To you, this is self-sufficiency. But people who care about you might feel like you don't let them in. They offer help and you decline. They ask how you're doing and you say "fine" even when you're not. What feels like protecting your privacy can feel like rejection to people who want to support you.`);
  }

  // High neuroticism + high rumination
  if (
    scores.neuroticism?.percentile &&
    scores.neuroticism.percentile < 35 && // remember it's reverse scored for emotional stability
    scores.rumination?.percentile &&
    scores.rumination.percentile > 75
  ) {
    spots.push(`**You think you're "processing," but others might see you as stuck.**

When something goes wrong, you analyze it thoroughly. You replay it, think through what happened, consider all angles. To you, this is important reflection. To others, especially those who move on quickly, it looks like you can't let go. They see you dwelling when you think you're understanding. They've moved forward; you're still in the moment from three days ago.`);
  }

  // High attachment anxiety
  if (scores.attachmentAnxiety?.percentile && scores.attachmentAnxiety.percentile > 80) {
    spots.push(`**You think you're "attentive and caring," but it might feel like you're monitoring them.**

You check in often, notice small changes in mood or behavior, and want frequent connection. In your mind, this shows you care. To others, especially more avoidant people, it can feel like surveillance. "Are you okay?" asked multiple times can feel intrusive, not loving. Your attention can be experienced as pressure.`);
  }

  // High avoidant attachment
  if (scores.attachmentAvoidance?.percentile && scores.attachmentAvoidance.percentile > 80) {
    spots.push(`**You think you're "maintaining healthy boundaries," but others might feel kept at arm's length.**

You value your independence and don't like feeling obligated or smothered. To you, needing space is normal. To partners or close friends, your need for distance can feel like rejection. They want more closeness; you want more breathing room. What feels like self-care to you can feel like abandonment to them.`);
  }

  // Impulsivity
  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 30) {
    spots.push(`**You think you're "spontaneous and passionate," but others might experience whiplash.**

You feel strongly and act on it. When you're excited, you go all in. When you're upset, you react immediately. This intensity is part of your authenticity. But others might feel like they're walking on eggshells, unsure which version of you they'll get. Your emotional honesty can feel unpredictable to people who value consistency.`);
  }

  // Return up to 5 most relevant blind spots
  return spots.slice(0, 5);
}
