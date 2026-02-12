/**
 * Attention Check Items (5 items)
 * Distributed across modules to detect careless responding
 * These have obvious correct answers to ensure participants are reading carefully
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const attentionCheckItems: AssessmentItem[] = [
  {
    id: 'attention_1',
    text: 'Please select "Strongly Agree" for this item to show you are reading carefully.',
    construct: 'attentionCheck',
    reversed: false,
    type: 'likert5',
    module: 2,
    attentionCheck: true,
  },
  {
    id: 'attention_2',
    text: 'I have never used a computer or smartphone in my entire life.',
    construct: 'attentionCheck',
    reversed: true, // Should be strongly disagreed with
    type: 'likert5',
    module: 4,
    attentionCheck: true,
  },
  {
    id: 'attention_3',
    text: 'To ensure quality responses, please select "Disagree" for this item.',
    construct: 'attentionCheck',
    reversed: false,
    type: 'likert5',
    module: 6,
    attentionCheck: true,
  },
  {
    id: 'attention_4',
    text: 'I can read minds and predict the future with perfect accuracy.',
    construct: 'attentionCheck',
    reversed: true, // Should be strongly disagreed with
    type: 'likert5',
    module: 7,
    attentionCheck: true,
  },
  {
    id: 'attention_5',
    text: 'If you are paying attention, please select "Neutral" for this item.',
    construct: 'attentionCheck',
    reversed: false,
    type: 'likert5',
    module: 9,
    attentionCheck: true,
  },
];
