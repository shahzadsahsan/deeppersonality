"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title?: string;
}

export function Header({ title = "Deep Personality Assessment" }: HeaderProps) {
  const pathname = usePathname();
  const isAssessmentHeader = title === "Assessment";
  const showHomeButton = pathname !== "/";

  return (
    <header className="safe-top border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 items-center justify-between py-2">
          <Link
            href="/"
            className={`${isAssessmentHeader ? "text-lg" : "text-2xl"} font-semibold tracking-tight text-gray-900 dark:text-gray-100`}
          >
            <span className="sm:hidden">{isAssessmentHeader ? "Assessment" : "Deep Personality"}</span>
            <span className="hidden sm:inline">{title}</span>
          </Link>
          <div className="flex items-center gap-4">
            {showHomeButton && (
              <Link href="/" className="md:hidden">
                <Button variant="outline" size="sm">Home</Button>
              </Link>
            )}
            <nav className="web-only hidden space-x-6 md:flex">
              <Link
                href="/"
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
              >
                About
              </Link>
              <Link
                href="/privacy"
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
              >
                Privacy
              </Link>
              <Link
                href="/references"
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
              >
                References
              </Link>
              <Link
                href="/resources"
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
              >
                Resources
              </Link>
              <Link
                href="/preferences"
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
              >
                Preferences
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
