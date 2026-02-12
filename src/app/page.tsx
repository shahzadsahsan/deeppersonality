"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { useIOSWebView } from "@/lib/platform/use-ios-webview";
import { PersonalityOrb } from "@/components/home/personality-orb";

function IOSHome() {
  return (
    <main className="ios-section safe-bottom flex-1 px-4 pb-6 pt-4">
      <section className="ios-card p-5">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Welcome back</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Deep Personality</h1>
        <p className="mt-2 text-base text-gray-600 dark:text-gray-300">
          Fast, private self-insight with resume keys and mode-based assessments.
        </p>
        <div className="mt-4">
          <PersonalityOrb onTap={() => window.location.assign("/assessment/start")} />
        </div>
        <div className="mt-4 grid gap-3">
          <Link href="/assessment/start" className="block">
            <Button size="lg" className="w-full">Continue Assessment</Button>
          </Link>
          <button
            type="button"
            onClick={() => window.location.assign("/assessment/start")}
            className="min-h-12 rounded-xl border border-gray-300 bg-white text-base font-semibold text-gray-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            Start New Session
          </button>
        </div>
      </section>

      <section className="mt-4 ios-card p-5">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Modes</h2>
        <div className="mt-3 space-y-3">
          <div className="rounded-xl bg-[var(--surface-2)] p-4">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Full Assessment</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Complete multi-domain report</p>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-4">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Personality Only</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Big Five-focused assessment</p>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-4">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Quick 5-Minute</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Rapid trait snapshot</p>
          </div>
        </div>
      </section>

      <section className="mt-4 ios-card p-5">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Appearance</h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Set light, dark, or system mode.</p>
        <div className="mt-3">
          <ThemeToggle />
        </div>
        <Link href="/preferences" className="mt-3 inline-block text-sm font-medium text-blue-600 dark:text-blue-400">
          Open Preferences
        </Link>
      </section>
    </main>
  );
}

function WebHome() {
  return (
    <main className="flex-1">
      <section className="border-b border-gray-200 bg-gradient-to-b from-blue-50 to-white py-16 dark:border-gray-800 dark:from-blue-950/30 dark:to-gray-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-gray-100">
            Understand your triggers. Know your blind spots. Get a blueprint you can actually use.
          </h1>
          <p className="mt-6 text-xl text-gray-600 dark:text-gray-300">
            A mode-based personality assessment with resume keys, shareable cards, and full reports.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link href="/assessment/start">
              <Button size="xl" className="w-full sm:w-auto">Start Assessment</Button>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400">No account needed</p>
          </div>
          <div className="mt-10">
            <PersonalityOrb onTap={() => window.location.assign("/assessment/start")} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">What You Get</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card><CardHeader><CardTitle className="text-lg">Three Assessment Modes</CardTitle></CardHeader><CardContent><p className="text-sm text-gray-600 dark:text-gray-300">Full battery, personality-only, or a quick 5-minute snapshot.</p></CardContent></Card>
            <Card><CardHeader><CardTitle className="text-lg">Copy/Paste Resume Keys</CardTitle></CardHeader><CardContent><p className="text-sm text-gray-600 dark:text-gray-300">Save and restore progress with compact answer keys.</p></CardContent></Card>
            <Card><CardHeader><CardTitle className="text-lg">Exportable Results</CardTitle></CardHeader><CardContent><p className="text-sm text-gray-600 dark:text-gray-300">Reports and summary cards for communication and stress.</p></CardContent></Card>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white py-10 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Appearance</h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Theme controls are available on the homepage and preferences only.
          </p>
          <div className="mt-3">
            <ThemeToggle />
          </div>
          <Link href="/preferences" className="mt-3 inline-block text-sm font-medium text-blue-600 dark:text-blue-400">
            Open Preferences
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function HomePage() {
  const isIOS = useIOSWebView();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {isIOS ? <IOSHome /> : <WebHome />}
      <Footer />
    </div>
  );
}
