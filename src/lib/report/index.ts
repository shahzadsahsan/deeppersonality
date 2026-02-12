/**
 * Report generation system - Main exports
 *
 * Usage:
 * ```typescript
 * import { generateReport, generateSummaryCards } from '@/lib/report';
 *
 * const report = generateReport(scores, validity);
 * const cards = generateSummaryCards(scores);
 * ```
 */

export {
  generateReport,
  generateReportText,
  generateReportSummary,
} from './generator';

export {
  selectNarrative,
  selectDetailedNarrative,
  formatPercentile,
  getPercentileLabel,
  getComparisonPhrase,
  getIntensityModifier,
  buildTraitDescription,
} from './narrative-builder';

// Re-export individual template functions if needed
export { generateSnapshot } from './templates/snapshot';
export { generatePersonalityProfile } from './templates/personality';
export { generateAttachmentProfile } from './templates/attachment';
export { generateEmotionalLandscape } from './templates/emotional-landscape';
export { generateCommunicationProfile } from './templates/communication';
export { generateCopingProfile } from './templates/coping';
export { generateValuesProfile } from './templates/values';
export { generateWorkProfile } from './templates/work-environment';
export { generateGrowthEdges } from './templates/growth-edges';
export { generateBlindSpots } from './templates/blind-spots';
export { generateAIPrompts } from './templates/ai-prompts';

// Export summary cards
export { generateSummaryCards } from './summary-cards';
export type { SummaryCard } from './summary-cards';
