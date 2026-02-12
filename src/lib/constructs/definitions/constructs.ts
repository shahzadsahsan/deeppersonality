/**
 * Construct definitions for all psychological domains measured in the assessment
 * Based on validated frameworks but using original proxy items
 */

import { ConstructDefinition } from '@/lib/types/assessment';

export const CONSTRUCTS: Record<string, ConstructDefinition> = {
  // Big Five Personality Traits
  openness: {
    id: 'openness',
    name: 'Openness to Experience',
    domain: 'personality',
    description:
      'Appreciation for art, emotion, adventure, unusual ideas, imagination, curiosity, and variety of experience',
    items: [], // Will be populated from items files
    facets: [
      {
        id: 'imagination',
        name: 'Imagination',
        description: 'Preference for novelty and variety over routine',
        items: [],
      },
      {
        id: 'artistic',
        name: 'Artistic Interests',
        description: 'Appreciation of art and beauty',
        items: [],
      },
      {
        id: 'intellectual',
        name: 'Intellectualism',
        description: 'Interest in abstract ideas and philosophical discussions',
        items: [],
      },
    ],
  },
  conscientiousness: {
    id: 'conscientiousness',
    name: 'Conscientiousness',
    domain: 'personality',
    description:
      'Tendency to be organized, responsible, and show self-discipline',
    items: [],
    facets: [
      {
        id: 'organization',
        name: 'Organization',
        description: 'Preference for order and planning',
        items: [],
      },
      {
        id: 'reliability',
        name: 'Reliability',
        description: 'Following through on commitments',
        items: [],
      },
      {
        id: 'self-discipline',
        name: 'Self-Discipline',
        description: 'Ability to resist distractions and stay focused',
        items: [],
      },
    ],
  },
  extraversion: {
    id: 'extraversion',
    name: 'Extraversion',
    domain: 'personality',
    description:
      'Energy derived from social interaction, assertiveness, and positive emotions',
    items: [],
    facets: [
      {
        id: 'sociability',
        name: 'Sociability',
        description: 'Enjoyment of social interaction',
        items: [],
      },
      {
        id: 'assertiveness',
        name: 'Assertiveness',
        description: 'Willingness to take charge and speak up',
        items: [],
      },
      {
        id: 'energy',
        name: 'Energy Level',
        description: 'Activity level and enthusiasm',
        items: [],
      },
    ],
  },
  agreeableness: {
    id: 'agreeableness',
    name: 'Agreeableness',
    domain: 'personality',
    description:
      'Tendency to be compassionate, cooperative, and considerate of others',
    items: [],
    facets: [
      {
        id: 'compassion',
        name: 'Compassion',
        description: 'Concern for others and empathy',
        items: [],
      },
      {
        id: 'trust',
        name: 'Trust',
        description: 'Belief in the good intentions of others',
        items: [],
      },
      {
        id: 'cooperation',
        name: 'Cooperation',
        description: 'Preference for harmony over conflict',
        items: [],
      },
    ],
  },
  neuroticism: {
    id: 'neuroticism',
    name: 'Emotional Stability',
    domain: 'personality',
    description:
      'Tendency to experience emotional stability vs. negative emotions',
    items: [],
    facets: [
      {
        id: 'anxiety',
        name: 'Anxiety Tendency',
        description: 'Frequency of worry and nervousness',
        items: [],
      },
      {
        id: 'mood',
        name: 'Mood Stability',
        description: 'Emotional volatility vs. stability',
        items: [],
      },
      {
        id: 'stress-reactivity',
        name: 'Stress Reactivity',
        description: 'Response to stressful situations',
        items: [],
      },
    ],
  },

  // Attachment Style
  attachmentAnxiety: {
    id: 'attachmentAnxiety',
    name: 'Attachment Anxiety',
    domain: 'attachment',
    description:
      'Worry about rejection and abandonment in close relationships',
    items: [],
  },
  attachmentAvoidance: {
    id: 'attachmentAvoidance',
    name: 'Attachment Avoidance',
    domain: 'attachment',
    description: 'Discomfort with intimacy and dependency on others',
    items: [],
  },

  // Emotion Regulation
  emotionalClarity: {
    id: 'emotionalClarity',
    name: 'Emotional Clarity',
    domain: 'emotionRegulation',
    description: 'Ability to identify and understand your emotions',
    items: [],
  },
  emotionalAcceptance: {
    id: 'emotionalAcceptance',
    name: 'Emotional Acceptance',
    domain: 'emotionRegulation',
    description: 'Acceptance of emotional experiences without judgment',
    items: [],
  },
  impulseControl: {
    id: 'impulseControl',
    name: 'Impulse Control',
    domain: 'emotionRegulation',
    description: 'Ability to control impulsive behaviors when upset',
    items: [],
  },
  rumination: {
    id: 'rumination',
    name: 'Rumination',
    domain: 'emotionRegulation',
    description: 'Tendency to repetitively think about negative experiences',
    items: [],
  },

  // Communication & Conflict
  conflictCompete: {
    id: 'conflictCompete',
    name: 'Competing Style',
    domain: 'communication',
    description: 'Assertive and uncooperative approach to conflict',
    items: [],
  },
  conflictCollaborate: {
    id: 'conflictCollaborate',
    name: 'Collaborating Style',
    domain: 'communication',
    description: 'Assertive and cooperative approach to conflict',
    items: [],
  },
  conflictCompromise: {
    id: 'conflictCompromise',
    name: 'Compromising Style',
    domain: 'communication',
    description: 'Moderate assertiveness and cooperation',
    items: [],
  },
  conflictAvoid: {
    id: 'conflictAvoid',
    name: 'Avoiding Style',
    domain: 'communication',
    description: 'Unassertive and uncooperative approach to conflict',
    items: [],
  },
  conflictAccommodate: {
    id: 'conflictAccommodate',
    name: 'Accommodating Style',
    domain: 'communication',
    description: 'Unassertive and cooperative approach to conflict',
    items: [],
  },

  // Coping Strategies
  problemFocusedCoping: {
    id: 'problemFocusedCoping',
    name: 'Problem-Focused Coping',
    domain: 'coping',
    description: 'Taking direct action to address stressors',
    items: [],
  },
  emotionFocusedCoping: {
    id: 'emotionFocusedCoping',
    name: 'Emotion-Focused Coping',
    domain: 'coping',
    description: 'Managing emotional reactions to stress',
    items: [],
  },
  avoidantCoping: {
    id: 'avoidantCoping',
    name: 'Avoidant Coping',
    domain: 'coping',
    description: 'Avoiding or denying stressors',
    items: [],
  },
  socialSupport: {
    id: 'socialSupport',
    name: 'Social Support Seeking',
    domain: 'coping',
    description: 'Reaching out to others for help and comfort',
    items: [],
  },

  // Love & Relating
  wordsOfAffirmation: {
    id: 'wordsOfAffirmation',
    name: 'Words of Affirmation',
    domain: 'loveStyle',
    description: 'Importance of verbal expressions of love',
    items: [],
  },
  qualityTime: {
    id: 'qualityTime',
    name: 'Quality Time',
    domain: 'loveStyle',
    description: 'Importance of undivided attention and togetherness',
    items: [],
  },
  physicalTouch: {
    id: 'physicalTouch',
    name: 'Physical Touch',
    domain: 'loveStyle',
    description: 'Importance of physical affection',
    items: [],
  },
  actsOfService: {
    id: 'actsOfService',
    name: 'Acts of Service',
    domain: 'loveStyle',
    description: 'Importance of helpful actions',
    items: [],
  },

  // Values
  selfDirection: {
    id: 'selfDirection',
    name: 'Self-Direction',
    domain: 'values',
    description: 'Valuing independence and autonomy',
    items: [],
  },
  benevolence: {
    id: 'benevolence',
    name: 'Benevolence',
    domain: 'values',
    description: 'Valuing helping and caring for others',
    items: [],
  },
  achievement: {
    id: 'achievement',
    name: 'Achievement',
    domain: 'values',
    description: 'Valuing personal success and competence',
    items: [],
  },
  security: {
    id: 'security',
    name: 'Security',
    domain: 'values',
    description: 'Valuing safety and stability',
    items: [],
  },

  // Cognitive Patterns
  perfectionism: {
    id: 'perfectionism',
    name: 'Perfectionism',
    domain: 'cognitivePatterns',
    description: 'Setting excessively high standards and self-criticism',
    items: [],
  },
  rejectionSensitivity: {
    id: 'rejectionSensitivity',
    name: 'Rejection Sensitivity',
    domain: 'cognitivePatterns',
    description: 'Anxious expectation and overreaction to rejection',
    items: [],
  },
  selfCompassion: {
    id: 'selfCompassion',
    name: 'Self-Compassion',
    domain: 'cognitivePatterns',
    description: 'Kindness toward oneself in difficult times',
    items: [],
  },
  uncertaintyTolerance: {
    id: 'uncertaintyTolerance',
    name: 'Uncertainty Tolerance',
    domain: 'cognitivePatterns',
    description: 'Comfort with ambiguity and unpredictability',
    items: [],
  },

  // Affect
  positiveAffect: {
    id: 'positiveAffect',
    name: 'Positive Affect',
    domain: 'affect',
    description: 'Baseline tendency to experience positive emotions',
    items: [],
  },
  negativeAffect: {
    id: 'negativeAffect',
    name: 'Negative Affect',
    domain: 'affect',
    description: 'Baseline tendency to experience negative emotions',
    items: [],
  },
  sensationSeeking: {
    id: 'sensationSeeking',
    name: 'Sensation Seeking',
    domain: 'affect',
    description: 'Desire for novel and intense experiences',
    items: [],
  },

  // Work Style (RIASEC)
  realistic: {
    id: 'realistic',
    name: 'Realistic (Doer)',
    domain: 'workStyle',
    description: 'Preference for hands-on, practical work',
    items: [],
  },
  investigative: {
    id: 'investigative',
    name: 'Investigative (Thinker)',
    domain: 'workStyle',
    description: 'Preference for analytical and scientific work',
    items: [],
  },
  artistic: {
    id: 'artistic',
    name: 'Artistic (Creator)',
    domain: 'workStyle',
    description: 'Preference for creative and expressive work',
    items: [],
  },
  social: {
    id: 'social',
    name: 'Social (Helper)',
    domain: 'workStyle',
    description: 'Preference for helping and teaching others',
    items: [],
  },
  enterprising: {
    id: 'enterprising',
    name: 'Enterprising (Persuader)',
    domain: 'workStyle',
    description: 'Preference for leading and influencing others',
    items: [],
  },
  conventional: {
    id: 'conventional',
    name: 'Conventional (Organizer)',
    domain: 'workStyle',
    description: 'Preference for structured and organized work',
    items: [],
  },

  // Wellbeing
  burnoutRisk: {
    id: 'burnoutRisk',
    name: 'Burnout Risk',
    domain: 'wellbeing',
    description: 'Vulnerability to exhaustion and detachment',
    items: [],
  },
  resilience: {
    id: 'resilience',
    name: 'Resilience',
    domain: 'wellbeing',
    description: 'Ability to bounce back from adversity',
    items: [],
  },
  loneliness: {
    id: 'loneliness',
    name: 'Loneliness',
    domain: 'wellbeing',
    description: 'Subjective feeling of social disconnection',
    items: [],
  },
};
