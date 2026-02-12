/**
 * Backward-compatible module helpers now backed by mode config.
 */

import { ModuleDefinition } from '@/lib/types/assessment';
import { getModulesForMode } from '@/lib/modules/modes';

export const MODULE_DEFINITIONS: ModuleDefinition[] = getModulesForMode('full_assessment');

export function getModuleById(id: number): ModuleDefinition | undefined {
  return MODULE_DEFINITIONS.find((moduleDef) => moduleDef.id === id);
}

export function getTotalEstimatedMinutes(): number {
  return MODULE_DEFINITIONS.reduce((sum, moduleDef) => sum + moduleDef.estimatedMinutes, 0);
}

export function getTotalItemCount(): number {
  return MODULE_DEFINITIONS.reduce((sum, moduleDef) => sum + moduleDef.itemIds.length, 0);
}

export function getProgressPercentage(currentModule: number, currentItemInModule: number): number {
  let completedItems = 0;

  for (let i = 1; i < currentModule; i++) {
    const moduleDef = getModuleById(i);
    if (moduleDef) {
      completedItems += moduleDef.itemIds.length;
    }
  }

  completedItems += currentItemInModule;

  const totalItems = getTotalItemCount();
  return Math.round((completedItems / totalItems) * 100);
}
