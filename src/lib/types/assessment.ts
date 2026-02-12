/**
 * Core type definitions for the Deep Personality Assessment app
 */

// Assessment modes
export type AssessmentMode =
  | 'full_assessment'
  | 'personality_only'
  | 'personality_quick_5min';

export const ASSESSMENT_PACK_VERSION = 'v1';

// Assessment item types
export type ItemType = 'likert5' | 'scenario';
export type ItemScale = 1 | 2 | 3 | 4 | 5 | 0; // 0 for "Unsure"

export interface AssessmentItem {
  id: string;
  text: string;
  construct: string;
  facet?: string;
  reversed: boolean;
  type: ItemType;
  module: number;
  attentionCheck?: boolean;
  crisisFlag?: boolean; // Flag items related to depression/self-harm
}

export interface ItemResponse {
  itemId: string;
  value: ItemScale;
  timestamp: number;
}

export type ResponseMap = Record<string, ItemResponse>;

// Construct definitions
export interface FacetDefinition {
  id: string;
  name: string;
  description: string;
  items: string[];
}

export interface ConstructDefinition {
  id: string;
  name: string;
  domain: string;
  description: string;
  items: string[];
  facets?: FacetDefinition[];
  reversed?: string[];
}

// Scoring types
export interface FacetScore {
  facetId: string;
  name: string;
  rawScore: number;
  normalizedScore: number;
  percentile: number;
  interpretation: 'low' | 'average' | 'high';
}

export interface ConstructScore {
  constructId: string;
  name: string;
  rawScore: number;
  normalizedScore: number;
  percentile: number;
  tScore: number;
  interpretation: 'low' | 'average' | 'high';
  facets?: FacetScore[];
}

export interface AllScores {
  [constructId: string]: ConstructScore;
}

// Validity types
export interface ValidityReport {
  attentionChecksPassed: number;
  attentionChecksFailed: number;
  totalAttentionChecks: number;
  randomResponseFlag: boolean;
  extremeResponseFlag: boolean;
  acquiescenceFlag: boolean;
  timingFlag: boolean;
  consistencyIssues: string[];
  overallValid: boolean;
  warnings: string[];
  completionTimeMinutes: number;
}

// Report types
export interface ReportSection {
  title: string;
  content: string;
  subsections?: {
    title: string;
    content: string;
  }[];
}

export interface GeneratedReport {
  snapshot: ReportSection;
  personality: ReportSection;
  attachment: ReportSection;
  emotionalLandscape: ReportSection;
  communication: ReportSection;
  coping: ReportSection;
  values: ReportSection;
  workEnvironment: ReportSection;
  growthEdges: ReportSection;
  blindSpots: ReportSection;
  aiPrompts: string[];
  validityNote?: string;
}

// Summary card types
export type CardType =
  | 'work-with-me'
  | 'handle-stress'
  | 'communication-style'
  | 'emotional-triggers'
  | 'needs-when-upset'
  | 'strengths';

export interface SummaryCard {
  type: CardType;
  title: string;
  bullets: string[];
}

// Assessment status
export type AssessmentStatus = 'in_progress' | 'completed';

// Module definitions
export interface ModuleDefinition {
  id: number;
  name: string;
  description: string;
  instructions: string;
  estimatedMinutes: number;
  itemIds: string[];
}

export interface AssessmentConfig {
  mode: AssessmentMode;
  label: string;
  description: string;
  estimatedMinutes: number;
  modules: ModuleDefinition[];
  items: AssessmentItem[];
  enabledConstructs?: string[];
  timingValidityFloorMinutes: number;
}

// Intake data
export interface IntakeData {
  name?: string;
  pronouns?: string;
  ageRange?: string;
  assessmentMode?: AssessmentMode;
}

// Resume key types
export interface AnswerKeyV2Payload {
  mode: AssessmentMode;
  packVersion: string;
  exportedAt: string;
  currentModule: number;
  currentItemId?: string | null;
  responses: ResponseMap;
}

// Normalization tables
export interface NormEntry {
  rawScore: number;
  percentile: number;
  tScore: number;
}

export interface NormTable {
  constructId: string;
  minScore: number;
  maxScore: number;
  mean: number;
  sd: number;
  norms: NormEntry[];
}

// Crisis detection
export interface CrisisDetection {
  flagged: boolean;
  severity: 'low' | 'moderate' | 'high';
  concerningItems: string[];
  message: string;
}
