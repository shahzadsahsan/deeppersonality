/**
 * Coping Profile: How you handle stress
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { selectNarrative, formatPercentile } from '../narrative-builder';

export function generateCopingProfile(scores: AllScores): ReportSection {
  const problemFocused = scores.problemFocusedCoping?.percentile ?? 50;
  const emotionFocused = scores.emotionFocusedCoping?.percentile ?? 50;
  const avoidant = scores.avoidantCoping?.percentile ?? 50;
  const socialSupport = scores.socialSupport?.percentile ?? 50;

  const content = `
## How You Cope with Stress

Your go-to strategies when life gets hard.

### Problem-Focused Coping
**Score: ${formatPercentile(problemFocused)}**

${selectNarrative(problemFocused, {
    low: `You don't automatically jump to problem-solving when stressed. Taking action feels overwhelming, so you focus on managing emotions or avoiding the stressor entirely. This isn't laziness - sometimes problems feel too big to tackle, or you lack the energy to engage.`,
    average: `You take action when it's feasible, but you don't force problem-solving when you're too overwhelmed. You balance doing something about the problem with managing how you feel about it.`,
    high: `When stressed, you take action. You break down the problem, identify solutions, and start working toward them. Doing something - anything - feels better than sitting with uncertainty. This agency is powerful, but be careful not to over-function when the real need is to feel your feelings.`,
  })}

### Emotion-Focused Coping
**Score: ${formatPercentile(emotionFocused)}**

${selectNarrative(emotionFocused, {
    low: `Managing your emotional reaction to stress isn't your primary strategy. You're more likely to act on the problem or avoid it than to focus on regulating how you feel about it. This can leave you emotionally raw when problems can't be immediately solved.`,
    average: `You use emotion-focused strategies when needed - journaling, talking it through, reframing the situation. It's part of your toolkit but not your only tool.`,
    high: `You focus on managing your emotional response to stress. You reframe situations, practice self-compassion, and work to accept what you can't change. This emotional regulation protects your wellbeing, though sometimes you might need to also take action on the problem itself.`,
  })}

### Avoidant Coping
**Score: ${formatPercentile(avoidant)}**

${selectNarrative(avoidant, {
    low: `You face stress head-on. Avoidance isn't your pattern - you'd rather deal with something than let it loom. This directness prevents problems from festering, though it can also be exhausting to always confront rather than occasionally stepping back.`,
    average: `You avoid sometimes, but it's situational. Small stressors might get ignored; big ones get addressed. You're selective about what deserves immediate attention.`,
    high: `When overwhelmed, you distance yourself from the stressor. You distract, deny, or disengage. This creates temporary relief but often makes problems worse. What you avoid doesn't disappear - it compounds.

**Watch out for**: Using substances, excessive screen time, or other numbing strategies that provide short-term escape but long-term consequences.`,
  })}

### Social Support Seeking
**Score: ${formatPercentile(socialSupport)}**

${selectNarrative(socialSupport, {
    low: `You handle stress privately. Reaching out feels vulnerable or burdensome, so you process alone. This independence is a strength until it becomes isolation. Sometimes the support you need is available - you just don't ask for it.`,
    average: `You reach out sometimes, usually to specific people you trust deeply. You're selective about who you let see you struggling, which protects you but can also limit your support network.`,
    high: `You reach out when struggling. Talking to friends, family, or a therapist helps you process and feel less alone. Connection is your anchor. Just make sure you're not outsourcing all your emotional regulation - sometimes you need to sit with discomfort rather than immediately sharing it.`,
  })}

---

### Your Go-To Strategies When Stressed

${generateGoToStrategies(scores)}

### Adaptive Patterns to Leverage

${generateAdaptivePatterns(scores)}

### Maladaptive Patterns to Watch

${generateMaladaptivePatterns(scores)}
`;

  return {
    title: 'Coping Profile',
    content: content.trim(),
  };
}

function generateGoToStrategies(scores: AllScores): string {
  const strategies: string[] = [];

  if (scores.problemFocusedCoping?.percentile && scores.problemFocusedCoping.percentile > 60) {
    strategies.push('**Make a plan**: List out steps, tackle one thing at a time.');
  }

  if (scores.socialSupport?.percentile && scores.socialSupport.percentile > 60) {
    strategies.push('**Call someone**: Process out loud with a trusted person.');
  }

  if (scores.avoidantCoping?.percentile && scores.avoidantCoping.percentile > 60) {
    strategies.push('**Distract yourself**: Scroll, binge-watch, or find ways to not think about it.');
  }

  if (scores.emotionFocusedCoping?.percentile && scores.emotionFocusedCoping.percentile > 60) {
    strategies.push('**Journal or reframe**: Work through your feelings on paper or shift your perspective.');
  }

  if (scores.rumination?.percentile && scores.rumination.percentile > 70) {
    strategies.push('**Analyze endlessly**: Replay the situation, trying to figure out what went wrong (even when it doesn\'t help).');
  }

  if (strategies.length === 0) {
    strategies.push('**Mixed approach**: Your strategies vary depending on the stressor and context.');
  }

  return strategies.join('\n');
}

function generateAdaptivePatterns(scores: AllScores): string {
  const patterns: string[] = [];

  if (scores.problemFocusedCoping?.percentile && scores.problemFocusedCoping.percentile > 65) {
    patterns.push('**Taking action** on problems you can control reduces anxiety and builds agency.');
  }

  if (scores.emotionFocusedCoping?.percentile && scores.emotionFocusedCoping.percentile > 65 && scores.emotionalAcceptance?.percentile && scores.emotionalAcceptance.percentile > 60) {
    patterns.push('**Accepting emotions** without judgment lets them move through you rather than getting stuck.');
  }

  if (scores.socialSupport?.percentile && scores.socialSupport.percentile > 65) {
    patterns.push('**Reaching out for support** prevents isolation and provides perspective you can\'t access alone.');
  }

  if (scores.resilience?.percentile && scores.resilience.percentile > 65) {
    patterns.push('**Bouncing back** from setbacks without catastrophizing protects your mental health.');
  }

  if (scores.selfCompassion?.percentile && scores.selfCompassion.percentile > 65) {
    patterns.push('**Self-compassion** during difficult moments reduces shame and supports recovery.');
  }

  if (patterns.length === 0) {
    patterns.push('**Flexibility**: You adapt your strategies based on what the situation requires.');
  }

  return patterns.join('\n\n');
}

function generateMaladaptivePatterns(scores: AllScores): string {
  const patterns: string[] = [];

  if (scores.avoidantCoping?.percentile && scores.avoidantCoping.percentile > 70) {
    patterns.push('**Chronic avoidance** lets problems compound. What you don\'t address grows bigger.');
  }

  if (scores.rumination?.percentile && scores.rumination.percentile > 70) {
    patterns.push('**Rumination** masquerades as problem-solving but just reinforces distress without resolution.');
  }

  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 35) {
    patterns.push('**Impulsive reactions** when upset create new problems (sent messages, rash decisions, relationship damage).');
  }

  if (scores.selfCompassion?.percentile && scores.selfCompassion.percentile < 30) {
    patterns.push('**Self-criticism** when struggling adds shame on top of pain, making recovery harder.');
  }

  if (scores.socialSupport?.percentile && scores.socialSupport.percentile < 30 && scores.loneliness?.percentile && scores.loneliness.percentile > 60) {
    patterns.push('**Isolating** when you need support most creates a feedback loop of loneliness and struggle.');
  }

  if (scores.emotionalAcceptance?.percentile && scores.emotionalAcceptance.percentile < 35) {
    patterns.push('**Rejecting emotions** ("I shouldn\'t feel this way") creates secondary suffering and makes the original feeling worse.');
  }

  if (patterns.length === 0) {
    patterns.push('**Over-reliance on one strategy**: Flexibility matters. No single coping approach works in every situation.');
  }

  return patterns.join('\n\n');
}
