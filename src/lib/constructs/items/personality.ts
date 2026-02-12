/**
 * Big Five Personality Items (40-45 items)
 * Original proxy items based on IPIP, NEO-FFI, and BFI-2 conceptual frameworks
 * DO NOT copy proprietary items directly
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const personalityItems: AssessmentItem[] = [
  // OPENNESS TO EXPERIENCE (9 items)
  // Imagination facet
  {
    id: 'open_1',
    text: 'I enjoy imagining different possibilities and scenarios in my mind.',
    construct: 'openness',
    facet: 'imagination',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'open_2',
    text: 'I prefer sticking to familiar routines rather than trying new things.',
    construct: 'openness',
    facet: 'imagination',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'open_3',
    text: 'I like to daydream and let my mind wander.',
    construct: 'openness',
    facet: 'imagination',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Artistic interests facet
  {
    id: 'open_4',
    text: 'I am moved by beautiful art, music, or poetry.',
    construct: 'openness',
    facet: 'artistic',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'open_5',
    text: 'I have little interest in artistic or creative activities.',
    construct: 'openness',
    facet: 'artistic',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'open_6',
    text: 'I enjoy exploring museums, galleries, or cultural events.',
    construct: 'openness',
    facet: 'artistic',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Intellectual curiosity facet
  {
    id: 'open_7',
    text: 'I enjoy discussing abstract ideas and theories.',
    construct: 'openness',
    facet: 'intellectual',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'open_8',
    text: 'I prefer practical discussions over philosophical ones.',
    construct: 'openness',
    facet: 'intellectual',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'open_9',
    text: 'I like to learn about topics outside my usual areas of knowledge.',
    construct: 'openness',
    facet: 'intellectual',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // CONSCIENTIOUSNESS (9 items)
  // Organization facet
  {
    id: 'cons_1',
    text: 'I keep my living and work spaces neat and organized.',
    construct: 'conscientiousness',
    facet: 'organization',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'cons_2',
    text: 'I often leave things scattered around until I need them.',
    construct: 'conscientiousness',
    facet: 'organization',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'cons_3',
    text: 'I make detailed plans before starting important tasks.',
    construct: 'conscientiousness',
    facet: 'organization',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Reliability facet
  {
    id: 'cons_4',
    text: 'When I commit to something, I follow through.',
    construct: 'conscientiousness',
    facet: 'reliability',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'cons_5',
    text: 'I sometimes forget about promises I have made.',
    construct: 'conscientiousness',
    facet: 'reliability',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'cons_6',
    text: 'People can count on me to meet deadlines.',
    construct: 'conscientiousness',
    facet: 'reliability',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Self-discipline facet
  {
    id: 'cons_7',
    text: 'I stay focused on my goals even when distractions arise.',
    construct: 'conscientiousness',
    facet: 'self-discipline',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'cons_8',
    text: 'I often procrastinate on tasks I find unpleasant.',
    construct: 'conscientiousness',
    facet: 'self-discipline',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'cons_9',
    text: 'I finish what I start, even if it gets difficult.',
    construct: 'conscientiousness',
    facet: 'self-discipline',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // EXTRAVERSION (9 items)
  // Sociability facet
  {
    id: 'extra_1',
    text: 'I feel energized when I spend time with groups of people.',
    construct: 'extraversion',
    facet: 'sociability',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'extra_2',
    text: 'I prefer spending time alone over being in social situations.',
    construct: 'extraversion',
    facet: 'sociability',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'extra_3',
    text: 'I enjoy meeting new people and making conversation.',
    construct: 'extraversion',
    facet: 'sociability',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Assertiveness facet
  {
    id: 'extra_4',
    text: 'I am comfortable taking charge in group situations.',
    construct: 'extraversion',
    facet: 'assertiveness',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'extra_5',
    text: 'I tend to let others lead rather than asserting my opinions.',
    construct: 'extraversion',
    facet: 'assertiveness',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'extra_6',
    text: 'I speak up when I have something to contribute.',
    construct: 'extraversion',
    facet: 'assertiveness',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Energy level facet
  {
    id: 'extra_7',
    text: 'I am usually enthusiastic and full of energy.',
    construct: 'extraversion',
    facet: 'energy',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'extra_8',
    text: 'I tend to be more reserved and low-key in my demeanor.',
    construct: 'extraversion',
    facet: 'energy',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'extra_9',
    text: 'I like environments that are lively and stimulating.',
    construct: 'extraversion',
    facet: 'energy',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // AGREEABLENESS (9 items)
  // Compassion facet
  {
    id: 'agree_1',
    text: "I feel genuine concern for other people's problems.",
    construct: 'agreeableness',
    facet: 'compassion',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'agree_2',
    text: "I don't spend much time thinking about others' feelings.",
    construct: 'agreeableness',
    facet: 'compassion',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'agree_3',
    text: 'I go out of my way to help someone in need.',
    construct: 'agreeableness',
    facet: 'compassion',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Trust facet
  {
    id: 'agree_4',
    text: 'I generally believe that people have good intentions.',
    construct: 'agreeableness',
    facet: 'trust',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'agree_5',
    text: 'I tend to be skeptical of others until they prove themselves.',
    construct: 'agreeableness',
    facet: 'trust',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'agree_6',
    text: 'I give people the benefit of the doubt.',
    construct: 'agreeableness',
    facet: 'trust',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Cooperation facet
  {
    id: 'agree_7',
    text: 'I try to avoid arguments and maintain harmony.',
    construct: 'agreeableness',
    facet: 'cooperation',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'agree_8',
    text: 'I am willing to challenge others when I disagree.',
    construct: 'agreeableness',
    facet: 'cooperation',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'agree_9',
    text: 'I prefer to find common ground rather than push my own agenda.',
    construct: 'agreeableness',
    facet: 'cooperation',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // NEUROTICISM / EMOTIONAL STABILITY (9 items)
  // Anxiety tendency facet
  {
    id: 'neuro_1',
    text: 'I often worry about things that might go wrong.',
    construct: 'neuroticism',
    facet: 'anxiety',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'neuro_2',
    text: 'I rarely feel anxious or nervous.',
    construct: 'neuroticism',
    facet: 'anxiety',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'neuro_3',
    text: 'Small problems can make me feel very stressed.',
    construct: 'neuroticism',
    facet: 'anxiety',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Mood stability facet
  {
    id: 'neuro_4',
    text: 'My mood can change quickly from one moment to the next.',
    construct: 'neuroticism',
    facet: 'mood',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'neuro_5',
    text: 'I maintain a stable emotional state throughout the day.',
    construct: 'neuroticism',
    facet: 'mood',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'neuro_6',
    text: 'Little things can trigger strong emotional reactions in me.',
    construct: 'neuroticism',
    facet: 'mood',
    reversed: false,
    type: 'likert5',
    module: 2,
  },

  // Stress reactivity facet
  {
    id: 'neuro_7',
    text: 'I remain calm under pressure.',
    construct: 'neuroticism',
    facet: 'stress-reactivity',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'neuro_8',
    text: 'Stressful situations make me feel overwhelmed.',
    construct: 'neuroticism',
    facet: 'stress-reactivity',
    reversed: false,
    type: 'likert5',
    module: 2,
  },
  {
    id: 'neuro_9',
    text: 'I bounce back quickly from difficult experiences.',
    construct: 'neuroticism',
    facet: 'stress-reactivity',
    reversed: true,
    type: 'likert5',
    module: 2,
  },
];
