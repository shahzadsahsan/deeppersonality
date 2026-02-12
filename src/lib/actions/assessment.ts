'use server';

/**
 * Server actions for assessment CRUD operations
 */

import { createId } from '@paralleldrive/cuid2';
import { prisma } from '@/lib/db/prisma';
import {
  intakeSchema,
  saveResponseSchema,
  completeAssessmentSchema,
  deleteAssessmentSchema,
} from '@/lib/validation/schemas';
import {
  ASSESSMENT_PACK_VERSION,
  AssessmentMode,
  GeneratedReport,
  ItemResponse,
  ResponseMap,
  ValidityReport,
} from '@/lib/types/assessment';
import { scoreAllConstructs } from '@/lib/scoring/engine';
import { checkValidity } from '@/lib/scoring/validity';
import { generateReport } from '@/lib/report/generator';
import { detectCrisis } from '@/lib/safety/crisis-detection';
import { revalidatePath } from 'next/cache';
import { normalizeResponses, responseMapToArray } from '@/lib/utils/responses';
import { getAssessmentConfig } from '@/lib/modules/modes';

function parseJsonOrNull<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function normalizeMode(mode: string | null | undefined): AssessmentMode {
  if (
    mode === 'full_assessment' ||
    mode === 'personality_only' ||
    mode === 'personality_quick_5min'
  ) {
    return mode;
  }
  return 'full_assessment';
}

function generateModeAwareReport(
  mode: AssessmentMode,
  scores: Record<string, any>,
  validity: ValidityReport
): GeneratedReport {
  if (mode === 'full_assessment') {
    return generateReport(scores, validity);
  }

  const percentile = (id: string) => scores[id]?.percentile ?? 50;
  const profile = [
    `Openness: ${percentile('openness')}`,
    `Conscientiousness: ${percentile('conscientiousness')}`,
    `Extraversion: ${percentile('extraversion')}`,
    `Agreeableness: ${percentile('agreeableness')}`,
    `Neuroticism: ${percentile('neuroticism')}`,
  ].join('\n');

  const makeSection = (title: string, content: string) => ({ title, content });

  return {
    snapshot: makeSection('Snapshot', `Big Five profile (${mode}):\n${profile}`),
    personality: makeSection('Personality', `Your responses indicate this trait profile:\n${profile}`),
    attachment: makeSection('Attachment', 'Attachment-specific modules were not included in this assessment mode.'),
    emotionalLandscape: makeSection('Emotional Landscape', 'Emotion-regulation modules were not included in this assessment mode.'),
    communication: makeSection('Communication', 'Communication modules were not included in this assessment mode.'),
    coping: makeSection('Coping', 'Coping modules were not included in this assessment mode.'),
    values: makeSection('Values', 'Values modules were not included in this assessment mode.'),
    workEnvironment: makeSection('Work Environment', 'Work-style modules were not included in this assessment mode.'),
    growthEdges: makeSection('Growth Edges', 'Use the Big Five profile above as your primary reflection baseline.'),
    blindSpots: makeSection('Blind Spots', 'This shorter mode is directional and should be interpreted as a quick snapshot.'),
    aiPrompts: [
      `Based on this Big Five profile:\n${profile}\nGive me 5 practical behavior adjustments for work this week.`,
      `Using this profile:\n${profile}\nExplain my stress pattern and one intervention per trait.`,
    ],
    validityNote: validity.overallValid ? undefined : validity.warnings[0],
  };
}

/**
 * Create a new assessment from intake data
 */
export async function createAssessment(formData: FormData) {
  try {
    const getOptionalString = (key: string) => {
      const value = formData.get(key);
      if (typeof value !== 'string') return undefined;
      const trimmed = value.trim();
      return trimmed.length > 0 ? trimmed : undefined;
    };

    const rawData = {
      name: getOptionalString('name'),
      pronouns: getOptionalString('pronouns'),
      ageRange: getOptionalString('ageRange'),
      assessmentMode: (formData.get('assessmentMode') as string) || 'full_assessment',
      disclaimerAccepted: formData.get('disclaimerAccepted') === 'true',
    };

    const validated = intakeSchema.parse(rawData);

    const importedResponsesStr = formData.get('importedResponses') as string | null;
    const importedModuleStr = formData.get('importedModule') as string | null;
    const importedCurrentItemId = formData.get('importedCurrentItemId') as string | null;
    const importedMode = normalizeMode(formData.get('importedMode') as string | null);

    const mode = importedResponsesStr ? importedMode : normalizeMode(validated.assessmentMode);
    let responsesMap: ResponseMap = {};
    let currentModule = 0;
    let currentItemId: string | null = null;

    if (importedResponsesStr) {
      responsesMap = normalizeResponses(parseJsonOrNull<unknown>(importedResponsesStr));
      if (importedModuleStr) {
        const parsedModule = parseInt(importedModuleStr, 10);
        if (!Number.isNaN(parsedModule)) {
          currentModule = parsedModule;
        }
      }
      currentItemId = importedCurrentItemId || null;
    }

    const token = createId();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 90);

    await prisma.assessment.create({
      data: {
        token,
        name: validated.name || null,
        pronouns: validated.pronouns || null,
        ageRange: validated.ageRange || null,
        expiresAt,
        responses: JSON.stringify(responsesMap),
        currentModule,
        currentItemId,
        assessmentMode: mode,
        assessmentPackVersion: ASSESSMENT_PACK_VERSION,
      } as any,
    });

    return { success: true, token };
  } catch (error) {
    console.error('Error creating assessment:', error);
    return { success: false, error: 'Failed to create assessment' };
  }
}

/**
 * Get assessment by token
 */
export async function getAssessment(token: string) {
  try {
    const assessment = await prisma.assessment.findUnique({
      where: { token },
    });

    if (!assessment) {
      return { success: false, error: 'Assessment not found' };
    }

    if (new Date() > assessment.expiresAt) {
      return { success: false, error: 'Assessment has expired' };
    }

    const assessmentAny = assessment as any;
    const responseMap = normalizeResponses(parseJsonOrNull<unknown>(assessmentAny.responses));

    return {
      success: true,
      assessment: {
        ...assessmentAny,
        responses: responseMap,
        scores: parseJsonOrNull(assessmentAny.scores),
        validityFlags: parseJsonOrNull(assessmentAny.validityFlags),
        reportData: parseJsonOrNull(assessmentAny.reportData),
      },
    };
  } catch (error) {
    console.error('Error fetching assessment:', error);
    return { success: false, error: 'Failed to fetch assessment' };
  }
}

/**
 * Save a single item response
 */
export async function saveResponse(data: {
  token: string;
  response: ItemResponse;
  currentModule: number;
  currentItemId?: string;
}) {
  try {
    const validated = saveResponseSchema.parse(data);

    const assessment = await prisma.assessment.findUnique({
      where: { token: validated.token },
    });

    if (!assessment) {
      return { success: false, error: 'Assessment not found' };
    }

    const responses = normalizeResponses(parseJsonOrNull<unknown>(assessment.responses));
    responses[validated.response.itemId] = validated.response as ItemResponse;

    await prisma.assessment.update({
      where: { token: validated.token },
      data: {
        responses: JSON.stringify(responses),
        currentModule: validated.currentModule,
        currentItemId: validated.currentItemId || validated.response.itemId,
        updatedAt: new Date(),
      } as any,
    });

    return { success: true };
  } catch (error) {
    console.error('Error saving response:', error);
    return { success: false, error: 'Failed to save response' };
  }
}

/**
 * Complete assessment and generate scores
 */
export async function completeAssessment(token: string) {
  try {
    const validated = completeAssessmentSchema.parse({ token });

    const assessment = await prisma.assessment.findUnique({
      where: { token: validated.token },
    });

    if (!assessment) {
      return { success: false, error: 'Assessment not found' };
    }

    if (assessment.status === 'completed') {
      return { success: true, alreadyCompleted: true };
    }

    const assessmentAny = assessment as any;
    const mode = normalizeMode(assessmentAny.assessmentMode);
    const modeConfig = getAssessmentConfig(mode);

    const responsesMap = normalizeResponses(parseJsonOrNull<unknown>(assessmentAny.responses));
    const responses = responseMapToArray(responsesMap);

    if (responses.length === 0) {
      return { success: false, error: 'No responses found' };
    }

    const scores = scoreAllConstructs(responses, {
      items: modeConfig.items,
      enabledConstructs: modeConfig.enabledConstructs,
    });

    const startTime = assessment.createdAt.getTime();
    const endTime = Date.now();
    const validity = checkValidity(responses, startTime, endTime, {
      itemPool: modeConfig.items,
      timingFloorMinutes: modeConfig.timingValidityFloorMinutes,
    });

    const report = generateModeAwareReport(mode, scores, validity);
    const crisisDetection = detectCrisis(responses, modeConfig.items);

    await prisma.assessment.update({
      where: { token: validated.token },
      data: {
        status: 'completed',
        scores: JSON.stringify(scores),
        validityFlags: JSON.stringify(validity),
        reportData: JSON.stringify({ report, crisisDetection }),
        reportGenerated: true,
        completedAt: new Date(),
        updatedAt: new Date(),
      } as any,
    });

    revalidatePath(`/assessment/${token}/results`);

    return { success: true, scores, validity, report, crisisDetection };
  } catch (error) {
    console.error('Error completing assessment:', error);
    return { success: false, error: 'Failed to complete assessment' };
  }
}

/**
 * Delete assessment data
 */
export async function deleteAssessment(token: string, confirmation: boolean) {
  try {
    const validated = deleteAssessmentSchema.parse({ token, confirmation });

    if (!validated.confirmation) {
      return { success: false, error: 'Confirmation required' };
    }

    await prisma.assessment.delete({
      where: { token: validated.token },
    });

    return { success: true };
  } catch (error) {
    console.error('Error deleting assessment:', error);
    return { success: false, error: 'Failed to delete assessment' };
  }
}

/**
 * Clean up expired assessments (for cron job)
 */
export async function cleanupExpiredAssessments() {
  try {
    const result = await prisma.assessment.deleteMany({
      where: {
        expiresAt: {
          lte: new Date(),
        },
      },
    });

    console.log(`Deleted ${result.count} expired assessments`);
    return { success: true, count: result.count };
  } catch (error) {
    console.error('Error cleaning up expired assessments:', error);
    return { success: false, error: 'Failed to cleanup' };
  }
}
