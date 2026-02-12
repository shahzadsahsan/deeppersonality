/**
 * Wellbeing Items (12 items)
 * Original proxy items based on Burnout, Resilience, and Loneliness scales
 * Measures current wellbeing indicators
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const wellbeingItems: AssessmentItem[] = [
  // BURNOUT RISK (4 items)
  {
    id: 'burnout_1',
    text: 'I feel emotionally drained by my daily responsibilities.',
    construct: 'burnoutRisk',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'burnout_2',
    text: 'I have enough energy to handle what I need to do.',
    construct: 'burnoutRisk',
    reversed: true,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'burnout_3',
    text: 'I feel cynical or detached from things that used to matter to me.',
    construct: 'burnoutRisk',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'burnout_4',
    text: 'I doubt my ability to accomplish meaningful things.',
    construct: 'burnoutRisk',
    reversed: false,
    type: 'likert5',
    module: 9,
  },

  // RESILIENCE (4 items)
  {
    id: 'resilience_1',
    text: 'I bounce back quickly from difficult experiences.',
    construct: 'resilience',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'resilience_2',
    text: 'It is hard for me to recover when something bad happens.',
    construct: 'resilience',
    reversed: true,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'resilience_3',
    text: 'I can handle whatever comes my way.',
    construct: 'resilience',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'resilience_4',
    text: 'I grow stronger through adversity.',
    construct: 'resilience',
    reversed: false,
    type: 'likert5',
    module: 9,
  },

  // LONELINESS (4 items)
  {
    id: 'loneliness_1',
    text: 'I often feel isolated from others.',
    construct: 'loneliness',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'loneliness_2',
    text: 'I have meaningful connections with people in my life.',
    construct: 'loneliness',
    reversed: true,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'loneliness_3',
    text: 'There is no one I can turn to when I need support.',
    construct: 'loneliness',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'loneliness_4',
    text: 'I feel like I belong in my social circles.',
    construct: 'loneliness',
    reversed: true,
    type: 'likert5',
    module: 9,
  },
];
