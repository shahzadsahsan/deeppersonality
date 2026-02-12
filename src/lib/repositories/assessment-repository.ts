import { createId } from '@paralleldrive/cuid2';
import {
  ASSESSMENT_PACK_VERSION,
  AssessmentMode,
  GeneratedReport,
  ItemResponse,
  ResponseMap,
  ValidityReport,
} from '@/lib/types/assessment';
import { getAssessmentConfig } from '@/lib/modules/modes';
import { responseMapToArray } from '@/lib/utils/responses';
import { scoreAllConstructs } from '@/lib/scoring/engine';
import { checkValidity } from '@/lib/scoring/validity';
import { generateReport } from '@/lib/report/generator';
import { detectCrisis } from '@/lib/safety/crisis-detection';

const DB_NAME = 'deep_personality_local';
const STORAGE_VERSION = 1;
const FALLBACK_KEY = 'deep-personality-local-db-v1';

export interface RepositoryCreateInput {
  name?: string;
  pronouns?: string;
  ageRange?: string;
  mode: AssessmentMode;
}

export interface RepositoryAssessment {
  token: string;
  status: 'in_progress' | 'completed';
  name?: string | null;
  pronouns?: string | null;
  ageRange?: string | null;
  assessmentMode: AssessmentMode;
  assessmentPackVersion: string;
  currentModule: number;
  currentItemId?: string | null;
  responses: ResponseMap;
  scores?: Record<string, unknown> | null;
  validityFlags?: ValidityReport | null;
  reportData?: {
    report: GeneratedReport;
    crisisDetection: ReturnType<typeof detectCrisis>;
  } | null;
  createdAt: number;
  updatedAt: number;
  completedAt?: number | null;
}

interface LocalDbPayload {
  version: number;
  assessments: Record<string, RepositoryAssessment>;
}

interface AssessmentRepository {
  createAssessment(input: RepositoryCreateInput): Promise<{ token: string }>;
  getAssessment(token: string): Promise<RepositoryAssessment | null>;
  saveResponse(token: string, response: ItemResponse, currentModule: number, currentItemId?: string): Promise<void>;
  completeAssessment(token: string): Promise<RepositoryAssessment | null>;
  deleteAssessment(token: string): Promise<boolean>;
}

function normalizeMode(mode: unknown): AssessmentMode {
  if (mode === 'full_assessment' || mode === 'personality_only' || mode === 'personality_quick_5min') {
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

class LocalStoreDriver {
  private sqliteReady = false;
  private sqliteAvailable = false;

  private async initSQLite() {
    if (this.sqliteReady) return this.sqliteAvailable;
    this.sqliteReady = true;

    if (typeof window === 'undefined') return false;

    try {
      const sqlite = (window as any).Capacitor?.Plugins?.CapacitorSQLite;
      if (!sqlite) return false;

      await sqlite.createConnection({
        database: DB_NAME,
        version: STORAGE_VERSION,
        encrypted: false,
        mode: 'no-encryption',
        readonly: false,
      });
      await sqlite.open({ database: DB_NAME });
      await sqlite.execute({
        database: DB_NAME,
        statements:
          'CREATE TABLE IF NOT EXISTS assessments (token TEXT PRIMARY KEY NOT NULL, payload TEXT NOT NULL, updatedAt INTEGER NOT NULL);',
      });

      this.sqliteAvailable = true;
      return true;
    } catch {
      this.sqliteAvailable = false;
      return false;
    }
  }

  async readAll(): Promise<LocalDbPayload> {
    const initial: LocalDbPayload = { version: STORAGE_VERSION, assessments: {} };

    if (typeof window === 'undefined') return initial;

    const useSqlite = await this.initSQLite();
    if (useSqlite) {
      try {
        const sqlite = (window as any).Capacitor?.Plugins?.CapacitorSQLite;
        const res = await sqlite.query({
          database: DB_NAME,
          statement: 'SELECT token, payload FROM assessments;',
        });
        const rows: Array<{ token: string; payload: string }> = res?.values ?? [];
        const assessments: Record<string, RepositoryAssessment> = {};
        for (const row of rows) {
          assessments[row.token] = JSON.parse(row.payload) as RepositoryAssessment;
        }
        return { version: STORAGE_VERSION, assessments };
      } catch {
        return initial;
      }
    }

    try {
      const { Preferences } = await import('@capacitor/preferences');
      const value = await Preferences.get({ key: FALLBACK_KEY });
      if (!value.value) return initial;
      return JSON.parse(value.value) as LocalDbPayload;
    } catch {
      const value = localStorage.getItem(FALLBACK_KEY);
      return value ? (JSON.parse(value) as LocalDbPayload) : initial;
    }
  }

  async writeAll(data: LocalDbPayload): Promise<void> {
    if (typeof window === 'undefined') return;

    const useSqlite = await this.initSQLite();
    if (useSqlite) {
      const sqlite = (window as any).Capacitor?.Plugins?.CapacitorSQLite;
      try {
        await sqlite.execute({
          database: DB_NAME,
          statements: 'DELETE FROM assessments;',
        });
        for (const [token, payload] of Object.entries(data.assessments)) {
          await sqlite.run({
            database: DB_NAME,
            statement:
              'INSERT OR REPLACE INTO assessments (token, payload, updatedAt) VALUES (?, ?, ?);',
            values: [token, JSON.stringify(payload), payload.updatedAt],
          });
        }
        return;
      } catch {
        // fall through to fallback storage
      }
    }

    const serialized = JSON.stringify(data);
    try {
      const { Preferences } = await import('@capacitor/preferences');
      await Preferences.set({ key: FALLBACK_KEY, value: serialized });
    } catch {
      localStorage.setItem(FALLBACK_KEY, serialized);
    }
  }
}

export class LocalAssessmentRepository implements AssessmentRepository {
  private readonly driver = new LocalStoreDriver();

  async createAssessment(input: RepositoryCreateInput): Promise<{ token: string }> {
    const token = createId();
    const mode = normalizeMode(input.mode);
    const modeConfig = getAssessmentConfig(mode);
    const now = Date.now();
    const initialModule = modeConfig.modules[0]?.id ?? 0;
    const initialItem = modeConfig.modules[0]?.itemIds[0] ?? null;

    const assessment: RepositoryAssessment = {
      token,
      status: 'in_progress',
      name: input.name ?? null,
      pronouns: input.pronouns ?? null,
      ageRange: input.ageRange ?? null,
      assessmentMode: mode,
      assessmentPackVersion: ASSESSMENT_PACK_VERSION,
      currentModule: initialModule,
      currentItemId: initialItem,
      responses: {},
      scores: null,
      validityFlags: null,
      reportData: null,
      createdAt: now,
      updatedAt: now,
      completedAt: null,
    };

    const db = await this.driver.readAll();
    db.version = STORAGE_VERSION;
    db.assessments[token] = assessment;
    await this.driver.writeAll(db);
    return { token };
  }

  async getAssessment(token: string): Promise<RepositoryAssessment | null> {
    const db = await this.driver.readAll();
    return db.assessments[token] ?? null;
  }

  async saveResponse(
    token: string,
    response: ItemResponse,
    currentModule: number,
    currentItemId?: string
  ): Promise<void> {
    const db = await this.driver.readAll();
    const assessment = db.assessments[token];
    if (!assessment) return;

    assessment.responses[response.itemId] = response;
    assessment.currentModule = currentModule;
    assessment.currentItemId = currentItemId ?? response.itemId;
    assessment.updatedAt = Date.now();

    db.assessments[token] = assessment;
    await this.driver.writeAll(db);
  }

  async completeAssessment(token: string): Promise<RepositoryAssessment | null> {
    const db = await this.driver.readAll();
    const assessment = db.assessments[token];
    if (!assessment) return null;

    if (assessment.status === 'completed') {
      return assessment;
    }

    const mode = normalizeMode(assessment.assessmentMode);
    const modeConfig = getAssessmentConfig(mode);
    const responses = responseMapToArray(assessment.responses);
    if (responses.length === 0) return assessment;

    const scores = scoreAllConstructs(responses, {
      items: modeConfig.items,
      enabledConstructs: modeConfig.enabledConstructs,
    });
    const validity = checkValidity(responses, assessment.createdAt, Date.now(), {
      itemPool: modeConfig.items,
      timingFloorMinutes: modeConfig.timingValidityFloorMinutes,
    });
    const report = generateModeAwareReport(mode, scores, validity);
    const crisisDetection = detectCrisis(responses, modeConfig.items);

    const now = Date.now();
    assessment.status = 'completed';
    assessment.scores = scores;
    assessment.validityFlags = validity;
    assessment.reportData = { report, crisisDetection };
    assessment.completedAt = now;
    assessment.updatedAt = now;

    db.assessments[token] = assessment;
    await this.driver.writeAll(db);
    return assessment;
  }

  async deleteAssessment(token: string): Promise<boolean> {
    const db = await this.driver.readAll();
    if (!db.assessments[token]) return false;
    delete db.assessments[token];
    await this.driver.writeAll(db);
    return true;
  }
}

export function getLocalAssessmentRepository() {
  return new LocalAssessmentRepository();
}
