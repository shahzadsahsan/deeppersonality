"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "@/components/theme/theme-provider";

let canRenderClientTheme = false;

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  if (!canRenderClientTheme) {
    canRenderClientTheme = true;
    const frame = window.requestAnimationFrame(onStoreChange);
    return () => window.cancelAnimationFrame(frame);
  }

  return () => {};
}

function getSnapshot() {
  return canRenderClientTheme;
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!mounted) {
    return <div className="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-700" />;
  }

  return (
    <div className="inline-flex w-full items-center gap-1 rounded-xl border border-gray-300 bg-white p-1 dark:border-gray-700 dark:bg-gray-900 sm:w-auto">
      {(["light", "dark", "system"] as const).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          className={`min-h-9 flex-1 rounded-lg px-2.5 py-1 text-xs capitalize transition sm:flex-none ${
            theme === value
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          }`}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
