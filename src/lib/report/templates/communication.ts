/**
 * Communication & Conflict: How you handle disagreements
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { getDominantConflictStyle } from '@/lib/scoring/engine';
import { formatPercentile } from '../narrative-builder';

export function generateCommunicationProfile(scores: AllScores): ReportSection {
  const dominantStyle = getDominantConflictStyle(scores);

  const styleDescription = getConflictStyleDescription(dominantStyle, scores);
  const underStress = getUnderStressPatterns(scores);
  const repairPatterns = getRepairPatterns(scores);
  const communicationNeeds = getCommunicationNeeds(scores);

  const content = `
## Communication & Conflict

How you navigate disagreements and what you need in difficult conversations.

### Your Primary Conflict Style: ${dominantStyle}

${styleDescription}

### Under Stress, You Tend To:

${underStress}

### How You Repair After Conflict

${repairPatterns}

### What You Need in Difficult Conversations

${communicationNeeds}
`;

  return {
    title: 'Communication & Conflict',
    content: content.trim(),
  };
}

function getConflictStyleDescription(style: string, scores: AllScores): string {
  const compete = scores.conflictCompete?.percentile ?? 50;
  const collaborate = scores.conflictCollaborate?.percentile ?? 50;
  const compromise = scores.conflictCompromise?.percentile ?? 50;
  const avoid = scores.conflictAvoid?.percentile ?? 50;
  const accommodate = scores.conflictAccommodate?.percentile ?? 50;

  const styleDescriptions: Record<string, string> = {
    Competing: `**Competing Style** (${formatPercentile(compete)})

You advocate strongly for your position. Winning matters - not out of ego, but because you believe your perspective is correct. You're direct, assertive, and don't back down easily. This serves you well when quick decisions are needed or when you're standing up for something important.

**Strengths**: Decisive, clear about boundaries, willing to advocate for yourself or others.
**Watch out for**: Steamrolling others, damaging relationships, missing collaborative solutions.

This style works when: Speed is critical, you have expertise others don't, or someone needs to take charge.
This style fails when: Relationships matter more than being right, or others disengage because they feel unheard.`,

    Collaborating: `**Collaborating Style** (${formatPercentile(collaborate)})

You seek win-win solutions where everyone's needs are met. Conflict isn't about victory - it's about finding a better answer together. You're willing to dig into differences, listen deeply, and creative problem-solve until you find something that works for all parties.

**Strengths**: Builds trust, generates creative solutions, preserves relationships.
**Watch out for**: Taking too long, exhausting yourself trying to please everyone, getting stuck in endless discussion.

This style works when: The relationship matters, there's time to explore options, and both parties are invested in mutual success.
This style fails when: Time is short, power imbalances exist, or the other party isn't interested in collaboration.`,

    Compromising: `**Compromising Style** (${formatPercentile(compromise)})

You find the middle ground. Everyone gives a little, everyone gets a little. It's pragmatic - you don't need the perfect solution, just one that moves things forward. You're willing to let go of some of what you want if it means resolving the conflict efficiently.

**Strengths**: Efficient, fair-minded, reduces tension quickly.
**Watch out for**: Settling too fast, missing better solutions, building resentment if you compromise more than others.

This style works when: Time is limited, stakes are moderate, and quick resolution matters more than optimal outcomes.
This style fails when: Core values are at stake, or when one party consistently compromises more than the other.`,

    Avoiding: `**Avoiding Style** (${formatPercentile(avoid)})

You sidestep conflict when possible. Tension is uncomfortable, so you'd rather let things cool down than engage while emotions are high. Sometimes this is wisdom (not every battle is worth fighting). Sometimes it's fear (you're worried about making things worse).

**Strengths**: Prevents escalation, allows time for cooling off, conserves energy for conflicts that matter.
**Watch out for**: Unresolved issues festering, others feeling dismissed, problems growing bigger through neglect.

This style works when: The issue is trivial, emotions are too high for productive conversation, or you need time to gather your thoughts.
This style fails when: The issue is important, the other person needs acknowledgment, or avoidance becomes your default.`,

    Accommodating: `**Accommodating Style** (${formatPercentile(accommodate)})

You prioritize the other person's needs over your own to preserve harmony. "It's fine" becomes your default, even when it's not fine. You give in to keep the peace, maintain the relationship, or avoid being seen as difficult.

**Strengths**: Builds goodwill, shows flexibility, reduces immediate tension.
**Watch out for**: Losing yourself in relationships, building resentment, teaching others your needs don't matter.

This style works when: The issue matters more to the other person, the relationship is more important than the specific outcome, or you genuinely don't have strong preferences.
This style fails when: Your needs consistently go unmet, you're accommodating out of fear rather than generosity, or resentment builds silently.`,
  };

  return styleDescriptions[style] || 'Your conflict style varies by situation.';
}

function getUnderStressPatterns(scores: AllScores): string {
  const patterns: string[] = [];

  const impulseControl = scores.impulseControl?.percentile ?? 50;
  const emotionalStability = scores.neuroticism?.percentile ?? 50;
  const agreeableness = scores.agreeableness?.percentile ?? 50;
  const avoidance = scores.conflictAvoid?.percentile ?? 50;

  if (impulseControl < 40) {
    patterns.push(
      '**React impulsively**: Say things you regret, send heated messages, or escalate before thinking.'
    );
  }

  if (emotionalStability < 40) {
    patterns.push(
      '**Get overwhelmed quickly**: Small conflicts feel enormous. Your nervous system goes from zero to crisis mode.'
    );
  }

  if (avoidance > 65) {
    patterns.push(
      '**Shut down or withdraw**: You go silent, leave the conversation, or change the subject to escape the tension.'
    );
  }

  if (agreeableness > 70) {
    patterns.push(
      '**Over-apologize**: Take on blame that isn\'t yours to keep the peace, even when you\'re not at fault.'
    );
  }

  if (agreeableness < 35) {
    patterns.push(
      '**Double down**: Defend your position more aggressively, unwilling to concede any ground.'
    );
  }

  if (scores.rumination?.percentile && scores.rumination.percentile > 70) {
    patterns.push(
      '**Replay the conversation endlessly**: Obsess over what was said and what you should have said.'
    );
  }

  if (patterns.length === 0) {
    patterns.push(
      '**Vary your response**: Your stress reactions depend on the situation and who you\'re in conflict with.'
    );
  }

  return patterns.join('\n\n');
}

function getRepairPatterns(scores: AllScores): string {
  const agreeableness = scores.agreeableness?.percentile ?? 50;
  const avoidance = scores.conflictAvoid?.percentile ?? 50;
  const collaborate = scores.conflictCollaborate?.percentile ?? 50;

  if (agreeableness > 65 && collaborate > 60) {
    return `You're good at repair. You initiate conversations to clear the air, apologize when appropriate, and actively work to restore connection. You don't let ruptures fester - you address them directly. This emotional labor strengthens relationships, though it can be exhausting if you're always the one initiating repair.`;
  }

  if (avoidance > 65) {
    return `Repair is hard for you. After conflict, you'd rather pretend it didn't happen and move on. You hope time will smooth things over without needing to revisit the moment. This works sometimes, but unaddressed ruptures can create invisible distance in relationships.`;
  }

  if (agreeableness < 40) {
    return `You repair by moving forward, not by processing. You don't see the point in rehashing what went wrong - you'd rather focus on solving the problem and moving on. This pragmatism is efficient but can leave others feeling like the emotional impact wasn't acknowledged.`;
  }

  return `You repair when the moment feels right. You're willing to revisit difficult conversations if needed, but you don't force it. You balance the need to process with the need to move forward.`;
}

function getCommunicationNeeds(scores: AllScores): string {
  const needs: string[] = [];

  if (scores.attachmentAnxiety?.percentile && scores.attachmentAnxiety.percentile > 65) {
    needs.push(
      '**Reassurance during conflict**: "I\'m upset, but I\'m not leaving" helps you stay grounded when emotions spike.'
    );
  }

  if (scores.emotionalClarity?.percentile && scores.emotionalClarity.percentile > 65) {
    needs.push(
      '**Time to articulate your thoughts**: You need space to identify what you\'re feeling before you can communicate it clearly.'
    );
  }

  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 40) {
    needs.push(
      '**Built-in pause buttons**: "Let\'s take a break and come back to this" prevents regrettable escalation.'
    );
  }

  if (scores.agreeableness?.percentile && scores.agreeableness.percentile > 70) {
    needs.push(
      '**Permission to disagree**: You need to hear that advocating for yourself won\'t destroy the relationship.'
    );
  }

  if (scores.conflictAvoid?.percentile && scores.conflictAvoid.percentile > 65) {
    needs.push(
      '**Gentle on-ramps to hard conversations**: Abrupt confrontations shut you down. Softer openings help you engage.'
    );
  }

  if (needs.length === 0) {
    needs.push(
      '**Clear, direct communication**: Say what you mean. Hints and subtext create confusion.'
    );
    needs.push(
      '**Willingness to repair**: Conflict is normal. What matters is coming back together after.'
    );
  }

  return needs.join('\n\n');
}
