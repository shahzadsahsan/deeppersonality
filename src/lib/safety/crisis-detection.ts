/**
 * Crisis detection for high-risk responses
 * Surfaces crisis resources when needed
 */

import { ItemResponse, CrisisDetection } from '@/lib/types/assessment';
import { allAssessmentItems } from '@/lib/constructs/items';

/**
 * Detect crisis flags in responses
 */
export function detectCrisis(
  responses: ItemResponse[],
  itemPool = allAssessmentItems
): CrisisDetection {
  const crisisItems = itemPool.filter((item) => item.crisisFlag);

  if (crisisItems.length === 0) {
    return {
      flagged: false,
      severity: 'low',
      concerningItems: [],
      message: '',
    };
  }

  const concerningResponses: { itemId: string; value: number }[] = [];

  for (const item of crisisItems) {
    const response = responses.find((r) => r.itemId === item.id);
    if (!response) continue;

    // Crisis items are typically worded so high scores = concerning
    // Adjust threshold based on item wording
    const threshold = item.reversed ? 2 : 4; // If reversed, low scores are concerning

    if (item.reversed && response.value <= threshold) {
      concerningResponses.push({ itemId: item.id, value: response.value });
    } else if (!item.reversed && response.value >= threshold) {
      concerningResponses.push({ itemId: item.id, value: response.value });
    }
  }

  // Determine severity based on number and intensity of concerning responses
  const flagged = concerningResponses.length >= 2; // Flag if 2+ concerning responses

  if (!flagged) {
    return {
      flagged: false,
      severity: 'low',
      concerningItems: [],
      message: '',
    };
  }

  const severity = determineSeverity(concerningResponses);
  const message = getCrisisMessage(severity);

  return {
    flagged: true,
    severity,
    concerningItems: concerningResponses.map((r) => r.itemId),
    message,
  };
}

/**
 * Determine crisis severity
 */
function determineSeverity(
  responses: { itemId: string; value: number }[]
): 'low' | 'moderate' | 'high' {
  if (responses.length >= 4) return 'high';
  if (responses.length >= 2) return 'moderate';
  return 'low';
}

/**
 * Get appropriate crisis message based on severity
 */
function getCrisisMessage(severity: 'low' | 'moderate' | 'high'): string {
  const resources = `
If you're in crisis or need immediate support:
• **Call 988** - Suicide & Crisis Lifeline (24/7)
• **Text "HELLO" to 741741** - Crisis Text Line
• **Call 1-800-273-8255** - National Suicide Prevention Lifeline
• **Call 911** if you're in immediate danger

For ongoing support:
• **Psychology Today**: Find a therapist near you (psychologytoday.com)
• **SAMHSA National Helpline**: 1-800-662-4357 (free, confidential, 24/7)
`;

  if (severity === 'high') {
    return `⚠️ **We noticed you might be going through a very difficult time.**

This assessment is not therapy or medical advice. Please reach out to a mental health professional or crisis resource immediately.

${resources}

You deserve support. Please don't hesitate to reach out.`;
  }

  if (severity === 'moderate') {
    return `⚠️ **We noticed some responses suggesting you might be struggling.**

This assessment is educational only - it's not a substitute for professional support. If you're experiencing distress, please consider reaching out to a mental health professional.

${resources}`;
  }

  return `If you're experiencing emotional distress, please know that support is available.

${resources}`;
}

/**
 * Check if crisis resources should be displayed
 */
export function shouldDisplayCrisisResources(detection: CrisisDetection): boolean {
  return detection.flagged && detection.severity !== 'low';
}

/**
 * Get crisis banner for report header
 */
export function getCrisisBanner(detection: CrisisDetection): string | null {
  if (!shouldDisplayCrisisResources(detection)) {
    return null;
  }

  return `
<div style="background-color: #fef2f2; border-left: 4px solid #dc2626; padding: 16px; margin: 24px 0; border-radius: 4px;">
  <h3 style="color: #dc2626; margin-top: 0;">Crisis Resources Available</h3>
  <p>Some of your responses suggest you may be experiencing significant distress. This assessment is educational, not medical advice. Please consider reaching out to a mental health professional or crisis resource.</p>
  <ul style="margin: 12px 0;">
    <li><strong>Crisis Line:</strong> Call or text 988 (24/7 Suicide & Crisis Lifeline)</li>
    <li><strong>Crisis Text:</strong> Text "HELLO" to 741741</li>
    <li><strong>Emergency:</strong> Call 911 if in immediate danger</li>
  </ul>
  <p style="margin-bottom: 0;"><em>You deserve support. You're not alone.</em></p>
</div>
`;
}
