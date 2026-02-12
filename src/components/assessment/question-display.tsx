"use client";

interface QuestionDisplayProps {
  questionText: string;
  selectedValue: number | null;
  onSelect: (value: number) => void;
}

const LIKERT_OPTIONS = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neither Agree nor Disagree" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
  { value: 0, label: "Unsure" },
];

export function QuestionDisplay({
  questionText,
  selectedValue,
  onSelect,
}: QuestionDisplayProps) {
  return (
    <div className="space-y-6">
      <p className="text-lg font-medium text-gray-900">{questionText}</p>

      <div className="space-y-3">
        {LIKERT_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
              selectedValue === option.value
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  selectedValue === option.value
                    ? "border-blue-600 bg-blue-600"
                    : "border-gray-300"
                }`}
              >
                {selectedValue === option.value && (
                  <div className="h-2 w-2 rounded-full bg-white" />
                )}
              </div>
              <span
                className={`text-sm font-medium ${
                  selectedValue === option.value
                    ? "text-blue-900"
                    : "text-gray-700"
                } ${option.value === 0 ? "italic" : ""}`}
              >
                {option.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
