/**
 * Cognitive Patterns Items (20 items)
 * Original proxy items based on Self-Compassion Scale, Rejection Sensitivity, and IUS concepts
 * Measures perfectionism, rejection sensitivity, self-compassion, and uncertainty tolerance
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const cognitivePatternsItems: AssessmentItem[] = [
  // PERFECTIONISM (5 items)
  {
    id: 'perfect_1',
    text: 'I set extremely high standards for myself.',
    construct: 'perfectionism',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'perfect_2',
    text: 'I feel like a failure if I do not meet my own expectations.',
    construct: 'perfectionism',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'perfect_3',
    text: 'I am comfortable with "good enough" rather than perfect.',
    construct: 'perfectionism',
    reversed: true,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'perfect_4',
    text: 'I have trouble finishing tasks because they never feel perfect.',
    construct: 'perfectionism',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'perfect_5',
    text: 'Small mistakes bother me more than they should.',
    construct: 'perfectionism',
    reversed: false,
    type: 'likert5',
    module: 8,
  },

  // REJECTION SENSITIVITY (5 items)
  {
    id: 'reject_1',
    text: 'I am very sensitive to signs that someone might be rejecting me.',
    construct: 'rejectionSensitivity',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'reject_2',
    text: 'I expect that others will not accept me.',
    construct: 'rejectionSensitivity',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'reject_3',
    text: 'I can handle social rejection without it affecting me deeply.',
    construct: 'rejectionSensitivity',
    reversed: true,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'reject_4',
    text: 'I often misinterpret neutral social cues as signs of disapproval.',
    construct: 'rejectionSensitivity',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'reject_5',
    text: 'I feel hurt easily when I perceive criticism from others.',
    construct: 'rejectionSensitivity',
    reversed: false,
    type: 'likert5',
    module: 8,
  },

  // SELF-COMPASSION (5 items)
  {
    id: 'selfcomp_1',
    text: 'I treat myself with kindness when I make mistakes.',
    construct: 'selfCompassion',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'selfcomp_2',
    text: 'I am harshly critical of myself when I fail.',
    construct: 'selfCompassion',
    reversed: true,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'selfcomp_3',
    text: 'I remind myself that struggles are a normal part of being human.',
    construct: 'selfCompassion',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'selfcomp_4',
    text: 'I beat myself up emotionally when I am going through a hard time.',
    construct: 'selfCompassion',
    reversed: true,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'selfcomp_5',
    text: 'I speak to myself with the same warmth I would offer a good friend.',
    construct: 'selfCompassion',
    reversed: false,
    type: 'likert5',
    module: 8,
  },

  // UNCERTAINTY TOLERANCE (5 items)
  {
    id: 'uncertain_1',
    text: 'I am comfortable with ambiguity and not knowing what will happen next.',
    construct: 'uncertaintyTolerance',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'uncertain_2',
    text: 'Uncertainty causes me significant stress.',
    construct: 'uncertaintyTolerance',
    reversed: true,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'uncertain_3',
    text: 'I can move forward even when I do not have all the information.',
    construct: 'uncertaintyTolerance',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'uncertain_4',
    text: 'I need to know exactly what is going to happen in order to feel at ease.',
    construct: 'uncertaintyTolerance',
    reversed: true,
    type: 'likert5',
    module: 8,
  },
  {
    id: 'uncertain_5',
    text: 'I see the unknown as an opportunity rather than a threat.',
    construct: 'uncertaintyTolerance',
    reversed: false,
    type: 'likert5',
    module: 8,
  },
];
