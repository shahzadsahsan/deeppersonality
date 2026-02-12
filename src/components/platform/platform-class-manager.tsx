"use client";

import { useEffect } from "react";
import { isIOSNativeWebView } from "@/lib/platform/detect";

export function PlatformClassManager() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const isIOS = isIOSNativeWebView();

    html.classList.toggle("ios-webview", isIOS);
    body.classList.toggle("ios-webview", isIOS);
  }, []);

  return null;
}
