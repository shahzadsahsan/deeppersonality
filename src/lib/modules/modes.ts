import {
  AssessmentConfig,
  AssessmentItem,
  AssessmentMode,
  ModuleDefinition,
} from '@/lib/types/assessment';
import {
  allAssessmentItems,
  getItemsByModule,
  personalityItems,
  warmupItems,
  attentionCheckItems,
} from '@/lib/constructs/items';
import { personalityQuickItems } from '@/lib/constructs/items/personality-quick';

const FULL_MODULE_META: Omit<ModuleDefinition, 'itemIds'>[] = [
  {
    id: 1,
    name: 'Getting Started',
    description: 'A few easy questions to help you get comfortable with the assessment.',
    instructions: 'Answer honestly based on how you typically are, not how you wish to be.',
    estimatedMinutes: 2,
  },
  {
    id: 2,
    name: 'Your Personality Core',
    description: 'How you naturally approach the world, interact with others, and manage your life.',
    instructions: 'Rate each statement based on how true it is for you most of the time.',
    estimatedMinutes: 8,
  },
  {
    id: 3,
    name: 'How You Connect',
    description: 'Your patterns in close relationships and what you need from the people you care about.',
    instructions: 'Think about close relationships when answering.',
    estimatedMinutes: 5,
  },
  {
    id: 4,
    name: 'How You Feel',
    description: 'How you experience, understand, and manage your emotions.',
    instructions: 'Answer based on your typical emotional experiences over the past few months.',
    estimatedMinutes: 7,
  },
  {
    id: 5,
    name: 'How You Communicate',
    description: 'Your approach to conflict and difficult conversations.',
    instructions: 'Think about how you usually handle disagreements.',
    estimatedMinutes: 5,
  },
  {
    id: 6,
    name: 'How You Cope',
    description: 'The strategies you use when life gets stressful.',
    instructions: 'Think about what you typically do under stress.',
    estimatedMinutes: 4,
  },
  {
    id: 7,
    name: 'What Matters to You',
    description: 'Your core values and relationship priorities.',
    instructions: 'Reflect on what consistently matters most to you.',
    estimatedMinutes: 5,
  },
  {
    id: 8,
    name: 'Deeper Patterns',
    description: 'How you think about yourself and uncertainty.',
    instructions: 'These questions explore internal thought patterns.',
    estimatedMinutes: 5,
  },
  {
    id: 9,
    name: 'How You Work',
    description: 'Your ideal work environment and professional patterns.',
    instructions: 'Think about environments where you tend to thrive.',
    estimatedMinutes: 5,
  },
];

const fullModules: ModuleDefinition[] = FULL_MODULE_META.map((meta) => ({
  ...meta,
  itemIds: getItemsByModule(meta.id).map((item) => item.id),
}));

const personalityOnlyItems: AssessmentItem[] = [
  ...warmupItems,
  ...personalityItems,
  ...attentionCheckItems.filter((item) => item.module === 2),
];

const personalityOnlyModules: ModuleDefinition[] = [
  {
    id: 1,
    name: 'Getting Started',
    description: 'A short warm-up before the core personality battery.',
    instructions: 'Answer honestly based on your typical behavior.',
    estimatedMinutes: 2,
    itemIds: warmupItems.map((item) => item.id),
  },
  {
    id: 2,
    name: 'Big Five Personality',
    description: 'Your personality core using a focused trait battery.',
    instructions: 'Rate each statement from strongly disagree to strongly agree.',
    estimatedMinutes: 12,
    itemIds: personalityOnlyItems
      .filter((item) => item.module === 2)
      .map((item) => item.id),
  },
];

const quickModules: ModuleDefinition[] = [
  {
    id: 101,
    name: '5-Minute Personality Snapshot',
    description: 'A short Big Five snapshot designed for quick check-ins.',
    instructions: 'Use your typical baseline, not your best or worst day.',
    estimatedMinutes: 5,
    itemIds: personalityQuickItems.map((item) => item.id),
  },
];

const MODE_CONFIGS: Record<AssessmentMode, AssessmentConfig> = {
  full_assessment: {
    mode: 'full_assessment',
    label: 'Full Assessment',
    description: 'Complete multi-domain assessment (~40 minutes).',
    estimatedMinutes: 40,
    modules: fullModules,
    items: allAssessmentItems,
    timingValidityFloorMinutes: 20,
  },
  personality_only: {
    mode: 'personality_only',
    label: 'Personality Only',
    description: 'Big Five focused assessment with warm-up (~15 minutes).',
    estimatedMinutes: 15,
    modules: personalityOnlyModules,
    items: personalityOnlyItems,
    enabledConstructs: [
      'openness',
      'conscientiousness',
      'extraversion',
      'agreeableness',
      'neuroticism',
    ],
    timingValidityFloorMinutes: 8,
  },
  personality_quick_5min: {
    mode: 'personality_quick_5min',
    label: 'Quick 5-Minute Personality',
    description: 'Short Big Five snapshot (~5 minutes).',
    estimatedMinutes: 5,
    modules: quickModules,
    items: personalityQuickItems,
    enabledConstructs: [
      'openness',
      'conscientiousness',
      'extraversion',
      'agreeableness',
      'neuroticism',
    ],
    timingValidityFloorMinutes: 3,
  },
};

export function getAssessmentConfig(mode: AssessmentMode): AssessmentConfig {
  return MODE_CONFIGS[mode] ?? MODE_CONFIGS.full_assessment;
}

export function getItemsForMode(mode: AssessmentMode): AssessmentItem[] {
  return getAssessmentConfig(mode).items;
}

export function getModulesForMode(mode: AssessmentMode): ModuleDefinition[] {
  return getAssessmentConfig(mode).modules;
}

export function getModeConstructs(mode: AssessmentMode): string[] | undefined {
  return getAssessmentConfig(mode).enabledConstructs;
}

export const ASSESSMENT_MODE_OPTIONS = Object.values(MODE_CONFIGS).map((config) => ({
  mode: config.mode,
  label: config.label,
  description: config.description,
  estimatedMinutes: config.estimatedMinutes,
}));
