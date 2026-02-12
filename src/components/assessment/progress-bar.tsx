import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  currentItem: number;
  totalItems: number;
  currentModule: number;
  totalModules: number;
  moduleProgress: number;
}

export function ProgressBar({
  currentItem,
  totalItems,
  currentModule,
  totalModules,
  moduleProgress,
}: ProgressBarProps) {
  const overallProgress = (currentItem / totalItems) * 100;

  return (
    <div className="space-y-4">
      {/* Overall Progress */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Overall Progress
          </span>
          <span className="text-sm text-gray-500">
            {currentItem} of {totalItems} questions
          </span>
        </div>
        <Progress value={overallProgress} max={100} />
      </div>

      {/* Module Progress */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Module {currentModule + 1} of {totalModules}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(moduleProgress)}% complete
          </span>
        </div>
        <Progress value={moduleProgress} max={100} />
      </div>
    </div>
  );
}
