/**
 * Growth Edges: Areas for awareness (not flaws)
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';

export function generateGrowthEdges(scores: AllScores): ReportSection {
  const edges = identifyGrowthEdges(scores);

  const edgeDescriptions = edges.map((edge, index) => {
    return `### ${index + 1}. ${edge.title}

${edge.description}

**Watch out for**: ${edge.watchOut}

**What helps**: ${edge.whatHelps}`;
  });

  const content = `
## Growth Edges

Not flaws. Not problems to fix. Areas where your patterns can work against you if you're not aware.

${edgeDescriptions.join('\n\n---\n\n')}
`;

  return {
    title: 'Growth Edges',
    content: content.trim(),
  };
}

interface GrowthEdge {
  title: string;
  description: string;
  watchOut: string;
  whatHelps: string;
}

function identifyGrowthEdges(scores: AllScores): GrowthEdge[] {
  const edges: GrowthEdge[] = [];

  // Perfectionism
  if (scores.perfectionism?.percentile && scores.perfectionism.percentile > 75) {
    edges.push({
      title: 'Perfectionism That Paralyzes',
      description: `Your standards are sky-high. "Good enough" never feels good enough. You notice every flaw, every gap between your vision and reality. This drives excellence but also prevents completion. You revise endlessly, delay shipping, and exhaust yourself chasing an impossible standard.`,
      watchOut: `The project that never ships. The email you rewrite 10 times. The opportunity you miss because you weren't "ready." Perfectionism pretends to serve quality but often just serves fear of judgment.`,
      whatHelps: `Set "good enough" thresholds before you start. Ask: "At what point is this functional?" Ship the 80% version. Treat perfectionism as a feeling to notice, not a standard to meet.`,
    });
  }

  // High rejection sensitivity
  if (scores.rejectionSensitivity?.percentile && scores.rejectionSensitivity.percentile > 75) {
    edges.push({
      title: 'Rejection Sensitivity That Distorts Reality',
      description: `You're alert to any sign of rejection - a delayed text, a shift in tone, someone's distracted "uh-huh." Your brain interprets ambiguity as rejection and treats it as fact. You then react to the rejection you perceived, not the one that actually happened. This creates problems that weren't there.`,
      watchOut: `Assuming someone is upset when they're just busy. Withdrawing preemptively to avoid imagined rejection. Asking for reassurance so often that it creates the distance you feared.`,
      whatHelps: `Check the story your brain is telling. Ask directly: "I'm noticing [thing]. Am I reading that right?" Test assumptions before reacting to them.`,
    });
  }

  // Low self-compassion
  if (scores.selfCompassion?.percentile && scores.selfCompassion.percentile < 30) {
    edges.push({
      title: 'Self-Criticism That Masquerades as Motivation',
      description: `Your inner voice is harsh. When you struggle, it attacks: "You should know better." "Why can't you get it together?" You think this self-criticism will motivate you, but it usually just makes you feel worse. You'd never speak to a friend this way, but you accept it as normal self-talk.`,
      watchOut: `Shame spirals after mistakes. Avoiding challenges because failure feels like proof you're inadequate. Exhaustion from constant self-monitoring and criticism.`,
      whatHelps: `Notice the voice. Name it. Ask: "Would I say this to someone I care about?" Treat yourself like you'd treat a struggling friend - with understanding, not contempt.`,
    });
  }

  // High rumination
  if (scores.rumination?.percentile && scores.rumination.percentile > 75) {
    edges.push({
      title: 'Rumination That Feels Productive But Isn\'t',
      description: `You replay difficult moments endlessly, analyzing what went wrong and what you should have done differently. It feels like problem-solving, but it's not - you're just rehearsing pain. The loop doesn't lead to insight; it reinforces the wound.`,
      watchOut: `Lying awake replaying a conversation from three days ago. Feeling worse after "thinking it through." Missing the present because you're stuck in the past.`,
      whatHelps: `Set a "rumination timer" - give yourself 10 minutes to think it through, then deliberately shift focus. Write it down and close the notebook. Physical movement disrupts mental loops.`,
    });
  }

  // Avoidant coping
  if (scores.avoidantCoping?.percentile && scores.avoidantCoping.percentile > 75) {
    edges.push({
      title: 'Avoidance That Compounds Problems',
      description: `When something feels overwhelming, you distance yourself from it. You scroll, binge-watch, or find other ways to not think about it. The relief is immediate but temporary. Meanwhile, the thing you're avoiding grows bigger. Unopened emails, unresolved conflicts, unaddressed health concerns - all compounding.`,
      watchOut: `The problem that started small and became a crisis through neglect. The relationship that deteriorated because you never had the hard conversation. The mounting stress of knowing something needs attention but continuing to dodge it.`,
      whatHelps: `Break the avoided thing into the smallest possible first step. You don't have to solve it - just take one micro-action. Open the email. Send the text. Make the appointment. Momentum often follows.`,
    });
  }

  // People-pleasing (high agreeableness + high accommodation)
  if (
    scores.agreeableness?.percentile &&
    scores.agreeableness.percentile > 75 &&
    scores.conflictAccommodate?.percentile &&
    scores.conflictAccommodate.percentile > 70
  ) {
    edges.push({
      title: 'People-Pleasing That Erases You',
      description: `You mold yourself to what others need. You say yes when you mean no, agree when you disagree, and prioritize others' comfort over your own boundaries. You tell yourself you're being kind, but really you're avoiding the discomfort of disappointing someone. Over time, you lose track of what you actually want.`,
      watchOut: `Resentment building silently. Feeling exhausted from always accommodating. Realizing you've spent years living someone else's priorities. Relationships where your needs never get airtime.`,
      whatHelps: `Practice small "no's" in low-stakes situations. Notice the discomfort of boundary-setting and tolerate it. Remind yourself: advocating for your needs isn't selfish; it's necessary.`,
    });
  }

  // Anxious attachment patterns
  if (scores.attachmentAnxiety?.percentile && scores.attachmentAnxiety.percentile > 75) {
    edges.push({
      title: 'Protest Behaviors That Push People Away',
      description: `When you feel someone pulling back, your anxiety spikes. You reach out more - more texts, more questions, more bids for reassurance. You're trying to close the gap, but the intensity can push people further away. The more you protest, the more distance you create. It's a painful loop.`,
      watchOut: `Sending multiple texts when someone doesn't respond immediately. Needing constant reassurance that you're valued. Testing whether someone will stay ("If you loved me, you'd..."). Creating the abandonment you fear.`,
      whatHelps: `Pause before the third text. Sit with the discomfort of uncertainty. Self-soothe instead of immediately reaching out. Build tolerance for normal distance without catastrophizing.`,
    });
  }

  // Emotional avoidance (low emotional acceptance + avoidant coping)
  if (
    scores.emotionalAcceptance?.percentile &&
    scores.emotionalAcceptance.percentile < 35 &&
    scores.avoidantCoping?.percentile &&
    scores.avoidantCoping.percentile > 65
  ) {
    edges.push({
      title: 'Emotional Avoidance That Creates Bigger Explosions',
      description: `You don't like feeling bad, so you push emotions down or distract yourself from them. But unprocessed feelings don't disappear - they accumulate. Eventually, something small triggers a disproportionate reaction because you're not just responding to the present moment; you're releasing stored emotion.`,
      watchOut: `Exploding over something minor. Being told "you're overreacting" (you're not - you're reacting to a backlog). Feeling numb until suddenly you're overwhelmed.`,
      whatHelps: `Create space to feel in small doses before emotions reach crisis. Name feelings as they arise: "I'm frustrated." Journaling, therapy, or talking to safe people helps discharge emotion before it builds.`,
    });
  }

  // Impulsivity under stress
  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 30) {
    edges.push({
      title: 'Impulsive Reactions That Create New Problems',
      description: `When emotions spike, you act immediately. You send the text, say the thing, or make the decision before thinking it through. In the moment, it feels like you have to act - the urge is overwhelming. But the consequences (damaged relationships, regretted purchases, burned bridges) arrive after the impulse fades.`,
      watchOut: `Messages sent at 2am that you regret by morning. Quitting jobs or ending relationships in anger. Financial decisions made while upset. Words you can't take back.`,
      whatHelps: `Build in forced delays. Draft the text but don't send it yet. Sleep on big decisions. Ask: "Will I regret this tomorrow?" Give your prefrontal cortex time to catch up to your amygdala.`,
    });
  }

  // Burnout risk
  if (scores.burnoutRisk?.percentile && scores.burnoutRisk.percentile > 75) {
    edges.push({
      title: 'Burnout You Keep Ignoring',
      description: `You're exhausted, detached, and running on fumes. You know you need rest, but you keep pushing. Maybe you tell yourself you'll slow down "after this project." But there's always another project. The cost compounds - health issues, relationship strain, loss of joy in things that used to matter.`,
      watchOut: `Chronic fatigue. Cynicism about work that used to excite you. Illness that forces rest because you won't choose it. Relationships suffering because you have nothing left to give.`,
      whatHelps: `Treat rest as non-negotiable, not optional. Set hard boundaries on work hours. Address systemic causes (workload, lack of support) rather than just "self-caring" harder. Sometimes the answer is changing the situation, not enduring it better.`,
    });
  }

  // Return top 5 most relevant growth edges
  return edges.slice(0, 5);
}
