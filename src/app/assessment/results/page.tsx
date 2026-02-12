"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { deleteAssessment, getAssessment } from "@/lib/runtime/assessment-client";
import { AssessmentMode, ConstructScore } from "@/lib/types/assessment";
import { useIOSWebView } from "@/lib/platform/use-ios-webview";
import { buildAnswerKeyPayload, copyAnswerKeyToClipboard } from "@/lib/utils/export-import";
import { clearActiveSessionToken, getActiveSessionToken } from "@/lib/runtime/active-session";

const MODE_LABELS: Record<AssessmentMode, string> = {
  full_assessment: "Full Assessment",
  personality_only: "Personality Only",
  personality_quick_5min: "5-Minute Personality Snapshot",
};

const BIG_FIVE_KEYS = [
  "openness",
  "conscientiousness",
  "extraversion",
  "agreeableness",
  "neuroticism",
] as const;

function interpretationLabel(score?: ConstructScore) {
  if (!score) return "No score";
  if (score.interpretation === "high") return "High";
  if (score.interpretation === "low") return "Low";
  return "Moderate";
}

async function copyText(value: string) {
  try {
    const { Clipboard } = await import("@capacitor/clipboard");
    await Clipboard.write({ string: value });
    return true;
  } catch {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  }
}

export default function ResultsPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [assessment, setAssessment] = useState<any>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const isIOS = useIOSWebView();

  useEffect(() => {
    const run = async () => {
      try {
        const sessionToken = await getActiveSessionToken();
        if (!sessionToken) {
          setError("No local assessment session found");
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

        if (result.assessment.status !== "completed") {
          router.push("/assessment/session");
          return;
        }

        setAssessment(result.assessment);
        setIsLoading(false);
      } catch {
        setError("Failed to load results");
        setIsLoading(false);
      }
    };

    void run();
  }, [router]);

  const summaryTraits = useMemo(() => {
    if (!assessment?.scores) return [];
    const scores = assessment.scores as Record<string, ConstructScore>;

    return BIG_FIVE_KEYS.map((key) => {
      const score = scores[key];
      return {
        key,
        name: score?.name || key,
        text: `${interpretationLabel(score)} ${score?.name || key}`,
        percentile: score?.percentile,
      };
    }).filter((entry) => entry.percentile !== undefined);
  }, [assessment?.scores]);

  const handleDelete = async () => {
    if (!token) return;
    try {
      setIsDeleting(true);
      const result = await deleteAssessment(token, true);

      if (result.success) {
        await clearActiveSessionToken();
        router.push("/");
      } else {
        setError(result.error || "Failed to delete assessment");
        setIsDeleting(false);
      }
    } catch {
      setError("Failed to delete assessment");
      setIsDeleting(false);
    }
  };

  const handleCopyResumeKey = async () => {
    if (!token) return;
    if (!assessment?.responses) return;
    const payload = buildAnswerKeyPayload({
      mode: (assessment.assessmentMode || "full_assessment") as AssessmentMode,
      currentModule: assessment.currentModule || 0,
      currentItemId: assessment.currentItemId || null,
      responses: assessment.responses,
    });
    const copied = await copyAnswerKeyToClipboard(payload);
    if (!copied.success) {
      setError("Unable to copy resume key");
    }
  };

  const aiPrompts = assessment?.reportData?.report?.aiPrompts as string[] | undefined;

  const handleCopyResults = async () => {
    const summaryLines = summaryTraits.map((trait) =>
      `- ${trait.text}${typeof trait.percentile === "number" ? ` (${trait.percentile}th percentile)` : ""}`
    );

    const text = [
      "Deep Personality Assessment Results",
      `Test: ${MODE_LABELS[mode]}`,
      `Completed: ${completedAt.toLocaleString()}`,
      `Duration: ${durationMinutes} minutes`,
      "",
      "Summary:",
      ...summaryLines,
      "",
      "AI Prompts:",
      ...(aiPrompts && aiPrompts.length > 0
        ? aiPrompts.map((prompt, index) => `${index + 1}. ${prompt}`)
        : ["1. Based on my profile summary above, suggest 5 practical actions for this week."]),
    ].join("\n");

    const copied = await copyText(text);
    if (!copied) {
      setError("Unable to copy results to clipboard");
    }
  };

  const handleShareResults = async () => {
    const summaryLines = summaryTraits.map((trait) =>
      `${trait.text}${typeof trait.percentile === "number" ? ` (${trait.percentile}th percentile)` : ""}`
    );
    const text = [
      `${MODE_LABELS[mode]} completed ${completedAt.toLocaleString()}`,
      ...summaryLines,
    ].join("\n");

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Deep Personality Results",
          text,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    const copied = await copyText(text);
    if (!copied) {
      setError("Unable to share results");
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title="Assessment" />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading results...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !assessment || !token) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title="Assessment" />
        <main className="flex flex-1 items-center justify-center">
          <div className="max-w-md text-center">
            <p className="text-red-600">{error || "Results not available."}</p>
            <Link href="/">
              <Button className="mt-4">Return Home</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const mode = (assessment.assessmentMode || "full_assessment") as AssessmentMode;
  const completedAt = assessment.completedAt ? new Date(assessment.completedAt) : new Date();
  const startedAt = assessment.createdAt ? new Date(assessment.createdAt) : completedAt;
  const durationMinutes = Math.max(1, Math.round((completedAt.getTime() - startedAt.getTime()) / 60000));

  return (
    <div className="flex min-h-screen flex-col">
      <Header title="Assessment" />

      <main className={`flex-1 bg-gray-50 dark:bg-gray-950 ${isIOS ? "safe-bottom py-4" : "py-12"}`}>
        <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${isIOS ? "max-w-xl" : "max-w-4xl"}`}>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">Assessment Complete</h1>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">Your summary is ready.</p>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Session Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <p>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">Test:</span> {MODE_LABELS[mode]}
                </p>
                <p>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">Completed:</span>{" "}
                  {completedAt.toLocaleString()}
                </p>
                <p>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">Duration:</span> {durationMinutes} minutes
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Results Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {summaryTraits.length > 0 ? (
                <ul className="space-y-2">
                  {summaryTraits.map((trait) => (
                    <li key={trait.key} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <span className="text-blue-600">•</span>
                      <span>
                        {trait.text}
                        {typeof trait.percentile === "number" ? ` (${trait.percentile}th percentile)` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-600 dark:text-gray-300">Detailed trait scores are not available for this session.</p>
              )}
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>AI Prompts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(aiPrompts && aiPrompts.length > 0
                  ? aiPrompts
                  : [
                      "Based on my profile summary above, suggest 5 practical actions I should take this week.",
                      "Given my Big Five pattern, what situations are most likely to trigger stress and what should I do first?",
                    ]).map((prompt, index) => (
                  <div key={index} className="rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
                    {prompt}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className={`mt-6 grid gap-3 ${isIOS ? "grid-cols-1" : "md:grid-cols-4"}`}>
            <Button size="lg" variant="outline" className="w-full" onClick={() => void handleCopyResults()}>
              Copy Results
            </Button>
            <Button size="lg" variant="outline" className="w-full" onClick={() => void handleCopyResumeKey()}>
              Copy Resume Key
            </Button>
            <Button size="lg" variant="outline" className="w-full" onClick={() => void handleShareResults()}>
              Share Summary
            </Button>
            <Link href="/assessment/start" className="block">
              <Button size="lg" className="w-full">Take Another Assessment</Button>
            </Link>
          </div>

          <Card className="mt-8 border-red-200 dark:border-red-900">
            <CardHeader>
              <CardTitle className="text-lg text-red-900 dark:text-red-300">Delete My Data</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300">This action cannot be undone.</p>

              {!showDeleteConfirm ? (
                <Button variant="destructive" className="mt-4" onClick={() => setShowDeleteConfirm(true)}>
                  Delete My Data
                </Button>
              ) : (
                <div className="mt-4 space-y-3">
                  <p className="text-sm font-semibold text-red-900 dark:text-red-300">Are you sure? This permanently deletes all data.</p>
                  <div className="flex gap-3">
                    <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
                      {isDeleting ? "Deleting..." : "Yes, Delete Everything"}
                    </Button>
                    <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
