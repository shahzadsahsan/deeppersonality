"use client";

import { getLocalAssessmentRepository } from '@/lib/repositories/assessment-repository';
import { intakeSchema } from '@/lib/validation/schemas';
import { ItemResponse } from '@/lib/types/assessment';

const repo = getLocalAssessmentRepository();

function optionalValue(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export async function createAssessment(formData: FormData) {
  try {
    const validated = intakeSchema.parse({
      name: optionalValue(formData, 'name'),
      pronouns: optionalValue(formData, 'pronouns'),
      ageRange: optionalValue(formData, 'ageRange'),
      assessmentMode: (formData.get('assessmentMode') as string) || 'full_assessment',
      disclaimerAccepted: formData.get('disclaimerAccepted') === 'true',
    });

    const result = await repo.createAssessment({
      name: validated.name,
      pronouns: validated.pronouns,
      ageRange: validated.ageRange,
      mode: validated.assessmentMode,
    });
    return { success: true, token: result.token };
  } catch {
    return { success: false, error: 'Failed to create assessment' };
  }
}

export async function getAssessment(token: string) {
  try {
    const assessment = await repo.getAssessment(token);
    if (!assessment) {
      return { success: false, error: 'Assessment not found' };
    }
    return { success: true, assessment };
  } catch {
    return { success: false, error: 'Failed to fetch assessment' };
  }
}

export async function saveResponse(data: {
  token: string;
  response: ItemResponse;
  currentModule: number;
  currentItemId?: string;
}) {
  try {
    await repo.saveResponse(data.token, data.response, data.currentModule, data.currentItemId);
    return { success: true };
  } catch {
    return { success: false, error: 'Failed to save response' };
  }
}

export async function completeAssessment(token: string) {
  try {
    const updated = await repo.completeAssessment(token);
    if (!updated) {
      return { success: false, error: 'Assessment not found' };
    }
    return {
      success: true,
      scores: updated.scores,
      validity: updated.validityFlags,
      report: updated.reportData?.report,
      crisisDetection: updated.reportData?.crisisDetection,
    };
  } catch {
    return { success: false, error: 'Failed to complete assessment' };
  }
}

export async function deleteAssessment(token: string, confirmation: boolean) {
  if (!confirmation) {
    return { success: false, error: 'Confirmation required' };
  }
  try {
    const deleted = await repo.deleteAssessment(token);
    if (!deleted) {
      return { success: false, error: 'Assessment not found' };
    }
    return { success: true };
  } catch {
    return { success: false, error: 'Failed to delete assessment' };
  }
}
