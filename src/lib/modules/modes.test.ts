import { describe, expect, it } from "vitest";
import { getAssessmentConfig, getItemsForMode, getModulesForMode } from "./modes";

describe("assessment modes", () => {
  it("returns quick mode config with five-minute metadata", () => {
    const config = getAssessmentConfig("personality_quick_5min");

    expect(config.mode).toBe("personality_quick_5min");
    expect(config.estimatedMinutes).toBe(5);
    expect(config.items.length).toBeGreaterThan(0);
    expect(config.modules.length).toBe(1);
  });

  it("returns items and modules aligned for personality-only mode", () => {
    const items = getItemsForMode("personality_only");
    const modules = getModulesForMode("personality_only");

    const moduleItemIds = new Set(modules.flatMap((moduleDef) => moduleDef.itemIds));
    const allItemsMapped = items.every((item) => moduleItemIds.has(item.id));

    expect(allItemsMapped).toBe(true);
    expect(modules.length).toBeGreaterThan(0);
  });
});
