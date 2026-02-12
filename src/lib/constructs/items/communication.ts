/**
 * Communication & Conflict Style Items (18 items)
 * Original proxy items based on Thomas-Kilmann Conflict Mode Instrument concepts
 * Measures five conflict resolution styles
 */

import { AssessmentItem } from '@/lib/types/assessment';

export const communicationItems: AssessmentItem[] = [
  // COMPETE (4 items)
  {
    id: 'conflict_compete_1',
    text: 'In disagreements, I stand firm on my position.',
    construct: 'conflictCompete',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_compete_2',
    text: 'I will argue strongly for what I believe is right in a conflict.',
    construct: 'conflictCompete',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_compete_3',
    text: 'I try to win arguments rather than find middle ground.',
    construct: 'conflictCompete',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_compete_4',
    text: 'I am comfortable being assertive to get my way.',
    construct: 'conflictCompete',
    reversed: false,
    type: 'likert5',
    module: 5,
  },

  // COLLABORATE (4 items)
  {
    id: 'conflict_collab_1',
    text: 'I try to find solutions that fully satisfy both parties in a disagreement.',
    construct: 'conflictCollaborate',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_collab_2',
    text: 'I work with others to find creative solutions that address everyone\'s concerns.',
    construct: 'conflictCollaborate',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_collab_3',
    text: 'I dig into an issue with others to find the best outcome for all.',
    construct: 'conflictCollaborate',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_collab_4',
    text: 'I am willing to spend extra time to find win-win solutions.',
    construct: 'conflictCollaborate',
    reversed: false,
    type: 'likert5',
    module: 5,
  },

  // COMPROMISE (3 items)
  {
    id: 'conflict_compromise_1',
    text: 'I am comfortable splitting the difference to resolve conflicts quickly.',
    construct: 'conflictCompromise',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_compromise_2',
    text: 'I look for middle-ground solutions where everyone gives a little.',
    construct: 'conflictCompromise',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_compromise_3',
    text: 'I suggest fair trades or exchanges to reach agreement.',
    construct: 'conflictCompromise',
    reversed: false,
    type: 'likert5',
    module: 5,
  },

  // AVOID (4 items)
  {
    id: 'conflict_avoid_1',
    text: 'I prefer to sidestep disagreements when possible.',
    construct: 'conflictAvoid',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_avoid_2',
    text: 'I withdraw from conflicts rather than engage directly.',
    construct: 'conflictAvoid',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_avoid_3',
    text: 'I try to postpone difficult conversations as long as I can.',
    construct: 'conflictAvoid',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_avoid_4',
    text: 'I stay quiet during disagreements to keep the peace.',
    construct: 'conflictAvoid',
    reversed: false,
    type: 'likert5',
    module: 5,
  },

  // ACCOMMODATE (3 items)
  {
    id: 'conflict_accom_1',
    text: 'I go along with others\' preferences to preserve harmony.',
    construct: 'conflictAccommodate',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_accom_2',
    text: 'I set aside my own needs to satisfy others in a conflict.',
    construct: 'conflictAccommodate',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
  {
    id: 'conflict_accom_3',
    text: 'I yield to others\' viewpoints more often than standing my ground.',
    construct: 'conflictAccommodate',
    reversed: false,
    type: 'likert5',
    module: 5,
  },
];
