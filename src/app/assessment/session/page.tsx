"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { ModuleHeader } from "@/components/assessment/module-header";
import { QuestionGrid } from "@/components/assessment/question-grid";
import { Button } from "@/components/ui/button";
import { getAssessment, saveResponse, completeAssessment } from "@/lib/runtime/assessment-client";
import { getActiveSessionToken } from "@/lib/runtime/active-session";
import { getItemsForMode, getModulesForMode } from "@/lib/modules/modes";
import { AssessmentMode, ItemResponse, ResponseMap } from "@/lib/types/assessment";
import { useIOSWebView } from "@/lib/platform/use-ios-webview";
import { hapticSelection, hapticSuccess } from "@/lib/platform/haptics";

const IOS_SCALE = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
];

export default function AssessmentPage() {
  const router = useRouter();
  const isIOS = useIOSWebView();

  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<AssessmentMode>("full_assessment");
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [currentItemId, setCurrentItemId] = useState<string | null>(null);
  const [responses, setResponses] = useState<ResponseMap>({});
  const [saveTimeout, setSaveTimeout] = useState<NodeJS.Timeout | null>(null);
  const questionRefs = useRef<Array<HTMLDivElement | null>>([]);

  const modules = useMemo(() => getModulesForMode(mode), [mode]);
  const items = useMemo(() => getItemsForMode(mode), [mode]);

  const valuesMap = useMemo(() => {
    const values: Record<string, number> = {};
    for (const [itemId, response] of Object.entries(responses)) {
      values[itemId] = response.value;
    }
    return values;
  }, [responses]);

  const currentModule = modules[currentModuleIndex];
  const moduleItems = currentModule
    ? currentModule.itemIds
        .map((id) => items.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
    : [];

  const loadAssessment = useCallback(async () => {
    try {
      const sessionToken = await getActiveSessionToken();
      if (!sessionToken) {
        setError("No local assessment session found.");
        setIsLoading(false);
        return;
      }
      setToken(sessionToken);

      const result = await getAssessment(sessionToken);

      if (!result.success || !result.assessment) {
        setError(result.error || "Assessment not found");
        setIsLoading(false);
        return;
      }

      const assessment = result.assessment;

      if (assessment.status === "completed") {
        router.push("/assessment/results");
        return;
      }

      const assessmentMode = (assessment.assessmentMode || "full_assessment") as AssessmentMode;
      const modeModules = getModulesForMode(assessmentMode);

      setMode(assessmentMode);
      setResponses(assessment.responses || {});
      setCurrentItemId(assessment.currentItemId || null);

      const moduleIdx = Math.max(
        0,
        modeModules.findIndex((moduleDef) => moduleDef.id === assessment.currentModule)
      );
      setCurrentModuleIndex(moduleIdx === -1 ? 0 : moduleIdx);
      setIsLoading(false);
    } catch {
      setError("Failed to load assessment");
      setIsLoading(false);
    }
  }, [router]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    void loadAssessment();
  }, [loadAssessment]);

  const persistResponse = useCallback(
    (response: ItemResponse, moduleId: number, nextItemId?: string) => {
      if (!token) return;
      if (saveTimeout) {
        clearTimeout(saveTimeout);
      }

      const timeout = setTimeout(async () => {
        setIsSaving(true);
        await saveResponse({ token, response, currentModule: moduleId, currentItemId: nextItemId });
        setIsSaving(false);
      }, 150);

      setSaveTimeout(timeout);
    },
    [saveTimeout, token]
  );

  const scrollToNextQuestion = (index: number) => {
    const nextRef = questionRefs.current[index + 1];
    if (!nextRef) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nextRef.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  };

  const handleResponseChange = (itemId: string, value: number, questionIndex?: number) => {
    const previousTimestamp = responses[itemId]?.timestamp ?? 0;
    const response: ItemResponse = {
      itemId,
      value: value as ItemResponse["value"],
      timestamp: previousTimestamp + 1,
    };

    setResponses((prev) => ({ ...prev, [itemId]: response }));
    const moduleId = currentModule?.id ?? 0;
    setCurrentItemId(itemId);
    persistResponse(response, moduleId, itemId);
    void hapticSelection();

    if (isIOS && typeof questionIndex === "number") {
      scrollToNextQuestion(questionIndex);
    }
  };

  const handleNextModule = async () => {
    if (!token) return;
    if (!currentModule) return;

    const isLastModule = currentModuleIndex === modules.length - 1;
    if (isLastModule) {
      setIsSaving(true);
      const result = await completeAssessment(token);
      setIsSaving(false);

      if (result.success) {
        void hapticSuccess();
        router.push("/assessment/results");
      } else {
        setError(result.error || "Failed to complete assessment");
      }
      return;
    }

    const nextModuleIndex = currentModuleIndex + 1;
    const nextModule = modules[nextModuleIndex];
    setCurrentModuleIndex(nextModuleIndex);

    if (nextModule) {
      const anchorItemId = currentItemId || moduleItems[moduleItems.length - 1]?.id;
      const anchorResponse = anchorItemId ? responses[anchorItemId] : undefined;
      if (anchorResponse) {
        await saveResponse({
          token,
          response: anchorResponse,
          currentModule: nextModule.id,
          currentItemId: nextModule.itemIds[0],
        });
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePreviousModule = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title="Assessment" />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading assessment...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !currentModule || !token) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title="Assessment" />
        <main className="flex flex-1 items-center justify-center">
          <div className="max-w-md text-center">
            <p className="text-red-600">{error || "Assessment module not found"}</p>
            <Link href="/assessment/start" className="mt-4 inline-block">
              <Button>Start New Assessment</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const answeredInModule = moduleItems.filter((item) => valuesMap[item.id] !== undefined).length;
  const totalAnswered = items.filter((item) => valuesMap[item.id] !== undefined).length;
  const overallProgress = (totalAnswered / Math.max(items.length, 1)) * 100;
  const moduleProgress = (answeredInModule / Math.max(moduleItems.length, 1)) * 100;
  const canGoNextModule = answeredInModule === moduleItems.length;
  const canGoBackModule = currentModuleIndex > 0;
  const isLastModule = currentModuleIndex === modules.length - 1;

  return (
    <div className="flex min-h-screen flex-col">
      <Header title="Assessment" />

      <main className={`flex-1 bg-gray-50 py-4 dark:bg-gray-950 ${isIOS ? "ios-section safe-bottom" : "py-8"}`}>
        <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${isIOS ? "max-w-xl" : "max-w-3xl"}`}>
          <div className="mb-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Module {currentModuleIndex + 1} of {modules.length}
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                Overall: {totalAnswered} / {items.length}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
              <div className="h-full bg-[var(--primary)] transition-all duration-300" style={{ width: `${overallProgress}%` }} />
            </div>
          </div>

          <ModuleHeader
            title={currentModule.name}
            description={currentModule.description}
            instructions={currentModule.instructions}
          />

          {isIOS ? (
            <div className="space-y-3">
              <div className="ios-card p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Module Progress
                  </p>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {Math.round(moduleProgress)}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
                  <div className="h-full bg-[var(--primary)] transition-all duration-300" style={{ width: `${moduleProgress}%` }} />
                </div>
              </div>

              <div className="ios-snap-list space-y-3 pb-28">
                {moduleItems.map((item, index) => {
                  const selected = valuesMap[item.id];
                  return (
                    <div
                      key={item.id}
                      ref={(el) => {
                        questionRefs.current[index] = el;
                      }}
                      className="ios-card ios-snap-card p-5"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                        Question {index + 1} of {moduleItems.length}
                      </p>
                      <p className="mt-3 text-[1.5rem] leading-tight font-semibold text-gray-900 dark:text-gray-100">
                        {item.text}
                      </p>

                      <div className="mt-6 grid gap-2.5">
                        {IOS_SCALE.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => handleResponseChange(item.id, option.value, index)}
                            className={`min-h-14 rounded-2xl border px-4 text-left text-base font-semibold transition active:scale-[0.99] ${
                              selected === option.value
                                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                                : "border-gray-300 bg-white text-gray-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                            }`}
                          >
                            <span className="flex items-center justify-between">
                              <span>{option.label}</span>
                              <span
                                className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs ${
                                  selected === option.value
                                    ? "border-white/70 text-white"
                                    : "border-gray-400 text-gray-500 dark:border-gray-500 dark:text-gray-300"
                                }`}
                              >
                                {option.value}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="safe-bottom fixed inset-x-0 bottom-0 border-t border-gray-200 bg-white/95 px-4 pb-3 pt-3 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
                <div className="mx-auto flex w-full max-w-xl items-center gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={handlePreviousModule}
                    disabled={!canGoBackModule}
                  >
                    Previous Module
                  </Button>

                  <Button
                    size="lg"
                    className="flex-1"
                    onClick={() => void handleNextModule()}
                    disabled={!canGoNextModule || isSaving}
                  >
                    {isLastModule ? "Complete" : "Next Module"}
                  </Button>
                </div>
                {isSaving && (
                  <p className="mt-2 text-center text-xs text-gray-500 dark:text-gray-400">Saving response...</p>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-lg bg-white p-8 shadow-sm dark:bg-gray-900">
                <QuestionGrid items={moduleItems} responses={valuesMap} onResponseChange={handleResponseChange} />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <Button onClick={handlePreviousModule} disabled={!canGoBackModule} variant="outline" size="lg">
                  Previous Module
                </Button>
                <div className="text-center">
                  {isSaving && <p className="text-sm text-gray-500 dark:text-gray-400">Saving...</p>}
                </div>
                <Button onClick={() => void handleNextModule()} disabled={!canGoNextModule || isSaving} size="lg">
                  {isLastModule ? "Complete Assessment" : "Next Module"}
                </Button>
              </div>
            </>
          )}

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Answered in this module: {answeredInModule} / {moduleItems.length}
            </p>
            {!canGoNextModule && !isIOS && (
              <p className="mt-2 text-sm font-medium text-blue-600 dark:text-blue-300">
                Please answer all questions in this module to continue.
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
