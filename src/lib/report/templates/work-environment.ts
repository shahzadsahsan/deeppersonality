/**
 * Work & Environment: Career interests and work style
 */

import { AllScores, ReportSection } from '@/lib/types/assessment';
import { getTopRIASECInterests } from '@/lib/scoring/engine';
import { formatPercentile } from '../narrative-builder';

export function generateWorkProfile(scores: AllScores): ReportSection {
  const topInterests = getTopRIASECInterests(scores, 3);
  const interestDescriptions = generateInterestDescriptions(topInterests, scores);
  const idealEnvironments = generateIdealEnvironments(scores);
  const collaborationStyle = generateCollaborationStyle(scores);
  const motivationDrivers = generateMotivationDrivers(scores);
  const workHazards = generateWorkHazards(scores);

  const content = `
## Work & Environment

Where you thrive professionally and what to watch out for.

### Your Top Career Interests (RIASEC)

${interestDescriptions}

### Ideal Work Environments

${idealEnvironments}

### How You Collaborate

${collaborationStyle}

### What Motivates You at Work

${motivationDrivers}

### Work Hazards to Watch

${workHazards}
`;

  return {
    title: 'Work & Environment',
    content: content.trim(),
  };
}

function generateInterestDescriptions(
  interests: string[],
  scores: AllScores
): string {
  const descriptions: Record<string, string> = {
    'Realistic (Doer)': `**Realistic (Doer)** - ${formatPercentile(scores.realistic?.percentile ?? 50)}

You like hands-on, practical work with tangible results. You're drawn to building, fixing, or working with tools and machines. Desk work can feel stifling - you need to move, make, and see concrete outcomes. Careers in trades, engineering, athletics, or outdoor work appeal.`,

    'Investigative (Thinker)': `**Investigative (Thinker)** - ${formatPercentile(scores.investigative?.percentile ?? 50)}

You're analytical and curious, drawn to research, problem-solving, and understanding complex systems. You like work that requires deep thinking and expertise. Science, data analysis, strategy, or academic roles fit your intellectual bent.`,

    'Artistic (Creator)': `**Artistic (Creator)** - ${formatPercentile(scores.artistic?.percentile ?? 50)}

Creative expression and originality drive you. You're drawn to work that allows for imagination, aesthetics, and innovation. Structure feels constraining - you need freedom to explore and create. Design, writing, art, music, or creative strategy roles resonate.`,

    'Social (Helper)': `**Social (Helper)** - ${formatPercentile(scores.social?.percentile ?? 50)}

You're motivated by helping, teaching, or supporting others. Work feels meaningful when it improves people's lives. You're drawn to education, counseling, healthcare, social work, or any role where human connection is central.`,

    'Enterprising (Persuader)': `**Enterprising (Persuader)** - ${formatPercentile(scores.enterprising?.percentile ?? 50)}

You're energized by leading, influencing, and driving results. You like taking charge, pitching ideas, and making things happen. Sales, management, entrepreneurship, or leadership roles suit your ambitious, action-oriented nature.`,

    'Conventional (Organizer)': `**Conventional (Organizer)** - ${formatPercentile(scores.conventional?.percentile ?? 50)}

You thrive in structured, organized environments with clear processes. You're detail-oriented and reliable, drawn to work that values accuracy and systems. Accounting, administration, operations, or data management roles fit your orderly approach.`,
  };

  return interests.map((interest) => descriptions[interest] || interest).join('\n\n');
}

function generateIdealEnvironments(scores: AllScores): string {
  const environments: string[] = [];

  if (scores.extraversion?.percentile && scores.extraversion.percentile > 65) {
    environments.push('**Collaborative and social**: Open offices, team projects, frequent interaction energize you.');
  } else if (scores.extraversion?.percentile && scores.extraversion.percentile < 40) {
    environments.push('**Quiet and autonomous**: Deep work time, minimal interruptions, and control over your schedule matter.');
  }

  if (scores.openness?.percentile && scores.openness.percentile > 70) {
    environments.push('**Creative and flexible**: Room for experimentation, innovation, and non-traditional approaches.');
  }

  if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile > 70) {
    environments.push('**Structured and goal-oriented**: Clear expectations, deadlines, and measurable outcomes.');
  } else if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile < 40) {
    environments.push('**Flexible and adaptive**: Room for spontaneity, shifting priorities, and minimal bureaucracy.');
  }

  if (scores.selfDirection?.percentile && scores.selfDirection.percentile > 70) {
    environments.push('**Autonomous**: You need control over how you work, not micromanagement.');
  }

  if (scores.security?.percentile && scores.security.percentile > 70) {
    environments.push('**Stable and predictable**: Consistent income, clear career path, and low uncertainty.');
  }

  if (environments.length === 0) {
    environments.push('**Balanced**: You can adapt to various work environments depending on the role and team.');
  }

  return environments.join('\n\n');
}

function generateCollaborationStyle(scores: AllScores): string {
  const extraversion = scores.extraversion?.percentile ?? 50;
  const agreeableness = scores.agreeableness?.percentile ?? 50;
  const collaborate = scores.conflictCollaborate?.percentile ?? 50;

  if (extraversion > 65 && agreeableness > 65) {
    return `You're a natural team player. You build rapport easily, prioritize group harmony, and energize collaborative work. People enjoy working with you. Just watch that you don't over-commit to others' needs at the expense of your own priorities.`;
  }

  if (extraversion < 40 && agreeableness > 65) {
    return `You collaborate well in small groups but prefer depth over breadth. You're supportive and cooperative but need time alone to recharge. Large team settings can drain you even when the work is good.`;
  }

  if (extraversion > 65 && agreeableness < 40) {
    return `You're direct and assertive in teams. You speak up, challenge ideas, and drive momentum. People respect your clarity but might find you intense. You're more focused on results than feelings, which works in fast-paced environments.`;
  }

  if (collaborate > 70) {
    return `You seek win-win outcomes and value everyone's input. You're patient with process and committed to finding solutions that work for all parties. This builds trust but can slow decision-making.`;
  }

  return `You're flexible in teams - collaborative when needed, independent when it makes sense. You adapt your style based on the project and people involved.`;
}

function generateMotivationDrivers(scores: AllScores): string {
  const drivers: string[] = [];

  if (scores.achievement?.percentile && scores.achievement.percentile > 70) {
    drivers.push('**Mastery and progress**: Seeing improvement and hitting goals motivates you.');
  }

  if (scores.selfDirection?.percentile && scores.selfDirection.percentile > 70) {
    drivers.push('**Autonomy**: Control over your work and freedom to make decisions matters deeply.');
  }

  if (scores.benevolence?.percentile && scores.benevolence.percentile > 70) {
    drivers.push('**Impact on others**: Knowing your work helps people gives you purpose.');
  }

  if (scores.security?.percentile && scores.security.percentile > 70) {
    drivers.push('**Stability and security**: Predictable income and low risk keep you engaged.');
  }

  if (scores.openness?.percentile && scores.openness.percentile > 70) {
    drivers.push('**Novelty and learning**: New challenges and intellectual stimulation prevent boredom.');
  }

  if (scores.extraversion?.percentile && scores.extraversion.percentile > 70) {
    drivers.push('**Social interaction**: Working with people energizes you more than solo work.');
  }

  if (drivers.length === 0) {
    drivers.push('**Multiple factors**: You\'re motivated by a combination of achievement, autonomy, and meaningful work.');
  }

  return drivers.join('\n');
}

function generateWorkHazards(scores: AllScores): string {
  const hazards: string[] = [];

  if (scores.burnoutRisk?.percentile && scores.burnoutRisk.percentile > 70) {
    hazards.push('**Burnout risk**: You\'re running on empty. Chronic stress and exhaustion are present. Sustainable pace isn\'t optional - it\'s essential.');
  }

  if (scores.perfectionism?.percentile && scores.perfectionism.percentile > 75) {
    hazards.push('**Perfectionism paralysis**: Projects can feel never "done enough." You might delay shipping or over-work details that don\'t matter.');
  }

  if (scores.agreeableness?.percentile && scores.agreeableness.percentile > 75) {
    hazards.push('**Over-functioning for others**: You take on work that isn\'t yours to keep the peace or help colleagues, leaving your own priorities unmet.');
  }

  if (scores.conflictAvoid?.percentile && scores.conflictAvoid.percentile > 70) {
    hazards.push('**Avoiding necessary feedback**: You might let problems fester rather than having difficult conversations, which compounds issues.');
  }

  if (scores.impulseControl?.percentile && scores.impulseControl.percentile < 35) {
    hazards.push('**Reactive decisions**: Sending heated emails or making snap choices when frustrated can damage professional relationships.');
  }

  if (scores.conscientiousness?.percentile && scores.conscientiousness.percentile < 35) {
    hazards.push('**Deadline struggles**: Procrastination and last-minute scrambles can hurt your reputation and create unnecessary stress.');
  }

  if (hazards.length === 0) {
    hazards.push('**Balance**: Your main challenge is maintaining sustainable work-life balance and not overcommitting.');
  }

  return hazards.join('\n\n');
}
