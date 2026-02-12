"use client";

import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { useIOSWebView } from "@/lib/platform/use-ios-webview";

export default function PreferencesPage() {
  const isIOS = useIOSWebView();

  return (
    <div className="flex min-h-screen flex-col">
      <Header title="Preferences" />
      <main className={`flex-1 bg-gray-50 dark:bg-gray-950 ${isIOS ? "safe-bottom py-4" : "py-12"}`}>
        <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${isIOS ? "max-w-xl" : "max-w-3xl"}`}>
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">
                Choose light, dark, or follow the system appearance.
              </p>
              <ThemeToggle />
            </CardContent>
          </Card>

          <div className="mt-6">
            <Link href="/assessment/start" className="block">
              <Button className="w-full">Go to Start Assessment</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
