/**
 * Values Items (12 items)
 * Original proxy items based on Schwartz Personal Values Questionnaire concepts
 * Measures core life values and priorities
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const valuesItems: AssessmentItem[] = [
  // SELF-DIRECTION (3 items)
  {
    id: 'values_self_1',
    text: 'I value independence and the freedom to make my own choices.',
    construct: 'selfDirection',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_self_2',
    text: 'Creativity and exploring new ideas are important to me.',
    construct: 'selfDirection',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_self_3',
    text: 'I prioritize autonomy and self-determination in my life.',
    construct: 'selfDirection',
    reversed: false,
    type: 'likert5',
    module: 7,
  },

  // BENEVOLENCE (3 items)
  {
    id: 'values_benev_1',
    text: 'Helping others and contributing to their well-being is a core value for me.',
    construct: 'benevolence',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_benev_2',
    text: 'I care deeply about being loyal and supportive to those close to me.',
    construct: 'benevolence',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_benev_3',
    text: 'Making a positive difference in others\' lives matters more to me than personal gain.',
    construct: 'benevolence',
    reversed: false,
    type: 'likert5',
    module: 7,
  },

  // ACHIEVEMENT (3 items)
  {
    id: 'values_achiev_1',
    text: 'I strive for success and recognition in what I do.',
    construct: 'achievement',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_achiev_2',
    text: 'Demonstrating competence and accomplishing challenging goals is important to me.',
    construct: 'achievement',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_achiev_3',
    text: 'I value ambition and the drive to excel.',
    construct: 'achievement',
    reversed: false,
    type: 'likert5',
    module: 7,
  },

  // SECURITY (3 items)
  {
    id: 'values_secure_1',
    text: 'Stability and safety are foundational to how I live my life.',
    construct: 'security',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_secure_2',
    text: 'I value predictability and maintaining social order.',
    construct: 'security',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'values_secure_3',
    text: 'Having a sense of belonging and secure relationships is essential to me.',
    construct: 'security',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
];
