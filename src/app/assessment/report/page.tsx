"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { getAssessment } from "@/lib/runtime/assessment-client";
import { GeneratedReport } from "@/lib/types/assessment";
import ReactMarkdown from "react-markdown";
import { getActiveSessionToken } from "@/lib/runtime/active-session";

export default function ReportPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [assessment, setAssessment] = useState<any>(null);
  const [report, setReport] = useState<GeneratedReport | null>(null);
  const [crisisDetection, setCrisisDetection] = useState<any>(null);

  useEffect(() => {
    const loadReport = async () => {
      const sessionToken = await getActiveSessionToken();
      if (!sessionToken) {
        setError("No local assessment session found");
        setIsLoading(false);
        return;
      }
      setToken(sessionToken);
    try {
      const result = await getAssessment(sessionToken);

      if (!result.success || !result.assessment) {
        setError(result.error || "Assessment not found");
        setIsLoading(false);
        return;
      }

      if (result.assessment.status !== "completed") {
        router.push(`/assessment/session`);
        return;
      }

      setAssessment(result.assessment);

      // Extract report and crisis detection from reportData
      if (result.assessment.reportData) {
        setReport(result.assessment.reportData.report);
        setCrisisDetection(result.assessment.reportData.crisisDetection);
      }

      setIsLoading(false);
    } catch {
      setError("Failed to load report");
      setIsLoading(false);
    }
    };

    void loadReport();
  }, [router]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };


  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title="Assessment" />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your report...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !token) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title="Assessment" />
        <main className="flex flex-1 items-center justify-center">
          <div className="max-w-md text-center">
            <p className="text-red-600">{error}</p>
            <Link href="/">
              <Button className="mt-4">Return Home</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title="Assessment" />
        <main className="flex flex-1 items-center justify-center">
          <div className="max-w-md text-center">
            <p className="text-gray-600">Report not yet generated. Please try again.</p>
            <Link href={`/assessment/results`}>
              <Button className="mt-4">Back to Results</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header title="Assessment" />

      <main className="flex-1 bg-gray-50 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <Link href={`/assessment/results`}>
              <Button variant="outline" size="sm">
                ← Back to Results
              </Button>
            </Link>
          </div>

          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900">
              Your Personality Report
            </h1>
            {assessment.name && (
              <p className="mt-2 text-lg text-gray-600">{assessment.name}</p>
            )}
          </div>

          {/* Crisis Resources Banner (if flagged) */}
          {crisisDetection?.flagged &&
            (crisisDetection.severity === "high" ||
              crisisDetection.severity === "moderate") && (
              <div className="mb-8 rounded-lg bg-red-50 border-l-4 border-red-600 p-6">
                <h3 className="text-lg font-semibold text-red-900 mb-2">
                  Crisis Resources Available
                </h3>
                <div className="prose prose-sm max-w-none text-red-800">
                  <ReactMarkdown>{crisisDetection.message}</ReactMarkdown>
                </div>
              </div>
            )}

          {/* Disclaimer */}
          <div className="mb-8 rounded-lg bg-yellow-50 p-6">
            <h3 className="text-sm font-semibold text-gray-900">
              Not Medical Advice
            </h3>
            <p className="mt-2 text-sm text-gray-700">
              This report is for self-understanding only. It does not replace
              professional assessment or therapy. If you're experiencing
              distress, please contact a mental health provider.
            </p>
          </div>

          {/* Validity Warning */}
          {report.validityNote && (
            <div className="mb-8 rounded-lg bg-yellow-100 border-l-4 border-yellow-600 p-6">
              <h3 className="text-sm font-semibold text-yellow-900 mb-2">
                ⚠️ Validity Note
              </h3>
              <p className="text-sm text-yellow-800">{report.validityNote}</p>
            </div>
          )}

          {/* Report Sections */}
          <div className="space-y-8">
            {/* 1. Snapshot */}
            <ReportSection
              number={1}
              title={report.snapshot.title}
              content={report.snapshot.content}
            />

            {/* 2. Personality Profile */}
            <ReportSection
              number={2}
              title={report.personality.title}
              content={report.personality.content}
            />

            {/* 3. Attachment & Relating */}
            <ReportSection
              number={3}
              title={report.attachment.title}
              content={report.attachment.content}
            />

            {/* 4. Emotional Landscape */}
            <ReportSection
              number={4}
              title={report.emotionalLandscape.title}
              content={report.emotionalLandscape.content}
            />

            {/* 5. Communication & Conflict */}
            <ReportSection
              number={5}
              title={report.communication.title}
              content={report.communication.content}
            />

            {/* 6. Coping Profile */}
            <ReportSection
              number={6}
              title={report.coping.title}
              content={report.coping.content}
            />

            {/* 7. Values & Character */}
            <ReportSection
              number={7}
              title={report.values.title}
              content={report.values.content}
            />

            {/* 8. Work & Environment */}
            <ReportSection
              number={8}
              title={report.workEnvironment.title}
              content={report.workEnvironment.content}
            />

            {/* 9. Growth Edges */}
            <ReportSection
              number={9}
              title={report.growthEdges.title}
              content={report.growthEdges.content}
            />

            {/* 10. Blind Spots */}
            <ReportSection
              number={10}
              title={report.blindSpots.title}
              content={report.blindSpots.content}
            />

            {/* 11. Custom AI Prompts */}
            <Card>
              <CardHeader>
                <CardTitle>11. Custom AI Prompts</CardTitle>
                <p className="text-sm text-gray-500">
                  Pre-filled prompts for ChatGPT or Claude - copy and customize
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {report.aiPrompts.map((prompt, index) => (
                    <div
                      key={index}
                      className="rounded-lg bg-gray-50 p-4 border border-gray-200"
                    >
                      <p className="text-sm font-medium text-gray-900 mb-2">
                        Prompt {index + 1}
                      </p>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap mb-3">
                        {prompt}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(prompt)}
                      >
                        Copy Prompt
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Back to Results */}
          <div className="mt-12 text-center">
            <Link href={`/assessment/${token}/results`}>
              <Button size="lg" variant="outline">
                Back to Results Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper component to render report sections
function ReportSection({
  number,
  title,
  content,
}: {
  number: number;
  title: string;
  content: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {number}. {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="prose prose-sm max-w-none prose-headings:font-semibold prose-h3:text-lg prose-h4:text-base prose-p:text-gray-700 prose-strong:text-gray-900 prose-ul:text-gray-700">
        <ReactMarkdown
          components={{
            // Custom rendering for better styling
            h2: ({ node, ...props }) => (
              <h2 className="text-xl font-bold mt-6 mb-3 text-gray-900" {...props} />
            ),
            h3: ({ node, ...props }) => (
              <h3 className="text-lg font-semibold mt-4 mb-2 text-gray-900" {...props} />
            ),
            h4: ({ node, ...props }) => (
              <h4 className="text-base font-medium mt-3 mb-2 text-gray-800" {...props} />
            ),
            p: ({ node, ...props }) => (
              <p className="mb-3 text-gray-700 leading-relaxed" {...props} />
            ),
            ul: ({ node, ...props }) => (
              <ul className="list-disc pl-6 mb-3 text-gray-700 space-y-1" {...props} />
            ),
            li: ({ node, ...props }) => (
              <li className="text-gray-700" {...props} />
            ),
            strong: ({ node, ...props }) => (
              <strong className="font-semibold text-gray-900" {...props} />
            ),
            hr: ({ node, ...props }) => (
              <hr className="my-6 border-gray-300" {...props} />
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </CardContent>
    </Card>
  );
}
