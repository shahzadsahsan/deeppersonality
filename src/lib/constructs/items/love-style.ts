/**
 * Love Style Items (12 items)
 * Original proxy items based on Love Languages concepts
 * Measures preferences for giving and receiving affection
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const loveStyleItems: AssessmentItem[] = [
  // WORDS OF AFFIRMATION (3 items)
  {
    id: 'love_words_1',
    text: 'I feel most loved when someone tells me they appreciate me.',
    construct: 'wordsOfAffirmation',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_words_2',
    text: 'Compliments and verbal encouragement mean a lot to me.',
    construct: 'wordsOfAffirmation',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_words_3',
    text: 'I show affection by expressing my feelings through words.',
    construct: 'wordsOfAffirmation',
    reversed: false,
    type: 'likert5',
    module: 7,
  },

  // QUALITY TIME (3 items)
  {
    id: 'love_time_1',
    text: 'I feel closest to people when we spend undivided attention together.',
    construct: 'qualityTime',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_time_2',
    text: 'Focused, uninterrupted time with someone shows me they care.',
    construct: 'qualityTime',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_time_3',
    text: 'I prioritize spending meaningful time with people I love.',
    construct: 'qualityTime',
    reversed: false,
    type: 'likert5',
    module: 7,
  },

  // PHYSICAL TOUCH (3 items)
  {
    id: 'love_touch_1',
    text: 'Physical affection like hugs or hand-holding makes me feel connected.',
    construct: 'physicalTouch',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_touch_2',
    text: 'I express care through physical gestures and closeness.',
    construct: 'physicalTouch',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_touch_3',
    text: 'A loving touch can comfort me more than words.',
    construct: 'physicalTouch',
    reversed: false,
    type: 'likert5',
    module: 7,
  },

  // ACTS OF SERVICE (3 items)
  {
    id: 'love_acts_1',
    text: 'I feel loved when someone does something helpful for me without being asked.',
    construct: 'actsOfService',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_acts_2',
    text: 'I show I care by taking on tasks or responsibilities for others.',
    construct: 'actsOfService',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
  {
    id: 'love_acts_3',
    text: 'Actions speak louder than words when it comes to affection.',
    construct: 'actsOfService',
    reversed: false,
    type: 'likert5',
    module: 7,
  },
];
