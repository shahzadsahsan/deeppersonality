/**
 * Personality Profile: Big Five with facets
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { selectNarrative, formatPercentile, getComparisonPhrase } from '../narrative-builder';

export function generatePersonalityProfile(scores: AllScores): ReportSection {
  const sections = [
    generateOpennessSection(scores),
    generateConscientiousnessSection(scores),
    generateExtraversionSection(scores),
    generateAgreeablenessSection(scores),
    generateEmotionalStabilitySection(scores),
  ];

  const content = `
## The Big Five: Your Core Personality

Your personality structure - the stable patterns that shape how you think, feel, and behave.

${sections.join('\n\n---\n\n')}
`;

  return {
    title: 'Personality Profile',
    content: content.trim(),
  };
}

function generateOpennessSection(scores: AllScores): string {
  const openness = scores.openness;
  if (!openness) return '';

  const narrative = selectNarrative(openness.percentile, {
    low: `You prefer the familiar over the novel. Proven methods feel safer than experiments. You're practical-minded and skeptical of abstract theories that don't translate to real-world use. Art for art's sake doesn't grab you - you want things to have clear purpose. This groundedness serves you well in environments that reward reliability over innovation.`,
    average: `You balance curiosity with practicality. New ideas interest you when they're useful, but you don't chase novelty for its own sake. You can appreciate both creative thinking and proven approaches. You're open to different perspectives without being overly abstract. This balance lets you innovate when needed while staying grounded.`,
    high: `New ideas energize you. You're drawn to abstract concepts, philosophical questions, and creative pursuits. Routine feels stifling - you need variety and intellectual stimulation. You see connections others miss and question conventional wisdom. Art, music, and beauty move you. This openness fuels innovation but can make mundane tasks feel draining.`,
  });

  const facetContent = generateFacetDescriptions(openness);

  return `### Openness to Experience
**Your Score: ${formatPercentile(openness.percentile)}** (${getComparisonPhrase(openness.percentile)})

${narrative}

${facetContent}`;
}

function generateConscientiousnessSection(scores: AllScores): string {
  const cons = scores.conscientiousness;
  if (!cons) return '';

  const narrative = selectNarrative(cons.percentile, {
    low: `Structure doesn't come naturally. You prefer spontaneity to schedules and adapt in the moment rather than planning ahead. Deadlines can sneak up on you. Your workspace reflects your mind - organized chaos that makes sense to you but might puzzle others. This flexibility is a strength in fast-changing environments but can create friction when others expect predictability.`,
    average: `You can be organized when it matters but don't obsess over every detail. Deadlines get met, but you don't always give yourself a comfortable cushion. You balance planning with spontaneity - you'll make a to-do list but won't panic if it goes off track. This pragmatic approach works well in most settings.`,
    high: `Organization is your default mode. You plan ahead, follow through, and rarely miss deadlines. Your space is ordered, your commitments are tracked, and "good enough" rarely feels acceptable. Others rely on you because you deliver. This discipline is a superpower but can make it hard to relax when things aren't "handled."`,
  });

  const facetContent = generateFacetDescriptions(cons);

  return `### Conscientiousness
**Your Score: ${formatPercentile(cons.percentile)}** (${getComparisonPhrase(cons.percentile)})

${narrative}

${facetContent}`;
}

function generateExtraversionSection(scores: AllScores): string {
  const extra = scores.extraversion;
  if (!extra) return '';

  const narrative = selectNarrative(extra.percentile, {
    low: `You recharge in solitude. Social events can be draining, even when enjoyable. You prefer deep conversations with a few people over mingling in large groups. Quiet evenings at home feel restorative, not isolating. You don't need to be the center of attention - in fact, you actively avoid it. This introspective nature allows for deep thinking but can read as aloofness to others.`,
    average: `You're an ambivert - energized by social time but needing alone time to recharge. Large groups are fine in doses, but you prefer smaller gatherings. You can be social when the situation calls for it but don't seek constant stimulation. This balance makes you adaptable across different social contexts.`,
    high: `People energize you. You're comfortable in crowds, quick to start conversations, and at home in the spotlight. Silence feels awkward - you fill it. Being alone for too long drains you. You think out loud and process through interaction. This social energy makes you a natural connector but can overwhelm quieter people.`,
  });

  const facetContent = generateFacetDescriptions(extra);

  return `### Extraversion
**Your Score: ${formatPercentile(extra.percentile)}** (${getComparisonPhrase(extra.percentile)})

${narrative}

${facetContent}`;
}

function generateAgreeablenessSection(scores: AllScores): string {
  const agree = scores.agreeableness;
  if (!agree) return '';

  const narrative = selectNarrative(agree.percentile, {
    low: `You value honesty over harmony. You'll say the hard thing if it's true, even when it creates tension. Conflict doesn't scare you - sometimes it's necessary. You're skeptical of others' motives and don't assume good intentions. This directness gets results and commands respect, but it can bruise relationships if you're not careful.`,
    average: `You balance compassion with boundaries. You care about others but won't sacrifice yourself to keep the peace. You can be direct when needed but prefer collaboration to conflict. You're neither a pushover nor combative - you read the room and adjust. This flexibility serves you well across different relationship contexts.`,
    high: `Harmony matters deeply. You prioritize others' feelings and work hard to avoid conflict. You assume good intentions and give people the benefit of the doubt. Helping others comes naturally - sometimes at your own expense. People describe you as kind, warm, and easy to work with. This compassion builds trust but can lead to people-pleasing if you're not careful.`,
  });

  const facetContent = generateFacetDescriptions(agree);

  return `### Agreeableness
**Your Score: ${formatPercentile(agree.percentile)}** (${getComparisonPhrase(agree.percentile)})

${narrative}

${facetContent}`;
}

function generateEmotionalStabilitySection(scores: AllScores): string {
  const neuro = scores.neuroticism;
  if (!neuro) return '';

  // Note: Neuroticism is reverse-scored for display (higher raw score = less stable)
  // But we present it as "Emotional Stability" for user-friendliness
  const narrative = selectNarrative(neuro.percentile, {
    low: `Your emotions shift quickly and intensely. Small triggers can spark big reactions. What feels manageable one moment might feel overwhelming the next. You worry more than most and replay difficult moments in your mind. This emotional depth means you experience life vividly - both the highs and lows. You're not broken; you're sensitive to emotional nuance.`,
    average: `Your emotional life is neither extremely stable nor volatile. You have your ups and downs but generally stay on an even keel. Stress affects you but doesn't typically derail you. You experience anxiety and sadness sometimes but recover without too much difficulty. This emotional balance works well in most situations.`,
    high: `You're emotionally steady. It takes a lot to shake your equilibrium. Stress doesn't rattle you easily, and when difficult emotions arise, they don't linger long. You don't dwell on mistakes or replay awkward moments. This stability is a gift - you can stay calm when others panic. Just be aware it might make it harder to empathize with those who feel things more intensely.`,
  });

  const facetContent = generateFacetDescriptions(neuro);

  return `### Emotional Stability
**Your Score: ${formatPercentile(neuro.percentile)}** (${getComparisonPhrase(neuro.percentile)})

${narrative}

${facetContent}`;
}

function generateFacetDescriptions(constructScore: { facets?: Array<{ name: string; percentile: number }> }): string {
  if (!constructScore.facets || constructScore.facets.length === 0) {
    return '';
  }

  const facetLines = constructScore.facets.map((facet) => {
    const level =
      facet.percentile >= 70 ? 'High' : facet.percentile >= 30 ? 'Moderate' : 'Low';
    return `• **${facet.name}**: ${level} (${formatPercentile(facet.percentile)})`;
  });

  return `\n**Facet Breakdown:**\n${facetLines.join('\n')}`;
}
