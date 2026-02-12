"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { createAssessment } from "@/lib/runtime/assessment-client";
import { setActiveSessionToken } from "@/lib/runtime/active-session";
import { ASSESSMENT_MODE_OPTIONS } from "@/lib/modules/modes";
import { AssessmentMode } from "@/lib/types/assessment";
import { useIOSWebView } from "@/lib/platform/use-ios-webview";

export default function StartAssessmentPage() {
  const router = useRouter();
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [mode, setMode] = useState<AssessmentMode>("full_assessment");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const isIOS = useIOSWebView();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!disclaimerAccepted) {
      setError("You must accept the disclaimer to continue.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const formData = new FormData(e.currentTarget);
      formData.set("disclaimerAccepted", "true");
      formData.set("assessmentMode", mode);

      const result = await createAssessment(formData);

      if (result.success && result.token) {
        await setActiveSessionToken(result.token);
        router.push("/assessment/session");
      } else {
        setError(result.error || "Failed to create assessment. Please try again.");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header title="Start Assessment" />

      <main className={`flex-1 bg-gray-50 dark:bg-gray-950 ${isIOS ? "safe-bottom py-4" : "py-12"}`}>
        <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${isIOS ? "max-w-xl" : "max-w-2xl"}`}>
          <div className="text-center">
            <h1 className={`${isIOS ? "text-4xl" : "text-3xl"} font-bold text-gray-900 dark:text-gray-100`}>Begin Your Assessment</h1>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
              Choose your mode and start immediately. You can pause and resume anytime.
            </p>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Choose Assessment Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {ASSESSMENT_MODE_OPTIONS.map((option) => (
                  <label
                    key={option.mode}
                    className={`block cursor-pointer rounded-lg border p-4 transition ${
                      mode === option.mode
                        ? "border-blue-600 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/40"
                        : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900"
                    }`}
                  >
                    <input
                      type="radio"
                      name="assessmentMode"
                      value={option.mode}
                      checked={mode === option.mode}
                      onChange={() => setMode(option.mode)}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">{option.label}</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">~{option.estimatedMinutes} min</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{option.description}</p>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Important Disclaimer</CardTitle>
              <p className="text-sm text-gray-500 dark:text-gray-400">Please review before continuing.</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="rounded-lg bg-yellow-50 p-4 dark:bg-yellow-900/20">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Assessment Notice</h3>
                  <div className="mt-2 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <p>This assessment is for educational purposes only and does not diagnose mental health conditions.</p>
                    <p>Results are based on psychological research, not clinical evaluation.</p>
                  </div>

                  <div className="mt-4 flex items-start">
                    <input
                      id="disclaimer"
                      type="checkbox"
                      checked={disclaimerAccepted}
                      onChange={(e) => setDisclaimerAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600"
                    />
                    <label htmlFor="disclaimer" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      I understand this is an educational tool and not medical advice.
                    </label>
                  </div>
                </div>

                {error && (
                  <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
                    <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                  </div>
                )}

                <Button type="submit" size="lg" disabled={!disclaimerAccepted || isSubmitting} className="w-full">
                  {isSubmitting ? "Creating Assessment..." : "Begin Assessment"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
