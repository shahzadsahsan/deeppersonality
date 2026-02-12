/**
 * Emotional Landscape: Emotion regulation and triggers
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { selectNarrative, formatPercentile } from '../narrative-builder';

export function generateEmotionalLandscape(scores: AllScores): ReportSection {
  const clarity = scores.emotionalClarity?.percentile ?? 50;
  const acceptance = scores.emotionalAcceptance?.percentile ?? 50;
  const impulseControl = scores.impulseControl?.percentile ?? 50;
  const rumination = scores.rumination?.percentile ?? 50;
  const positiveAffect = scores.positiveAffect?.percentile ?? 50;
  const negativeAffect = scores.negativeAffect?.percentile ?? 50;

  const content = `
## Your Emotional Landscape

How you experience, understand, and regulate emotions.

### Emotional Clarity
**Score: ${formatPercentile(clarity)}**

${selectNarrative(clarity, {
    low: `Your emotions can feel confusing or murky. You know something is off, but pinning down exactly what you're feeling is hard. "I'm upset" is clearer than "I'm feeling unheard and frustrated." This lack of clarity makes it harder to address the real issue. You might think you're angry when you're actually hurt, or anxious when you're actually sad.

**Why it matters**: You can't regulate what you can't identify. Building emotional vocabulary helps.`,
    average: `You can usually identify what you're feeling, though complex or mixed emotions can still be confusing. In the moment, clarity might be fuzzy, but with reflection, you can name it. This moderate awareness serves you well most of the time.`,
    high: `You have a clear sense of what you're feeling and why. When emotions arise, you can quickly identify them: "I'm feeling anxious because I'm anticipating conflict." This clarity is a major asset - it lets you address the root cause rather than just reacting to the symptom.`,
  })}

### Emotional Acceptance
**Score: ${formatPercentile(acceptance)}**

${selectNarrative(acceptance, {
    low: `You judge your emotions harshly. "I shouldn't feel this way" is a frequent thought. Negative emotions feel like evidence you're broken or weak. You try to suppress or deny feelings rather than letting them exist. This resistance creates secondary suffering - you're not just sad, you're angry at yourself for being sad.

**Why it matters**: Rejecting emotions makes them stronger. What you resist persists.`,
    average: `You're working on accepting emotions without judgment, though it's still a work in progress. Some feelings are easier to accept than others. You know intellectually that all emotions are valid, but living that truth is harder.`,
    high: `You allow emotions to exist without judging them as good or bad. Sadness, anger, fear - they're information, not failures. You can feel something and not be consumed by it. This acceptance creates space for emotions to move through you rather than getting stuck.`,
  })}

### Impulse Control When Upset
**Score: ${formatPercentile(impulseControl)}**

${selectNarrative(impulseControl, {
    low: `When emotions spike, you act first and think later. You send the text, say the thing, or make the decision you'll regret once you've calmed down. Strong feelings hijack your prefrontal cortex, and impulse wins. The damage is done by the time you realize you should have paused.

**Watch out for**: Relationship ruptures, financial decisions made while upset, words you can't take back.`,
    average: `You can usually pause before acting on strong emotions, though intense moments still test you. When stress is high, impulse control drops. You know what you should do (pause, breathe, wait) - actually doing it is the challenge.`,
    high: `Even when emotions run hot, you pause before acting. The urge to lash out or flee is there, but you don't automatically obey it. You've built the muscle to sit with discomfort rather than immediately discharging it. This restraint protects relationships and prevents regrettable decisions.`,
  })}

### Rumination
**Score: ${formatPercentile(rumination)}**

${selectNarrative(rumination, {
    low: `You don't dwell. When something difficult happens, you process it and move on. Replaying conversations or analyzing what went wrong isn't your pattern. This lets you move through life without getting stuck in mental loops. Just be careful you're not bypassing real processing in the name of "moving on."`,
    average: `You revisit difficult moments sometimes, but you don't get stuck in endless loops. You can reflect without spiraling. Some situations trigger more rumination than others, but it doesn't dominate your mental space.`,
    high: `You replay difficult moments endlessly. Conversations loop in your mind - what you said, what they said, what you should have said. "Why did I do that?" plays on repeat. This rumination feels productive (you're "figuring it out"), but it usually just reinforces the pain.

**Why it matters**: Rumination masquerades as problem-solving but rarely leads to solutions. It keeps wounds open.`,
  })}

### Your Emotional Baseline

**Positive Affect: ${formatPercentile(positiveAffect)}**
${positiveAffect >= 70
      ? 'Joy and enthusiasm are your default. You find delight in small moments and approach life with energy and optimism.'
      : positiveAffect >= 30
        ? 'You experience positive emotions regularly but not constantly. Happiness is present but not overwhelming.'
        : 'Positive emotions are muted. Contentment is more common than excitement. Joy feels rare.'
    }

**Negative Affect: ${formatPercentile(negativeAffect)}**
${negativeAffect >= 70
      ? 'Anxiety, sadness, or irritation are frequent companions. Your baseline includes more negative emotion than most people experience.'
      : negativeAffect >= 30
        ? 'You experience negative emotions at a typical rate - present but not dominating your experience.'
        : 'Negative emotions are rare visitors. Your baseline is calm and stable.'
    }

### What Calms You Down

${generateCalmingStrategies(scores)}

### What Spirals You

${generateSpiralTriggers(scores)}
`;

  return {
    title: 'Emotional Landscape',
    content: content.trim(),
  };
}

function generateCalmingStrategies(scores: AllScores): string {
  const strategies: string[] = [];

  // Based on various scores, suggest what likely helps
  if (scores.socialSupport?.percentile && scores.socialSupport.percentile > 60) {
    strategies.push(
      '**Connection**: Talking to someone you trust helps you regulate. You process out loud.'
    );
  }

  if (scores.problemFocusedCoping?.percentile && scores.problemFocusedCoping.percentile > 60) {
    strategies.push(
      '**Action**: Taking concrete steps toward solving the problem reduces anxiety. Doing something feels better than sitting with it.'
    );
  }

  if (scores.extraversion?.percentile && scores.extraversion.percentile < 40) {
    strategies.push(
      '**Solitude**: Time alone to think and feel without social demands helps you reset.'
    );
  }

  if (scores.openness?.percentile && scores.openness.percentile > 65) {
    strategies.push(
      '**Creative expression**: Writing, art, music, or movement helps you process emotions that words can\'t capture.'
    );
  }

  if (
    scores.emotionalAcceptance?.percentile &&
    scores.emotionalAcceptance.percentile > 65
  ) {
    strategies.push(
      '**Self-compassion**: Treating yourself with kindness rather than criticism helps you move through difficult emotions.'
    );
  }

  if (strategies.length === 0) {
    strategies.push(
      '**Time and space**: Giving yourself room to feel without forcing resolution often helps emotions settle naturally.'
    );
  }

  return strategies.join('\n\n');
}

function generateSpiralTriggers(scores: AllScores): string {
  const triggers: string[] = [];

  if (scores.rumination?.percentile && scores.rumination.percentile > 70) {
    triggers.push(
      '**Replaying the moment**: Once you start the mental loop, it\'s hard to stop. The more you replay, the worse you feel.'
    );
  }

  if (scores.rejectionSensitivity?.percentile && scores.rejectionSensitivity.percentile > 70) {
    triggers.push(
      '**Perceived rejection**: Ambiguous social cues get interpreted as rejection, which confirms your worst fears and amplifies the pain.'
    );
  }

  if (scores.perfectionism?.percentile && scores.perfectionism.percentile > 70) {
    triggers.push(
      '**Making mistakes**: Errors feel like moral failures. One mistake can spiral into "I\'m incompetent at everything."'
    );
  }

  if (
    scores.emotionalAcceptance?.percentile &&
    scores.emotionalAcceptance.percentile < 35
  ) {
    triggers.push(
      '**Judging your emotions**: Feeling bad about feeling bad creates a secondary layer of suffering that magnifies the original pain.'
    );
  }

  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 35) {
    triggers.push(
      '**Acting on impulse**: Sending the text or saying the thing you regret creates new problems that compound the original upset.'
    );
  }

  if (scores.avoidantCoping?.percentile && scores.avoidantCoping.percentile > 65) {
    triggers.push(
      '**Avoiding the feeling**: Distraction works temporarily, but unprocessed emotions have a way of returning with interest.'
    );
  }

  if (triggers.length === 0) {
    triggers.push(
      '**Isolation**: Pulling away from support when you need it most can intensify difficult emotions.'
    );
  }

  return triggers.join('\n\n');
}
