import { describe, expect, it } from "vitest";
import {
  decodeAnswerKey,
  encodeAnswerKey,
  parseImportedAssessment,
} from "./export-import";
import { getItemsForMode } from "../modules/modes";

describe("answer key v2", () => {
  it("round-trips encode/decode", async () => {
    const firstQuickItem = getItemsForMode("personality_quick_5min")[0];

    const payload = {
      mode: "personality_quick_5min" as const,
      packVersion: "v1",
      exportedAt: "2026-02-12T00:00:00.000Z",
      currentModule: 101,
      currentItemId: firstQuickItem.id,
      responses: {
        [firstQuickItem.id]: {
          itemId: firstQuickItem.id,
          value: 4 as const,
          timestamp: 1,
        },
      },
    };

    const encoded = await encodeAnswerKey(payload);
    const decoded = await decodeAnswerKey(encoded);

    if ("error" in decoded) {
      throw new Error(decoded.error);
    }

    expect(decoded.mode).toBe(payload.mode);
    expect(decoded.currentItemId).toBe(firstQuickItem.id);
    expect(decoded.responses[firstQuickItem.id]?.value).toBe(4);
  });

  it("rejects tampered payload checksum", async () => {
    const firstQuickItem = getItemsForMode("personality_quick_5min")[0];

    const payload = {
      mode: "personality_quick_5min" as const,
      packVersion: "v1",
      exportedAt: "2026-02-12T00:00:00.000Z",
      currentModule: 101,
      currentItemId: firstQuickItem.id,
      responses: {},
    };

    const encoded = await encodeAnswerKey(payload);
    const tampered = encoded.replace(/payload:\n(.+)$/m, "payload:\n$1x");
    const decoded = await decodeAnswerKey(tampered);

    expect(decoded).toHaveProperty("error");
  });

  it("keeps only valid item ids when importing legacy json", async () => {
    const firstQuickItem = getItemsForMode("personality_quick_5min")[0];

    const legacy = {
      version: "1.1",
      exportDate: "2026-02-12T00:00:00.000Z",
      mode: "personality_quick_5min",
      currentModule: 101,
      responses: {
        [firstQuickItem.id]: {
          itemId: firstQuickItem.id,
          value: 5,
          timestamp: 1,
        },
        unknown_item: {
          itemId: "unknown_item",
          value: 5,
          timestamp: 1,
        },
      },
      metadata: {
        totalQuestions: 20,
        answeredQuestions: 2,
        modules: ["5-Minute Personality Snapshot"],
      },
    };

    const parsed = await parseImportedAssessment(JSON.stringify(legacy));
    if ("error" in parsed) {
      throw new Error(parsed.error);
    }

    expect(parsed.responses[firstQuickItem.id]).toBeDefined();
    expect(parsed.responses.unknown_item).toBeUndefined();
  });
});
