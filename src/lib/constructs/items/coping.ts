/**
 * Coping Style Items (16 items)
 * Original proxy items based on Brief COPE and CISS concepts
 * Measures adaptive and maladaptive coping strategies
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const copingItems: AssessmentItem[] = [
  // PROBLEM-FOCUSED COPING (4 items)
  {
    id: 'cope_problem_1',
    text: 'When stressed, I make a plan of action to address the problem.',
    construct: 'problemFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_problem_2',
    text: 'I take direct steps to solve issues that are bothering me.',
    construct: 'problemFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_problem_3',
    text: 'I break down big challenges into smaller, manageable tasks.',
    construct: 'problemFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_problem_4',
    text: 'I focus on what I can do to change difficult situations.',
    construct: 'problemFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },

  // EMOTION-FOCUSED COPING (4 items)
  {
    id: 'cope_emotion_1',
    text: 'When upset, I try to reframe the situation in a more positive light.',
    construct: 'emotionFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_emotion_2',
    text: 'I look for the silver lining when things go wrong.',
    construct: 'emotionFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_emotion_3',
    text: 'I accept that some things are beyond my control and focus on managing my feelings.',
    construct: 'emotionFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_emotion_4',
    text: 'I try to find meaning or learn from difficult experiences.',
    construct: 'emotionFocusedCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },

  // AVOIDANT COPING (4 items)
  {
    id: 'cope_avoid_1',
    text: 'I distract myself with other activities to avoid thinking about my problems.',
    construct: 'avoidantCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_avoid_2',
    text: 'I use substances or behaviors to numb uncomfortable feelings.',
    construct: 'avoidantCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_avoid_3',
    text: 'I pretend problems do not exist rather than dealing with them.',
    construct: 'avoidantCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_avoid_4',
    text: 'I give up trying to cope when things feel overwhelming.',
    construct: 'avoidantCoping',
    reversed: false,
    type: 'likert5',
    module: 6,
  },

  // SOCIAL SUPPORT (4 items)
  {
    id: 'cope_social_1',
    text: 'I reach out to friends or family when I need help coping.',
    construct: 'socialSupport',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_social_2',
    text: 'I talk through my feelings with people I trust.',
    construct: 'socialSupport',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_social_3',
    text: 'I seek advice or practical help from others when stressed.',
    construct: 'socialSupport',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
  {
    id: 'cope_social_4',
    text: 'I find comfort in spending time with supportive people.',
    construct: 'socialSupport',
    reversed: false,
    type: 'likert5',
    module: 6,
  },
];
