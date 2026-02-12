"use client";

import { useSyncExternalStore } from "react";
import { isIOSNativeWebView } from "@/lib/platform/detect";

let hasHydrated = false;

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  if (!hasHydrated) {
    hasHydrated = true;
    const frame = window.requestAnimationFrame(onStoreChange);
    return () => window.cancelAnimationFrame(frame);
  }

  return () => {};
}

function getSnapshot() {
  if (!hasHydrated) {
    return false;
  }
  return isIOSNativeWebView();
}

function getServerSnapshot() {
  return false;
}

export function useIOSWebView() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
