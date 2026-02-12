"use client";

import { AssessmentItem } from "@/lib/types/assessment";

interface QuestionGridProps {
  items: AssessmentItem[];
  responses: Record<string, number>;
  onResponseChange: (itemId: string, value: number) => void;
}

const SCALE_LABELS = [
  "Strongly Disagree",
  "Disagree",
  "Neutral",
  "Agree",
  "Strongly Agree",
];

export function QuestionGrid({
  items,
  responses,
  onResponseChange,
}: QuestionGridProps) {
  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="sticky top-0 z-10 bg-white pb-4 dark:bg-gray-900">
        <div className="grid grid-cols-[1fr_auto] gap-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
          <div className="text-sm font-semibold text-gray-700 dark:text-gray-300"></div>
          <div className="grid grid-cols-5 gap-2 text-center">
            {SCALE_LABELS.map((label, index) => (
              <div key={index} className="text-xs font-medium text-gray-600 dark:text-gray-300">
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Question Rows */}
      <div className="space-y-3">
        {items.map((item, index) => {
          const response = responses[item.id];
          const hasResponse = response !== undefined && response !== null;

          return (
            <div
              key={item.id}
              className={`grid grid-cols-[1fr_auto] gap-4 rounded-lg border-2 p-4 transition-all ${
                hasResponse
                  ? "border-blue-200 bg-blue-50/30 dark:border-blue-800 dark:bg-blue-950/30"
                  : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900"
              }`}
            >
              {/* Question Text */}
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                  {index + 1}
                </span>
                <p className="text-sm text-gray-900 dark:text-gray-100">{item.text}</p>
              </div>

              {/* Response Options */}
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => onResponseChange(item.id, value)}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border-2 text-sm font-medium transition-all ${
                      response === value
                        ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                        : "border-gray-300 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-blue-900/30"
                    }`}
                    aria-label={`${SCALE_LABELS[value - 1]} for question ${index + 1}`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Indicator */}
      <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-300">
            Questions answered: {Object.keys(responses).filter(id => items.some(item => item.id === id)).length} / {items.length}
          </span>
          <span className="font-semibold text-blue-600">
            {Math.round((Object.keys(responses).filter(id => items.some(item => item.id === id)).length / items.length) * 100)}% complete
          </span>
        </div>
      </div>
    </div>
  );
}
