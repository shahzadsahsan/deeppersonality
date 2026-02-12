/**
 * Central export file for all assessment items
 * Total items: ~210 (target: 180-220)
 */

import { AssessmentItem } from '@/lib/types/assessment';
import { personalityItems } from './personality';
import { attachmentItems } from './attachment';
import { emotionRegulationItems } from './emotion-regulation';
import { affectItems } from './affect';
import { communicationItems } from './communication';
import { copingItems } from './coping';
import { loveStyleItems } from './love-style';
import { valuesItems } from './values';
import { cognitivePatternsItems } from './cognitive-patterns';
import { workStyleItems } from './work-style';
import { wellbeingItems } from './wellbeing';
import { warmupItems } from './warmup';
import { attentionCheckItems } from './attention-checks';
import { personalityQuickItems } from './personality-quick';

// Combine all items
export const allAssessmentItems: AssessmentItem[] = [
  ...warmupItems,              // Module 1: 10 items
  ...personalityItems,         // Module 2: 45 items
  ...attachmentItems,          // Module 3: 20 items
  ...emotionRegulationItems,   // Module 4: 24 items
  ...affectItems,              // Module 4: 12 items
  ...communicationItems,       // Module 5: 18 items
  ...copingItems,              // Module 6: 16 items
  ...loveStyleItems,           // Module 7: 12 items
  ...valuesItems,              // Module 7: 12 items
  ...cognitivePatternsItems,   // Module 8: 20 items
  ...workStyleItems,           // Module 9: 18 items
  ...wellbeingItems,           // Module 9: 12 items
  ...attentionCheckItems,      // Distributed: 5 items
];

// Export individual item sets
export {
  warmupItems,
  personalityItems,
  attachmentItems,
  emotionRegulationItems,
  affectItems,
  communicationItems,
  copingItems,
  loveStyleItems,
  valuesItems,
  cognitivePatternsItems,
  workStyleItems,
  wellbeingItems,
  attentionCheckItems,
  personalityQuickItems,
};

// Item counts by module
export const itemCountsByModule = {
  1: warmupItems.length,
  2: personalityItems.length + attentionCheckItems.filter(i => i.module === 2).length,
  3: attachmentItems.length,
  4: emotionRegulationItems.length + affectItems.length + attentionCheckItems.filter(i => i.module === 4).length,
  5: communicationItems.length,
  6: copingItems.length + attentionCheckItems.filter(i => i.module === 6).length,
  7: loveStyleItems.length + valuesItems.length + attentionCheckItems.filter(i => i.module === 7).length,
  8: cognitivePatternsItems.length,
  9: workStyleItems.length + wellbeingItems.length + attentionCheckItems.filter(i => i.module === 9).length,
};

// Total counts
export const itemStats = {
  total: allAssessmentItems.length,
  attentionChecks: attentionCheckItems.length,
  crisisFlags: allAssessmentItems.filter(i => i.crisisFlag).length,
  byModule: itemCountsByModule,
};

// Helper function to get items by module
export const getItemsByModule = (moduleNumber: number): AssessmentItem[] => {
  return allAssessmentItems.filter(item => item.module === moduleNumber);
};

// Helper function to get items by construct
export const getItemsByConstruct = (constructId: string): AssessmentItem[] => {
  return allAssessmentItems.filter(item => item.construct === constructId);
};

// Helper function to get attention check items
export const getAttentionCheckItems = (): AssessmentItem[] => {
  return allAssessmentItems.filter(item => item.attentionCheck === true);
};

// Helper function to get crisis flag items
export const getCrisisFlagItems = (): AssessmentItem[] => {
  return allAssessmentItems.filter(item => item.crisisFlag === true);
};
