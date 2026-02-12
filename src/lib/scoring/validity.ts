/**
 * Validity checking for assessment responses
 */

import { ItemResponse, ValidityReport, AssessmentItem } from '@/lib/types/assessment';
import { getAttentionCheckItems } from '@/lib/constructs/items';

interface ValidityOptions {
  itemPool?: AssessmentItem[];
  timingFloorMinutes?: number;
}

export function checkValidity(
  responses: ItemResponse[],
  startTime: number,
  endTime: number,
  options: ValidityOptions = {}
): ValidityReport {
  const completionTimeMinutes = (endTime - startTime) / (1000 * 60);

  const attentionCheckResult = checkAttentionChecks(responses, options.itemPool);
  const randomResponseFlag = detectRandomResponding(responses);
  const extremeResponseFlag = detectExtremeResponding(responses);
  const acquiescenceFlag = detectAcquiescence(responses);
  const timingFloorMinutes = options.timingFloorMinutes ?? 20;
  const timingFlag = completionTimeMinutes < timingFloorMinutes;
  const consistencyIssues = detectInconsistencies(responses);

  const overallValid =
    (attentionCheckResult.total === 0 ||
      attentionCheckResult.passed >= attentionCheckResult.total - 1) &&
    !randomResponseFlag &&
    !timingFlag;

  const warnings: string[] = [];
  if (attentionCheckResult.failed > 1) {
    warnings.push(
      `Multiple attention check failures (${attentionCheckResult.failed}/${attentionCheckResult.total})`
    );
  }
  if (randomResponseFlag) {
    warnings.push('Response pattern suggests random or careless responding');
  }
  if (extremeResponseFlag) {
    warnings.push('Excessive use of extreme response options');
  }
  if (acquiescenceFlag) {
    warnings.push('Strong tendency to agree with all statements (acquiescence bias)');
  }
  if (timingFlag) {
    warnings.push(`Completed very quickly (${Math.round(completionTimeMinutes)} minutes)`);
  }
  if (consistencyIssues.length > 0) {
    warnings.push(...consistencyIssues);
  }

  return {
    attentionChecksPassed: attentionCheckResult.passed,
    attentionChecksFailed: attentionCheckResult.failed,
    totalAttentionChecks: attentionCheckResult.total,
    randomResponseFlag,
    extremeResponseFlag,
    acquiescenceFlag,
    timingFlag,
    consistencyIssues,
    overallValid,
    warnings,
    completionTimeMinutes: Math.round(completionTimeMinutes),
  };
}

function checkAttentionChecks(
  responses: ItemResponse[],
  itemPool?: AssessmentItem[]
): {
  passed: number;
  failed: number;
  total: number;
} {
  const defaultAttentionItems = getAttentionCheckItems();
  const attentionItems =
    itemPool?.filter((item) => item.attentionCheck) ?? defaultAttentionItems;

  if (attentionItems.length === 0) {
    return { passed: 0, failed: 0, total: 0 };
  }

  let passed = 0;
  let failed = 0;

  for (const item of attentionItems) {
    const response = responses.find((r) => r.itemId === item.id);
    if (!response) {
      failed++;
      continue;
    }

    const expectedValue = getExpectedAttentionCheckValue(item.id);
    if (response.value === expectedValue) {
      passed++;
    } else {
      failed++;
    }
  }

  return {
    passed,
    failed,
    total: attentionItems.length,
  };
}

function getExpectedAttentionCheckValue(itemId: string): number {
  const expectedValues: Record<string, number> = {
    attention_1: 5,
    attention_2: 1,
    attention_3: 2,
    attention_4: 1,
    attention_5: 3,
  };
  return expectedValues[itemId] ?? 3;
}

function detectRandomResponding(responses: ItemResponse[]): boolean {
  if (responses.length < 20) return false;

  const values = responses.filter((r) => r.value > 0).map((r) => r.value);
  const mean = values.reduce((sum: number, v) => sum + v, 0) / values.length;
  const variance =
    values.reduce((sum: number, v) => sum + Math.pow(v - mean, 2), 0) / values.length;

  if (variance < 0.5) return true;

  let alternations = 0;
  for (let i = 1; i < Math.min(values.length, 50); i++) {
    if (Math.abs(values[i] - values[i - 1]) === 1) {
      alternations++;
    }
  }
  if (alternations > values.length * 0.7) return true;

  return false;
}

function detectExtremeResponding(responses: ItemResponse[]): boolean {
  const values = responses.filter((r) => r.value > 0).map((r) => r.value);
  const extremeCount = values.filter((v) => v === 1 || v === 5).length;
  const extremeRatio = extremeCount / values.length;
  return extremeRatio > 0.8;
}

function detectAcquiescence(responses: ItemResponse[]): boolean {
  const values = responses.filter((r) => r.value > 0).map((r) => r.value);
  const agreeCount = values.filter((v) => v === 4 || v === 5).length;
  const agreeRatio = agreeCount / values.length;
  return agreeRatio > 0.85;
}

function detectInconsistencies(responses: ItemResponse[]): string[] {
  const issues: string[] = [];

  const itemPairs = [
    { id1: 'extra_1', id2: 'extra_2', expectedOpposite: true },
    { id1: 'cons_1', id2: 'cons_2', expectedOpposite: true },
    { id1: 'open_1', id2: 'open_2', expectedOpposite: true },
  ];

  for (const pair of itemPairs) {
    const r1 = responses.find((r) => r.itemId === pair.id1);
    const r2 = responses.find((r) => r.itemId === pair.id2);

    if (r1 && r2 && r1.value > 0 && r2.value > 0) {
      if (pair.expectedOpposite) {
        const sum = r1.value + r2.value;
        if (sum < 4 || sum > 8) {
          issues.push(`Inconsistent responses to related items ${pair.id1} and ${pair.id2}`);
        }
      }
    }
  }

  return issues;
}

export function calculateAverageResponseTime(responses: ItemResponse[]): number {
  if (responses.length < 2) return 0;

  const sortedResponses = [...responses].sort((a, b) => a.timestamp - b.timestamp);
  let totalTime = 0;
  let intervals = 0;

  for (let i = 1; i < sortedResponses.length; i++) {
    const timeDiff = sortedResponses[i].timestamp - sortedResponses[i - 1].timestamp;
    if (timeDiff < 5 * 60 * 1000) {
      totalTime += timeDiff;
      intervals++;
    }
  }

  if (intervals === 0) return 0;
  return totalTime / intervals / 1000;
}

export function getValidityMessage(validity: ValidityReport): string {
  if (validity.overallValid) {
    return 'Your responses appear valid and consistent. The report below reflects your genuine patterns.';
  }

  if (!validity.overallValid && validity.warnings.length > 0) {
    return `We noticed some unusual response patterns: ${validity.warnings[0]}. Your results may not fully reflect your genuine patterns. Consider retaking the assessment with more careful attention.`;
  }

  return 'Some validity concerns were detected. Please interpret your results with caution.';
}
