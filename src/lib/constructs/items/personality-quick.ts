import { AssessmentItem } from '@/lib/types/assessment';

/**
 * 5-minute Big Five short-form item bank (20 items, 4 per trait).
 */
export const personalityQuickItems: AssessmentItem[] = [
  // Openness
  {
    id: 'q_open_1',
    text: 'I enjoy exploring ideas that challenge my current views.',
    construct: 'openness',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_open_2',
    text: 'I prefer practical routines over experimenting with new approaches.',
    construct: 'openness',
    reversed: true,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_open_3',
    text: 'I am drawn to art, creativity, or imaginative experiences.',
    construct: 'openness',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_open_4',
    text: 'I rarely seek out unfamiliar topics or perspectives.',
    construct: 'openness',
    reversed: true,
    type: 'likert5',
    module: 101,
  },

  // Conscientiousness
  {
    id: 'q_cons_1',
    text: 'I plan ahead and stay organized in my responsibilities.',
    construct: 'conscientiousness',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_cons_2',
    text: 'I often delay important tasks until the last minute.',
    construct: 'conscientiousness',
    reversed: true,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_cons_3',
    text: 'People can rely on me to follow through on commitments.',
    construct: 'conscientiousness',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_cons_4',
    text: 'My work habits are usually inconsistent and scattered.',
    construct: 'conscientiousness',
    reversed: true,
    type: 'likert5',
    module: 101,
  },

  // Extraversion
  {
    id: 'q_extra_1',
    text: 'Social interaction gives me energy.',
    construct: 'extraversion',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_extra_2',
    text: 'I usually keep to myself in group settings.',
    construct: 'extraversion',
    reversed: true,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_extra_3',
    text: 'I am comfortable speaking up in conversations.',
    construct: 'extraversion',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_extra_4',
    text: 'I prefer low-stimulation environments most of the time.',
    construct: 'extraversion',
    reversed: true,
    type: 'likert5',
    module: 101,
  },

  // Agreeableness
  {
    id: 'q_agree_1',
    text: 'I try to understand others\' feelings before reacting.',
    construct: 'agreeableness',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_agree_2',
    text: 'I tend to be skeptical of people\'s intentions.',
    construct: 'agreeableness',
    reversed: true,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_agree_3',
    text: 'I value cooperation more than winning arguments.',
    construct: 'agreeableness',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_agree_4',
    text: 'I can be harsh when someone disagrees with me.',
    construct: 'agreeableness',
    reversed: true,
    type: 'likert5',
    module: 101,
  },

  // Neuroticism / emotional stability polarity
  {
    id: 'q_neuro_1',
    text: 'I worry more than most people.',
    construct: 'neuroticism',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_neuro_2',
    text: 'I stay calm when situations become stressful.',
    construct: 'neuroticism',
    reversed: true,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_neuro_3',
    text: 'My mood can shift quickly under pressure.',
    construct: 'neuroticism',
    reversed: false,
    type: 'likert5',
    module: 101,
  },
  {
    id: 'q_neuro_4',
    text: 'Setbacks rarely shake me for long.',
    construct: 'neuroticism',
    reversed: true,
    type: 'likert5',
    module: 101,
  },
];
