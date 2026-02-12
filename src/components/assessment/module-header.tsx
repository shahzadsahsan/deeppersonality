interface ModuleHeaderProps {
  title: string;
  description: string;
  instructions?: string;
}

export function ModuleHeader({
  title,
  description,
  instructions,
}: ModuleHeaderProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300">{description}</p>
      {instructions && (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{instructions}</p>
      )}
    </div>
  );
}
