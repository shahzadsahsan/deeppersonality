/**
 * Work Style Items (18 items)
 * Original proxy items based on Holland RIASEC vocational interests
 * Measures career interest patterns and work environment preferences
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const workStyleItems: AssessmentItem[] = [
  // REALISTIC (3 items)
  {
    id: 'work_real_1',
    text: 'I enjoy working with tools, machines, or physical materials.',
    construct: 'realistic',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_real_2',
    text: 'I prefer hands-on, practical tasks over abstract work.',
    construct: 'realistic',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_real_3',
    text: 'I like working outdoors or in settings that involve physical activity.',
    construct: 'realistic',
    reversed: false,
    type: 'likert5',
    module: 9,
  },

  // INVESTIGATIVE (3 items)
  {
    id: 'work_invest_1',
    text: 'I enjoy analyzing data and solving complex problems.',
    construct: 'investigative',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_invest_2',
    text: 'I am drawn to research, science, or technical fields.',
    construct: 'investigative',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_invest_3',
    text: 'I like to understand how things work and explore new concepts.',
    construct: 'investigative',
    reversed: false,
    type: 'likert5',
    module: 9,
  },

  // ARTISTIC (3 items)
  {
    id: 'work_art_1',
    text: 'I thrive in creative environments where I can express myself.',
    construct: 'artistic',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_art_2',
    text: 'I enjoy work that involves design, writing, music, or visual arts.',
    construct: 'artistic',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_art_3',
    text: 'I value originality and innovation in my work.',
    construct: 'artistic',
    reversed: false,
    type: 'likert5',
    module: 9,
  },

  // SOCIAL (3 items)
  {
    id: 'work_social_1',
    text: 'I find fulfillment in helping, teaching, or supporting others.',
    construct: 'social',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_social_2',
    text: 'I prefer work that involves collaboration and interpersonal interaction.',
    construct: 'social',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_social_3',
    text: 'I am motivated by making a positive impact on people.',
    construct: 'social',
    reversed: false,
    type: 'likert5',
    module: 9,
  },

  // ENTERPRISING (3 items)
  {
    id: 'work_enter_1',
    text: 'I enjoy leading projects and influencing outcomes.',
    construct: 'enterprising',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_enter_2',
    text: 'I am drawn to business, sales, or entrepreneurial activities.',
    construct: 'enterprising',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_enter_3',
    text: 'I like taking risks and pursuing ambitious goals.',
    construct: 'enterprising',
    reversed: false,
    type: 'likert5',
    module: 9,
  },

  // CONVENTIONAL (3 items)
  {
    id: 'work_conv_1',
    text: 'I excel in structured environments with clear procedures.',
    construct: 'conventional',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_conv_2',
    text: 'I enjoy organizing information, managing details, and maintaining systems.',
    construct: 'conventional',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
  {
    id: 'work_conv_3',
    text: 'I value accuracy and efficiency in my work.',
    construct: 'conventional',
    reversed: false,
    type: 'likert5',
    module: 9,
  },
];
