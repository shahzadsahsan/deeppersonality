/**
 * Attachment & Relating: How you connect with others
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { calculateAttachmentStyle } from '@/lib/scoring/engine';
import { formatPercentile } from '../narrative-builder';

export function generateAttachmentProfile(scores: AllScores): ReportSection {
  const style = calculateAttachmentStyle(scores);
  const anxiety = scores.attachmentAnxiety?.percentile ?? 50;
  const avoidance = scores.attachmentAvoidance?.percentile ?? 50;

  const styleDescription = getAttachmentStyleDescription(style, anxiety, avoidance);
  const needsSection = getRelationshipNeeds(style, anxiety, avoidance);
  const vulnerabilitiesSection = getCommonVulnerabilities(style, anxiety, avoidance);
  const triggersSection = getAttachmentTriggers(style, anxiety, avoidance);

  const content = `
## Attachment & Relating

How you form bonds and what you need to feel secure in close relationships.

### Your Attachment Pattern: ${style}

**Attachment Anxiety**: ${formatPercentile(anxiety)}
**Attachment Avoidance**: ${formatPercentile(avoidance)}

${styleDescription}

### What You Need in Relationships

${needsSection}

### Common Vulnerabilities

${vulnerabilitiesSection}

### What Triggers Insecurity

${triggersSection}
`;

  return {
    title: 'Attachment & Relating',
    content: content.trim(),
  };
}

function getAttachmentStyleDescription(
  style: string,
  anxiety: number,
  avoidance: number
): string {
  if (style === 'Secure' || style === 'Mixed/Secure-leaning') {
    return `You generally feel comfortable with intimacy and don't worry excessively about rejection. Closeness doesn't feel threatening, and you can ask for what you need without catastrophizing if you don't get it. You trust that people who care about you will show up, and you show up for them. This secure foundation makes relationships feel safer and more sustainable.

That said, even secure attachment has moments of doubt. You're human. Stress, past hurts, or relationship ruptures can temporarily activate anxiety or avoidance. The difference is you tend to return to baseline security once the moment passes.`;
  }

  if (style === 'Anxious/Preoccupied') {
    return `You crave closeness but worry it won't last. Relationships feel central to your sense of safety, but that same importance makes them feel fragile. You're alert to any sign of distance or disinterest, and small shifts in tone or availability can spark big worry. "Are they pulling away?" "Did I do something wrong?"

This isn't clinginess - it's hypervigilance born from past experiences where love felt conditional or unreliable. You seek reassurance often, and when you get it, relief is immediate but temporary. The worry returns. This pattern exhausts you and can exhaust your partners.

**Anxiety Score**: ${formatPercentile(anxiety)} - You worry more than most about rejection and abandonment.
**Avoidance Score**: ${formatPercentile(avoidance)} - Intimacy doesn't feel threatening to you; you want more, not less.`;
  }

  if (style === 'Dismissive/Avoidant') {
    return `Independence is your comfort zone. You value self-reliance and find it hard to fully open up, even to people you trust. Vulnerability feels risky - like handing someone ammunition. You can be in a relationship and still feel alone because true closeness requires exposure you're not comfortable with.

You might intellectually know someone cares, but feeling it emotionally is harder. When others want more closeness, you feel smothered. When they pull back, you feel relief. This isn't coldness - it's a protective strategy learned early when closeness wasn't safe or reliable.

**Anxiety Score**: ${formatPercentile(anxiety)} - You don't typically worry about rejection.
**Avoidance Score**: ${formatPercentile(avoidance)} - You're uncomfortable with deep vulnerability and dependency.`;
  }

  if (style === 'Fearful/Disorganized') {
    return `You want closeness and fear it simultaneously. Intimacy feels both desperately needed and terrifying. You move toward connection and then retreat when you get it. This push-pull dynamic confuses partners and exhausts you. "Come closer" and "don't get too close" exist in the same breath.

This isn't contradiction - it's conflict. Past experiences taught you that people who are supposed to be safe can also hurt you. So closeness activates both longing and panic. You want reassurance but distrust it when you receive it. You crave intimacy but feel trapped once you have it.

This is the hardest attachment pattern to live with because there's no clear path to comfort. Moving closer triggers avoidance; pulling back triggers anxiety. You're caught between two fears with no safe middle ground.

**Anxiety Score**: ${formatPercentile(anxiety)} - You worry intensely about rejection and abandonment.
**Avoidance Score**: ${formatPercentile(avoidance)} - Vulnerability also feels deeply unsafe.`;
  }

  return `Your attachment pattern falls between categories, showing elements of security with some anxious or avoidant tendencies depending on context.`;
}

function getRelationshipNeeds(style: string, anxiety: number, avoidance: number): string {
  if (style === 'Secure' || style === 'Mixed/Secure-leaning') {
    return `- **Consistency**: You need partners who show up reliably, not perfectly.
- **Communication**: Open dialogue about needs, boundaries, and repairs after conflict.
- **Autonomy and togetherness**: Space to be yourself and closeness to share life.
- **Trust**: A foundation where you don't have to monitor for signs of betrayal.`;
  }

  if (style === 'Anxious/Preoccupied') {
    return `- **Reassurance**: Frequent reminders that you matter and aren't being abandoned. Not just words - consistent presence.
- **Responsiveness**: Partners who reply to texts, show up when they say they will, and notice when you're struggling.
- **Explicit communication**: "I love you" isn't implied - you need to hear it said.
- **Patience**: Partners who understand your anxiety isn't about them and don't punish you for needing more than others might.

What helps: Partners who are secure, consistent, and comfortable with emotional expression. What doesn't: Avoidant partners who need lots of space or dismissive types who see your needs as "too much."`;
  }

  if (style === 'Dismissive/Avoidant') {
    return `- **Space**: Room to breathe without feeling smothered or monitored.
- **Independence**: The freedom to handle things on your own without being questioned or criticized for not asking for help.
- **Low pressure**: Partners who don't demand constant emotional disclosure or label your need for solitude as "pulling away."
- **Respect for boundaries**: When you say you need time alone, it's honored, not taken personally.

What helps: Partners who are secure, self-sufficient, and don't need constant closeness. What doesn't: Anxiously attached partners who interpret your need for space as rejection.`;
  }

  if (style === 'Fearful/Disorganized') {
    return `- **Patience and consistency**: Partners who stay steady when you push and pull, without taking it personally.
- **Gentle invitations to closeness**: Not demands or ultimatums, but safe opportunities to open up at your pace.
- **Explicit reassurance**: You need to hear "I'm not leaving" and see evidence of it.
- **Therapy-aware partners**: Ideally someone who understands trauma responses and won't personalize your fear.

What helps: Secure partners who can hold space for ambivalence without getting frustrated. What doesn't: Anyone who demands you "just trust them" or gets defensive when you oscillate.`;
  }

  return `- Clear communication about needs and boundaries
- Consistency and reliability from partners
- Space to be yourself while staying connected`;
}

function getCommonVulnerabilities(style: string, anxiety: number, avoidance: number): string {
  if (style === 'Secure' || style === 'Mixed/Secure-leaning') {
    return `Even with secure attachment, you can still:
- Become anxious under extreme stress (job loss, grief, major transitions)
- Struggle with partners who have insecure attachment patterns
- Find yourself people-pleasing if you grew up prioritizing others' needs
- Avoid conflict if you learned harmony was paramount

Security isn't invulnerability - it's the ability to return to baseline after disruption.`;
  }

  if (style === 'Anxious/Preoccupied') {
    return `- **Protest behaviors**: When you feel distance, you amplify your bids for attention - more texts, more questions, more emotional intensity. This often pushes people away rather than bringing them closer.
- **Losing yourself in relationships**: Your sense of self can blur into "we." Your mood depends on theirs. Their withdrawal feels like an existential threat.
- **Tolerating poor treatment**: You'll accept breadcrumbs of affection rather than risk being alone. "Some connection is better than none" becomes your operating system.
- **Ruminating after conflict**: You replay interactions endlessly, analyzing every word for signs of rejection.

**Watch out for**: Pursuing avoidant partners who activate your anxiety, then blaming yourself for "being too much."`;
  }

  if (style === 'Dismissive/Avoidant') {
    return `- **Emotional unavailability**: You can be physically present but emotionally absent. Partners feel like they're on the outside of your inner world.
- **Deactivating strategies**: When someone gets too close, you find reasons to create distance - focusing on their flaws, pulling back, or ending things preemptively.
- **Difficulty receiving care**: When someone tries to comfort you, it feels uncomfortable. You'd rather handle it alone.
- **Idealizing independence**: You might unconsciously choose unavailable partners or pick fights when things get too intimate, then tell yourself "relationships aren't worth it."

**Watch out for**: Missing opportunities for real connection because vulnerability feels too risky.`;
  }

  if (style === 'Fearful/Disorganized') {
    return `- **Push-pull dynamics**: You initiate closeness and then panic when you get it. Partners feel confused and exhausted by the inconsistency.
- **Self-sabotage**: Right when things are going well, you might create conflict or find reasons to leave. Abandonment feels inevitable, so you trigger it to regain control.
- **High reactivity**: Small moments of distance can feel catastrophic. Your nervous system is on high alert for danger.
- **Difficulty trusting repair**: Even after conflict is resolved, you struggle to believe things are okay. The other shoe always feels like it's about to drop.

**Watch out for**: Relationships that re-traumatize you because your nervous system can't distinguish between past danger and present safety.`;
  }

  return `- Challenges with vulnerability and emotional expression
- Difficulty asking for what you need
- Patterns that repeat across relationships`;
}

function getAttachmentTriggers(style: string, anxiety: number, avoidance: number): string {
  if (style === 'Anxious/Preoccupied') {
    return `Things that spike your anxiety:
- Delayed text responses (even if there's a good reason)
- Changes in routine or tone ("You seem distant today")
- Cancellations or last-minute plan changes
- Signs your partner needs space or wants to "do their own thing"
- Conflict without immediate resolution
- Any reminder that your partner has a life outside the relationship

Your brain interprets normal distance as the beginning of the end.`;
  }

  if (style === 'Dismissive/Avoidant') {
    return `Things that make you pull back:
- Requests for emotional vulnerability ("How are you *really* feeling?")
- Partners who want frequent check-ins or constant texting
- Feeling like someone is monitoring your whereabouts or activities
- Being told you're "emotionally unavailable" or "shut down"
- Expectations that you'll share every thought or feeling
- Conflict that requires deep emotional processing

Your brain interprets intimacy as loss of autonomy.`;
  }

  if (style === 'Fearful/Disorganized') {
    return `Things that activate both anxiety and avoidance:
- Getting exactly what you asked for (closeness feels suffocating once you have it)
- Conflict (you want to repair but also want to run)
- Emotional vulnerability (you crave it and fear it simultaneously)
- Signs of partner's frustration (confirms your fear you're "too much" or "too broken")
- Moments of deep intimacy (immediately followed by panic)

Your brain can't decide if closeness is the solution or the problem.`;
  }

  return `Triggers vary by context, but watch for moments when you feel:
- Overwhelmed by demands for closeness
- Anxious about distance or disconnection
- Uncertain about whether you can trust someone`;
}
