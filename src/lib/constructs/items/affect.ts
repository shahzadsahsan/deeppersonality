/**
 * Affect Items (12 items)
 * Original proxy items based on PANAS (Positive and Negative Affect Schedule) concepts
 * Measures baseline emotional tendencies and sensation seeking
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const affectItems: AssessmentItem[] = [
  // POSITIVE AFFECT (4 items)
  {
    id: 'pos_affect_1',
    text: 'I generally experience positive emotions like joy and enthusiasm.',
    construct: 'positiveAffect',
    reversed: false,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'pos_affect_2',
    text: 'I feel energetic and excited about life most days.',
    construct: 'positiveAffect',
    reversed: false,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'pos_affect_3',
    text: 'I rarely feel cheerful or upbeat.',
    construct: 'positiveAffect',
    reversed: true,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'pos_affect_4',
    text: 'I find joy in everyday moments.',
    construct: 'positiveAffect',
    reversed: false,
    type: 'likert5',
    module: 4,
  },

  // NEGATIVE AFFECT (4 items)
  {
    id: 'neg_affect_1',
    text: 'I often experience feelings of worry or nervousness.',
    construct: 'negativeAffect',
    reversed: false,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'neg_affect_2',
    text: 'I tend to feel irritable or upset more easily than others.',
    construct: 'negativeAffect',
    reversed: false,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'neg_affect_3',
    text: 'I rarely experience negative emotions like sadness or frustration.',
    construct: 'negativeAffect',
    reversed: true,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'neg_affect_4',
    text: 'Feelings of distress or unease are common for me.',
    construct: 'negativeAffect',
    reversed: false,
    type: 'likert5',
    module: 4,
  },

  // SENSATION SEEKING (4 items)
  {
    id: 'sensation_1',
    text: 'I enjoy activities that are exciting and unpredictable.',
    construct: 'sensationSeeking',
    reversed: false,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'sensation_2',
    text: 'I prefer safe, familiar experiences over risky new ones.',
    construct: 'sensationSeeking',
    reversed: true,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'sensation_3',
    text: 'I seek out intense or thrilling experiences.',
    construct: 'sensationSeeking',
    reversed: false,
    type: 'likert5',
    module: 4,
  },
  {
    id: 'sensation_4',
    text: 'I like trying new things that push me outside my comfort zone.',
    construct: 'sensationSeeking',
    reversed: false,
    type: 'likert5',
    module: 4,
  },
];
