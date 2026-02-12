import { Button } from "@/components/ui/button";

interface NavigationButtonsProps {
  onBack?: () => void;
  onNext: () => void;
  canGoBack: boolean;
  canGoNext: boolean;
  isLastQuestion: boolean;
  isSaving?: boolean;
}

export function NavigationButtons({
  onBack,
  onNext,
  canGoBack,
  canGoNext,
  isLastQuestion,
  isSaving,
}: NavigationButtonsProps) {
  return (
    <div className="flex items-center justify-between">
      <Button
        onClick={onBack}
        disabled={!canGoBack || isSaving}
        variant="outline"
        size="lg"
      >
        Back
      </Button>

      <div className="flex items-center gap-2">
        {isSaving && (
          <span className="text-sm text-gray-500">Saving...</span>
        )}
        <Button
          onClick={onNext}
          disabled={!canGoNext || isSaving}
          size="lg"
        >
          {isLastQuestion ? "Complete Assessment" : "Next"}
        </Button>
      </div>
    </div>
  );
}
