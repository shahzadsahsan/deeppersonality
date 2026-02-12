import {
  AnswerKeyV2Payload,
  ASSESSMENT_PACK_VERSION,
  AssessmentMode,
  ResponseMap,
} from '@/lib/types/assessment';
import { getAssessmentConfig } from '@/lib/modules/modes';
import { normalizeResponses } from '@/lib/utils/responses';

export interface ExportedAssessment {
  version: string;
  exportDate: string;
  mode: AssessmentMode;
  responses: ResponseMap;
  currentModule: number;
  currentItemId?: string | null;
  metadata: {
    totalQuestions: number;
    answeredQuestions: number;
    modules: string[];
  };
}

export const IMPORTED_RESUME_STORAGE_KEY = 'deep-personality-imported-resume';

function toBase64Url(value: string): string {
  return btoa(unescape(encodeURIComponent(value)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(value: string): string {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=');
  return decodeURIComponent(escape(atob(padded)));
}

async function checksumShort(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hashArray = Array.from(new Uint8Array(digest));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 12);
}

export async function encodeAnswerKey(payload: AnswerKeyV2Payload): Promise<string> {
  const serialized = JSON.stringify(payload);
  const encoded = toBase64Url(serialized);
  const checksum = await checksumShort(encoded);

  return [
    'DEEP_PERSONALITY_ANSWER_KEY_V2',
    `mode=${payload.mode}`,
    `pack=${payload.packVersion}`,
    `exported=${payload.exportedAt}`,
    `answered=${Object.keys(payload.responses).length}`,
    `checksum=${checksum}`,
    'payload:',
    encoded,
  ].join('\n');
}

export async function decodeAnswerKey(
  text: string
): Promise<AnswerKeyV2Payload | { error: string }> {
  const lines = text.trim().split(/\r?\n/).map((line) => line.trim());
  if (lines[0] !== 'DEEP_PERSONALITY_ANSWER_KEY_V2') {
    return { error: 'Not a V2 answer key.' };
  }

  const checksumLine = lines.find((line) => line.startsWith('checksum='));
  const payloadIndex = lines.findIndex((line) => line === 'payload:');
  if (!checksumLine || payloadIndex < 0 || payloadIndex + 1 >= lines.length) {
    return { error: 'Malformed answer key.' };
  }

  const encodedPayload = lines[payloadIndex + 1];
  const expectedChecksum = checksumLine.replace('checksum=', '');
  const actualChecksum = await checksumShort(encodedPayload);
  if (expectedChecksum !== actualChecksum) {
    return { error: 'Checksum mismatch. Key may be corrupted.' };
  }

  try {
    const parsed = JSON.parse(fromBase64Url(encodedPayload)) as AnswerKeyV2Payload;
    return {
      ...parsed,
      responses: normalizeResponses(parsed.responses),
    };
  } catch {
    return { error: 'Failed to decode payload.' };
  }
}

export async function copyAnswerKeyToClipboard(payload: AnswerKeyV2Payload): Promise<{ success: boolean; error?: string; key?: string }> {
  try {
    const key = await encodeAnswerKey(payload);
    try {
      const { Clipboard } = await import('@capacitor/clipboard');
      await Clipboard.write({ string: key });
    } catch {
      await navigator.clipboard.writeText(key);
    }
    return { success: true, key };
  } catch {
    return { success: false, error: 'Failed to copy key to clipboard.' };
  }
}

export async function importFromPastedKey(
  text: string
): Promise<ExportedAssessment | { error: string }> {
  const parsed = await decodeAnswerKey(text);
  if ('error' in parsed) {
    return parsed;
  }

  const modeConfig = getAssessmentConfig(parsed.mode);

  return {
    version: '2.0',
    exportDate: parsed.exportedAt,
    mode: parsed.mode,
    responses: parsed.responses,
    currentModule: parsed.currentModule,
    currentItemId: parsed.currentItemId,
    metadata: {
      totalQuestions: modeConfig.items.length,
      answeredQuestions: Object.keys(parsed.responses).length,
      modules: modeConfig.modules.map((moduleDef) => moduleDef.name),
    },
  };
}

/**
 * Legacy JSON download export (retained for compatibility)
 */
export function exportAssessmentData(
  responses: ResponseMap,
  currentModule: number,
  mode: AssessmentMode,
  currentItemId?: string | null
): void {
  const modeConfig = getAssessmentConfig(mode);

  const exportData: ExportedAssessment = {
    version: '1.1',
    exportDate: new Date().toISOString(),
    mode,
    responses,
    currentModule,
    currentItemId,
    metadata: {
      totalQuestions: modeConfig.items.length,
      answeredQuestions: Object.keys(responses).length,
      modules: modeConfig.modules.map((m) => m.name),
    },
  };

  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `personality-assessment-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function parseImportedAssessment(
  rawString: string
): Promise<ExportedAssessment | { error: string }> {
  const trimmed = rawString.trim();

  if (trimmed.startsWith('DEEP_PERSONALITY_ANSWER_KEY_V2')) {
    return importFromPastedKey(trimmed);
  }

  try {
    const data = JSON.parse(trimmed) as Partial<ExportedAssessment> & {
      responses?: unknown;
      currentModule?: unknown;
      mode?: unknown;
      currentItemId?: unknown;
      exportDate?: unknown;
      version?: unknown;
      metadata?: ExportedAssessment['metadata'];
    };

    if (!data.version || !data.responses) {
      return { error: 'Invalid file format' };
    }

    const mode =
      data.mode === 'personality_only' ||
      data.mode === 'personality_quick_5min' ||
      data.mode === 'full_assessment'
        ? data.mode
        : 'full_assessment';

    const modeConfig = getAssessmentConfig(mode);
    const validItemIds = new Set(modeConfig.items.map((item) => item.id));
    const normalized = normalizeResponses(data.responses);

    const responses: ResponseMap = {};
    for (const [itemId, response] of Object.entries(normalized)) {
      if (validItemIds.has(itemId)) {
        responses[itemId] = response;
      }
    }

    const currentModule =
      typeof data.currentModule === 'number' && Number.isInteger(data.currentModule)
        ? data.currentModule
        : modeConfig.modules[0]?.id ?? 0;

    return {
      version: String(data.version),
      exportDate: typeof data.exportDate === 'string' ? data.exportDate : new Date().toISOString(),
      mode,
      responses,
      currentModule,
      currentItemId: typeof data.currentItemId === 'string' ? data.currentItemId : null,
      metadata: data.metadata || {
        totalQuestions: modeConfig.items.length,
        answeredQuestions: Object.keys(responses).length,
        modules: modeConfig.modules.map((moduleDef) => moduleDef.name),
      },
    };
  } catch {
    return { error: 'Failed to parse file' };
  }
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        resolve(e.target.result as string);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

export function buildAnswerKeyPayload(params: {
  mode: AssessmentMode;
  currentModule: number;
  responses: ResponseMap;
  currentItemId?: string | null;
}): AnswerKeyV2Payload {
  return {
    mode: params.mode,
    packVersion: ASSESSMENT_PACK_VERSION,
    exportedAt: new Date().toISOString(),
    currentModule: params.currentModule,
    currentItemId: params.currentItemId || null,
    responses: params.responses,
  };
}

export function storeImportedAssessment(data: ExportedAssessment): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(IMPORTED_RESUME_STORAGE_KEY, JSON.stringify(data));
}

export function loadStoredImportedAssessment(): ExportedAssessment | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(IMPORTED_RESUME_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as ExportedAssessment;
    return parsed;
  } catch {
    return null;
  }
}

export function clearStoredImportedAssessment(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(IMPORTED_RESUME_STORAGE_KEY);
}
